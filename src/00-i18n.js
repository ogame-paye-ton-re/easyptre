// ****************************************
// I18N
// Dictionaries: i18n/<lang>.json (en.json is the reference), injected by build.sh as ptreI18nData
// Every text displayed to the player goes through t(key, params): debug texts (console, Logs, TM Keys) stay in English
// ****************************************

const ptreLanguageKey = 'ptre-Language'; // Global (per browser): 'auto' or a language code of ptreI18nData
const ptreDefaultLanguage = 'en';
// OGame language codes that are not language codes
const ptreOGameLanguageAliases = {br: 'pt', mx: 'es', ar: 'es', us: 'en'};

// Language of the game ('auto' setting): OGame meta tag, browser language outside of OGame
function getAutoPTRELanguage() {
    const meta = document.querySelector('meta[name="ogame-language"]');
    let code = ((meta && meta.content) || navigator.language || '').toLowerCase().substring(0, 2);
    code = ptreOGameLanguageAliases[code] || code;
    return ptreI18nData[code] ? code : ptreDefaultLanguage;
}

function getPTRELanguageSetting() {
    const setting = GM_getValue(ptreLanguageKey, 'auto');
    return (setting === 'auto' || ptreI18nData[setting]) ? setting : 'auto';
}

function setPTRELanguageSetting(setting) {
    GM_setValue(ptreLanguageKey, setting);
    ptreLang = resolvePTRELanguage();
}

function resolvePTRELanguage() {
    const setting = getPTRELanguageSetting();
    return setting === 'auto' ? getAutoPTRELanguage() : setting;
}

var ptreLang = resolvePTRELanguage();

function getI18nText(key) {
    const text = ptreI18nData[ptreLang][key];
    return text !== undefined ? text : ptreI18nData[ptreDefaultLanguage][key];
}

// Translated text (HTML) of a key, with {name} placeholders replaced by params values (not escaped: escape untrusted values before)
// Plurals: if params.count is a number, '<key>.one' / '<key>.other' (Intl.PluralRules categories) are used when defined
function t(key, params) {
    let text;
    if (params && typeof params.count === 'number') {
        text = getI18nText(key + '.' + new Intl.PluralRules(ptreLang).select(params.count));
        if (text === undefined) {
            text = getI18nText(key + '.other');
        }
    }
    if (text === undefined) {
        text = getI18nText(key);
    }
    if (text === undefined) {
        console.log('[EasyPTRE] Missing translation: ' + key);
        return key;
    }
    if (params) {
        text = text.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match));
    }
    return text;
}

// Translated ship name (ptreShipNames is kept in English for debug logs)
function getShipName(id) {
    return ptreShipNames[id] ? t('ship.' + id) : t('ship.unknown', {id: id});
}

