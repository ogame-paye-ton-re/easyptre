#!/usr/bin/env node
/*
    Checks the i18n dictionaries and converts them to JS for the build.
    Usage: node scripts/i18n-to-js.js <i18nDir> <srcDir>
    Prints a JS declaration: const ptreI18nData = {"en": {...}, "fr": {...}};

    - i18n/en.json is the reference: every key used in src/ must be defined there
    - Other languages: a missing key is a warning (English is displayed), an unknown key or
      different {placeholders} than English is an error
    - Keys are found in src/ as t('key'...), as string literals equal to a key (keys passed as values) or via getShipName():
      dynamic keys t('prefix.' + x) mark every key starting with 'prefix.' as used. Unused English keys are warnings.
*/
const fs = require('fs');
const path = require('path');

const [i18nDir, srcDir] = process.argv.slice(2);
if (!i18nDir || !srcDir) {
    console.error('Usage: node scripts/i18n-to-js.js <i18nDir> <srcDir>');
    process.exit(1);
}

let errors = 0;
const error = msg => { console.error('ERROR: ' + msg); errors++; };
const warn = msg => console.error('WARNING: ' + msg);

const data = {};
fs.readdirSync(i18nDir).filter(f => /^[a-z]{2}\.json$/.test(f)).sort().forEach(function(file) {
    try {
        data[file.slice(0, 2)] = JSON.parse(fs.readFileSync(path.join(i18nDir, file), 'utf8'));
    } catch (e) {
        error(file + ': ' + e.message);
    }
});
if (!data.en) {
    console.error('ERROR: ' + path.join(i18nDir, 'en.json') + ' not found');
    process.exit(1);
}

const pluralRegex = /\.(zero|one|two|few|many|other)$/;
const placeholders = text => new Set(String(text).match(/\{\w+\}/g) || []);
const enKeys = Object.keys(data.en);
Object.keys(data).filter(lang => lang !== 'en').forEach(function(lang) {
    const dict = data[lang];
    const missing = enKeys.filter(k => !(k in dict) && !(pluralRegex.test(k) && k.replace(pluralRegex, '.other') in dict));
    if (missing.length > 0) {
        warn(lang + '.json: ' + missing.length + ' missing key(s), English is displayed: ' + missing.join(', '));
    }
    Object.keys(dict).forEach(function(key) {
        // Plural forms: categories depend on the language, compared with the English '.other' form
        const isPlural = pluralRegex.test(key);
        const enKey = isPlural ? key.replace(pluralRegex, '.other') : key;
        if (!(enKey in data.en)) {
            error(lang + '.json: unknown key "' + key + '" (not in en.json)');
            return;
        }
        const translated = placeholders(dict[key]);
        const reference = placeholders(data.en[enKey]);
        const unknown = [...translated].filter(p => !reference.has(p));
        const dropped = [...reference].filter(p => !translated.has(p));
        if (unknown.length > 0 || (!isPlural && dropped.length > 0)) {
            error(lang + '.json: "' + key + '" placeholders differ from en.json');
        }
    });
});
Object.keys(data).forEach(function(lang) {
    Object.entries(data[lang]).forEach(function([key, text]) {
        if (typeof text !== 'string') {
            error(lang + '.json: "' + key + '" is not a string');
        } else if (text.includes('\u2014')) {
            error(lang + '.json: "' + key + '" contains an em-dash (use "-")');
        }
    });
});

// Keys used in src/
const used = new Set();
const usedPrefixes = new Set(['ship.']);
fs.readdirSync(srcDir).filter(f => f.endsWith('.js')).forEach(function(file) {
    const code = fs.readFileSync(path.join(srcDir, file), 'utf8');
    // Keys passed as values (e.g. {labelKey: 'orion.sort.msu'}): any string literal equal to a key
    for (const m of code.matchAll(/'([a-z][A-Za-z0-9]*(?:\.[A-Za-z0-9]+)+)'/g)) {
        if (m[1] in data.en || (m[1] + '.other') in data.en) {
            used.add(m[1]);
        }
    }
    for (const m of code.matchAll(/\bt\(\s*'([^']+)'\s*(\+)?/g)) {
        if (m[2]) {
            usedPrefixes.add(m[1]);
        } else {
            used.add(m[1]);
        }
    }
});
used.forEach(function(key) {
    if (!(key in data.en) && !((key + '.other') in data.en)) {
        error('src/: key "' + key + '" is not defined in en.json');
    }
});
const unused = enKeys.filter(function(key) {
    const base = key.replace(pluralRegex, '');
    return !used.has(key) && !used.has(base) && ![...usedPrefixes].some(p => key.startsWith(p)) && key !== 'language.name';
});
if (unused.length > 0) {
    warn('en.json: ' + unused.length + ' unused key(s): ' + unused.join(', '));
}

if (errors > 0) {
    process.exit(1);
}
process.stdout.write('// Generated from i18n/*.json by scripts/i18n-to-js.js\n');
process.stdout.write('const ptreI18nData = ' + JSON.stringify(data) + ';\n\n');
