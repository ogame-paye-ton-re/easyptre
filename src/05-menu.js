// ****************************************
// MENUS
// ****************************************

// Main panel navigation: [navKey, icon, label, function] (null = separator)
// Debug views (Galaxy, Logs, TM Keys) stay in English
function getMainPanelNavItems() {
    const items = [
        ['Overview', '&#127760;', t('nav.overview'), displayOverview],
        ['Settings', '&#9881;', t('nav.settings'), displaySettings],
        null,
        ['GalaxyEvents', '&#128225;', t('nav.galaxyEvents'), getGEEInfosFromGala],
        ['FightEvents', '&#9876;', t('nav.fightEvents'), getFightEventsFromXPD],
        ['FriendsPhalanx', '&#128101;', t('nav.friendsPhalanx'), getPhalanxInfosFromGala],
        ['Data', '&#9733;', t('nav.sharedData'), displaySharedData],
        ['PTRETargets', '&#9992;', t('nav.ptreTargets'), displayPTRETargetsList],
    ];
    if (isAGREnabled()) {
        items.push(['AGRTargets', '&#9992;', t('nav.agrTargets'), displayAGRTargetsList]);
    }
    items.push(
        ['SharedNotes', '&#128221;', t('nav.sharedNotes'), displayAllSharedNotes],
        null,
        ['Help', '&#10067;', t('nav.help'), displayHelp],
        ['ToolsCompatibility', '&#129513;', t('nav.toolsCompat'), displayToolsCompatibility],
        ['Changelog', '&#128221;', t('nav.changelog'), displayChangelog],
        null,
        ['Galaxy', '&#128506;', 'Galaxy', displayGalaxyTracking],
        ['Updates', '&#128640;', t('nav.updates'), displayUpdateBox],
        ['Logs', '&#128220;', 'Logs', displayLogs],
        ['TMKeys', '&#128273;', 'TM Keys', displayTamperMonkeyKeys]
    );
    return items;
}

// Creates the unified main box on first call, then only updates title and active nav.
// navKey: see getMainPanelNavItems() (or null)
function setupMainBox(title, navKey) {
    if (!document.getElementById('ptreMainWrapper')) {
        const navItems = getMainPanelNavItems();

        var html = '<div id="ptreMainBox">';
        html += '<div id="ptreMainHeader">';
        html += '<div id="ptreMainHeaderTop" title="' + t('menu.header.dragTitle') + '">';
        html += '<span id="ptreMainTitle"></span>';
        html += '<div id="ptreMainHeaderButtons">';
        html += '<div id="ptreMainPrevious" class="button btn_blue ptreHeaderBtn" title="' + t('menu.header.previousTitle') + '" style="display:none;">&#8592;<span class="ptreHeaderBtnLabel"> ' + t('menu.header.previous') + '</span></div>';
        html += '<div id="ptreMainRefresh" class="button btn_blue ptreHeaderBtn" title="' + t('menu.header.refreshTitle') + '">&#8635;<span class="ptreHeaderBtnLabel"> ' + t('menu.header.refresh') + '</span></div>';
        html += '<div id="ptreMainClose" class="button btn_blue ptreHeaderBtn" title="' + t('menu.header.closeTitle') + '">&#10005;<span class="ptreHeaderBtnLabel"> ' + t('menu.header.close') + '</span></div>';
        html += '</div>';
        html += '</div>';
        html += '</div>';
        html += '<div id="ptreMainBody">';
        html += '<div id="ptreMainContent"></div>';
        html += '<div id="ptreMainNav">';
        navItems.forEach(function(item) {
            if (item === null) {
                html += '<div class="ptreNavSeparator"></div>';
            } else {
                html += '<div id="ptreNav' + item[0] + '" class="button btn_blue ptreNavBtn" title="' + item[2] + '"><span class="ptreNavIcon">' + item[1] + '</span><span class="ptreNavLabel"> ' + item[2] + '</span></div>';
            }
        });
        html += '</div></div>';
        html += '<div id="ptreMainFooter">';
        html += '<div id="ptreMainFooterLeft"><a href="https://ptre.chez.gg/" target="_blank">' + t('menu.footer.website') + '</a>&nbsp;|&nbsp;<a href="https://discord.gg/WsJGC9G" target="_blank">Discord</a>&nbsp;|&nbsp;<a href="https://ko-fi.com/ptreforogame" target="_blank">' + t('menu.footer.donate') + '</a></div>';
        html += '<div id="ptreMainFooterRight"><span class="ptreBold">EasyPTRE v' + GM_info.script.version + '</span></div>';
        html += '</div>';
        html += '<div id="ptreMainFooterMsg"><span id="ptreUpdateVersionMessage"></span></div>';
        html += '</div>';
        var wrapper = document.createElement('div');
        wrapper.id = 'ptreMainWrapper';
        wrapper.innerHTML = html;
        document.body.appendChild(wrapper);
        // New main box: no previous view
        ptreDisplayedView = null;
        ptrePreviousView = null;
        applyMainPanelPosition(GM_getValue(ptreMainPanelPosition, null));
        setupMainPanelDrag(wrapper);
        document.addEventListener('keydown', onMainPanelKeyDown);

        document.getElementById('ptreMainClose').addEventListener('click', function() {
            closePTREMenu();
        });
        document.getElementById('ptreMainRefresh').addEventListener('click', function() {
            if (ptreCurrentView) {
                document.getElementById('ptreMainContent').innerHTML = '';
                setTimeout(() => {
                    ptreKeepViewHistory = true;
                    ptreCurrentView();
                }, 100);
            }
        });
        document.getElementById('ptreMainPrevious').addEventListener('click', function() {
            if (ptrePreviousView) {
                ptrePreviousView();
            }
        });
        navItems.forEach(function(item) {
            if (item !== null) {
                document.getElementById('ptreNav' + item[0]).addEventListener('click', function() { item[3](); });
            }
        });
    }
    document.getElementById('ptreMainTitle').textContent = title;
    // Previous view: the displayed view, if we are switching to another one (not on refresh)
    if (!ptreKeepViewHistory && ptreDisplayedView && ptreCurrentView !== ptreDisplayedView) {
        ptrePreviousView = ptreDisplayedView;
    }
    ptreKeepViewHistory = false;
    ptreDisplayedView = ptreCurrentView;
    document.getElementById('ptreMainPrevious').style.display = ptrePreviousView ? '' : 'none';
    var badge = document.getElementById('ptreTopRightMenuButton');
    if (badge) { badge.style.display = 'none'; }
    document.querySelectorAll('.ptreNavBtn').forEach(function(b) { b.classList.remove('ptreNavActive'); });
    if (navKey) {
        var activeBtn = document.getElementById('ptreNav' + navKey);
        if (activeBtn) { activeBtn.classList.add('ptreNavActive'); }
    }
    document.getElementById('ptreMainContent').innerHTML = ptreLoading();
}

// Moves the main panel to a saved position (kept inside the window), or to the default top right position
function applyMainPanelPosition(position) {
    const wrapper = document.getElementById('ptreMainWrapper');
    if (!wrapper) {
        return;
    }
    if (!position) {
        wrapper.style.left = '';
        wrapper.style.top = '';
        wrapper.style.right = '';
        return;
    }
    const maxLeft = Math.max(0, window.innerWidth - wrapper.offsetWidth);
    const maxTop = Math.max(0, window.innerHeight - 40);
    wrapper.style.left = Math.min(Math.max(0, position.left), maxLeft) + 'px';
    wrapper.style.top = Math.min(Math.max(0, position.top), maxTop) + 'px';
    wrapper.style.right = 'auto';
}

// Drag the main panel by its header (position is saved for every universe)
function setupMainPanelDrag(wrapper) {
    const handle = document.getElementById('ptreMainHeaderTop');
    handle.addEventListener('mousedown', function(event) {
        if (event.button !== 0 || event.target.closest('#ptreMainHeaderButtons')) {
            return;
        }
        event.preventDefault();
        const rect = wrapper.getBoundingClientRect();
        const offsetX = event.clientX - rect.left;
        const offsetY = event.clientY - rect.top;
        wrapper.classList.add('ptreDragging');
        let moved = false;
        const onMove = function(moveEvent) {
            moved = true;
            applyMainPanelPosition({left: moveEvent.clientX - offsetX, top: moveEvent.clientY - offsetY});
        };
        const onUp = function() {
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
            wrapper.classList.remove('ptreDragging');
            // A simple click (no move) must not save the default position as 0,0
            if (!moved) {
                return;
            }
            GM_setValue(ptreMainPanelPosition, {left: parseInt(wrapper.style.left, 10) || 0, top: parseInt(wrapper.style.top, 10) || 0});
        };
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
    });
    handle.addEventListener('dblclick', function(event) {
        if (event.target.closest('#ptreMainHeaderButtons')) {
            return;
        }
        GM_deleteValue(ptreMainPanelPosition);
        applyMainPanelPosition(null);
    });
}

// Escape closes the main panel (except while typing in a field)
function onMainPanelKeyDown(event) {
    if (event.key !== 'Escape' || event.target.closest('input, textarea, select')) {
        return;
    }
    closePTREMenu();
}

// Displays PTRE settings
function displaySettings() {
    const currentTime = getIGCurrentTS();
    ptreCurrentView = displaySettings;
    setupMainBox(t('settings.title'), 'Settings');

    var ptreStoredTK = getConfig('teamKey');

    // Check if AGR is enabled
    var isAGROn = false;
    if (isAGREnabled()) {
        isAGROn = true;
    }

    // Get every settings
    var improveAGRTableOn = getConfig('improveAGRSpyTable');
    var buddiesOn = getConfig('addBuddiesToFriendsAndPhalanx');
    var galaxyPopupOn = getConfig('enableGalaxyPopup');
    var MinerModeOn = getConfig('enableMinerMode');
    var orionHelperOn = getConfig('enableOrionHelper');

    // Every input with data-config="<config field>" is saved automatically when changed (see saveSettingFromInput)
    // Settings labels are translated (config.<name>), ptreConfigSchema labels stay in English (debug views)
    const configLabel = name => t('settings.label', {label: t('config.' + name)});
    const configRange = name => getConfigField(name).min + '-' + getConfigField(name).max;
    const configNumberInput = (name, extra = '') => '<input data-config="' + name + '" type="number" min="' + getConfigField(name).min + '" max="' + getConfigField(name).max
        + '" style="width:60px;" value="' + getConfig(name) + '"' + extra + ' />';
    const checkbox = (name, extra = '') => '<input data-config="' + name + '" type="checkbox"' + (getConfig(name) ? ' checked' : '') + extra + ' />';
    const small = (text, className = '') => '<span class="ptreSmall' + (className ? ' ' + className : '') + '">' + text + '</span>';

    // Language (per browser, not a per-universe config: no data-config)
    const languageSetting = getPTRELanguageSetting();
    const languageOption = (value, label) => '<option value="' + value + '"' + (value === languageSetting ? ' selected' : '') + '>' + label + '</option>';
    const languageRows = [
        {label: t('settings.language.label'), description: t('settings.language.desc'),
            value: '<select id="ptreLanguageSelect">' + languageOption('auto', t('settings.language.auto', {language: ptreI18nData[getAutoPTRELanguage()]['language.name']}))
                + Object.keys(ptreI18nData).map(code => languageOption(code, ptreI18nData[code]['language.name'])).join('') + '</select>'},
    ];

    // Team
    const teamRows = [
        {label: configLabel('teamKey'), description: '<span id="ptreTKDescription">' + getTeamKeyDescription(ptreStoredTK) + '</span>', value: '<input style="width:160px;" type="password" id="ptreTK">'},
    ];

    // Features
    const featureRows = [];
    if (isAGROn) {
        featureRows.push({label: configLabel('improveAGRSpyTable'), description: !improveAGRTableOn ? small(t('settings.recommendedOn'), 'ptreWarning') : '',
            value: checkbox('improveAGRSpyTable')});
    }
    featureRows.push({label: configLabel('addBuddiesToFriendsAndPhalanx'),
        description: t('settings.features.buddiesDesc', {url: '/game/index.php?page=ingame&component=buddies', date: getLastUpdateLabel(getConfig('buddiesListLastRefresh'))})
            + (!buddiesOn ? '<br>' + small(t('settings.recommendedOn'), 'ptreWarning') : ''),
        value: checkbox('addBuddiesToFriendsAndPhalanx')});
    featureRows.push({label: configLabel('enableGalaxyPopup'),
        description: t('settings.features.galaxyPopupDesc')
            + (!galaxyPopupOn ? '<br>' + small(t('settings.recommendedOn'), 'ptreWarning') : '')
            + (MinerModeOn ? '<br>' + small(t('settings.features.galaxyPopupMinerMode'), 'ptreWarning') : ''),
        value: checkbox('enableGalaxyPopup', MinerModeOn ? ' disabled' : '')});
    featureRows.push({label: configLabel('toggleEventsOverview'), description: t('settings.features.toggleEventsDesc'),
        value: checkbox('toggleEventsOverview')});
    featureRows.push({label: configLabel('enableSimulatorHelper'), description: t('settings.features.simulatorHelperDesc'),
        value: checkbox('enableSimulatorHelper')});

    // Orion
    const orionRows = [
        {label: configLabel('orionMilitaryTop'), description: t('settings.orion.militaryTopDesc', {range: configRange('orionMilitaryTop')}),
            value: configNumberInput('orionMilitaryTop')},
        {label: configLabel('orionSystemRange'), description: t('settings.orion.systemRangeDesc', {range: configRange('orionSystemRange')}),
            value: configNumberInput('orionSystemRange')},
        {label: configLabel('enableOrionHelper'), description: t('settings.orion.helperDesc'),
            value: checkbox('enableOrionHelper')},
        {label: configLabel('orionMsuTarget'), description: t('settings.orion.msuTargetDesc', {range: configRange('orionMsuTarget'), above: small(t('settings.orion.msuAbove'), 'ptreSuccess'),
                near: small(t('settings.orion.msuNear'), 'ptreWarning'), below: small(t('settings.orion.msuBelow'), 'ptreError')})
            + (!orionHelperOn ? '<br>' + small(t('settings.orion.msuNeedsHelper'), 'ptreWarning') : ''),
            value: configNumberInput('orionMsuTarget', orionHelperOn ? '' : ' disabled')},
    ];

    // Advanced
    const advancedRows = [
        {label: configLabel('enableBetaMode'), description: small(t('settings.advanced.betaDesc'), 'ptreSuccess'),
            value: checkbox('enableBetaMode')},
        {label: configLabel('enableConsoleDebug'), description: t('settings.advanced.debugDesc'),
            value: checkbox('enableConsoleDebug')},
        {label: configLabel('enableMinerMode'),
            description: t('settings.advanced.minerModeDesc')
                + (MinerModeOn ? '<br>' + small(t('settings.recommendedOff'), 'ptreWarning') : ''),
            value: checkbox('enableMinerMode')},
    ];

    var divPTRE = ptreSection(t('settings.language.title'), ptreInfoTable(languageRows));
    divPTRE += ptreSection(t('settings.team.title'), ptreInfoTable(teamRows), small(t('settings.autoSave')));
    divPTRE += ptreSection(t('settings.features.title'), ptreInfoTable(featureRows));
    divPTRE += ptreSection(t('settings.orion.title'), ptreInfoTable(orionRows));
    divPTRE += ptreSection(t('settings.advanced.title'), ptreInfoTable(advancedRows));

    document.getElementById('ptreMainContent').innerHTML = divPTRE;

    // Language: the main panel is rebuilt to translate its navigation (page elements are translated on next page load)
    document.getElementById('ptreLanguageSelect').addEventListener('change', function() {
        setPTRELanguageSetting(this.value);
        closePTREMenu();
        displaySettings();
    });

    // Team Key field: value set as text (not as HTML), displayed in clear on click
    const tkInput = document.getElementById('ptreTK');
    tkInput.value = ptreStoredTK;
    tkInput.addEventListener('click', function() {
        tkInput.type = 'text';
    });

    // Auto save: Team Key and every data-config input
    tkInput.addEventListener('change', function() {
        saveTeamKeyFromInput(tkInput);
    });
    document.querySelectorAll('#ptreMainContent [data-config]').forEach(function(input) {
        input.addEventListener('change', function() {
            saveSettingFromInput(input);
        });
    });
}

// Displays overview (team data, targets, galaxy, lifeforms)
function displayOverview() {
    const currentTime = getIGCurrentTS();
    const currentUnixTS = getCurrentUnixTS();
    ptreCurrentView = displayOverview;
    setupMainBox(t('overview.title'), 'Overview');

    // Shared data
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');
    var phalanxCountTotal = 0;
    var dnpCount = 0;
    var hotCount = 0;
    var oglOrOgiEnabled = false;
    var toolComment = "";

    if (isAGREnabled()) {
        toolComment+= "AGR ";
    }
    if (isOGLEnabled()) {
        oglOrOgiEnabled = true;
        toolComment+= "OGLight ";
    }
    if (isOGIEnabled()) {
        oglOrOgiEnabled = true;
        toolComment+= "Infinity ";
    }

    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
        dataList.forEach(function(elem) {
            if (elem.type == "phalanx") {
                // Count total Phalanx
                phalanxCountTotal++;
            }
        });
    }
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    const galaEventsCount = galaEventsList.length;
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    Object.values(highlightedPlayersList).forEach(function(elem) {
        if (elem.status == "hot") {
            hotCount++;
        } else if (elem.status == "dnp") {
            dnpCount++;
        }
    });
    const count = value => '<span class="ptreSuccess">' + value + '</span>';
    const teamRows = [
        {label: t('overview.team.name'), description: t('overview.team.nameDesc', {url: 'https://ptre.chez.gg/'}), value: '<span id="ptreTeamNameField" class="ptreSuccess">' + escapeHTML(getConfig('teamName') || '???') + '</span>'},
        {label: t('overview.team.phalanx'), description: t('overview.team.phalanxDesc', {date: '<span id="ptreEmpireMoonLastRefreshField">' + getLastUpdateLabel(getConfig('empireMoonLastRefresh')) + '</span>'}), value: count(phalanxCountTotal)},
        {label: t('overview.team.hot'), description: t('overview.team.hotDesc'), value: count(hotCount)},
        {label: t('overview.team.galaxyEvents'), description: t('overview.team.galaxyEventsDesc'), value: count(galaEventsCount)},
        {label: t('overview.team.dnp'), description: t('overview.team.dnpDesc'), value: count(dnpCount)},
    ];
    const syncRows = [
        {label: t('overview.sync.global'), description: t('overview.sync.globalDesc'),
            value: '<span id="ptreLastGlobalSyncField">' + getLastUpdateLabel(getConfig('lastGlobalSync')) + '</span>'},
        {label: t('overview.sync.teamData'), description: t('overview.sync.teamDataDesc'),
            value: '<span id="ptreLastTeamDataSyncField">' + getLastUpdateLabel(getConfig('lastTeamDataSync')) + '</span>'},
        {label: t('overview.sync.lifeforms'), description: t('overview.sync.lifeformsDesc', {fleetUrl: '/game/index.php?page=ingame&component=fleetdispatch', ptreUrl: 'https://ptre.chez.gg/?page=lifeforms_researchs'}),
            value: '<span id="ptreLastTechnosRefreshField">' + getLastUpdateLabel(getConfig('lastTechnosRefresh')) + '</span>'},
    ];
    const toolRows = [
        {label: t('overview.tools.detected'), description: t('overview.tools.detectedDesc'), value: toolComment || '-'},
    ];
    var divOV = '';
    const currentError = getCurrentError();
    if (currentError != '') {
        divOV += ptreMessageBlock('error', t('overview.error', {error: escapeHTML(currentError)})
            + '<br><span class="ptreSmall">' + t('overview.errorDesc') + '</span>');
    }
    divOV += ptreSection(t('overview.team.title'), ptreInfoTable(teamRows), ptreButton('synctDataWithPTRE', '&#8635; ' + t('overview.syncButton')));
    divOV += ptreSection(t('overview.sync.title'), ptreInfoTable(syncRows));
    divOV += ptreSection(t('overview.tools.title'), ptreInfoTable(toolRows));

    // Update version message in footer
    var lastAvailableVersion = GM_getValue(ptreLastAvailableVersion, -1);
    if (lastAvailableVersion != -1 && isNewerVersion(lastAvailableVersion, GM_info.script.version)) {
        displayUpdateVersionMessage('<span class="ptreError">' + t('core.update.newVersion', {version: escapeHTML(lastAvailableVersion), url: ptreUpdateUrl}) + '</span>');
    }

    document.getElementById('ptreMainContent').innerHTML = divOV;

    // Action: Sync data to PTRE (button disabled until the sync is done)
    document.getElementById('synctDataWithPTRE').addEventListener("click", function (event) {
        const button = this;
        if (button.classList.contains('ptreButtonBusy')) {
            return;
        }
        const label = button.innerHTML;
        button.classList.add('ptreButtonBusy');
        button.innerHTML = t('overview.syncing');
        globalPTRESync('manual').finally(function() {
            button.classList.remove('ptreButtonBusy');
            button.innerHTML = label;
        });
    });

    // Action: Display Galaxy Tracking
    if (document.getElementById('displayGalaxyTracking')) {
        document.getElementById('displayGalaxyTracking').addEventListener("click", function (event) {
            displayGalaxyTracking();
        });
    }

    // Action: Display Targets List
    if (document.getElementById('displayTargetsList')) {
        document.getElementById('displayTargetsList').addEventListener("click", function (event) {
            displayPTRETargetsList();
        });
    }

    // Action: Display Shared Data
    if (document.getElementById('displaySharedData')) {
        document.getElementById('displaySharedData').addEventListener("click", function (event) {
            displaySharedData();
        });
    }

    // Action: OGI/OGI infos
    if (document.getElementById('btnOGLOGIDetails')) {
        document.getElementById('btnOGLOGIDetails').addEventListener("click", function (event) {
            displayToolsCompatibility();
        });
    }

    // Global Sync
    if (isGlobalSyncDue(ptreMenuGlobalSyncTimeout)) {
        setTimeout(globalPTRESync, 1000);
    }

    // Run garbage collection
    if (currentUnixTS > (Number(GM_getValue(ptreLastGarbageCollection, 0)) + ptreGarbageCollectionTimeout)) {
        runGarbageCollection();
    }

    // Check last script version
    updateLastAvailableVersion(false);
}

// Team Key description in settings (format check and Team name)
function getTeamKeyDescription(teamKey) {
    const hint = '<br><span class="ptreSmall ptreError">' + t('settings.teamKey.format') + '</span>';
    if (teamKey == '') {
        return '<span class="ptreError">' + t('settings.teamKey.missing') + '</span>' + hint;
    }
    if (!isValidTeamKey(teamKey)) {
        return '<span class="ptreError">' + t('settings.teamKey.invalid') + '</span>' + hint;
    }
    // Same ID as in Overview (never displayed together): refreshed when a sync returns the Team name
    return t('settings.teamKey.teamName') + ' <span id="ptreTeamNameField" class="ptreSmall ptreSuccess">' + escapeHTML(getConfig('teamName') || '???') + '</span>';
}

// Settings auto save: one input (data-config="<config field>"), saved when changed
function saveSettingFromInput(input) {
    const name = input.dataset.config;
    const field = getConfigField(name);
    let value;
    if (input.type === 'checkbox') {
        value = input.checked;
    } else {
        // Invalid input falls back to default, out of range values are clamped by setConfigs()
        value = parseInt(input.value, 10);
        if (isNaN(value)) {
            value = field.default;
        }
    }
    const settings = {[name]: value};
    // Miner Mode disables Galaxy Pop-up
    if (name === 'enableMinerMode' && value) {
        settings.enableGalaxyPopup = false;
    }
    setConfigs(settings);
    if (name === 'enableConsoleDebug') {
        ptreEnableConsoleDebugValue = value;
    }
    if (name === 'enableMinerMode' || name === 'enableBetaMode') {
        addToLogs('[SETTINGS] Saving settings (Miner mode: ' + getConfig('enableMinerMode') + ' | Beta mode: ' + getConfig('enableBetaMode') + ')');
    }
    flashMenuSaveIcon();

    if (input.type === 'checkbox') {
        // Checkboxes may change other settings or hints: view is displayed again (same scroll position)
        const content = document.getElementById('ptreMainContent');
        const scrollTop = content ? content.scrollTop : 0;
        displaySettings();
        const newContent = document.getElementById('ptreMainContent');
        if (newContent) {
            newContent.scrollTop = scrollTop;
        }
        showSavedMark(document.querySelector('#ptreMainContent [data-config="' + name + '"]'));
    } else {
        // Number inputs: no full refresh (a click on another input would be lost), stored value is displayed
        input.value = getConfig(name);
        showSavedMark(input);
    }
}

// Settings auto save: Team Key, saved only if empty or valid
function saveTeamKeyFromInput(input) {
    const newTK = input.value;
    const description = document.getElementById('ptreTKDescription');
    if (newTK == '' || isValidTeamKey(newTK)) {
        // Team name belongs to the previous Team Key: back to default until the next sync
        const changed = (newTK != getConfig('teamKey'));
        if (changed) {
            setConfig('teamName', getConfigField('teamName').default);
        }
        setConfig('teamKey', newTK);
        if (description) {
            description.innerHTML = getTeamKeyDescription(newTK);
        }
        refreshMenuButton();
        flashMenuSaveIcon();
        showSavedMark(input);
        // New Team Key: get the Team name and Team data now (result displayed in a toast)
        if (changed && newTK != '') {
            syncWithPTRE({pull: ptreSyncPullTeamData, mode: 'manual'});
        }
    } else {
        if (description) {
            description.innerHTML = '<span class="ptreError">' + t('settings.teamKey.wrongFormat') + '</span><br><span class="ptreSmall ptreError">' + t('settings.teamKey.format') + '</span>';
        }
    }
}

// "Saved" mark displayed next to an input for a few seconds
function showSavedMark(input) {
    if (!input || !input.parentNode) {
        return;
    }
    const previous = input.parentNode.querySelector('.ptreSavedMark');
    if (previous) {
        previous.remove();
    }
    const mark = document.createElement('span');
    mark.className = 'ptreSavedMark';
    mark.textContent = '\u2713 Saved';
    input.insertAdjacentElement('afterend', mark);
    setTimeout(() => mark.remove(), 2000);
}

// Menu icon displays "saved" for a few seconds
function flashMenuSaveIcon() {
    const menuImg = document.getElementById('ptreMenuImg');
    if (menuImg) {
        menuImg.src = imgPTRESaveOK;
        setTimeout(() => { menuImg.src = imgPTRE; }, ptreMenuImageDisplayTime);
    }
}

function displayHelp() {
    ptreCurrentView = displayHelp;
    setupMainBox(t('help.title'), 'Help');
    // Full guide on the PTRE website (languages of the website: fr, en, es, pt)
    const guideUrl = 'https://ptre.chez.gg/?page=easyptre_help&lang=' + (['fr', 'en', 'es', 'pt'].includes(ptreLang) ? ptreLang : 'en');
    var content = ptreSection(t('help.purposeTitle'), t('help.purpose'), ptreButton('ptreHelpGuideButton', t('help.guideButton')));
    content += ptreSection(t('help.teamKeyTitle'), t('help.teamKey', {url: 'https://ptre.chez.gg/?page=team'}));
    content += ptreSection(t('help.moreTitle'), t('help.more', {url: 'https://discord.gg/WsJGC9G'}));
    document.getElementById('ptreMainContent').innerHTML = content;
    document.getElementById('ptreHelpGuideButton').addEventListener('click', function() {
        window.open(guideUrl, '_blank');
    });
}

function displayChangelog() {
    ptreCurrentView = displayChangelog;
    setupMainBox(t('changelog.title'), 'Changelog');
    // ptreChangelogHTML is generated at build time from CHANGELOG.md (see build.sh): last versions only, in English
    var content = '<div class="ptreCategoryTitle">' + t('changelog.lastVersions') + '</div>' + ptreChangelogHTML;
    content += '<div><hr></div><a href="https://github.com/ogame-paye-ton-re/easyptre/blob/master/CHANGELOG.md" target="_blank">' + t('changelog.fullLink') + '</a>';
    document.getElementById('ptreMainContent').innerHTML = content;
}

function displayUpdateBox() {
    ptreCurrentView = displayUpdateBox;
    setupMainBox(t('updates.title'), 'Updates');
    var content = ptreSection(t('updates.check.title'), t('updates.check.lastCheck', {date: getUnixTSLabel(GM_getValue(ptreLastAvailableVersionRefresh, 0))}),
        ptreButton('forceCheckVersionButton', t('updates.check.button')));
    content += ptreSection(t('updates.auto.title'), t('updates.auto.text'));
    content += ptreSection(t('updates.manual.title'), t('updates.manual.intro') + '<ol class="ptreList">'
        + ['step1', 'step2', 'step3', 'step4', 'step5', 'step6', 'step7'].map(step => '<li>' + t('updates.manual.' + step) + '</li>').join('')
        + '</ol>');
    document.getElementById('ptreMainContent').innerHTML = content;
    document.getElementById('forceCheckVersionButton').addEventListener('click', function() {
        displayUpdateVersionMessage(t('updates.check.checking'));
        updateLastAvailableVersion(true);
    });
}

function displayToolsCompatibility() {
    ptreCurrentView = displayToolsCompatibility;
    setupMainBox(t('compat.title'), 'ToolsCompatibility');
    var content = '';
    if (isOGLEnabled() || isOGIEnabled()) {
        content += ptreMessageBlock('warning', t('compat.oglOgi') + '<br><br>' + t('compat.oglOgiStill') + '<ul class="ptreList"><li>' + t('compat.oglOgiTask1') + '</li><li>'
            + t('compat.oglOgiTask2') + '</li><li>' + t('compat.oglOgiTask3') + '</li></ul>');
    }
    if (isAGREnabled()) {
        content += ptreMessageBlock('warning', t('compat.agr'));
    }
    if (content == '') {
        content = ptreMessageBlock('info', t('compat.none'));
    }

    document.getElementById('ptreMainContent').innerHTML = content;
}

// Logs of the current universe, or of every universes (ptreLogsShowAllUniverses)
function displayLogs() {
    ptreCurrentView = displayLogs;
    setupMainBox('Logs', 'Logs');

    const currentUni = country + "-" + universe;
    const logsJSON = GM_getValue(ptreLogsList, '');
    var logsList = logsJSON != '' ? JSON.parse(logsJSON) : [];
    const allCount = logsList.length;
    if (!ptreLogsShowAllUniverses) {
        logsList = logsList.filter(elem => elem.uni == currentUni);
    }
    logsList.sort((a, b) => b.ts - a.ts);
    const rows = logsList.map(function(elem) {
        const row = [{html: '<span class="ptreSmall">' + getUnixTSLabel(elem.ts) + '</span>', align: 'center'}];
        if (ptreLogsShowAllUniverses) {
            row.push({html: '<span class="ptreSmall' + (elem.uni == currentUni ? ' ptreSuccess' : '') + '">' + elem.uni + '</span>', align: 'center'});
        }
        row.push('<span class="ptreSmall">' + elem.log + '</span>');
        return row;
    });
    const header = ptreLogsShowAllUniverses ? ['Date', 'Universe', 'Log'] : ['Date', 'Log'];

    var actions = ptreButton('toggleLogsScope', ptreLogsShowAllUniverses ? 'CURRENT UNIVERSE' : 'ALL UNIVERSES (' + allCount + ')');
    actions += ptreButton('exportLogs', 'EXPORT');
    if (!ptreLogsShowAllUniverses) {
        actions += ptreButton('purgeLogs', 'PURGE LOGS');
    }
    const title = ptreLogsShowAllUniverses ? 'Logs - all universes' : 'Logs - ' + currentUni;
    var content = ptreSection(title, 'Internal logs only (errors, migrations, etc) for debug purposes if you share it with developer.<br>'
        + 'Logs are kept ' + (ptreLogsRetentionDuration/(24*60*60)) + ' days (' + ptreLogsMaxEntries + ' entries max, all universes). Export contains the logs of every universes.<br><br>'
        + ptreTable(rows, {id: 'logTable', header: header, empty: '<span class="ptreWarning">No logs.</span>'}),
        actions);

    document.getElementById('ptreMainContent').innerHTML = content;
    document.getElementById('toggleLogsScope').addEventListener("click", function (event) {
        ptreLogsShowAllUniverses = !ptreLogsShowAllUniverses;
        displayLogs();
    });
    document.getElementById('exportLogs').addEventListener("click", function (event) {
        exportLogs();
    });
    if (document.getElementById('purgeLogs')) {
        document.getElementById('purgeLogs').addEventListener("click", function (event) {
            cleanCurrentUniverseLogs();
            displayLogs();
        });
    }
}

function displayGalaxyTracking() {
    ptreCurrentView = displayGalaxyTracking;
    setupMainBox('Galaxy', 'Galaxy');

    var details = '';
    if (isOGLorOGIEnabled()) {
        details += ptreMessageBlock('warning', 'OGLight or OGInfinity is enabled: EasyPTRE is not managing galaxy pushs.<br>EasyPTRE still get Galaxy events to highlight updated positions.');
    }
    details += 'Retention: ' + ptreGalaxyStorageRetention + ' days<br>';
    details += 'Last Public API Update: ' + getLastUpdateLabel(getConfig('galaxyAPIUpdateIGTS')) + '<br><br>';

    const allGalaxyKeys = GM_listValues().filter(key => key.includes(ptreGalaxyData)).sort();
    const rows = allGalaxyKeys.map(function(key) {
        const storedData = GM_getValue(key, {});
        const storedCount = Object.keys(storedData).length;
        // Extract galaxy number from key (key = ptreGalaxyData + gala)
        const gala = key.replace(ptreGalaxyData, '');
        const inCache = ptreGalaxyCache[gala] !== undefined;
        const cachedCount = inCache ? Object.keys(ptreGalaxyCache[gala]).length : '-';
        let statusLabel;
        if (!inCache) {
            statusLabel = '<span class="ptreWarning">not loaded</span>';
        } else if (cachedCount === storedCount) {
            statusLabel = '<span class="ptreSuccess">in sync</span>';
        } else {
            statusLabel = '<span class="ptreWarning">cache ahead (+' + (cachedCount - storedCount) + ')</span>';
        }
        return [{html: 'G' + gala, align: 'center'}, {html: storedCount, align: 'center'}, {html: cachedCount, align: 'center'}, {html: statusLabel, align: 'center'}];
    });
    details += ptreTable(rows, {header: ['Galaxy', 'Systems in storage', 'Systems in cache', 'Cache status'], empty: '<span class="ptreWarning">No galaxy data in storage</span>'});

    var distribution = 'X => 10/10 systems recently updated<br>+ => some systems recently updated<br><br>';
    distribution += '<div class="ptreMonospace">';
    for (var gala = 1; gala <= 15; gala++) {
        var galaxyKey = ptreGalaxyData + gala;
        var galaxyData = GM_getValue(galaxyKey, '');
        if (galaxyData === '' || typeof galaxyData !== 'object') {
            continue;
        }
        const trackedSystems = new Set(
            Object.keys(galaxyData).map(Number)
        );
        let line = '';
        for (let start = 1; start <= 500; start += 10) {
            let trackedCount = 0;
            for (let s = start; s < start + 10; s++) {
                if (trackedSystems.has(s)) {
                    trackedCount++;
                }
            }
            if (trackedCount === 10) {
                line += 'X';
            } else if (trackedCount > 0) {
                line += '+';
            } else {
                line += '-';
            }
        }
        distribution += `<div>Galaxy ${String(gala).padStart(2, ' ')} | ${line}</div>`;
    }
    distribution += '</div>';

    var content = ptreSection('Galaxy details', details);
    content += ptreSection('Distribution', distribution);
    content += ptreSection('Reset galaxy data', 'Deletes galaxy data of this universe from local storage.', ptreButton('purgeGalaxyTracking', 'PURGE DATA'));
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Purge Galaxy Tracking
    document.getElementById('purgeGalaxyTracking').addEventListener("click", function (event) {
        validatePurgeGalaxyTracking();
    });
}

function displayAGRTargetsList() {
    ptreCurrentView = displayAGRTargetsList;
    setupMainBox(t('nav.agrTargets'), 'AGRTargets');

    var isAGROn = false;
    if (isAGREnabled()) {
        isAGROn = true;
        updateLocalAGRList();
    }

    var targetList = [];
    var listHtml;
    if (!isAGROn) {
        listHtml = ptreMessageBlock('error', t('targets.agr.disabled'));
    } else {
        const targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON) || [];
        }
        const privateTargetIds = getPrivateTargetIds();
        const rows = targetList.map(function(PlayerCheck) {
            const checked = privateTargetIds.has(String(PlayerCheck.id)) ? ' checked' : '';
            return {id: 'rawPLayer_' + PlayerCheck.id, cells: [
                PlayerCheck.pseudo,
                {html: ptreButton('btnGetPlayerInfos' + PlayerCheck.id, t('targets.fleetButton')), align: 'center'},
                {html: '<a href="' + buildPTRELinkToPlayer(PlayerCheck.id) + '" target="_blank">' + t('targets.profileLink') + '</a>', align: 'center'},
                {html: '<input class="sharedTargetStatus" id="ptrePrivateTarget_' + PlayerCheck.id + '" data-player-id="' + PlayerCheck.id + '" type="checkbox"' + checked + '>', align: 'center'},
                {html: '<a class="tooltip" id="removePlayerFromListBySettings_' + PlayerCheck.id + '" style="cursor:pointer;"><img class="mouseSwitch" src="' + imgSupPlayer + '" height="12" width="12"></a>', align: 'center'},
            ]};
        });
        listHtml = '<span class="ptreSmall">' + t('targets.agr.desc', {count: targetList.length}) + '</span><br><br>'
            + ptreTable(rows, {header: [t('targets.header.player'), t('targets.header.fleet'), t('targets.header.profile'), t('targets.header.private'), t('targets.header.remove')],
                empty: '<span class="ptreWarning">' + t('targets.agr.empty') + '</span>'});
    }
    var content = '<div id="targetsListDiv">';
    content += ptreSection(t('targets.agr.title'), t('targets.manageLink', {url: 'https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&page=players_list'}) + '<br><br>' + listHtml,
        ptreButton('reloadLocalList', '&#8635; ' + t('targets.reloadButton')) + ptreButton('synctTargetsWithPTRE', '&#8635; ' + t('targets.syncButton')));
    content += '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: reload list
    document.getElementById('reloadLocalList').addEventListener("click", function (event) {
        setTimeout(displayAGRTargetsList, 100);
    });
    // Action: sync targets
    document.getElementById('synctTargetsWithPTRE').addEventListener("click", function (event) {
        syncTargets("manual");
    });
    // Action: Toggle target status
    Array.from(document.getElementsByClassName('sharedTargetStatus')).forEach(function(target) {
        target.addEventListener("click", function (event) {
            var status = toogleTargetPrivateStatus(target.dataset.playerId);
            displayPTREPopUpMessage(t('targets.privateStatusChanged', {status: status}), 'info');
        });
    });
    // Action: Player Infos + Delete
    targetList.forEach(function(PlayerCheck) {
        document.getElementById('btnGetPlayerInfos'+PlayerCheck.id).addEventListener("click", function (event) {
            getPlayerInfos(PlayerCheck.id, PlayerCheck.pseudo);
        });
        document.getElementById('removePlayerFromListBySettings_'+PlayerCheck.id).addEventListener("click", function (event) {
            var mess = deletePlayerFromList(PlayerCheck.id, "AGR");
            displayPTREPopUpMessage(mess, 'success');
            document.getElementById('rawPLayer_'+PlayerCheck.id).remove();
        });
    });
}

function displayPTRETargetsList() {
    ptreCurrentView = displayPTRETargetsList;
    setupMainBox(t('nav.ptreTargets'), 'PTRETargets');

    var targetListPTRE = [];
    const targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    if (targetJSON != '') {
        targetListPTRE = JSON.parse(targetJSON) || [];
    }
    // Hot targets (recently spied by the Team) first, then PTRE targets
    // A player both Hot and PTRE target is displayed once, as Hot
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const ptreTargetIds = targetListPTRE.map(PlayerCheck => String(PlayerCheck.id));
    const hotTargets = Object.keys(highlightedPlayersList)
        .filter(id => highlightedPlayersList[id].status == "hot")
        .map(id => ({id: id, pseudo: highlightedPlayersList[id].name, hot: true, ptreTarget: ptreTargetIds.includes(id)}));
    const hotIds = hotTargets.map(PlayerCheck => PlayerCheck.id);
    const displayedTargets = hotTargets.concat(targetListPTRE
        .filter(PlayerCheck => !hotIds.includes(String(PlayerCheck.id)))
        .map(PlayerCheck => ({id: PlayerCheck.id, pseudo: PlayerCheck.pseudo, hot: false, ptreTarget: true})));

    const rows = displayedTargets.map(function(PlayerCheck) {
        return {id: 'rawPLayer_' + PlayerCheck.id, cells: [
            PlayerCheck.pseudo,
            {html: PlayerCheck.hot ? '<span class="ptreSuccess" title="' + t('targets.ptre.hotTitle') + '">' + t('targets.ptre.hot') + '</span>' : t('targets.ptre.target'), align: 'center'},
            {html: ptreButton('btnGetPlayerInfos' + PlayerCheck.id, t('targets.fleetButton')), align: 'center'},
            {html: '<a href="' + buildPTRELinkToPlayer(PlayerCheck.id) + '" target="_blank">' + t('targets.profileLink') + '</a>', align: 'center'},
            {html: PlayerCheck.ptreTarget ? '<a class="tooltip" id="removePlayerFromListBySettings_' + PlayerCheck.id + '" style="cursor:pointer;"><img class="mouseSwitch" src="' + imgSupPlayer + '" height="12" width="12"></a>' : '-', align: 'center'},
        ]};
    });
    var content = '<div id="targetsListDiv">';
    content += ptreSection(t('targets.ptre.title'),
        t('targets.manageLink', {url: 'https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&page=players_list'}) + '<br>'
        + '<span class="ptreSmall">' + t('targets.ptre.desc', {targets: targetListPTRE.length, hot: hotTargets.length}) + '</span><br><br>'
        + ptreTable(rows, {header: [t('targets.header.player'), t('targets.header.type'), t('targets.header.fleet'), t('targets.header.profile'), t('targets.header.remove')],
            empty: '<span class="ptreWarning">' + t('targets.ptre.empty') + '</span>'}),
        ptreButton('reloadLocalList', '&#8635; ' + t('targets.reloadButton')) + ptreButton('synctTargetsWithPTRE', '&#8635; ' + t('targets.syncButton')));
    content += '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: reload list
    document.getElementById('reloadLocalList').addEventListener("click", function (event) {
        setTimeout(displayPTRETargetsList, 100);
    });
    // Action: sync targets
    document.getElementById('synctTargetsWithPTRE').addEventListener("click", function (event) {
        syncTargets("manual");
    });
    // Action: Player Infos + Delete
    displayedTargets.forEach(function(PlayerCheck) {
        document.getElementById('btnGetPlayerInfos'+PlayerCheck.id).addEventListener("click", function (event) {
            getPlayerInfos(PlayerCheck.id, PlayerCheck.pseudo);
        });
        if (PlayerCheck.ptreTarget) {
            document.getElementById('removePlayerFromListBySettings_'+PlayerCheck.id).addEventListener("click", function (event) {
                var mess = deletePlayerFromList(PlayerCheck.id, "PTRE");
                displayPTREPopUpMessage(mess, 'success');
                document.getElementById('rawPLayer_'+PlayerCheck.id).remove();
            });
        }
    });
}

function displaySharedData() {
    ptreCurrentView = displaySharedData;
    setupMainBox(t('nav.sharedData'), 'Data');
    const currentTime = getIGCurrentTS();
    var dataList = [];
    const dataJSON = GM_getValue(ptreDataToSync, '');
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);

    // Phalanx
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
    }
    const phalanxList = dataList.filter(function(elem) { return elem.type == "phalanx"; });
    phalanxList.sort(function(a, b) {
        var pa = a.coords.split(':').map(Number);
        var pb = b.coords.split(':').map(Number);
        return (pa[0] - pb[0]) || (pa[1] - pb[1]) || (pa[2] - pb[2]);
    });
    const missingPhalanx = phalanxList.filter(elem => elem.val == -1).length;
    const phalanxRows = phalanxList.map(elem => [
        {html: elem.coords + 'L', align: 'center'},
        {html: elem.val == -1 ? '<span class="ptreWarning">???</span>' : elem.val, align: 'center'},
    ]);
    var phalanxColumn = ptreTable(phalanxRows, {header: [t('data.phalanx.coords'), t('data.phalanx.level')], empty: '<span class="ptreWarning">' + t('data.phalanx.none') + '</span>'});
    phalanxColumn += t('data.phalanx.total', {count: phalanxList.length}) + '<br><span class="ptreSmall">' + t('data.phalanx.empty', {count: missingPhalanx}) + '</span><br><br>';
    phalanxColumn += '<a href="https://ptre.chez.gg/?page=phalanx_debug" target="_blank">Phalanx Debug</a><br><br>';
    phalanxColumn += ptreButton('refreshEmpireMoonDataButton', '&#8635; ' + t('data.phalanx.updateButton')) + '<br><span id="ptreEmpireMoonLastRefreshField">' + getLastUpdateLabel(getConfig('empireMoonLastRefresh')) + '</span>';

    // Hot targets
    const hotRows = Object.values(highlightedPlayersList).filter(elem => elem.status == "hot").map(elem => [{html: elem.name, align: 'center'}]);
    const hotColumn = ptreTable(hotRows, {header: [t('data.player')], empty: '-'}) + '<span class="ptreSuccess">' + t('data.hot.desc') + '</span>';

    // Do Not Probe
    const dnpRows = Object.values(highlightedPlayersList).filter(elem => elem.status == "dnp").map(elem => [
        {html: elem.name, align: 'center'},
        {html: t('data.dnp.minutes', {minutes: Math.round((elem.ts - currentTime) / 60)}), align: 'center'},
    ]);
    const dnpColumn = ptreTable(dnpRows, {header: [t('data.player'), t('data.dnp.duration')], empty: '-'}) + '<span class="ptreError">' + t('data.dnp.desc') + '</span><br>' + t('data.dnp.liveUpdate');

    // Galaxy events
    const eventsColumn = t('data.events.count') + '<br><span class="ptreSuccess">' + galaEventsList.length + '</span><br><br>'
        + t('data.events.desc', {url: '/game/index.php?page=ingame&component=galaxy'});

    const column = (title, html) => '<div class="ptreColumn"><div class="ptreSubTitle">' + title + '</div>' + html + '</div>';
    var content = ptreSection(t('data.title'), '<div class="ptreColumns">'
        + column(t('data.phalanx.title'), phalanxColumn)
        + column(t('data.hot.title'), hotColumn)
        + column(t('data.dnp.title'), dnpColumn)
        + column(t('data.events.title'), eventsColumn)
        + '</div>');

    if (getConfig('enableConsoleDebug')) {
        const updateCooldown = getConfig('checkForUpdateCooldown');
        const lastTeamDataSync = getConfig('lastTeamDataSync');
        const lastCheck = getConfig('lastUpdateCheck');
        const lastGlobalSync = getConfig('lastGlobalSync');
        const nextGlobalSync = Math.round((lastGlobalSync + ptreGlobalPTRESyncTimeout - currentTime) / 60);
        const syncTimeout = ptreGlobalPTRESyncTimeout / 3600;
        var debug = 'Last Global Sync (every ' + syncTimeout + 'h): ' + getLastUpdateLabel(lastGlobalSync) + '<br>';
        debug += 'Next Global Sync in ' + Math.max(0, nextGlobalSync) + ' min<br>';
        debug += 'Last Team Data Sync: ' + getLastUpdateLabel(lastTeamDataSync) + '<br><br>';
        if (updateCooldown > 0) {
            debug += 'Live Auto-Update is enabled<br>';
            debug += 'Last Check (every ' + updateCooldown + ' sec): ' + getLastUpdateLabel(lastCheck) + '<br>';
        } else {
            debug += 'Auto-Update is disabled<br>';
        }
        content += ptreSection('Debug', debug);
    }

    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Empire Moon page refresh
    if (document.getElementById('refreshEmpireMoonDataButton')) {
        document.getElementById('refreshEmpireMoonDataButton').addEventListener("click", function (event) {
            document.getElementById('refreshEmpireMoonDataButton').remove();
            updateDataFromEmpireMoonPage('manual');
        });
    }
}

function validatePurgeGalaxyTracking() {
    ptreCurrentView = validatePurgeGalaxyTracking;
    setupMainBox('Delete Galaxy data?', 'Galaxy');
    var content = ptreMessageBlock('error', 'This will delete galaxy data from local storage.');
    content += 'It is recommended to delete this data only if you have issues with the galaxy feature<br>or if you have not played this universe for a long time.<br><br>';
    content += ptreButton('purgeGalaxyTracking', 'PURGE DATA, REALLY?');
    document.getElementById('ptreMainContent').innerHTML = content;

    // Action: Purge Galaxy Tracking
    document.getElementById('purgeGalaxyTracking').addEventListener("click", function (event) {
        // Write pending changes first, so nothing is written after the purge
        flushGalaxyStorage();
        for(var gala = 1; gala <= 15 ; gala++) {
            GM_deleteValue(ptreGalaxyData+gala);
        }
        ptreGalaxyCache = {}; // Clear in-memory cache after purge
        displayGalaxyTracking();
        addToLogs("[PURGE] Galaxy data");
    });
}

function displayAllSharedNotes() {
    ptreCurrentView = displayAllSharedNotes;
    setupMainBox(t('nav.sharedNotes'), 'SharedNotes');

    const TKey = getConfig('teamKey');
    if (TKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return;
    }

    ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'getallnotes'}})
        .then(function(reponseDecode) {
            if (!document.getElementById('ptreMainContent')) { return; }
            consoleDebug('[FROM PTRE] ' + reponseDecode.message);
            if (reponseDecode.code == 1) {
                var notesHtml = decodeBase64UTF8(reponseDecode.allnotes);
                document.getElementById('ptreMainContent').innerHTML = notesHtml;
                // Add events on buttons
                document.querySelectorAll('.updatePlayerNote').forEach(function(el) {
                    var playerId = el.id.split('-')[1];
                    el.addEventListener('click', function() {
                        pushPlayerNote(playerId);
                        //displayAllSharedNotes();
                    });
                });
            } else {
                document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', reponseDecode.message);
                addToLogs('[NOTES] ' + reponseDecode.message);
            }
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// List every universes keys
// Key format: "ptre-" + country + "-" + universe + "-"
function displayTamperMonkeyKeys() {
    ptreCurrentView = displayTamperMonkeyKeys;
    setupMainBox('Tampermonkey Keys', 'TMKeys');

    const allKeys = GM_listValues();
    const uniMap = {};
    allKeys.forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+)-(\d+)-(.+)$/);
        if (match) {
            const c = match[1];
            const u = match[2];
            const uniKey = c + '-' + u;
            if (!uniMap[uniKey]) {
                uniMap[uniKey] = { country: c, universe: u, keys: [] };
            }
            uniMap[uniKey].keys.push(key);
        }
    });

    var content = ptreSection('Garbage Collection', 'Last run: ' + getUnixTSLabel(GM_getValue(ptreLastGarbageCollection, 0)) + ' (every ' + (ptreGarbageCollectionTimeout/3600) + 'h)');

    const uniKeys = Object.keys(uniMap).sort();
    const uniRows = uniKeys.map(function(uniKey) {
        const entry = uniMap[uniKey];
        const isCurrent = (entry.country === country && entry.universe === universe);
        const hasTK = getUniverseTeamKey('ptre-' + uniKey + '-', allKeys) !== '';
        const label = entry.country + '-' + entry.universe
            + (hasTK ? ' <span class="ptreSuccess">(TK exists)</span>' : ' <span class="ptreWarning">(TK missing)</span>')
            + (isCurrent ? ' <span class="ptreError">(current)</span>' : '');
        const lastGC = Number(GM_getValue('ptre-' + uniKey + '-' + ptreLastGarbageCollectionKeySuffix, 0));
        const inactivitySince = Number(GM_getValue('ptre-' + uniKey + '-' + ptreInactivitySinceKeySuffix, 0));
        var activityLabel = 'unknown';
        if (lastGC > 0) {
            activityLabel = getUnixTSLabel(lastGC);
        } else if (inactivitySince > 0) {
            activityLabel = 'unknown<br><span class="ptreSmall">(tracked since ' + getUnixTSLabel(inactivitySince) + ')</span>';
        }
        return [label, {html: activityLabel, align: 'center'}, {html: entry.keys.length, align: 'center'},
            {html: ptreButton('exportUniConfig_' + entry.country + '_' + entry.universe, 'EXPORT')
                + ptreButton('purgeUniKeys_' + entry.country + '_' + entry.universe, 'PURGE'), align: 'center'}];
    });
    content += ptreSection('Tampermonkey Keys per Universe',
        'All stored keys grouped by universe. The Team Key (TK) is preserved when purging.<br>'
        + 'Other universes are automatically cleaned by Garbage Collection: galaxy data after ' + ptreGalaxyStorageRetention + ' days of inactivity, every key (except TK) after ' + ptreInactiveUniverseFullPurgeDays + ' days.<br><br>'
        + ptreTable(uniRows, {header: ['Universe', 'Last activity<br><span class="ptreSmall">(last GC)</span>', 'Keys', 'Action'], empty: '<span class="ptreWarning">No per-universe keys found.</span>'}));

    // Configuration backup
    content += ptreSection('Configuration backup',
        'Export saves the configuration (settings, Team Key, sync dates) of every universe in a file. Data (galaxy, targets, lists...) is not exported.<br>'
        + '<span class="ptreWarning">The file contains your Team Key(s): do not share it.</span><br>'
        + 'Import restores the configuration from an exported file: you choose the universes to restore.'
        + '<div id="ptreConfigImportMessage"></div><input type="file" id="ptreConfigImportFile" accept=".json,application/json" style="display:none;">',
        ptreButton('exportAllConfig', 'EXPORT ALL') + ptreButton('importConfig', 'IMPORT'));

    // Current universe configuration
    content += ptreSection('Current universe configuration (' + country + '-' + universe + ')',
        'Stored in key <span class="ptreSmall">' + escapeHTML(ptreConfig) + '</span>. A value not stored uses its default value.<br><br>'
        + ptreTable(getConfigRows(readStoredConfig()), {header: ['Setting', 'Value', 'Source']}));

    document.getElementById('ptreMainContent').innerHTML = content;

    uniKeys.forEach(function(uniKey) {
        const entry = uniMap[uniKey];
        var btn = document.getElementById('purgeUniKeys_' + entry.country + '_' + entry.universe);
        if (btn) {
            btn.addEventListener('click', function() {
                validatePurgeTamperMonkeyKeys(entry.country, entry.universe, entry.keys.slice());
            });
        }
        var exportBtn = document.getElementById('exportUniConfig_' + entry.country + '_' + entry.universe);
        if (exportBtn) {
            exportBtn.addEventListener('click', function() {
                exportConfig([uniKey], uniKey);
            });
        }
    });

    document.getElementById('exportAllConfig').addEventListener('click', function() {
        exportConfig(uniKeys, 'all');
    });
    const importFile = document.getElementById('ptreConfigImportFile');
    document.getElementById('importConfig').addEventListener('click', function() {
        importFile.value = '';
        importFile.click();
    });
    importFile.addEventListener('change', function() {
        if (importFile.files.length === 0) {
            return;
        }
        importFile.files[0].text()
            .then(function(text) {
                displayConfigImport(parseConfigImport(text));
            })
            .catch(function(error) {
                updateHtmlById('ptreConfigImportMessage', ptreMessageBlock('error', escapeHTML(error.message)));
            });
    });
}

// Rows (label / value / source) of a config, for ptreTable
function getConfigRows(storedConfig) {
    return ptreConfigSchema.map(function(field) {
        const isStored = Object.prototype.hasOwnProperty.call(storedConfig, field.name);
        const value = isStored ? storedConfig[field.name] : field.default;
        var valueHtml;
        if (field.name === 'teamKey') {
            valueHtml = value ? escapeHTML(String(value).slice(0, 3)) + '****' + escapeHTML(String(value).slice(-4)) : '-';
        } else if (field.type === 'bool') {
            valueHtml = value ? '<span class="ptreSuccess">ON</span>' : 'OFF';
        } else if (field.ts && value > 0) {
            valueHtml = (field.ts === 'ig' ? getLastUpdateLabel(value) : getUnixTSLabel(value)) + '<br><span class="ptreSmall">' + value + '</span>';
        } else {
            valueHtml = value === '' ? '-' : escapeHTML(value);
        }
        return [field.label + '<br><span class="ptreSmall">' + field.name + '</span>', {html: valueHtml, align: 'center'},
            {html: isStored ? 'stored' : '<span class="ptreSmall">default</span>', align: 'center'}];
    });
}

// Import: choose the universes to restore from a parsed export file (see parseConfigImport)
function displayConfigImport(importData) {
    ptreCurrentView = () => displayConfigImport(importData);
    setupMainBox('Import configuration', 'TMKeys');
    const allKeys = GM_listValues();
    const uniKeys = Object.keys(importData.universes).sort();
    const rows = uniKeys.map(function(uniKey) {
        const config = importData.universes[uniKey];
        const isCurrent = (uniKey === country + '-' + universe);
        const hasConfig = allKeys.some(k => k.startsWith('ptre-' + uniKey + '-'));
        return [{html: '<input type="checkbox" class="ptreConfigImportUni" value="' + uniKey + '" checked>', align: 'center'},
            uniKey + (isCurrent ? ' <span class="ptreError">(current)</span>' : ''),
            {html: Object.keys(config).length, align: 'center'},
            {html: config.teamKey ? '<span class="ptreSuccess">yes</span>' : '<span class="ptreWarning">no</span>', align: 'center'},
            {html: hasConfig ? '<span class="ptreWarning">replaced</span>' : 'new universe', align: 'center'}];
    });
    var content = ptreMessageBlock('warning', 'The configuration of the selected universes will be REPLACED (values not in the file get their default value). Data (galaxy, targets, lists...) is not modified.');
    content += 'File exported on ' + escapeHTML(importData.exportDate) + ' by EasyPTRE ' + escapeHTML(importData.version) + '.<br><br>';
    content += ptreTable(rows, {header: ['', 'Universe', 'Values', 'Team Key', 'Current config']});
    if (importData.global.mainPanelPosition) {
        content += '<br><label><input type="checkbox" id="ptreConfigImportGlobal" checked> Also restore the EasyPTRE panel position</label>';
    }
    content += '<br><br><div class="ptreSectionActions">' + ptreButton('confirmConfigImport', 'IMPORT') + ptreButton('cancelConfigImport', 'CANCEL') + '</div>';
    document.getElementById('ptreMainContent').innerHTML = content;

    document.getElementById('confirmConfigImport').addEventListener('click', function() {
        const selected = Array.from(document.querySelectorAll('.ptreConfigImportUni:checked')).map(el => el.value);
        selected.forEach(function(uniKey) {
            importUniverseConfig(uniKey, importData.universes[uniKey]);
        });
        const globalCheckbox = document.getElementById('ptreConfigImportGlobal');
        if (globalCheckbox && globalCheckbox.checked) {
            GM_setValue(ptreMainPanelPosition, importData.global.mainPanelPosition);
        }
        addToLogs('[CONFIG] Imported config (' + (selected.length > 0 ? selected.join(', ') : 'no universe') + ')');
        displayTamperMonkeyKeys();
        updateHtmlById('ptreConfigImportMessage', ptreMessageBlock('success', 'Configuration imported (' + selected.length + ' universe(s)). Reload the page to apply it.'));
    });
    document.getElementById('cancelConfigImport').addEventListener('click', function() {
        displayTamperMonkeyKeys();
    });
}

function displayUpdateVersionMessage(message) {
    updateHtmlById('ptreUpdateVersionMessage', message);
}

function closePTREMenu() {
    var menu = document.getElementById('ptreMainWrapper');
    if (menu) {
        menu.remove();
    }
    document.removeEventListener('keydown', onMainPanelKeyDown);
    var badge = document.getElementById('ptreTopRightMenuButton');
    if (badge) {
        badge.style.display = '';
    }
}

