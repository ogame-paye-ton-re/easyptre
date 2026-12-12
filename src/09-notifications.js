// ****************************************
// NOTIFICATIONS FUNCTIONS
// ****************************************

// Displays a notification (toast) on the bottom-right corner
// type: 'info' (default) | 'success' | 'warning' | 'error'
// Each toast is removed after a delay (paused while hovered), or with its close button
function displayPTREPopUpMessage(message, type = 'info') {
    const icons = {info: '&#8505;', success: '&#10004;', warning: '&#9888;', error: '&#10006;'};
    if (!icons[type]) {
        type = 'info';
    }
    let container = document.getElementById('ptreToasts');
    if (!container) {
        container = document.createElement('div');
        container.id = 'ptreToasts';
        document.body.appendChild(container);
    }
    // Too many toasts: remove the oldest ones
    while (container.children.length >= ptreMaxToasts) {
        container.firstElementChild.remove();
    }

    const toast = document.createElement('div');
    toast.className = 'ptreToast ptreToast-' + type;
    toast.innerHTML = '<span class="ptreToastIcon">' + icons[type] + '</span>'
        + '<div class="ptreToastBody"><span class="ptreNotificationTitle">PTRE: </span>' + message + '</div>'
        + '<span class="ptreToastClose" title="Close">&#10005;</span>';
    container.appendChild(toast);

    let timer = null;
    const removeToast = function() {
        clearTimeout(timer);
        toast.classList.add('ptreToastOut');
        setTimeout(function() {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        }, 200);
    };
    const startTimer = function() {
        timer = setTimeout(removeToast, (type === 'error' || type === 'warning') ? ptreErrorMessageDisplayTime : ptreMessageDisplayTime);
    };
    toast.addEventListener('mouseenter', function() {
        clearTimeout(timer);
    });
    toast.addEventListener('mouseleave', startTimer);
    toast.querySelector('.ptreToastClose').addEventListener('click', removeToast);
    startTimer();
}

// Display message under galaxy view
function displayGalaxyMiniMessage(message) {
    if (document.getElementById("fleetstatusrow")) {
        document.getElementById("fleetstatusrow").innerHTML = '<div class="success">PTRE: ' + message + '</div>';
    } else {
        console.log("[EasyPTRE] Error. Cant display: " + message);
    }
}

function cleanGalaxyMiniMessage() {
    updateHtmlById("fleetstatusrow", '');
}


// ****************************************
// ERROR MODE (EasyPTRE menu entry)
// ****************************************

// Current error ('' if none): last error sent by PTRE ("alert" field) or invalid stored Team Key
function getCurrentError() {
    const teamKey = getConfig('teamKey');
    if (teamKey != '' && !isValidTeamKey(teamKey)) {
        return 'Invalid Team Key format: update it in EasyPTRE settings (looks like TM-XXXX-XXXX-XXXX-XXXX).';
    }
    return getConfig('lastError');
}

function isUpdateAvailable() {
    const lastAvailableVersion = GM_getValue(ptreLastAvailableVersion, -1);
    return lastAvailableVersion != -1 && isNewerVersion(lastAvailableVersion, GM_info.script.version);
}

// Menu entry and top right button: ERROR, then UPDATE ME, then EasyPTRE
function refreshMenuButton() {
    const tab = document.getElementById('optionPTRE');
    if (!tab) {
        return;
    }
    const error = getCurrentError();
    const state = (error != '') ? 'error' : (isUpdateAvailable() ? 'update' : '');
    const tooltip = (state == 'error')
        ? '<span class="ptreError">EasyPTRE error:</span> ' + escapeHTML(error) + '<br>Click for details.'
        : (state == 'update' ? 'New EasyPTRE version ' + escapeHTML(GM_getValue(ptreLastAvailableVersion, '')) + ' is available.<br>Click the PTRE icon to update.' : '');
    tab.dataset.state = state;
    const menuName = document.getElementById('ptreMenuName');
    menuName.textContent = (state == 'error') ? 'ERROR' : (state == 'update' ? 'UPDATE ME' : ptreToolName);
    menuName.classList.toggle('ptreError', state != '');
    document.getElementById('ptreMenuIcon').href = (state == 'update') ? ptreUpdateUrl : 'https://ptre.chez.gg';
    setPTRETooltip(document.getElementById('ptreMenuText'), tooltip, 'tooltipRight', '#optionPTRE');
    const topRightButton = document.getElementById('ptreTopRightMenuButton');
    if (topRightButton) {
        topRightButton.dataset.state = state;
    }
}

function setLastError(message) {
    if (getConfig('lastError') == message) {
        return;
    }
    setConfig('lastError', message);
    refreshMenuButton();
}

// Called for every PTRE answer: "alert" (plain text) switches EasyPTRE to error mode
// until the next successful sync or a Team Key change
function handlePTREAlert(response) {
    if (!response) {
        return;
    }
    if (ptreTeamKeyRejectedCodes.includes(Number(response.code)) && getConfig('teamName') != '') {
        setConfig('teamName', '');
        updateHtmlById('ptreTeamNameField', '???');
    }
    if (typeof response.alert === 'string' && response.alert != '' && response.alert != getConfig('lastError')) {
        addToLogs('[ERROR] ' + response.alert);
        setLastError(response.alert);
    }
}
