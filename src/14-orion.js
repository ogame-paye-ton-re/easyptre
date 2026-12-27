// ****************************************
// ORION (page=ingame&component=orion)
// Tabs are loaded with AJAX (orion.fetchTabContent): improvePageOrion() (03-improve-view.js)
// calls improveOrionActiveTab() on each content change, every tab function must be idempotent
// ****************************************

// PTRE infos of anomalies, shared by all tabs for the page lifetime: {"g:s:p": {html, summary}}
const ptreOrionInfos = {};
const ptreOrionPendingCoords = new Set();
let ptreOrionCurrentTab = null;
let ptreOrionCacheLoaded = false;

// Tab name (data-tab of the tabs bar) => container displayed in #orionContent
const ptreOrionTabs = {
    missions: '#orionMission',
    lithiumproduction: '.lithiumProduction',
    scanner: '#scanner',
    controlcenter: '#controlcentercomponent'
};

// Displayed tab, from #orionContent (the tabs bar may change before the content is loaded)
function getOrionActiveTab() {
    const content = document.getElementById('orionContent');
    if (content) {
        const tab = Object.keys(ptreOrionTabs).find(name => content.querySelector(':scope > ' + ptreOrionTabs[name]));
        if (tab) {
            return tab;
        }
    }
    return document.querySelector('#tab-orion li.aktiv a[data-tab]')?.dataset.tab || null;
}

function improveOrionActiveTab() {
    const tab = getOrionActiveTab();
    if (tab !== ptreOrionCurrentTab) {
        consoleDebug("[ORION] Tab displayed: " + tab);
        ptreOrionCurrentTab = tab;
    }
    if (tab === 'missions') {
        improvePageOrionMissions();
    } else if (tab === 'lithiumproduction') {
        improvePageOrionProduction();
    } else if (tab === 'scanner') {
        improvePageOrionScanner();
    }
}

// Countdowns and lithium amount are refreshed every second by the game, and our own elements
// trigger the page observer too: these mutations do not need to improve the tab again
function isOrionContentMutation(mutation) {
    const target = mutation.target.nodeType === Node.ELEMENT_NODE ? mutation.target : mutation.target.parentElement;
    if (target && target.closest('.missionCountdown, .orionLithiumAmount, #lithiumAmount')) {
        return false;
    }
    const nodes = [...mutation.addedNodes, ...mutation.removedNodes];
    return !nodes.length || !nodes.every(node => node.nodeType === Node.ELEMENT_NODE && node.matches('.ptreOrionButton, .ptreOrionBox, .ptreOrionTransporters, .ptreOrionDanger, .ptreOrionScannerBar'));
}

// Missions tab: PTRE button on the target coords only (cell with the mission name), not on our origin coords
function improvePageOrionMissions() {
    const links = [];
    document.querySelectorAll('.anomalyMission .routeLabelCell').forEach(cell => {
        const link = cell.querySelector('a.nodeCoords');
        if (link && cell.querySelector('.missionNameCompact')) {
            links.push(link);
        }
    });
    addOrionInfosButtons(links, (link, btn) => {
        btn.width = 20;
        btn.height = 20;
        link.after(btn);
        return true;
    });
    // Danger badge at the end of the mission subtitle (level, type...)
    links.forEach(link => {
        const subtitle = link.closest('.anomalyMission')?.querySelector('.missionDetailsSubtitle');
        if (subtitle) {
            addOrionDangerBadge(link.dataset.ptreOrion, subtitle, null);
        }
    });
    addOrionDeliveryTransporters();
    saveOwnOrionAnomalies();
}

// NPC transporters cargo (no bonus) and technology-icon attribute of our transporters
const ptreOrionNpcCargo = {202: 5000, 203: 25000};
const ptreOrionTransporterIcons = {202: 'transportersmall', 203: 'transporterlarge'};

// Delivery missions: our transporters needed to carry the biggest wave cargo, under the possible rewards
// Our cargo capacity is saved by the fleet page: nothing is displayed before a visit on it
// Orion Helper feature (enableOrionHelper setting)
function addOrionDeliveryTransporters() {
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionTransporters').forEach(line => line.remove());
        return;
    }
    const cargo = getAccountData('shipsCargo');
    if (!(cargo[202] > 0) || !(cargo[203] > 0)) {
        return;
    }
    let lineAdded = false;
    document.querySelectorAll('.anomalyMission').forEach(mission => {
        // Mission type from its class (language independent)
        const rewardsList = mission.querySelector('.possibleRewardsList');
        if (!rewardsList || !mission.querySelector('.missionDetailsSubtitle .scannerResultTypeIcon.delivery')) {
            return;
        }
        const waves = Array.from(mission.querySelectorAll('.waveApiButton'), getOrionWave).filter(wave => wave.cargo > 0);
        if (waves.length === 0) {
            return;
        }
        const biggest = waves.reduce((max, wave) => wave.cargo > max.cargo ? wave : max);
        const needed = Object.keys(ptreOrionNpcCargo).map(id => ({id: id, amount: Math.ceil(biggest.cargo / cargo[id])}));
        // Nothing changed: no DOM update (would trigger the page observer again), no new debug logs
        const key = needed.map(ship => ship.amount).join('|');
        let line = rewardsList.querySelector('.ptreOrionTransporters');
        if (line && line.dataset.ptreOrionKey === key) {
            return;
        }
        const missionId = mission.dataset.spaceObjectId;
        // Waves already arrived are not listed by the game anymore
        consoleDebug("[ORION] ===== Delivery " + missionId + " (listed waves: " + waves.map(wave => wave.number).join(', ') + ") =====");
        waves.forEach(wave => {
            consoleDebug("[ORION] Delivery " + missionId + " wave " + wave.number + " (" + wave.state + "): "
                + Object.keys(wave.ships).map(id => wave.ships[id].toLocaleString() + ' ' + (ptreShipNames[id] || id)).join(', ')
                + " -> cargo " + wave.cargo.toLocaleString());
        });
        consoleDebug("[ORION] Delivery " + missionId + ": biggest wave " + biggest.number + " (cargo " + biggest.cargo.toLocaleString() + ") -> "
            + needed.map(ship => ship.amount.toLocaleString() + ' ' + ptreShipNames[ship.id] + ' (' + cargo[ship.id].toLocaleString() + ' each)').join(' or '));

        line?.remove();
        // Full width line (the rewards list wraps), with the framed box centered in it
        line = document.createElement('span');
        line.className = 'ptreOrionTransporters';
        line.dataset.ptreOrionKey = key;
        const box = document.createElement('span');
        box.className = 'ptreOrionTransportersBox tooltip';
        box.title = t('orion.transporters.title', {wave: biggest.number})
            + '<br>' + t('orion.transporters.waveCargo', {cargo: biggest.cargo.toLocaleString()})
            + needed.map(ship => '<br>' + t('orion.transporters.ship', {ship: getShipName(ship.id), amount: ship.amount.toLocaleString(), cargo: cargo[ship.id].toLocaleString()})).join('');
        box.innerHTML = '<img src="' + imgPTREOK + '" width="16" height="16">'
            + needed.map(ship => '<technology-icon regular ' + ptreOrionTransporterIcons[ship.id] + ' sq20></technology-icon>'
                + '<span>' + ship.amount.toLocaleString() + '</span>').join('');
        line.appendChild(box);
        line.appendChild(createOrionDisableInfo());
        rewardsList.appendChild(line);
        lineAdded = true;
    });
    if (lineAdded) {
        initPTRETooltips('.ptreOrionTransporters');
    }
}

// NPC wave from the JSON of its API button (ships by id: language independent): {number, state, ships: {id: amount}, cargo}
// Wave state and number from the id of its row ("incoming_<missionId>_w1", "upcoming_<missionId>_w2")
function getOrionWave(apiButton) {
    const wave = {number: '?', state: '?', ships: {}, cargo: 0};
    const row = apiButton.closest('.missionDetailsRow');
    const match = row && row.querySelector('[id*="_w"]')?.id.match(/^(\w+?)_\d+_w(\d+)$/);
    if (match) {
        wave.state = match[1];
        wave.number = match[2];
    }
    const template = document.createElement('template');
    template.innerHTML = apiButton.getAttribute('data-tooltip-title') || apiButton.getAttribute('title') || '';
    try {
        const ships = JSON.parse(template.content.querySelector('input')?.value || '{}').ships || {};
        Object.keys(ships).forEach(id => {
            wave.ships[id] = ships[id].amount;
            wave.cargo += ships[id].amount * (ptreOrionNpcCargo[id] || 0);
        });
    } catch (e) {
        consoleDebug("[ORION] Invalid wave JSON: " + e);
    }
    return wave;
}

// Lithium production tab: account hourly production (total row of the conversions overview) saved on each display
function improvePageOrionProduction() {
    const total = document.querySelector('.spaceObjectLithiumConversionOverviewTableRow.footer .cell.lithium');
    if (!total || total.dataset.ptreOrionSaved) {
        return;
    }
    const text = total.textContent.trim();
    // Full number expected ("2.015.276"), an abbreviated one ("2,01M") would be wrong
    const prod = /^[\d.,\s]+$/.test(text) ? parseOrionNumber(text) : NaN;
    if (isNaN(prod)) {
        consoleDebug("[ORION] Lithium hourly production not found: '" + text + "'");
        return;
    }
    total.dataset.ptreOrionSaved = '1';
    setAccountData({lithiumHourlyProd: prod, lithiumHourlyProdUpdate: getIGCurrentTS()});
    consoleDebug("[ORION] Lithium hourly production saved: " + prod);
}

// Scanner tab: MSU/Li badges, sort bar, and PTRE button on the first galaxy link of each result
function improvePageOrionScanner() {
    improveOrionScannerResults();
    addOrionScannerSortBar();
    sortOrionScannerResults();
    const links = [];
    document.querySelectorAll('.scannerResultRow').forEach(row => {
        const link = row.querySelector('a[href*="component=galaxy"]');
        if (link) {
            links.push(link);
        }
    });
    // Coords cell is too narrow: use the lithium cost cell of the row instead
    addOrionInfosButtons(links, (link, btn) => {
        const lithiumIcon = link.closest('.scannerResultRow').querySelector('lithium-icon');
        if (!lithiumIcon) {
            return false;
        }
        lithiumIcon.closest('.cell').appendChild(btn);
        return true;
    });
    // Danger badge in the card title, before the MSU/Li box (recreated at the end of the title)
    links.forEach(link => {
        const title = link.closest('.scannerResultCard')?.querySelector('.scannerResultTitle');
        if (title) {
            addOrionDangerBadge(link.dataset.ptreOrion, title, title.querySelector(':scope > .ptreOrionBox'));
        }
    });
}

// Anomaly coords from a galaxy link: missions tab links have no position in href, only in text ("9:144:9")
function getOrionLinkCoords(link) {
    const params = new URL(link.href, location.origin).searchParams;
    let galaxy = parseInt(params.get('galaxy'));
    let system = parseInt(params.get('system'));
    let position = parseInt(params.get('position'));
    if (!position) {
        const match = link.textContent.match(/(\d+):(\d+):(\d+)/);
        if (match) {
            galaxy = parseInt(match[1]);
            system = parseInt(match[2]);
            position = parseInt(match[3]);
        }
    }
    if (!galaxy || !system || !position) {
        return null;
    }
    return {galaxy: galaxy, system: system, position: position};
}

// Fetches PTRE infos of new anomaly coords links (once per link), then adds a PTRE button on links with infos
// place(link, btn) inserts the button, it returns false when it can not be done yet (retried on next call)
function addOrionInfosButtons(links, place) {
    if (!ptreOrionCacheLoaded) {
        ptreOrionCacheLoaded = true;
        const cached = readOrionCache();
        Object.assign(ptreOrionInfos, cached);
        consoleDebug("[ORION] Cache: " + Object.keys(cached).length + " anomalies loaded");
    }
    const coordsToFetch = [];
    links.forEach(link => {
        if (link.dataset.ptreOrion) {
            return;
        }
        const anomaly = getOrionLinkCoords(link);
        if (!anomaly) {
            return;
        }
        const coords = anomaly.galaxy + ':' + anomaly.system + ':' + anomaly.position;
        link.dataset.ptreOrion = coords;
        if (!ptreOrionInfos[coords] && !ptreOrionPendingCoords.has(coords)) {
            ptreOrionPendingCoords.add(coords);
            coordsToFetch.push(anomaly);
        }
    });
    // Cache keeps only the anomalies displayed on the tabs
    if (ptreOrionCurrentTab === 'missions' || ptreOrionCurrentTab === 'scanner') {
        setOrionCacheTab(ptreOrionCurrentTab, links.map(link => link.dataset.ptreOrion).filter(Boolean));
    }
    links.forEach(link => {
        const coords = link.dataset.ptreOrion;
        if (!coords || !ptreOrionInfos[coords] || link.dataset.ptreOrionButton) {
            return;
        }
        if (place(link, createOrionInfosButton(coords))) {
            link.dataset.ptreOrionButton = '1';
        }
    });
    if (coordsToFetch.length > 0) {
        consoleDebug("[ORION] Fetching infos for " + coordsToFetch.length + " anomalies");
        getOrionInfos(coordsToFetch, function (anomalies) {
            coordsToFetch.forEach(c => ptreOrionPendingCoords.delete(c.galaxy + ':' + c.system + ':' + c.position));
            Object.assign(ptreOrionInfos, anomalies);
            if (Object.keys(anomalies).length > 0) {
                saveOrionCache(anomalies);
            }
            // Tab may have been switched meanwhile: improve the displayed one
            improveOrionActiveTab();
        });
    }
}

// ----------------------------------------
// Local cache of PTRE anomalies infos (one GM key per universe: ptreOrionCache)
// Goal: no PTRE call when the player refreshes the page again and again (missions follow-up)
// {key, tabs: {missions: [coords], scanner: [coords]}, anomalies: {"g:s:p": {ts, html, summary}}}
// - only anomalies displayed on the missions / scanner tabs are kept (tabs: coords last displayed on each tab)
// - PTRE answer is computed per anomaly, so cached per coords: only missing coords are asked
// - entries expire after ptreOrionCacheDuration (ts: Unix TS), everything is reset when another request parameter changes (key)
// - Team Key is not in the key: the whole cache is deleted when the Team Key changes (setConfigs / importUniverseConfig)
// ----------------------------------------

// Request parameters changing the PTRE answer, except coords and Team Key
function getOrionCacheKey() {
    return [GM_info.script.version, currentPlayerID, getConfig('orionMilitaryTop'), getConfig('orionSystemRange')].join('|');
}

// Stored cache without expired entries (empty cache if missing or done with other parameters)
function readOrionCacheObject() {
    const key = getOrionCacheKey();
    const cache = GM_getValue(ptreOrionCache, null);
    if (!cache || typeof cache !== 'object' || !cache.anomalies) {
        return {key: key, tabs: {}, anomalies: {}};
    }
    if (cache.key !== key) {
        GM_deleteValue(ptreOrionCache);
        consoleDebug("[ORION] Cache reset: request parameters changed");
        return {key: key, tabs: {}, anomalies: {}};
    }
    const minTS = getCurrentUnixTS() - ptreOrionCacheDuration;
    const anomalies = {};
    Object.keys(cache.anomalies).forEach(coords => {
        if (cache.anomalies[coords] && cache.anomalies[coords].ts > minTS) {
            anomalies[coords] = cache.anomalies[coords];
        }
    });
    return {key: key, tabs: cache.tabs || {}, anomalies: anomalies};
}

// Not expired anomalies: {"g:s:p": {ts, html, summary}}
function readOrionCache() {
    return readOrionCacheObject().anomalies;
}

// Only anomalies still displayed on a tab are written
function writeOrionCache(cache) {
    const displayed = new Set(Object.values(cache.tabs).flat());
    const kept = Object.entries(cache.anomalies).filter(([coords]) => displayed.has(coords))
        .sort((a, b) => b[1].ts - a[1].ts).slice(0, ptreOrionCacheMaxEntries);
    cache.anomalies = Object.fromEntries(kept);
    GM_setValue(ptreOrionCache, cache);
}

// Coords displayed on a tab (missions / scanner): anomalies no longer displayed are removed (written only when changed)
function setOrionCacheTab(tab, coordsList) {
    const cache = readOrionCacheObject();
    const list = Array.from(new Set(coordsList)).sort();
    if (JSON.stringify(cache.tabs[tab] || []) === JSON.stringify(list)) {
        return;
    }
    cache.tabs[tab] = list;
    writeOrionCache(cache);
    consoleDebug("[ORION] Cache: " + tab + " tab displays " + list.length + " anomalies, " + Object.keys(cache.anomalies).length + " cached");
}

// Adds anomalies received from PTRE ({"g:s:p": {html, summary}}): stored cache is read just before writing (other tabs)
function saveOrionCache(anomalies) {
    const cache = readOrionCacheObject();
    const now = getCurrentUnixTS();
    Object.keys(anomalies).forEach(coords => {
        cache.anomalies[coords] = {ts: now, html: anomalies[coords].html, summary: anomalies[coords].summary};
    });
    writeOrionCache(cache);
}

// Planets changes seen in a galaxy (galaxy page): PTRE answer may change for its anomalies (Team galaxy data)
function clearOrionCacheGalaxy(galaxy) {
    const cache = GM_getValue(ptreOrionCache, null);
    if (!cache || typeof cache !== 'object' || !cache.anomalies) {
        return;
    }
    const removed = Object.keys(cache.anomalies).filter(coords => coords.split(':')[0] === String(galaxy));
    if (removed.length === 0) {
        return;
    }
    removed.forEach(coords => delete cache.anomalies[coords]);
    GM_setValue(ptreOrionCache, cache);
    consoleDebug("[ORION] Cache: " + removed.length + " anomalies of galaxy " + galaxy + " removed (galaxy changes)");
}

function createOrionInfosButton(coords) {
    const btn = document.createElement('img');
    btn.className = 'ptreOrionButton ptreIconAnim';
    // No title: hovering already displays the anomaly infos popup
    btn.setAttribute('aria-label', t('orion.button.label'));
    btn.src = imgPTREOK;
    btn.width = 16;
    btn.height = 16;
    bindOrionInfosPopUp(btn, coords, btn);
    return btn;
}

// Anomaly infos popup on an element: hover shows a preview, click pins it until closed
// anchor: icon animated while its popup is displayed
function bindOrionInfosPopUp(element, coords, anchor) {
    element.addEventListener('mouseenter', function () {
        if (!ptreOrionPopUpState || !ptreOrionPopUpState.pinned) {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, false);
        }
    });
    element.addEventListener('mouseleave', function () {
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor && !ptreOrionPopUpState.pinned) {
            ptreOrionPopUpState.cleanup();
        }
    });
    element.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        if (ptreOrionPopUpState && ptreOrionPopUpState.anchor === anchor) {
            ptreOrionPopUpState.pinned = true;
        } else {
            openPTREOrionPopUp(coords, ptreOrionInfos[coords].html, anchor, true);
        }
    });
}

// Danger badge of an anomaly (PTRE summary), always displayed: same hover / click as the PTRE button (anomaly infos popup)
// Added in container (before "before" if given), recreated only when its level changes (page observer)
function addOrionDangerBadge(coords, container, before) {
    const summary = coords && ptreOrionInfos[coords] ? ptreOrionInfos[coords].summary : null;
    if (!summary) {
        return;
    }
    // Military top player in the same system (position owner included), else within the systems range
    const level = (summary.owner_top || summary.system_top > 0) ? 'danger' : summary.range_top > 0 ? 'warning' : 'safe';
    const previous = container.querySelector(':scope > .ptreOrionDanger');
    if (previous && previous.dataset.ptreOrionKey === level) {
        return;
    }
    previous?.remove();
    const badge = document.createElement('span');
    badge.className = 'ptreOrionDanger';
    badge.dataset.ptreOrionKey = level;
    const icon = document.createElement('img');
    icon.src = imgPTREOK;
    icon.width = 12;
    icon.height = 12;
    const text = document.createElement('span');
    text.className = {danger: 'ptreError', warning: 'ptreWarning', safe: 'ptreSuccess'}[level];
    text.textContent = {danger: t('orion.danger.danger'), warning: t('orion.danger.warning'), safe: t('orion.danger.safe')}[level];
    badge.append(icon, text);
    bindOrionInfosPopUp(badge, coords, icon);
    container.insertBefore(badge, before);
}

// Info icon next to an Orion Helper badge (OGame tooltip: initPTRETooltips)
function createOrionDisableInfo() {
    const info = document.createElement('span');
    info.className = 'tooltip ptreToolbarTitle';
    info.title = t('orion.helper.disableInfo');
    info.innerHTML = '&#9432;';
    return info;
}

// Currently displayed Orion popup: {anchor, pinned, cleanup}
let ptreOrionPopUpState = null;

const ptreMsuRates = {metal: 1, crystal: 1.5, deuterium: 3};

// Parses a displayed number ("1.234.567", "1,234,567"), ranges ("1.454 – 7.633") are ignored
function parseOrionNumber(text) {
    const value = String(text || '').replace(/[≈\s]/g, '');
    if (!value || /[–-]/.test(value)) {
        return NaN;
    }
    const digits = value.replace(/\D/g, '');
    return digits ? parseInt(digits) : NaN;
}

// Lithium cost of a scanner result: exact value from the cell tooltip, else the abbreviated text ("23,663M" / "23.663M")
function getOrionLithiumCost(card) {
    const cell = Array.from(card.querySelectorAll('.scannerResultRow:not(.header) .cell')).find(c => c.querySelector('lithium-icon'));
    if (!cell) {
        return NaN;
    }
    const exact = parseOrionNumber(cell.getAttribute('data-tooltip-title'));
    if (!isNaN(exact)) {
        return exact;
    }
    const match = cell.textContent.match(/(\d[\d.,]*)\s*M/i);
    if (!match) {
        return NaN;
    }
    // Abbreviated value: last separator is the decimal one, whatever the language
    const parts = match[1].split(/[.,]/);
    const decimals = parts.length > 1 ? parts.pop() : '0';
    return parseFloat(parts.join('') + '.' + decimals) * 1e6;
}

// Rewards of a scanner result: resources MSU (3:2:1), Lithium and Premium item rewards
// Random ships are only reported (amount text as displayed): their type is unknown, they are not counted in MSU
function getOrionRewards(card) {
    const rewards = {msu: 0, lithium: 0, hasLithium: false, hasPremium: false, randomShips: ''};
    card.querySelectorAll('.rewardLine').forEach(line => {
        const amount = parseOrionNumber(line.querySelector('.rewardAmount')?.textContent);
        if (line.querySelector('shopitem-icon.mysteryItem')) {
            rewards.hasPremium = true;
        } else if (line.querySelector('technology-icon.randomShips')) {
            rewards.randomShips = (line.querySelector('.rewardAmount')?.textContent || '?').replace(/\s+/g, ' ').trim();
        } else if (line.querySelector('lithium-icon, resource-icon.lithium')) {
            rewards.hasLithium = true;
            rewards.lithium += isNaN(amount) ? 0 : amount;
        } else {
            const icon = line.querySelector('resource-icon');
            const resource = icon && Object.keys(ptreMsuRates).find(res => icon.classList.contains(res));
            if (resource && !isNaN(amount)) {
                rewards.msu += amount * ptreMsuRates[resource];
            }
        }
    });
    return rewards;
}

// Scanner results: MSU per Lithium badge, Lithium / Premium item missions highlighted (Orion Helper feature)
function improveOrionScannerResults() {
    const target = getConfig('orionMsuTarget');
    if (!getConfig('enableOrionHelper')) {
        // Disabled: remove what may have been displayed before the setting change
        document.querySelectorAll('.ptreOrionBox').forEach(box => box.remove());
        document.querySelectorAll('.ptreOrionHighlight').forEach(card => card.classList.remove('ptreOrionHighlight'));
        document.querySelectorAll('.ptreOrionTitle').forEach(title => title.classList.remove('ptreOrionTitle'));
        return;
    }
    const prod = getAccountData('lithiumHourlyProd');
    let boxAdded = false;
    document.querySelectorAll('.scannerResultCard').forEach(card => {
        const title = card.querySelector('.scannerResultTitle');
        if (!title) {
            return;
        }
        const cost = getOrionLithiumCost(card);
        const rewards = getOrionRewards(card);
        const ratio = cost > 0 && rewards.msu > 0 ? rewards.msu / cost : NaN;
        // Lithium cost in hours of account production (saved by the Lithium production tab)
        const hours = cost > 0 && prod > 0 ? Math.round(cost / prod) : NaN;
        // Values used by the scanner sort (attributes are not watched by the page observer)
        card.dataset.ptreOrionRatio = isNaN(ratio) ? '' : String(ratio);
        card.dataset.ptreOrionMsuValue = String(rewards.msu);
        // Nothing changed: no DOM update (would trigger the page observer again)
        const key = [ratio, hours, rewards.lithium, rewards.hasLithium, rewards.hasPremium, rewards.randomShips, target].join('|');
        const previousBox = title.querySelector('.ptreOrionBox');
        if (previousBox && card.dataset.ptreOrionMsu === key) {
            return;
        }
        card.dataset.ptreOrionMsu = key;
        previousBox?.remove();
        card.classList.toggle('ptreOrionHighlight', rewards.hasLithium || rewards.hasPremium);

        const box = document.createElement('span');
        box.className = 'ptreOrionBox';
        // Framed badge with PTRE logo (OGame tooltip: initPTRETooltips)
        const addBadge = (text, colorClass, tooltip) => {
            const badge = document.createElement('span');
            badge.className = 'tooltip ptreOrionBadge ' + colorClass;
            badge.textContent = text;
            const logo = document.createElement('img');
            logo.src = imgPTREOK;
            logo.width = 12;
            logo.height = 12;
            badge.prepend(logo);
            badge.title = tooltip;
            box.appendChild(badge);
        };
        if (rewards.hasPremium) {
            addBadge(t('orion.badge.premium'), 'ptreWarning', t('orion.badge.premiumTooltip'));
        }
        if (rewards.hasLithium) {
            addBadge(t('orion.badge.lithium'), 'ptreWarning', t('orion.badge.lithiumTooltip')
                + (rewards.lithium ? '<br>' + t('orion.badge.lithiumReward', {amount: rewards.lithium.toLocaleString()}) : ''));
        }
        if (rewards.randomShips) {
            addBadge(t('orion.badge.randomShips'), 'ptreWarning', t('orion.badge.randomShipsTooltip', {ships: escapeHTML(rewards.randomShips)}));
        }
        if (!isNaN(ratio)) {
            const costText = Math.round(cost).toLocaleString();
            addBadge(isNaN(hours) ? t('orion.badge.msuLi', {ratio: ratio.toFixed(2)}) : t('orion.badge.msuLiHours', {ratio: ratio.toFixed(2), hours: hours}),
                ratio >= target ? 'ptreSuccess' : ratio >= target * 0.75 ? 'ptreWarning' : 'ptreError',
                t('orion.msu.msu', {msu: Math.round(rewards.msu).toLocaleString()})
                + '<br>' + (isNaN(hours) ? t('orion.msu.cost', {cost: costText}) : t('orion.msu.costHours', {cost: costText, hours: hours, prod: prod.toLocaleString()}))
                + (rewards.lithium ? '<br>' + t('orion.badge.lithiumReward', {amount: rewards.lithium.toLocaleString()}) : '')
                + (rewards.randomShips ? '<br>' + t('orion.msu.randomShips') : '')
                + '<br>' + t('orion.msu.target', {target: target}));
        }
        if (box.childElementCount > 0) {
            box.appendChild(createOrionDisableInfo());
        }
        title.classList.add('ptreOrionTitle');
        title.appendChild(box);
        boxAdded = true;
    });
    if (boxAdded) {
        initPTRETooltips('.ptreOrionBox');
    }
}

// Scanner sort options (Orion Helper feature), saved in config: also in EasyPTRE settings
const ptreOrionSortOptions = [
    {name: 'orionSortMsuLi', labelKey: 'orion.sort.msuLi'},
    {name: 'orionSortMsu', labelKey: 'orion.sort.msu'},
    {name: 'orionDeliveryFirst', labelKey: 'orion.sort.deliveryFirst'},
];

// Settings to save for a sort option: both sorts are exclusive, enabling one disables the other
function getOrionSortSettings(name, value) {
    const settings = {[name]: value};
    if (value && name === 'orionSortMsuLi') {
        settings.orionSortMsu = false;
    } else if (value && name === 'orionSortMsu') {
        settings.orionSortMsuLi = false;
    }
    return settings;
}

// Sort bar under the "Scanned anomalies" title: changes are applied at once on the displayed results
function addOrionScannerSortBar() {
    let bar = document.getElementById('ptreOrionScannerBar');
    if (!getConfig('enableOrionHelper')) {
        bar?.remove();
        return;
    }
    const title = document.getElementById('scannerResultTitle');
    if (!title) {
        return;
    }
    if (!bar) {
        bar = document.createElement('div');
        bar.id = 'ptreOrionScannerBar';
        bar.className = 'ptreOrionScannerBar';
        const logo = document.createElement('img');
        logo.src = imgPTREOK;
        logo.width = 14;
        logo.height = 14;
        bar.appendChild(logo);
        ptreOrionSortOptions.forEach(option => {
            const label = document.createElement('label');
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.ptreOrionSort = option.name;
            input.addEventListener('change', () => {
                setConfigs(getOrionSortSettings(option.name, input.checked));
                updateOrionScannerSortBar();
                sortOrionScannerResults();
            });
            label.append(input, t(option.labelKey));
            bar.appendChild(label);
        });
        bar.appendChild(createOrionDisableInfo());
        title.insertAdjacentElement('afterend', bar);
        initPTRETooltips('#ptreOrionScannerBar');
    }
    updateOrionScannerSortBar();
}

function updateOrionScannerSortBar() {
    document.querySelectorAll('#ptreOrionScannerBar input[data-ptre-orion-sort]').forEach(input => {
        input.checked = getConfig(input.dataset.ptreOrionSort);
    });
}

// Sorts the scanner results (DOM order only): delivery missions first, then MSU/Li or MSU (highest first)
// Game order is kept in data-ptre-orion-index to restore it when sort options are disabled
// Cards are moved only if the order changes: the page observer is triggered once, the next call changes nothing
// Orion Helper disabled: order never touched (another tool, like OGLight, may sort the results)
function sortOrionScannerResults() {
    const holder = document.getElementById('scannerResultHolder');
    if (!holder || !getConfig('enableOrionHelper')) {
        return;
    }
    const cards = Array.from(holder.querySelectorAll(':scope > .scannerResultCard'));
    let nextIndex = cards.reduce((max, card) => card.dataset.ptreOrionIndex !== undefined ? Math.max(max, Number(card.dataset.ptreOrionIndex) + 1) : max, 0);
    cards.forEach(card => {
        if (card.dataset.ptreOrionIndex === undefined) {
            card.dataset.ptreOrionIndex = nextIndex++;
        }
    });
    const byRatio = getConfig('orionSortMsuLi');
    const byMsu = getConfig('orionSortMsu');
    const deliveryFirst = getConfig('orionDeliveryFirst');
    // Mission type from its class (language independent)
    const isDelivery = card => card.querySelector('.scannerResultRow:not(.header) .scannerResultTypeIcon.delivery') !== null;
    const sortValue = card => {
        const value = parseFloat(byRatio ? card.dataset.ptreOrionRatio : card.dataset.ptreOrionMsuValue);
        return isNaN(value) ? -1 : value;
    };
    const sorted = cards.slice().sort((a, b) => {
        if (deliveryFirst && isDelivery(a) !== isDelivery(b)) {
            return isDelivery(a) ? -1 : 1;
        }
        if ((byRatio || byMsu) && sortValue(a) !== sortValue(b)) {
            return sortValue(b) - sortValue(a);
        }
        return Number(a.dataset.ptreOrionIndex) - Number(b.dataset.ptreOrionIndex);
    });
    if (sorted.every((card, i) => card === cards[i])) {
        return;
    }
    sorted.forEach(card => holder.appendChild(card));
    consoleDebug("[ORION] Scanner results sorted (MSU/Li: " + byRatio + " | MSU: " + byMsu + " | Delivery first: " + deliveryFirst + ")");
}

// Displays the Orion popup (top right corner), the anchor button is animated to show which anomaly it is about
function openPTREOrionPopUp(coords, html, anchor, pinned) {
    consoleDebug("[ORION] " + (pinned ? "Click" : "Hover") + " on anomaly " + coords);
    closePTREMenu();
    if (ptreOrionPopUpState) {
        ptreOrionPopUpState.cleanup();
    }

    const panel = document.createElement('div');
    panel.id = 'ptreOrionPopUp';
    panel.className = 'ptrePopup';
    // Anomaly content is HTML from PTRE, displayed as-is
    panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">' + t('orion.popup.title') + '</span>'
        + '<div id="btnCloseOrionPopUp" class="button btn_blue ptreHeaderBtn" title="' + t('orion.popup.close') + '">&#10005; ' + t('orion.popup.close') + '</div></div>'
        + '<div class="ptrePopupBody">' + ptreSection(t('orion.popup.anomaly', {coords: coords}), html) + '</div>'
        + '<div class="ptrePopupFooter ptreSmall">' + t('orion.popup.footer') + '</div>';
    document.body.appendChild(panel);
    anchor.classList.add('ptreIconActive');

    const cleanupOrionBox = () => {
        panel.remove();
        anchor.classList.remove('ptreIconActive');
        document.removeEventListener('click', clickHandler);
        ptreOrionPopUpState = null;
    };
    const clickHandler = (event) => {
        if (!panel.contains(event.target) && event.target !== anchor) {
            cleanupOrionBox();
        }
    };
    document.addEventListener('click', clickHandler);
    document.getElementById('btnCloseOrionPopUp').addEventListener('click', cleanupOrionBox);
    ptreOrionPopUpState = {anchor: anchor, pinned: pinned, cleanup: cleanupOrionBox};
}

// ----------------------------------------
// Orion anomalies seen in the galaxy, sent to PTRE (api_anomalies_import.php)
// - galaxy page: anomalies of the displayed system, only when they changed since the last push (new, gone, became ours)
// - missions tab: ids of our own anomalies, kept locally only (never sent): galaxy pushes flag them "own" (no Discord notification)
// ----------------------------------------

// Anomaly of a galaxy row: {id, pos, pvp, level, stars, name, despawn_in} or null
// Classes and numbers only (language independent), except the name displayed by the game
function parseGalaxyAnomaly(row, pos) {
    const anomalyDiv = row.querySelector('.cellAnomaly .microanomaly[data-anomaly-id]');
    if (!anomalyDiv) {
        return null;
    }
    const id = Number(anomalyDiv.dataset.anomalyId);
    const level = parseInt((row.querySelector('.cellAnomaly .anomalyLevel')?.textContent || '').replace(/\D/g, ''), 10);
    if (!(id > 0) || !(level >= 0)) {
        return null;
    }
    // Tooltip content may be moved out of the row by the game: found by its id
    const tooltip = document.getElementById(anomalyDiv.getAttribute('rel')) || anomalyDiv;
    return {
        id: id,
        pos: pos,
        pvp: anomalyDiv.classList.contains('anomalyPvp') ? 1 : 0,
        level: level,
        stars: ((tooltip.querySelector('.anomalyStars')?.textContent || '').match(/★/g) || []).length,
        name: (tooltip.querySelector('.spaceObjectName')?.textContent || '').trim().slice(0, 50),
        despawn_in: parseAnomalyDespawn(tooltip.querySelector('.anomalyDespawn')?.textContent || ''),
    };
}

// "Disappears in: 1h:54m:02s" (translated label and units): numbers read from the right (s, m, h, d)
// Returns seconds, -1 if unknown
function parseAnomalyDespawn(text) {
    const numbers = (text.match(/\d+/g) || []).map(Number).reverse();
    const units = [1, 60, 60*60, 24*60*60];
    if (numbers.length === 0 || numbers.length > units.length) {
        return -1;
    }
    const seconds = numbers.reduce((total, value, index) => total + value * units[index], 0);
    return seconds > 0 ? seconds : -1;
}

// Anomalies already sent to PTRE, by system: {"g:s": {"<anomaly id>": {end: IG TS of its end, own: 0|1}}} (expired ones removed)
function readAnomaliesSeen(currentTime) {
    const stored = GM_getValue(ptreAnomaliesSeen, {});
    const seen = {};
    Object.keys(stored).forEach(systemKey => {
        const ids = Object.keys(stored[systemKey] || {}).filter(id => stored[systemKey][id]?.end > currentTime);
        if (ids.length > 0) {
            seen[systemKey] = Object.fromEntries(ids.map(id => [id, stored[systemKey][id]]));
        }
    });
    return seen;
}

// Stored cache is read just before writing (other tabs)
function writeAnomaliesSeen(systemKey, entries, currentTime) {
    const seen = readAnomaliesSeen(currentTime);
    if (Object.keys(entries).length > 0) {
        seen[systemKey] = entries;
    } else {
        delete seen[systemKey];
    }
    if (Object.keys(seen).length > 0) {
        GM_setValue(ptreAnomaliesSeen, seen);
    } else {
        GM_deleteValue(ptreAnomaliesSeen);
    }
}

function processGalaxyAnomalies(galaxy, system, anomalies) {
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        return;
    }
    const systemKey = Number(galaxy) + ':' + Number(system);
    const currentTime = getIGCurrentTS();
    const previous = readAnomaliesSeen(currentTime)[systemKey] || {};
    const ownIds = getAccountData('ownAnomalyIds');
    const list = anomalies.map(anomaly => Object.assign({}, anomaly, {own: ownIds.includes(anomaly.id) ? 1 : 0}));
    const currentIds = list.map(anomaly => String(anomaly.id));
    const newIds = currentIds.filter(id => !(id in previous));
    const goneIds = Object.keys(previous).filter(id => !currentIds.includes(id));
    // Sent before we knew it was ours (missions tab displayed later)
    const becameOwnIds = list.filter(anomaly => anomaly.own === 1 && previous[anomaly.id] && previous[anomaly.id].own !== 1).map(anomaly => anomaly.id);
    if (newIds.length === 0 && goneIds.length === 0 && becameOwnIds.length === 0) {
        return;
    }
    consoleDebug("[ANOMALIES] [" + systemKey + "] " + list.length + " anomalies (new: " + newIds.length + ", gone: " + goneIds.length + ", became own: " + becameOwnIds.length + "): sending to PTRE");

    ptreRequest(urlPTREPushAnomalies, {body: {teamkey: teamKey, player_id: Number(currentPlayerID), systems: {[systemKey]: list}}})
        .then(function(reponseDecode) {
            if (reponseDecode.code == 1) {
                console.log("[EasyPTRE] [ANOMALIES] [FROM PTRE] " + reponseDecode.message);
                // Not sent again before their end (or a change in the system)
                const entries = {};
                list.forEach(anomaly => {
                    entries[anomaly.id] = {end: currentTime + (anomaly.despawn_in > 0 ? anomaly.despawn_in : ptreAnomalySeenDefaultDuration), own: anomaly.own};
                });
                writeAnomaliesSeen(systemKey, entries, currentTime);
            } else {
                addToLogs('[ANOMALIES PUSH] ' + reponseDecode.message);
            }
        })
        .catch(function() {
            // Already logged by ptreRequest, sent again on next display of the system
        });
}

// Missions tab: anomaly ids of our missions, kept locally only (scanner results are not real anomalies until investigated)
// Read by processGalaxyAnomalies() to flag our anomalies seen in the galaxy
function saveOwnOrionAnomalies() {
    const ids = [...new Set(Array.from(document.querySelectorAll('.anomalyMission[data-space-object-id]'), mission => Number(mission.dataset.spaceObjectId)).filter(id => id > 0))]
        .slice(0, ptreOwnAnomaliesMax);
    const stored = getAccountData('ownAnomalyIds');
    if (ids.length !== stored.length || ids.some(id => !stored.includes(id))) {
        setAccountData({ownAnomalyIds: ids});
        consoleDebug("[ANOMALIES] Own anomalies (missions tab): " + ids.length);
    }
}
