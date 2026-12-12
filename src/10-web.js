// ****************************************
// RUNNING ON WEBSITE
// ****************************************

// Convert IG API 2 JSON to Prefill format
// mode can be "prefill" or "tab"
function parsePlayerResearchs(json, mode) {
    const obj = JSON.parse(json);
    const characterClassId = obj.characterClassId;
    const allianceClassId = obj.allianceClassId;
    let out = {};

    if (mode == "tab") {
        // Character class label (mirrors PHP get_class_label)
        var charClassHTML = t('web.techs.noClass');
        if (characterClassId === 1) charClassHTML = '<img src="/img/ogame/collector.png" width="15px"> <span class="collector">' + t('web.techs.classCollector') + '</span>';
        else if (characterClassId === 2) charClassHTML = '<img src="/img/ogame/general.png" width="15px"> <span class="general">' + t('web.techs.classGeneral') + '</span>';
        else if (characterClassId === 3) charClassHTML = '<img src="/img/ogame/discoverer.png" width="15px"> <span class="discoverer">' + t('web.techs.classDiscoverer') + '</span>';

        // Alliance class label (1 Warriors / 2 Traders / 3 Researchers)
        var allianceClassHTML = t('web.techs.noAllianceClass');
        if (allianceClassId === 1) allianceClassHTML = '<img src="/img/ogame/warriors.png" width="15px"> <span class="warriors">' + t('web.techs.allianceClassWarriors') + '</span>';
        else if (allianceClassId === 2) allianceClassHTML = '<img src="/img/ogame/traders.png" width="15px"> <span class="traders">' + t('web.techs.allianceClassTraders') + '</span>';
        else if (allianceClassId === 3) allianceClassHTML = '<img src="/img/ogame/class-researchers.png" width="15px"> <span class="researchers">' + t('web.techs.allianceClassResearchers') + '</span>';

        var str = '<h4>' + t('web.techs.classTitle') + '</h4>' + t('web.techs.classes', {playerClass: charClassHTML, allianceClass: allianceClassHTML});

        // Basic researches (icon + level)
        str += '<h4>' + t('web.techs.researchTitle') + '</h4><div>';
        for (const rkey in obj.researches) {
            str += '<span style="display:inline-block; text-align:center; margin:3px 6px;">';
            str += '<img src="/img/ogame/mini/research_' + rkey + '.png"><br>';
            str += '<span class="ptreBold">' + obj.researches[rkey] + '</span>';
            str += '</span>';
        }
        str += '</div>';

        // Ship bonuses (from lifeform researches)
        str += '<h4>' + t('web.techs.shipBonusesTitle') + '</h4>';
        str += '<table width="60%" border="1"><tr><td style="padding: 5px" align="center">' + t('web.techs.ships') + '</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/speed.png" width="30px"><br>' + t('web.techs.speed') + '</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/armor.png" width="30px"><br>' + t('web.techs.armor') + '</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/shield.png" width="30px"><br>' + t('web.techs.shield') + '</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/weapon.png" width="30px"><br>' + t('web.techs.weapon') + '</td>';
        str+='<td style="padding: 5px" align="center"><img src="/img/ogame/cargo.png" width="30px"><br>' + t('web.techs.cargo') + '</td>';
        str+='<td style="padding: 5px" align="center"><br>' + t('web.techs.fuel') + '</td></tr>';
    } else {
        out["0"] = {
            "class": characterClassId,
            "playerClass": characterClassId,
            "allianceClass": allianceClassId,
            "research": {},
            "lifeformBonuses": {
                "BaseStatsBooster": {},
                "CharacterClassBooster": {}
            }
        };
        for (const key in obj.researches) {
            out["0"]["research"][key] = JSON.parse('{"level":'+obj.researches[key]+'}');
        }
    }

    for (const key in obj.ships) {
        if (mode == "tab") {
            var type = 'ship';
            if (key > 400) {
                type = 'def';
            }
            str+= '<tr><td align="center"><img src="/img/ogame/mini/'+type+'_'+key+'.png"></td>';
            var temp = '-'; if (obj.ships[key].speed > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].speed*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].armor > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].armor*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].shield > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].shield*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].weapon > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].weapon*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].cargo > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].cargo*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td>';
            temp = '-'; if (obj.ships[key].fuel > 0) { temp = '<span class="ptreSuccess">'+round(obj.ships[key].fuel*100, 2)+' %</span>'; }
            str+= '<td align="center">'+temp+'</td></tr>';
        } else {
            out["0"]["lifeformBonuses"]["BaseStatsBooster"][key] = {
                "armor": obj.ships[key].armor,
                "shield": obj.ships[key].shield,
                "weapon": obj.ships[key].weapon,
                "cargo": obj.ships[key].cargo,
                "speed": obj.ships[key].speed,
                "fuel": obj.ships[key].fuel
            };
        }
    }

    if (mode == "tab") {
        str+= '</table>';
        return str;
    }

    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["1"] = obj.bonuses.characterClassBooster["1"];
    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["2"] = obj.bonuses.characterClassBooster["2"];
    out["0"]["lifeformBonuses"]["CharacterClassBooster"]["3"] = obj.bonuses.characterClassBooster["3"];

    // Hook for simulator
    let ARR_ATT = [];
    ARR_ATT.push(out["0"]);
    const jsonOut = JSON.stringify({ "0": ARR_ATT });

    return btoa(jsonOut);
}

