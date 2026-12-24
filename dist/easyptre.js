// ==UserScript==
// @name         EasyPTRE
// @namespace    https://openuserjs.org/users/GeGe_GM
// @version      0.25.1
// @description  Plugin to use PTRE's features with AGR / OGL / OGI. Check https://ptre.chez.gg/
// @author       GeGe_GM
// @license      MIT
// @copyright    2022, GeGe_GM
// @match        https://*.ogame.gameforge.com/game/*
// @match        https://ptre.chez.gg/*
// @updateURL    https://openuserjs.org/meta/GeGe_GM/EasyPTRE.meta.js
// @downloadURL  https://openuserjs.org/install/GeGe_GM/EasyPTRE.user.js
// @icon         https://ptre.chez.gg/img/easyptre/easyptre_icon_mini.png
// @run-at       document-end
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_xmlhttpRequest
// @connect      www.tampermonkey.net
// @connect      ogame.gameforge.com
// @connect      ptre.chez.gg
// @connect      openuserjs.org
// @supportURL   https://discord.gg/WsJGC9G
// ==/UserScript==

// ****************************************
// Build date: jeu. 24 déc. 2026 15:59:08 CET
// ****************************************

// Generated from CHANGELOG.md by scripts/changelog-to-html.js
const ptreChangelogHTML = "<div class=\"ptreSubTitle\">Unreleased (next version)</div>- [Added] Orion anomalies seen in the galaxy are shared with your Team: Discord notification of new anomalies (except your own) and Anomalies HeatMap on PTRE<div><hr></div><div class=\"ptreSubTitle\">0.25.1 (2026-12-20)</div>- [Added] EasyPTRE in Spanish and Brazilian Portuguese (Auto: OGame language)<br>- [Changed] Logs, Galaxy and TM Keys views translated<div class=\"ptreSubTitle\">0.25.0 (2026-12-12)</div>- [Added] EasyPTRE in French: language in Settings (Auto: OGame language, English by default)<br>- [Changed] Help: the full guide is on the PTRE website (EasyPTRE guide button)<br>- [Changed] Changelog: only the last 10 versions ingame (full changelog on GitHub)<br>- [Changed] Shorter and clearer texts<div><hr></div><div class=\"ptreSubTitle\">0.24.0 (2026-12-12)</div>- [Changed] Rework error notifications: EasyPTRE menu displays &quot;ERROR&quot; (details in Overview) or &quot;UPDATE ME&quot; (no alert anymore without Team Key)<div><hr></div><div class=\"ptreSubTitle\">0.23.3 (2026-12-11)</div>- [Added] Orion: cache Orion results (30 minutes)<br>- [Changed] Reduce toast notifications<br>- [Fixed] Team name is reset when the Team Key is removed or changed, and displayed as soon as a new Team Key is saved<div class=\"ptreSubTitle\">0.23.2 (2026-12-05)</div>- [Added] Orion scanner: sort missions by MSU/Li or by MSU, and display delivery missions first (in the scanner tab)<br>- [Changed] Settings: saved automatically, no more SAVE button<br>- [Changed] Settings: rework Orion parameters<div class=\"ptreSubTitle\">0.23.1 (2026-12-04)</div>- [Added] Orion scanner and missions: danger badge on each anomaly (military top players in the system or within the systems range), hover or click it to display the anomaly details<br>- [Added] Orion: allies (yourself, your alliance members and your PTRE Team members with shared phalanx) are ignored in the danger level<div class=\"ptreSubTitle\">0.23.0 (2026-12-04)</div>- [Added] Menu: Previous button, to go back to the previous view<br>- [Changed] Sync: rework sync mechanism<br>- [Changed] PTRE Targets: Hot targets (recently spied by the Team) are listed with PTRE targets<div><hr></div><div class=\"ptreSubTitle\">0.22.1 (2026-12-03)</div>- [Added] Orion missions: transporters needed on delivery missions (Small and Large Cargo)<br>- [Added] Combat simulator (anomaly waves): EasyPTRE Orion Helper box, to keep only one ship type of your loaded fleet with a chosen amount<br>- [Changed] Orion: tab detection refactored, every tab is handled without page reload<br>- [Fixed] Orion scanner: MSU/Li badge tooltips were not always displayed<div class=\"ptreSubTitle\">0.22.0 (2026-12-01)</div>- [Added] Orion scanner: MSU per Lithium badge on each mission, colored according to a target set in the settings (default: 20, 0 = disabled)<br>- [Added] Configuration export / import<br>- [Added] Logs export<br>- [Changed] Configuration of each universe is now stored in a single key (<code>ptre-&lt;country&gt;-&lt;universe&gt;-Config</code>). It is migrated automatically the first time each universe is played with this version<br>- [Fixed] Orion: PTRE button was also displayed on our own coords on missions tab, it is now only displayed on the anomaly coords<div><hr></div><div class=\"ptreSubTitle\">0.21.1 (2026-11-25)</div>- [Changed] Galaxy toolbar: more compact, stats on their own line, pop-up legend displayed on hover or click<br>- [Fixed] OGInfinity was sometimes detected too late on the galaxy page: activities and galaxy events were sent by both EasyPTRE and OGI";

// Generated from i18n/*.json by scripts/i18n-to-js.js
const ptreI18nData = {"br":{"language.name":"Português (Brasil)","common.loading":"Carregando...","common.yes":"Sim","common.no":"Não","common.never":"Nunca","common.none":"Nenhuma","ship.202":"Cargueiro Pequeno","ship.203":"Cargueiro Grande","ship.204":"Caça Ligeiro","ship.205":"Caça Pesado","ship.206":"Cruzador","ship.207":"Nave de Batalha","ship.208":"Nave Colonizadora","ship.209":"Reciclador","ship.210":"Sonda de Espionagem","ship.211":"Bombardeiro","ship.212":"Satélite Solar","ship.213":"Destruidor","ship.214":"Estrela da Morte","ship.215":"Interceptador","ship.217":"Rastejador","ship.218":"Ceifeira","ship.219":"Explorador","ship.unknown":"Nave {id}","maint.import.notJson":"Arquivo inválido: não é um arquivo JSON.","maint.import.notConfigExport":"Arquivo inválido: não é uma exportação de configurações do EasyPTRE.","maint.import.noUniverse":"Arquivo inválido: nenhuma configuração de universo encontrada.","http.error.invalidResponse":"Resposta inválida do PTRE (HTTP {status})","http.error.unreachable":"Não foi possível conectar ao PTRE","http.error.timeout":"Tempo esgotado","http.error.requestFailed":"Falha na requisição ao PTRE: {reason}","orion.transporters.title":"EasyPTRE: transportadores necessários para a maior onda ({wave})","orion.transporters.waveCargo":"Carga da onda: {cargo}","orion.transporters.ship":"{ship}: {amount} ({cargo} cada)","orion.button.label":"EasyPTRE: informações da anomalia","orion.danger.danger":"perigo","orion.danger.warning":"atenção","orion.danger.safe":"seguro","orion.helper.disableInfo":"Assistente de Órion do EasyPTRE: pode ser desativado<br>nas configurações do EasyPTRE (Ativar o Assistente de Órion).","orion.badge.premium":"Item premium","orion.badge.premiumTooltip":"EasyPTRE: item premium entre as recompensas possíveis","orion.badge.lithium":"Lítio","orion.badge.lithiumTooltip":"EasyPTRE: lítio entre as recompensas possíveis","orion.badge.lithiumReward":"Recompensa em lítio: {amount}","orion.badge.randomShips":"Naves","orion.badge.randomShipsTooltip":"EasyPTRE: naves aleatórias entre as recompensas possíveis: {ships}<br>Tipos desconhecidos: não entram na UPM/Li","orion.badge.msuLi":"{ratio} UPM/Li","orion.badge.msuLiHours":"{ratio} UPM/Li ({hours}h)","orion.msu.msu":"UPM: {msu}","orion.msu.cost":"Custo em lítio: {cost}","orion.msu.costHours":"Custo em lítio: {cost} ({hours}h de produção: {prod}/h)","orion.msu.randomShips":"Naves aleatórias: não contadas","orion.msu.target":"Meta: {target} UPM/Li (configurações do EasyPTRE)","orion.sort.msuLi":"Ordenar por UPM/Li","orion.sort.msu":"Ordenar por UPM","orion.sort.deliveryFirst":"Missões de entrega primeiro","orion.popup.title":"Caixa de Órion EasyPTRE","orion.popup.close":"Fechar","orion.popup.anomaly":"Anomalia [{coords}]","orion.popup.footer":"Passe o mouse sobre o ícone do PTRE de uma anomalia para ver as informações. Clique nele para fixar este pop-up (ou substituir o fixado).","simulator.box.show":"Mostrar o Assistente do Simulador do EasyPTRE","simulator.box.minimize":"Minimizar","simulator.step.load":"Carregue sua frota: botão de recarregar ao lado do seu planeta (lado do Atacante)","simulator.step.loadedShips":"Naves: {amount}","simulator.noShipType":"Nenhum desses tipos de nave na sua frota","simulator.step.select":"Escolha o tipo de nave e a quantidade","simulator.step.save":"Salve","simulator.step.simulate":"Simule até não haver perdas","init.missingTeamKey":"Sem Team Key do PTRE: adicione-a nas configurações do EasyPTRE","init.lastEasyPTREUpdate":"Última atualização do EasyPTRE: {date}","init.simulator.researchDetected":"Suas pesquisas foram detectadas pelo EasyPTRE e serão enviadas ao simulador","init.simulator.fleetPageLink":"página de Frota no jogo","init.simulator.noLifeformData":"O EasyPTRE está instalado, mas não há dados de formas de vida salvos para <b>{universe}</b>.","init.simulator.visitFleetPage":"Abra a {link} deste universo para preencher o simulador com suas pesquisas.","lists.phalanx.updated":"Phalanx atualizada","lists.player.removed":"Jogador {player} removido da lista {list}","lists.player.notInList":"O jogador não faz parte da lista {list}","lists.player.listFull":"A lista de alvos {list} está cheia: remova um alvo primeiro","lists.player.added":"Jogador adicionado à lista {list}","lists.player.alreadyInList":"O jogador já está na lista {list}","lists.privateStatus.shareable":"compartilhável (sincronize para compartilhar)","lists.privateStatus.private":"privado","lists.agr.targetsAdded":"Alvos adicionados à lista AGR: {count}","tools.link.otherMoonFacilities":"Ver as instalações de outra lua","tools.time.now":"agora","tools.time.minAgo":"há {count} min","tools.time.hoursAgo":"há {count} h","tools.time.daysAgo":"há {days} d","tools.time.inSec":"em {count} s","notif.toast.title":"PTRE:","notif.toast.close":"Fechar","notif.galaxy.message":"PTRE: {message}","notif.error.invalidTeamKey":"Formato de Team Key inválido (TM-XXXX-XXXX-XXXX-XXXX): corrija-a nas configurações do EasyPTRE.","notif.menu.errorTooltip":"<span class=\"ptreError\">Erro do EasyPTRE:</span> {error}<br>Clique para ver os detalhes.","notif.menu.updateTooltip":"Nova versão {version} do EasyPTRE disponível.<br>Clique no ícone PTRE para atualizar.","notif.menu.error":"ERRO","notif.menu.update":"ATUALIZE","web.techs.noClass":"Sem classe","web.techs.classCollector":"Coletor","web.techs.classGeneral":"General","web.techs.classDiscoverer":"Descobridor","web.techs.noAllianceClass":"Sem classe de aliança","web.techs.allianceClassWarriors":"Guerreiros","web.techs.allianceClassTraders":"Comerciantes","web.techs.allianceClassResearchers":"Pesquisadores","web.techs.classTitle":"Classe","web.techs.classes":"{playerClass} &nbsp;|&nbsp; Aliança: {allianceClass}","web.techs.researchTitle":"Pesquisas","web.techs.shipBonusesTitle":"Bônus de naves","web.techs.ships":"Naves","web.techs.speed":"Velocidade","web.techs.armor":"Blindagem","web.techs.shield":"Escudo","web.techs.weapon":"Armas","web.techs.cargo":"Carga","web.techs.fuel":"Combustível","sync.galaxy.pushFailed":"Falha no envio da galáxia ({reason})","sync.activities.pushFailed":"Falha no envio das atividades ({reason})","sync.player.title":"Jogador {player}","sync.fleet.title":"Melhor frota conhecida","sync.fleet.summary":"Jogador: {player} | Pontos de frota: <b>{points}</b> | <a href=\"{profileUrl}\" target=\"_blank\">Perfil PTRE</a> | <a href=\"{reportUrl}\" target=\"_blank\">Melhor relatório de espionagem</a>","sync.fleet.ship":"Nave","sync.fleet.count":"Qtd.","sync.note.loading":"Carregando nota...","sync.note.saving":"Salvando nota...","sync.events.loading":"Carregando eventos...","sync.ranks.loading":"Carregando ranking...","sync.ranks.midnight":"à meia-noite","sync.ranks.points":"{points} pts","sync.ranks.date":"Data","sync.ranks.pointsHeader":"Pontos","sync.ranks.diff":"Diferença","sync.ranks.rank":"Ranking","sync.loadingCoords":"Carregando informações de {coords}...","sync.buddies.outdated":"<span class=\"ptreWarning\">A lista de amigos pode estar desatualizada:</span> <a href=\"{url}\">abra a página de amigos para atualizá-la</a>","sync.buddies.empty":"<span class=\"ptreWarning\">A lista de amigos está vazia:</span> <a href=\"{url}\">abra a página de amigos para adicioná-los a esta visão</a>","sync.buddies.disabled":"Os amigos não são usados: você pode ativá-los nas configurações do EasyPTRE","sync.targets.privateNotSent":"(alvos privados não enviados: {count})","sync.phalanx.updated":"Phalanx atualizadas. Luas: {count} (mín: {min} | máx: {max})","sync.phalanx.fetchFailed":"Falha ao obter as informações da conta","sync.phalanx.notFound":"Nenhuma phalanx encontrada nas informações da conta","core.galaxy.actionsTitle":"Opções do PTRE","core.update.cantReadVersion":"Não foi possível ler a última versão","core.update.newVersion":"Nova versão {version} disponível: <a href=\"{url}\" target=\"_blank\">atualize o EasyPTRE</a>.","core.update.newVersionToast":"Nova versão do EasyPTRE disponível. Atualize o script.","core.update.upToDate":"O EasyPTRE está atualizado","core.update.httpError":"Erro {status} ({statusText})","core.liveUpdate.available":"Novos dados do Time disponíveis","core.sync.skipped":"Sincronização global ignorada (espera de {seconds} s)","page.toolbar.sentByEasyPTRE":"Enviado pelo EasyPTRE","page.toolbar.sentByOGLOGI":"Enviado pelo OGL/OGI","page.toolbar.friendsPhalanx":"AMIGOS E PHALANX","page.toolbar.galaxyEvents":"EVENTOS DE GALÁXIA","page.toolbar.fightEvents":"EVENTOS DE COMBATE","page.toolbar.pushStatus":"Atividades: {activities} | Eventos de Galáxia: {events}","page.toolbar.targets":"Alvos: {count}","page.toolbar.legend":"Legenda do pop-up","page.toolbar.legendHot":"Alvo quente","page.toolbar.legendEvent":"Evento de Galáxia","page.toolbar.legendDnp":"Não Espionar","page.toolbar.legendNothing":"Nada","page.toolbar.footer":"Pop-up de Galáxia: {popup} | Modo Beta: {beta} | Modo Mineiro: {miner} | Ferramentas detectadas: {tools}","page.messages.sendToPTRE":"Enviar ao PTRE","page.messages.counterSpySent":"Contraespionagem enviada ao PTRE","page.messages.counterSpyAlreadySent":"Contraespionagem já enviada ao PTRE","page.galaxyBox.title":"Caixa de Galáxia EasyPTRE","page.galaxyBox.close":"Fechar","page.galaxyBox.itsYou":"Este é você, mas isso você já sabia, certo?","page.galaxyBox.positionChanged":"Esta posição mudou recentemente!","page.galaxyBox.dnp":"Não espionar {player} por {minutes} min","page.galaxyBox.hot":"{player} foi espionado recentemente e compartilhado no PTRE","page.galaxyBox.info":"Informações","page.galaxyBox.profile":"Perfil PTRE","page.galaxyBox.activityTable":"Tabela de Atividade","page.galaxyBox.newEvents":"Novos Eventos de Galáxia","page.galaxyBox.actions":"Ações","page.galaxyBox.fleet":"FROTA","page.galaxyBox.addToList":"ADICIONAR À LISTA","page.galaxyBox.removeFromList":"REMOVER DA LISTA","page.galaxyBox.syncTargets":"SINCRONIZAR ALVOS","page.galaxyBox.dnpButton":"NÃO ESPIONAR","page.galaxyBox.dnpButtonMore":"NÃO ESPIONAR (+)","page.galaxyBox.notes":"Notas (compartilhadas com o seu Time PTRE)","page.galaxyBox.saveNote":"SALVAR NOTA","page.galaxyBox.ranks":"Pontos e Ranking, últimos dias","page.galaxyBox.ranksDelay":"O ranking será carregado após 2 segundos...","page.galaxyBox.deepSpace":"Espaço profundo","page.galaxyBox.nothingHere":"Nada aqui...","nav.overview":"Visão Geral","nav.settings":"Configurações","nav.galaxyEvents":"Eventos Galáxia","nav.fightEvents":"Eventos Combate","nav.friendsPhalanx":"Amigos e Phalanx","nav.sharedData":"Dados Compart.","nav.ptreTargets":"Alvos PTRE","nav.agrTargets":"Alvos AGR","nav.sharedNotes":"Notas Compart.","nav.help":"Ajuda","nav.toolsCompat":"Compatibilidade","nav.changelog":"Novidades","nav.updates":"Atualizações","nav.galaxy":"Galáxia","nav.logs":"Registros","nav.tmKeys":"Chaves TM","menu.header.dragTitle":"Arraste para mover, duplo-clique para reposicionar","menu.header.previous":"Voltar","menu.header.previousTitle":"Tela anterior","menu.header.refresh":"Atualizar","menu.header.refreshTitle":"Atualizar a tela","menu.header.close":"Fechar","menu.header.closeTitle":"Fechar (Esc)","menu.footer.website":"Site do PTRE","menu.footer.donate":"Doar","overview.title":"Visão Geral do EasyPTRE","overview.team.title":"Time","overview.team.name":"Nome do Time:","overview.team.nameDesc":"<a href=\"{url}\" target=\"_blank\">Gerenciar o Time no PTRE</a>","overview.team.phalanx":"Phalanx:","overview.team.phalanxDesc":"Última atualização: {date}","overview.team.hot":"Alvos Quentes:","overview.team.hotDesc":"Relatórios de espionagem recentes","overview.team.galaxyEvents":"Eventos de Galáxia:","overview.team.galaxyEventsDesc":"Mudanças detectadas pelo seu Time que ainda não aparecem na API pública","overview.team.dnp":"Lista Não Espionar:","overview.team.dnpDesc":"Adicionados pela visão de galáxia","overview.syncButton":"SINCRONIZAR DADOS","overview.syncing":"SINCRONIZANDO...","overview.sync.title":"Sincronização","overview.sync.global":"Última sincronização global:","overview.sync.globalDesc":"Todos os dados (phalanx, alvos, dados do Time), nos dois sentidos","overview.sync.teamData":"Última sincronização dos dados do Time:","overview.sync.teamDataDesc":"Relatórios quentes, lista Não Espionar, eventos de galáxia (página da galáxia, atualização ao vivo, sincronização global)","overview.sync.lifeforms":"Pesquisas de Formas de Vida:","overview.sync.lifeformsDesc":"Atualizadas pela <a href=\"{fleetUrl}\">página Frota</a>, sincronizadas com o <a href=\"{ptreUrl}\" target=\"_blank\">PTRE</a>","overview.tools.title":"Ferramentas","overview.tools.detected":"Ferramentas detectadas:","overview.tools.detectedDesc":"Outras ferramentas em execução","overview.error":"<span class=\"ptreBold\">ERRO:</span> {error}","overview.errorDesc":"Removido na próxima sincronização bem-sucedida ou quando a Team Key mudar.","settings.teamKey.format":"Formato: TM-XXXX-XXXX-XXXX-XXXX","settings.teamKey.missing":"Adicione sua Team Key do PTRE","settings.teamKey.invalid":"Team Key do PTRE inválida","settings.teamKey.teamName":"Nome do Time:","settings.title":"Configurações do EasyPTRE","settings.label":"{label}:","settings.autoSave":"As configurações são salvas automaticamente (algumas só valem ao recarregar a página)","settings.saved":"Salvo","settings.recommendedOn":"Recomendado: LIGADO.","settings.recommendedOff":"Recomendado: DESLIGADO.","settings.language.title":"Idioma","settings.language.label":"Idioma:","settings.language.desc":"Auto: idioma do OGame. Textos de depuração ficam em inglês. As páginas do jogo são traduzidas no próximo carregamento.","settings.language.auto":"Auto ({language})","settings.team.title":"Time","settings.teamKey.wrongFormat":"Formato de Team Key inválido: não foi salva","settings.features.title":"Recursos","settings.features.buddiesDesc":"A lista não é compartilhada nem armazenada pelo PTRE. <a href=\"{url}\">Atualizar</a>.<br>(Última atualização: {date})","settings.features.galaxyPopupDesc":"Adiciona um ícone do PTRE ao lado dos jogadores na visão de galáxia.","settings.features.galaxyPopupMinerMode":"Desative o Modo Mineiro para poder ligar esta opção.","settings.features.toggleEventsDesc":"Requer a opção do OGame \"Sempre mostrar eventos\" definida como \"Ocultar\".","settings.features.simulatorHelperDesc":"Simulador de combate: mantém só um tipo de nave da frota carregada, na quantidade escolhida (ex.: para as ondas das anomalias de Órion).","settings.orion.title":"Órion","settings.orion.militaryTopDesc":"Mostra os jogadores do top militar X do universo ({range}).","settings.orion.systemRangeDesc":"... localizados a até Y sistemas da anomalia ({range}).","settings.orion.helperDesc":"Selo de UPM por lítio nos resultados do scanner e transportadores necessários nas missões de entrega.","settings.orion.msuTargetDesc":"Cores do selo de UPM por lítio ({range}): {above}, {near}, {below}.","settings.orion.msuAbove":"acima da meta","settings.orion.msuNear":"acima de 75% da meta","settings.orion.msuBelow":"abaixo","settings.orion.msuNeedsHelper":"Ative o Assistente de Órion para usar esta opção.","settings.advanced.title":"Avançado","settings.advanced.betaDesc":"Nenhum recurso Beta no momento. O anterior foi: Pop-up de Galáxia (jan/2026).","settings.advanced.debugDesc":"Mostra informações de depuração no console.","settings.advanced.minerModeDesc":"Para quem não quer todas as melhorias de interface, mas ainda deseja ajudar o Time.<br>Desativa os recursos ativos (Barra de Galáxia, Pop-up de Galáxia).","config.teamKey":"Team Key do PTRE","config.improveAGRSpyTable":"Melhorar a tabela de espionagem do AGR","config.addBuddiesToFriendsAndPhalanx":"Incluir amigos no Amigos e Phalanx","config.enableGalaxyPopup":"Ativar o Pop-up de Galáxia","config.toggleEventsOverview":"Alternar eventos na Visão Geral","config.enableSimulatorHelper":"Ativar o Assistente do Simulador","config.orionMilitaryTop":"Anomalias de Órion - Top militar","config.orionSystemRange":"Anomalias de Órion - Alcance em sistemas","config.enableOrionHelper":"Ativar o Assistente de Órion","config.orionMsuTarget":"Assistente de Órion - Meta de UPM/Li","config.enableBetaMode":"Ativar o Modo Beta","config.enableConsoleDebug":"Ativar o Modo de Depuração","config.enableMinerMode":"Ativar o Modo Mineiro","help.title":"Ajuda","help.purposeTitle":"EasyPTRE","help.purpose":"O EasyPTRE compartilha relatórios de espionagem, atividades e eventos de galáxia com o seu Time PTRE, sozinho ou com AGR, OGLight ou Infinity. Cada recurso está descrito no guia do site do PTRE.","help.guideButton":"GUIA DO EASYPTRE","help.teamKeyTitle":"Team Key","help.teamKey":"Crie seu Time no <a href=\"{url}\" target=\"_blank\">PTRE</a> (ou peça a Team Key aos companheiros de time: TM-XXXX-XXXX-XXXX-XXXX) e cole-a nas Configurações.","help.moreTitle":"Precisa de mais ajuda?","help.more":"Você pode tirar dúvidas no <a href=\"{url}\" target=\"_blank\">Discord</a>.","changelog.title":"Novidades","changelog.lastVersions":"Últimas versões (em inglês):","changelog.fullLink":"Changelog completo no GitHub","updates.title":"Atualizações do EasyPTRE","updates.check.title":"Verificar atualizações","updates.check.lastCheck":"Última verificação: {date}","updates.check.button":"VERIFICAR AGORA","updates.check.checking":"Verificando...","updates.auto.title":"Atualizações automáticas","updates.auto.text":"O Tampermonkey deve atualizar o EasyPTRE automaticamente quando houver uma nova versão. Isso pode demorar um pouco para acontecer.","updates.manual.title":"Atualização manual","updates.manual.intro":"Se preferir atualizar manualmente, faça assim:","updates.manual.step1":"Clique no ícone do Tampermonkey no canto superior direito do navegador","updates.manual.step2":"Clique em \"Painel de controle\"","updates.manual.step3":"Abra a aba \"Scripts instalados\"","updates.manual.step4":"Marque a caixa do \"EasyPTRE\"","updates.manual.step5":"No menu \"Escolha uma opção\", selecione \"Forçar atualização\"","updates.manual.step6":"Clique em \"Iniciar\"","updates.manual.step7":"Se o Tampermonkey oferecer \"Sobrescrever\", confirme","compat.title":"Compatibilidade de Ferramentas","compat.oglOgi":"OGLight ou Infinity está ativo: alguns recursos do EasyPTRE ficam desativados para dar prioridade à sua ferramenta preferida, OGL / OGI. Adicione também a sua Team Key do PTRE no OGL / OGI.","compat.oglOgiStill":"O EasyPTRE continua cuidando de algumas tarefas, como:","compat.oglOgiTask1":"Informações do Explorador de Eventos de Galáxia (na visão de galáxia)","compat.oglOgiTask2":"Sincronização das pesquisas de formas de vida e de combate (para os relatórios do PTRE)","compat.oglOgiTask3":"Compartilhamento das informações de phalanx (na galáxia ou no Discord)","compat.agr":"O AGR está ativo. Sua lista de alvos do AGR pode ser sincronizada com o PTRE.","compat.none":"Nenhuma outra ferramenta detectada (AGR / OGLight / Infinity): todos os recursos do EasyPTRE estão ativos.","targets.manageLink":"<a href=\"{url}\" target=\"_blank\">Gerenciar lista no site do PTRE</a>","targets.reloadButton":"RECARREGAR LISTA","targets.syncButton":"SINCRONIZAR ALVOS","targets.fleetButton":"FROTA","targets.profileLink":"Perfil","targets.header.player":"Nome do Jogador","targets.header.type":"Tipo","targets.header.fleet":"Info da Frota","targets.header.profile":"Perfil PTRE","targets.header.private":"Manter Privado","targets.header.remove":"Remover Alvo","targets.privateStatusChanged":"O alvo agora está {status}","targets.agr.title":"Lista de Alvos do AGR","targets.agr.disabled":"O AGR não está ativo.","targets.agr.desc":"Baseada na sua lista do AGR (alvos: {count})","targets.agr.empty":"Nenhum alvo AGR.","targets.ptre.title":"Lista de Alvos do Time PTRE","targets.ptre.desc":"Lista comum com o seu Time (alvos: {targets}, <span class=\"ptreSuccess\">QUENTES</span> espionados recentemente pelo seu Time: {hot})","targets.ptre.empty":"Nenhum alvo PTRE: sincronize os alvos para obter a lista do seu Time.","targets.ptre.hot":"QUENTE","targets.ptre.hotTitle":"Espionado recentemente e compartilhado no PTRE pelo seu Time","targets.ptre.target":"Alvo","data.title":"Dados sincronizados","data.player":"Jogador","data.phalanx.title":"Phalanx","data.phalanx.coords":"Coord.","data.phalanx.level":"Nível","data.phalanx.none":"Nenhuma phalanx","data.phalanx.total":"Total: {count}","data.phalanx.empty":"Nível desconhecido: {count}","data.phalanx.updateButton":"ATUALIZAR","data.hot.title":"Alvos Quentes","data.hot.desc":"Jogadores espionados recentemente","data.dnp.title":"Não Espionar","data.dnp.duration":"Duração","data.dnp.minutes":"{minutes} min","data.dnp.desc":"Não espione estes jogadores","data.dnp.liveUpdate":"Este recurso exige a atualização ao vivo","data.events.title":"Eventos de Galáxia Recentes","data.events.count":"Total de eventos:","data.events.desc":"Você pode ver os eventos na<br><span class=\"ptreSuccess\">barra do PTRE</span> (<a href=\"{url}\">página da galáxia</a>)","logs.title.all":"Registros - todos os universos","logs.title.universe":"Registros - {universe}","logs.desc":"Apenas registros internos (erros, migrações, etc.), úteis para depuração se você os enviar ao desenvolvedor.<br>Os registros são mantidos por {days} dias (no máximo {max} entradas, todos os universos). A exportação inclui os registros de todos os universos.<br><br>","logs.col.date":"Data","logs.col.universe":"Universo","logs.col.log":"Registro","logs.btn.currentUniverse":"UNIVERSO ATUAL","logs.btn.allUniverses":"TODOS OS UNIVERSOS ({count})","logs.btn.export":"EXPORTAR","logs.btn.purge":"LIMPAR REGISTROS","logs.empty":"Nenhum registro.","galaxy.warn.oglOgi":"OGLight ou OGInfinity está ativo: o EasyPTRE não envia os dados de galáxia.<br>Ele continua buscando os eventos de galáxia para destacar as posições atualizadas.","galaxy.retention":"Retenção: {days} dias","galaxy.lastApi":"Última atualização da API pública: {date}","galaxy.status.notLoaded":"não carregado","galaxy.status.inSync":"sincronizado","galaxy.status.cacheAhead":"cache à frente (+{count})","galaxy.col.galaxy":"Galáxia","galaxy.col.stored":"Sistemas armazenados","galaxy.col.cached":"Sistemas em cache","galaxy.col.status":"Status do cache","galaxy.empty":"Nenhum dado de galáxia armazenado","galaxy.distribution.legend":"X => 10/10 sistemas atualizados recentemente<br>+ => alguns sistemas atualizados recentemente<br><br>","galaxy.distribution.row":"Galáxia {gala} | {line}","galaxy.section.details":"Detalhes da galáxia","galaxy.section.distribution":"Distribuição","galaxy.section.reset":"Limpar dados de galáxia","galaxy.reset.desc":"Apaga os dados de galáxia deste universo do armazenamento local.","galaxy.btn.purge":"LIMPAR DADOS","galaxy.purge.title":"Apagar dados de galáxia?","galaxy.purge.warning":"Isto vai apagar os dados de galáxia do armazenamento local.","galaxy.purge.advice":"Só é recomendado apagar esses dados se você tiver problemas com o recurso de galáxia<br>ou se estiver há muito tempo sem jogar neste universo.<br><br>","galaxy.purge.confirm":"LIMPAR DADOS, CERTEZA?","tmkeys.title":"Chaves do Tampermonkey","tmkeys.gc.title":"Limpeza automática","tmkeys.gc.desc":"Última execução: {date} (a cada {hours} h)","tmkeys.tkExists":"(TK presente)","tmkeys.tkMissing":"(TK ausente)","tmkeys.current":"(atual)","tmkeys.unknown":"desconhecida","tmkeys.trackedSince":"desconhecida<br><span class=\"ptreSmall\">(rastreado desde {date})</span>","tmkeys.btn.export":"EXPORTAR","tmkeys.btn.purge":"LIMPAR","tmkeys.perUniverse.title":"Chaves do Tampermonkey por universo","tmkeys.perUniverse.desc":"Todas as chaves armazenadas, agrupadas por universo. A Team Key (TK) é mantida ao limpar.<br>Os outros universos são limpos automaticamente: dados de galáxia após {galaxyDays} dias de inatividade, todas as chaves (exceto a TK) após {fullDays} dias.<br><br>","tmkeys.col.universe":"Universo","tmkeys.col.activity":"Última atividade<br><span class=\"ptreSmall\">(última limpeza)</span>","tmkeys.col.keys":"Chaves","tmkeys.col.action":"Ação","tmkeys.perUniverse.empty":"Nenhuma chave por universo encontrada.","tmkeys.backup.title":"Backup da configuração","tmkeys.backup.exportDesc":"A exportação salva num arquivo a configuração (configurações, Team Key, datas de sincronização) de todos os universos. Os dados (galáxia, alvos, listas...) não são exportados.<br>","tmkeys.backup.warning":"O arquivo contém a(s) sua(s) Team Key(s): não o compartilhe.","tmkeys.backup.importDesc":"A importação restaura a configuração a partir de um arquivo exportado: você escolhe os universos a restaurar.","tmkeys.btn.exportAll":"EXPORTAR TUDO","tmkeys.btn.import":"IMPORTAR","tmkeys.btn.cancel":"CANCELAR","tmkeys.config.title":"Configuração do universo atual ({universe})","tmkeys.config.desc":"Armazenada na chave <span class=\"ptreSmall\">{key}</span>. Um valor não armazenado usa o valor padrão.<br><br>","tmkeys.config.col.setting":"Configuração","tmkeys.config.col.value":"Valor","tmkeys.config.col.source":"Origem","tmkeys.config.stored":"armazenado","tmkeys.config.default":"padrão","tmkeys.import.title":"Importar configuração","tmkeys.import.yes":"sim","tmkeys.import.no":"não","tmkeys.import.replaced":"substituída","tmkeys.import.newUniverse":"universo novo","tmkeys.import.warning":"A configuração dos universos selecionados será SUBSTITUÍDA (os valores que não estão no arquivo voltam ao valor padrão). Os dados (galáxia, alvos, listas...) não são alterados.","tmkeys.import.exportedOn":"Arquivo exportado em {date} pelo EasyPTRE {version}.<br><br>","tmkeys.import.col.values":"Valores","tmkeys.import.col.currentConfig":"Config. atual","tmkeys.import.alsoPanel":"Restaurar também a posição do painel do EasyPTRE","tmkeys.import.done":"Configuração importada (universos: {count}). Recarregue a página para aplicá-la.","tmkeys.purge.title":"Apagar as chaves de {universe}?","tmkeys.purge.withTK":"Apagar também a Team Key (TK): todas as chaves deste universo serão apagadas","tmkeys.purge.confirm":"LIMPAR, CERTEZA?","tmkeys.purge.keysTitle":"Chaves a apagar","tmkeys.purge.summary":"Chaves a apagar do universo {universe}: {count}. ","tmkeys.purge.tkKept":"A Team Key (TK) será mantida.","tmkeys.purge.tkDeleted":"A Team Key (TK) será APAGADA.","tmkeys.purge.configReset":" (redefinida: só a Team Key é mantida)"},"en":{"language.name":"English","common.loading":"Loading...","common.yes":"Yes","common.no":"No","common.never":"Never","common.none":"None","ship.202":"Small Cargo","ship.203":"Large Cargo","ship.204":"Light Fighter","ship.205":"Heavy Fighter","ship.206":"Cruiser","ship.207":"Battleship","ship.208":"Colony Ship","ship.209":"Recycler","ship.210":"Espionage Probe","ship.211":"Bomber","ship.212":"Solar Satellite","ship.213":"Destroyer","ship.214":"Deathstar","ship.215":"Battlecruiser","ship.217":"Crawler","ship.218":"Reaper","ship.219":"Pathfinder","ship.unknown":"Ship {id}","maint.import.notJson":"Invalid file: not a JSON file.","maint.import.notConfigExport":"Invalid file: not an EasyPTRE settings export.","maint.import.noUniverse":"Invalid file: no universe settings found.","http.error.invalidResponse":"Invalid PTRE response (HTTP {status})","http.error.unreachable":"Unable to reach PTRE","http.error.timeout":"Timeout","http.error.requestFailed":"PTRE request failed: {reason}","orion.transporters.title":"EasyPTRE: transporters needed for the biggest wave ({wave})","orion.transporters.waveCargo":"Wave cargo: {cargo}","orion.transporters.ship":"{ship}: {amount} ({cargo} each)","orion.button.label":"EasyPTRE: anomaly info","orion.danger.danger":"danger","orion.danger.warning":"warning","orion.danger.safe":"safe","orion.helper.disableInfo":"EasyPTRE Orion Helper: can be disabled<br>in EasyPTRE settings (Enable Orion Helper).","orion.badge.premium":"Premium item","orion.badge.premiumTooltip":"EasyPTRE: Premium item in possible rewards","orion.badge.lithium":"Lithium","orion.badge.lithiumTooltip":"EasyPTRE: Lithium in possible rewards","orion.badge.lithiumReward":"Lithium reward: {amount}","orion.badge.randomShips":"Ships","orion.badge.randomShipsTooltip":"EasyPTRE: random ships in possible rewards: {ships}<br>Unknown types: not counted in MSU/Li","orion.badge.msuLi":"{ratio} MSU/Li","orion.badge.msuLiHours":"{ratio} MSU/Li ({hours}h)","orion.msu.msu":"MSU: {msu}","orion.msu.cost":"Lithium cost: {cost}","orion.msu.costHours":"Lithium cost: {cost} ({hours}h of production: {prod}/h)","orion.msu.randomShips":"Random ships: not counted","orion.msu.target":"Target: {target} MSU/Li (EasyPTRE settings)","orion.sort.msuLi":"Sort by MSU/Li","orion.sort.msu":"Sort by MSU","orion.sort.deliveryFirst":"Delivery missions first","orion.popup.title":"EasyPTRE Orion Box","orion.popup.close":"Close","orion.popup.anomaly":"Anomaly [{coords}]","orion.popup.footer":"Hover an anomaly PTRE icon to preview its info. Click it to pin this pop-up (or replace the pinned one).","simulator.box.show":"Show EasyPTRE Simulator Helper","simulator.box.minimize":"Minimize","simulator.step.load":"Load your fleet: reload button next to your planet (Attacker side)","simulator.step.loadedShips":"Ships: {amount}","simulator.noShipType":"None of these ship types in your fleet","simulator.step.select":"Select your ship type and amount","simulator.step.save":"Save","simulator.step.simulate":"Simulate until no loss","init.missingTeamKey":"No PTRE Team Key: add it in EasyPTRE settings","init.lastEasyPTREUpdate":"Last EasyPTRE update: {date}","init.simulator.researchDetected":"Your research was detected by EasyPTRE and will be sent to the simulator","init.simulator.fleetPageLink":"ingame Fleet page","init.simulator.noLifeformData":"EasyPTRE is installed, but no lifeforms data is saved for <b>{universe}</b>.","init.simulator.visitFleetPage":"Open your {link} in this universe to pre-fill the simulator with your research.","lists.phalanx.updated":"Phalanx updated","lists.player.removed":"{player} removed from the {list} list","lists.player.notInList":"Player is not in the {list} list","lists.player.listFull":"{list} targets list is full: remove a target first","lists.player.added":"Player added to the {list} list","lists.player.alreadyInList":"Player is already in the {list} list","lists.privateStatus.shareable":"shareable (sync to share)","lists.privateStatus.private":"private","lists.agr.targetsAdded":"Targets added to the AGR list: {count}","tools.link.otherMoonFacilities":"Open another moon's facilities","tools.time.now":"now","tools.time.minAgo":"{count} min ago","tools.time.hoursAgo":"{count}h ago","tools.time.daysAgo":"{days}d ago","tools.time.inSec":"in {count}s","notif.toast.title":"PTRE:","notif.toast.close":"Close","notif.galaxy.message":"PTRE: {message}","notif.error.invalidTeamKey":"Invalid Team Key format (TM-XXXX-XXXX-XXXX-XXXX): update it in EasyPTRE settings.","notif.menu.errorTooltip":"<span class=\"ptreError\">EasyPTRE error:</span> {error}<br>Click for details.","notif.menu.updateTooltip":"New EasyPTRE version {version} available.<br>Click the PTRE icon to update.","notif.menu.error":"ERROR","notif.menu.update":"UPDATE ME","web.techs.noClass":"No class","web.techs.classCollector":"Collector","web.techs.classGeneral":"General","web.techs.classDiscoverer":"Discoverer","web.techs.noAllianceClass":"No alliance class","web.techs.allianceClassWarriors":"Warriors","web.techs.allianceClassTraders":"Traders","web.techs.allianceClassResearchers":"Researchers","web.techs.classTitle":"Class","web.techs.classes":"{playerClass} &nbsp;|&nbsp; Alliance: {allianceClass}","web.techs.researchTitle":"Research","web.techs.shipBonusesTitle":"Ship bonuses","web.techs.ships":"Ships","web.techs.speed":"Speed","web.techs.armor":"Armor","web.techs.shield":"Shield","web.techs.weapon":"Weapon","web.techs.cargo":"Cargo","web.techs.fuel":"Fuel","sync.galaxy.pushFailed":"Galaxy push failed ({reason})","sync.activities.pushFailed":"Activities push failed ({reason})","sync.player.title":"Player {player}","sync.fleet.title":"Best known fleet","sync.fleet.summary":"Player: {player} | Fleet points: <b>{points}</b> | <a href=\"{profileUrl}\" target=\"_blank\">PTRE profile</a> | <a href=\"{reportUrl}\" target=\"_blank\">Best spy report</a>","sync.fleet.ship":"Ship","sync.fleet.count":"Count","sync.note.loading":"Loading note...","sync.note.saving":"Saving note...","sync.events.loading":"Loading events...","sync.ranks.loading":"Loading ranks...","sync.ranks.midnight":"at midnight","sync.ranks.points":"{points} pts","sync.ranks.date":"Date","sync.ranks.pointsHeader":"Points","sync.ranks.diff":"Diff","sync.ranks.rank":"Rank","sync.loadingCoords":"Loading info for {coords}...","sync.buddies.outdated":"<span class=\"ptreWarning\">Buddies list may be outdated:</span> <a href=\"{url}\">open the buddies page to update it</a>","sync.buddies.empty":"<span class=\"ptreWarning\">Buddies list is empty:</span> <a href=\"{url}\">open the buddies page to add your friends to this view</a>","sync.buddies.disabled":"Buddies are not used: you can enable them in EasyPTRE settings","sync.targets.privateNotSent":"(private targets not sent: {count})","sync.phalanx.updated":"Phalanx updated. Moons: {count} (min: {min} | max: {max})","sync.phalanx.fetchFailed":"Failed to fetch Account Info","sync.phalanx.notFound":"No phalanx found in Account Info","core.galaxy.actionsTitle":"PTRE actions","core.update.cantReadVersion":"Can't read the latest version","core.update.newVersion":"New version {version} available: <a href=\"{url}\" target=\"_blank\">update EasyPTRE</a>.","core.update.newVersionToast":"New EasyPTRE version available: please update it.","core.update.upToDate":"EasyPTRE is up to date","core.update.httpError":"Error {status} ({statusText})","core.liveUpdate.available":"New Team data available","core.sync.skipped":"Global Sync skipped ({seconds} sec cooldown)","page.toolbar.sentByEasyPTRE":"Sent by EasyPTRE","page.toolbar.sentByOGLOGI":"Sent by OGL/OGI","page.toolbar.friendsPhalanx":"FRIENDS & PHALANX","page.toolbar.galaxyEvents":"GALAXY EVENTS","page.toolbar.fightEvents":"FIGHT EVENTS","page.toolbar.pushStatus":"Activities: {activities} | Galaxy Events: {events}","page.toolbar.targets":"Targets: {count}","page.toolbar.legend":"Pop-up legend","page.toolbar.legendHot":"Hot target","page.toolbar.legendEvent":"Galaxy Event","page.toolbar.legendDnp":"Do Not Probe","page.toolbar.legendNothing":"Nothing","page.toolbar.footer":"Galaxy Pop-up: {popup} | Beta Mode: {beta} | Miner Mode: {miner} | Detected tools: {tools}","page.messages.sendToPTRE":"Send to PTRE","page.messages.counterSpySent":"Counter-espionage sent to PTRE","page.messages.counterSpyAlreadySent":"Counter-espionage already sent to PTRE","page.galaxyBox.title":"EasyPTRE Galaxy Box","page.galaxyBox.close":"Close","page.galaxyBox.itsYou":"This is you, but you already know that, right?","page.galaxyBox.positionChanged":"This position changed recently!","page.galaxyBox.dnp":"Do not probe {player} for {minutes} min","page.galaxyBox.hot":"{player} recently spied and shared with PTRE","page.galaxyBox.info":"Information","page.galaxyBox.profile":"PTRE profile","page.galaxyBox.activityTable":"Activity table","page.galaxyBox.newEvents":"New galaxy events","page.galaxyBox.actions":"Actions","page.galaxyBox.fleet":"FLEET","page.galaxyBox.addToList":"ADD TO LIST","page.galaxyBox.removeFromList":"REMOVE FROM LIST","page.galaxyBox.syncTargets":"SYNC TARGETS","page.galaxyBox.dnpButton":"DNP","page.galaxyBox.dnpButtonMore":"DNP (+)","page.galaxyBox.notes":"Notes (shared with your PTRE Team)","page.galaxyBox.saveNote":"SAVE NOTE","page.galaxyBox.ranks":"Points and ranks, last days","page.galaxyBox.ranksDelay":"Ranks are loaded after 2 seconds...","page.galaxyBox.deepSpace":"Deep space","page.galaxyBox.nothingHere":"Nothing here...","nav.overview":"Overview","nav.settings":"Settings","nav.galaxyEvents":"Galaxy Events","nav.fightEvents":"Fight Events","nav.friendsPhalanx":"Friends & Phalanx","nav.sharedData":"Shared Data","nav.ptreTargets":"PTRE Targets","nav.agrTargets":"AGR Targets","nav.sharedNotes":"Shared Notes","nav.help":"Help","nav.toolsCompat":"Tools Compat","nav.changelog":"Changelog","nav.updates":"Updates","nav.galaxy":"Galaxy","nav.logs":"Logs","nav.tmKeys":"TM Keys","menu.header.dragTitle":"Drag to move, double-click to reset position","menu.header.previous":"Previous","menu.header.previousTitle":"Previous view","menu.header.refresh":"Refresh","menu.header.refreshTitle":"Refresh view","menu.header.close":"Close","menu.header.closeTitle":"Close (Escape)","menu.footer.website":"PTRE website","menu.footer.donate":"Donate","overview.title":"EasyPTRE Overview","overview.team.title":"Team","overview.team.name":"Team name:","overview.team.nameDesc":"<a href=\"{url}\" target=\"_blank\">Manage your Team on PTRE</a>","overview.team.phalanx":"Phalanx:","overview.team.phalanxDesc":"Last update: {date}","overview.team.hot":"Hot targets:","overview.team.hotDesc":"Recent spy reports","overview.team.galaxyEvents":"Galaxy Events:","overview.team.galaxyEventsDesc":"Changes detected by your Team, not yet in the public API","overview.team.dnp":"Do Not Probe list:","overview.team.dnpDesc":"Added from the galaxy","overview.syncButton":"SYNC DATA","overview.syncing":"SYNCING...","overview.sync.title":"Synchronization","overview.sync.global":"Last Global Sync:","overview.sync.globalDesc":"All data (phalanx, targets, Team data), both ways","overview.sync.teamData":"Last Team data sync:","overview.sync.teamDataDesc":"Hot spy reports, Do Not Probe list, galaxy events (galaxy page, Live Update, Global Sync)","overview.sync.lifeforms":"Lifeforms research:","overview.sync.lifeformsDesc":"Updated from the <a href=\"{fleetUrl}\">Fleet page</a>, synced to <a href=\"{ptreUrl}\" target=\"_blank\">PTRE</a>","overview.tools.title":"Tools","overview.tools.detected":"Detected tools:","overview.tools.detectedDesc":"Other tools running","overview.error":"<span class=\"ptreBold\">ERROR:</span> {error}","overview.errorDesc":"Removed by the next successful sync or when the Team Key changes.","settings.teamKey.format":"Looks like: TM-XXXX-XXXX-XXXX-XXXX","settings.teamKey.missing":"Add your PTRE Team Key","settings.teamKey.invalid":"Invalid PTRE Team Key","settings.teamKey.teamName":"Team name:","settings.title":"EasyPTRE Settings","settings.label":"{label}:","settings.autoSave":"Saved automatically (some settings apply on next page load)","settings.saved":"Saved","settings.recommendedOn":"Recommended: ON.","settings.recommendedOff":"Recommended: OFF.","settings.language.title":"Language","settings.language.label":"Language:","settings.language.desc":"Auto: OGame language. Debug texts stay in English. Game pages are translated on next page load.","settings.language.auto":"Auto ({language})","settings.team.title":"Team","settings.teamKey.wrongFormat":"Wrong Team Key format: not saved","settings.features.title":"Features","settings.features.buddiesDesc":"Never shared nor stored by PTRE. <a href=\"{url}\">Update</a>.<br>(Last update: {date})","settings.features.galaxyPopupDesc":"Adds a PTRE icon next to players in the galaxy.","settings.features.galaxyPopupMinerMode":"Disable Miner Mode to enable it.","settings.features.toggleEventsDesc":"Requires the OGame option \"Always show events\" set to \"Hide\".","settings.features.simulatorHelperDesc":"Combat simulator: keep only one ship type of your loaded fleet, with a chosen amount (e.g. for Orion anomaly waves).","settings.orion.title":"Orion","settings.orion.militaryTopDesc":"Show players of the universe military top X ({range}).","settings.orion.systemRangeDesc":"... located within Y systems around the anomaly ({range}).","settings.orion.helperDesc":"MSU per Lithium badges on scanner results, transporters needed on delivery missions.","settings.orion.msuTargetDesc":"MSU per Lithium badge colors ({range}): {above}, {near}, {below}.","settings.orion.msuAbove":"above target","settings.orion.msuNear":"above 75% of target","settings.orion.msuBelow":"below","settings.orion.msuNeedsHelper":"Enable Orion Helper to use it.","settings.advanced.title":"Advanced","settings.advanced.betaDesc":"No Beta feature at the moment. Previous one: Galaxy Pop-up (Jan 2026).","settings.advanced.debugDesc":"Displays debug information in the console.","settings.advanced.minerModeDesc":"Fewer UX improvements, but you still help your Team.<br>Disables active features (Galaxy Toolbar, Galaxy Pop-up).","config.teamKey":"PTRE Team Key","config.improveAGRSpyTable":"Improve AGR spy table","config.addBuddiesToFriendsAndPhalanx":"Add buddies to Friends & Phalanx","config.enableGalaxyPopup":"Enable Galaxy Pop-up","config.toggleEventsOverview":"Toggle events on Overview page","config.enableSimulatorHelper":"Enable Simulator Helper","config.orionMilitaryTop":"Orion anomalies - Military top","config.orionSystemRange":"Orion anomalies - Systems range","config.enableOrionHelper":"Enable Orion Helper","config.orionMsuTarget":"Orion Helper - MSU/Li target","config.enableBetaMode":"Enable Beta Mode","config.enableConsoleDebug":"Enable Debug Mode","config.enableMinerMode":"Enable Miner Mode","help.title":"Help","help.purposeTitle":"EasyPTRE","help.purpose":"EasyPTRE shares spy reports, activities and galaxy events with your PTRE Team, alone or with AGR, OGLight or Infinity. Every feature is described in the guide on the PTRE website.","help.guideButton":"EASYPTRE GUIDE","help.teamKeyTitle":"Team Key","help.teamKey":"Create your Team on <a href=\"{url}\" target=\"_blank\">PTRE</a> (or ask your teammates for its Team Key: TM-XXXX-XXXX-XXXX-XXXX), then paste it in Settings.","help.moreTitle":"Need more help?","help.more":"Ask us on <a href=\"{url}\" target=\"_blank\">Discord</a>.","changelog.title":"Changelog","changelog.lastVersions":"Last versions (in English):","changelog.fullLink":"Full changelog on GitHub","updates.title":"EasyPTRE Updates","updates.check.title":"Check for updates","updates.check.lastCheck":"Last check: {date}","updates.check.button":"CHECK NOW","updates.check.checking":"Checking...","updates.auto.title":"Automatic updates","updates.auto.text":"Tampermonkey updates EasyPTRE automatically, but it may take some time.","updates.manual.title":"Manual update","updates.manual.intro":"To update now:","updates.manual.step1":"Click the Tampermonkey icon in the top right corner of your browser","updates.manual.step2":"Click \"Dashboard\"","updates.manual.step3":"Open the \"Installed Userscripts\" tab","updates.manual.step4":"Tick the \"EasyPTRE\" checkbox","updates.manual.step5":"In the \"Please choose an option\" menu, select \"Trigger update\"","updates.manual.step6":"Press \"Start\"","updates.manual.step7":"If Tampermonkey proposes \"Overwrite\", accept it","compat.title":"Tools Compatibility","compat.oglOgi":"OGLight or Infinity is enabled: some EasyPTRE features are disabled to leave priority to OGL / OGI. Add your PTRE Team Key in OGL / OGI too.","compat.oglOgiStill":"EasyPTRE still handles:","compat.oglOgiTask1":"Galaxy Event Explorer info (galaxy page)","compat.oglOgiTask2":"Lifeforms / combat research sync (for PTRE spy reports)","compat.oglOgiTask3":"Phalanx sharing (galaxy page and Discord)","compat.agr":"AGR is enabled: your AGR target lists can be synced with PTRE.","compat.none":"No other tool detected (AGR / OGLight / Infinity): every EasyPTRE feature is enabled.","targets.manageLink":"<a href=\"{url}\" target=\"_blank\">Manage the list on the PTRE website</a>","targets.reloadButton":"RELOAD LIST","targets.syncButton":"SYNC TARGETS","targets.fleetButton":"FLEET","targets.profileLink":"Profile","targets.header.player":"Player","targets.header.type":"Type","targets.header.fleet":"Fleet","targets.header.profile":"PTRE profile","targets.header.private":"Keep private","targets.header.remove":"Remove","targets.privateStatusChanged":"Target is now {status}","targets.agr.title":"AGR target list","targets.agr.disabled":"AGR is not enabled.","targets.agr.desc":"Based on your AGR lists (targets: {count})","targets.agr.empty":"No AGR target.","targets.ptre.title":"PTRE Team target list","targets.ptre.desc":"Shared with your Team (targets: {targets}, <span class=\"ptreSuccess\">HOT</span> recently spied by your Team: {hot})","targets.ptre.empty":"No PTRE target: sync targets to get your Team list.","targets.ptre.hot":"HOT","targets.ptre.hotTitle":"Recently spied and shared with PTRE by your Team","targets.ptre.target":"Target","data.title":"Synced data","data.player":"Player","data.phalanx.title":"Phalanx","data.phalanx.coords":"Coords","data.phalanx.level":"Level","data.phalanx.none":"No phalanx","data.phalanx.total":"Total: {count}","data.phalanx.empty":"Unknown level: {count}","data.phalanx.updateButton":"UPDATE","data.hot.title":"Hot targets","data.hot.desc":"Players recently spied","data.dnp.title":"Do Not Probe","data.dnp.duration":"Duration","data.dnp.minutes":"{minutes} min","data.dnp.desc":"Do not probe these players","data.dnp.liveUpdate":"Requires Live Update","data.events.title":"Recent galaxy events","data.events.count":"Galaxy Events count:","data.events.desc":"Displayed in the <span class=\"ptreSuccess\">PTRE toolbar</span><br>of the <a href=\"{url}\">galaxy page</a>","logs.title.all":"Logs - all universes","logs.title.universe":"Logs - {universe}","logs.desc":"Internal logs only (errors, migrations, etc) for debug purposes if you share it with developer.<br>Logs are kept {days} days ({max} entries max, all universes). Export contains the logs of every universes.<br><br>","logs.col.date":"Date","logs.col.universe":"Universe","logs.col.log":"Log","logs.btn.currentUniverse":"CURRENT UNIVERSE","logs.btn.allUniverses":"ALL UNIVERSES ({count})","logs.btn.export":"EXPORT","logs.btn.purge":"PURGE LOGS","logs.empty":"No logs.","galaxy.warn.oglOgi":"OGLight or OGInfinity is enabled: EasyPTRE is not managing galaxy pushs.<br>EasyPTRE still get Galaxy events to highlight updated positions.","galaxy.retention":"Retention: {days} days","galaxy.lastApi":"Last Public API Update: {date}","galaxy.status.notLoaded":"not loaded","galaxy.status.inSync":"in sync","galaxy.status.cacheAhead":"cache ahead (+{count})","galaxy.col.galaxy":"Galaxy","galaxy.col.stored":"Systems in storage","galaxy.col.cached":"Systems in cache","galaxy.col.status":"Cache status","galaxy.empty":"No galaxy data in storage","galaxy.distribution.legend":"X => 10/10 systems recently updated<br>+ => some systems recently updated<br><br>","galaxy.distribution.row":"Galaxy {gala} | {line}","galaxy.section.details":"Galaxy details","galaxy.section.distribution":"Distribution","galaxy.section.reset":"Reset galaxy data","galaxy.reset.desc":"Deletes galaxy data of this universe from local storage.","galaxy.btn.purge":"PURGE DATA","galaxy.purge.title":"Delete Galaxy data?","galaxy.purge.warning":"This will delete galaxy data from local storage.","galaxy.purge.advice":"It is recommended to delete this data only if you have issues with the galaxy feature<br>or if you have not played this universe for a long time.<br><br>","galaxy.purge.confirm":"PURGE DATA, REALLY?","tmkeys.title":"Tampermonkey Keys","tmkeys.gc.title":"Garbage Collection","tmkeys.gc.desc":"Last run: {date} (every {hours}h)","tmkeys.tkExists":"(TK exists)","tmkeys.tkMissing":"(TK missing)","tmkeys.current":"(current)","tmkeys.unknown":"unknown","tmkeys.trackedSince":"unknown<br><span class=\"ptreSmall\">(tracked since {date})</span>","tmkeys.btn.export":"EXPORT","tmkeys.btn.purge":"PURGE","tmkeys.perUniverse.title":"Tampermonkey Keys per Universe","tmkeys.perUniverse.desc":"All stored keys grouped by universe. The Team Key (TK) is preserved when purging.<br>Other universes are automatically cleaned by Garbage Collection: galaxy data after {galaxyDays} days of inactivity, every key (except TK) after {fullDays} days.<br><br>","tmkeys.col.universe":"Universe","tmkeys.col.activity":"Last activity<br><span class=\"ptreSmall\">(last GC)</span>","tmkeys.col.keys":"Keys","tmkeys.col.action":"Action","tmkeys.perUniverse.empty":"No per-universe keys found.","tmkeys.backup.title":"Configuration backup","tmkeys.backup.exportDesc":"Export saves the configuration (settings, Team Key, sync dates) of every universe in a file. Data (galaxy, targets, lists...) is not exported.<br>","tmkeys.backup.warning":"The file contains your Team Key(s): do not share it.","tmkeys.backup.importDesc":"Import restores the configuration from an exported file: you choose the universes to restore.","tmkeys.btn.exportAll":"EXPORT ALL","tmkeys.btn.import":"IMPORT","tmkeys.btn.cancel":"CANCEL","tmkeys.config.title":"Current universe configuration ({universe})","tmkeys.config.desc":"Stored in key <span class=\"ptreSmall\">{key}</span>. A value not stored uses its default value.<br><br>","tmkeys.config.col.setting":"Setting","tmkeys.config.col.value":"Value","tmkeys.config.col.source":"Source","tmkeys.config.stored":"stored","tmkeys.config.default":"default","tmkeys.import.title":"Import configuration","tmkeys.import.yes":"yes","tmkeys.import.no":"no","tmkeys.import.replaced":"replaced","tmkeys.import.newUniverse":"new universe","tmkeys.import.warning":"The configuration of the selected universes will be REPLACED (values not in the file get their default value). Data (galaxy, targets, lists...) is not modified.","tmkeys.import.exportedOn":"File exported on {date} by EasyPTRE {version}.<br><br>","tmkeys.import.col.values":"Values","tmkeys.import.col.currentConfig":"Current config","tmkeys.import.alsoPanel":"Also restore the EasyPTRE panel position","tmkeys.import.done":"Configuration imported ({count} universe(s)). Reload the page to apply it.","tmkeys.purge.title":"Delete keys for {universe}?","tmkeys.purge.withTK":"Also delete the Team Key (TK): every key of this universe will be deleted","tmkeys.purge.confirm":"PURGE, REALLY?","tmkeys.purge.keysTitle":"Keys to delete","tmkeys.purge.summary":"This will delete {count} key(s) for universe {universe}. ","tmkeys.purge.tkKept":"The Team Key (TK) will be preserved.","tmkeys.purge.tkDeleted":"The Team Key (TK) will be DELETED.","tmkeys.purge.configReset":" (reset: only the Team Key is kept)"},"es":{"language.name":"Español","common.loading":"Cargando...","common.yes":"Sí","common.no":"No","common.never":"Nunca","common.none":"Ninguno","ship.202":"Nave pequeña de carga","ship.203":"Nave grande de carga","ship.204":"Cazador ligero","ship.205":"Cazador pesado","ship.206":"Crucero","ship.207":"Nave de batalla","ship.208":"Colonizador","ship.209":"Reciclador","ship.210":"Sonda de espionaje","ship.211":"Bombardero","ship.212":"Satélite solar","ship.213":"Destructor","ship.214":"Estrella de la muerte","ship.215":"Acorazado","ship.217":"Taladrador","ship.218":"Segador","ship.219":"Explorador","ship.unknown":"Nave {id}","maint.import.notJson":"Archivo no válido: no es un archivo JSON.","maint.import.notConfigExport":"Archivo no válido: no es una exportación de ajustes de EasyPTRE.","maint.import.noUniverse":"Archivo no válido: no se encontraron ajustes de universo.","http.error.invalidResponse":"Respuesta de PTRE no válida (HTTP {status})","http.error.unreachable":"No se puede conectar con PTRE","http.error.timeout":"Tiempo de espera agotado","http.error.requestFailed":"Error en la petición a PTRE: {reason}","orion.transporters.title":"EasyPTRE: naves de carga necesarias para la oleada más grande ({wave})","orion.transporters.waveCargo":"Carga de la oleada: {cargo}","orion.transporters.ship":"{ship}: {amount} ({cargo} cada una)","orion.button.label":"EasyPTRE: info de la anomalía","orion.danger.danger":"peligro","orion.danger.warning":"atención","orion.danger.safe":"seguro","orion.helper.disableInfo":"EasyPTRE Orion Helper: se puede desactivar<br>en los ajustes de EasyPTRE (Activar Orion Helper).","orion.badge.premium":"Objeto premium","orion.badge.premiumTooltip":"EasyPTRE: objeto premium entre las recompensas posibles","orion.badge.lithium":"Litio","orion.badge.lithiumTooltip":"EasyPTRE: litio entre las recompensas posibles","orion.badge.lithiumReward":"Recompensa de litio: {amount}","orion.badge.randomShips":"Naves","orion.badge.randomShipsTooltip":"EasyPTRE: naves aleatorias entre las recompensas posibles: {ships}<br>Tipos desconocidos: no se cuentan en el MSU/Li","orion.badge.msuLi":"{ratio} MSU/Li","orion.badge.msuLiHours":"{ratio} MSU/Li ({hours}h)","orion.msu.msu":"MSU: {msu}","orion.msu.cost":"Coste de litio: {cost}","orion.msu.costHours":"Coste de litio: {cost} ({hours}h de producción: {prod}/h)","orion.msu.randomShips":"Naves aleatorias: no contadas","orion.msu.target":"Objetivo: {target} MSU/Li (ajustes de EasyPTRE)","orion.sort.msuLi":"Ordenar por MSU/Li","orion.sort.msu":"Ordenar por MSU","orion.sort.deliveryFirst":"Misiones de entrega primero","orion.popup.title":"EasyPTRE Orion Box","orion.popup.close":"Cerrar","orion.popup.anomaly":"Anomalía [{coords}]","orion.popup.footer":"Pasa el ratón sobre el icono PTRE de una anomalía para ver su info. Haz clic para fijar este pop-up (o reemplazar el fijado).","simulator.box.show":"Mostrar EasyPTRE Simulator Helper","simulator.box.minimize":"Minimizar","simulator.step.load":"Carga tu flota: botón de recarga junto a tu planeta (lado del atacante)","simulator.step.loadedShips":"Naves: {amount}","simulator.noShipType":"Ninguno de estos tipos de nave en tu flota","simulator.step.select":"Elige el tipo de nave y la cantidad","simulator.step.save":"Guarda","simulator.step.simulate":"Simula hasta no tener pérdidas","init.missingTeamKey":"Sin Team Key de PTRE: añádela en los ajustes de EasyPTRE","init.lastEasyPTREUpdate":"Última actualización de EasyPTRE: {date}","init.simulator.researchDetected":"EasyPTRE ha detectado tus investigaciones y las enviará al simulador","init.simulator.fleetPageLink":"página Flota del juego","init.simulator.noLifeformData":"EasyPTRE está instalado, pero no hay datos de formas de vida guardados para <b>{universe}</b>.","init.simulator.visitFleetPage":"Abre tu {link} en este universo para rellenar el simulador con tus investigaciones.","lists.phalanx.updated":"Phalanx actualizado","lists.player.removed":"{player} eliminado de la lista {list}","lists.player.notInList":"El jugador no está en la lista {list}","lists.player.listFull":"La lista de objetivos {list} está llena: elimina un objetivo primero","lists.player.added":"Jugador añadido a la lista {list}","lists.player.alreadyInList":"El jugador ya está en la lista {list}","lists.privateStatus.shareable":"compartible (sincroniza para compartir)","lists.privateStatus.private":"privado","lists.agr.targetsAdded":"Objetivos añadidos a la lista AGR: {count}","tools.link.otherMoonFacilities":"Abrir las instalaciones de otra luna","tools.time.now":"ahora","tools.time.minAgo":"hace {count} min","tools.time.hoursAgo":"hace {count} h","tools.time.daysAgo":"hace {days} d","tools.time.inSec":"en {count} s","notif.toast.title":"PTRE:","notif.toast.close":"Cerrar","notif.galaxy.message":"PTRE: {message}","notif.error.invalidTeamKey":"Formato de Team Key no válido (TM-XXXX-XXXX-XXXX-XXXX): corrígela en los ajustes de EasyPTRE.","notif.menu.errorTooltip":"<span class=\"ptreError\">Error de EasyPTRE:</span> {error}<br>Haz clic para ver los detalles.","notif.menu.updateTooltip":"Nueva versión {version} de EasyPTRE disponible.<br>Haz clic en el icono PTRE para actualizar.","notif.menu.error":"ERROR","notif.menu.update":"ACTUALÍZAME","web.techs.noClass":"Sin clase","web.techs.classCollector":"Recolector","web.techs.classGeneral":"General","web.techs.classDiscoverer":"Descubridor","web.techs.noAllianceClass":"Sin clase de alianza","web.techs.allianceClassWarriors":"Guerreros","web.techs.allianceClassTraders":"Comerciantes","web.techs.allianceClassResearchers":"Investigadores","web.techs.classTitle":"Clase","web.techs.classes":"{playerClass} &nbsp;|&nbsp; Alianza: {allianceClass}","web.techs.researchTitle":"Investigaciones","web.techs.shipBonusesTitle":"Bonificaciones de naves","web.techs.ships":"Naves","web.techs.speed":"Velocidad","web.techs.armor":"Blindaje","web.techs.shield":"Escudo","web.techs.weapon":"Armas","web.techs.cargo":"Carga","web.techs.fuel":"Combustible","sync.galaxy.pushFailed":"Error al enviar la galaxia ({reason})","sync.activities.pushFailed":"Error al enviar las actividades ({reason})","sync.player.title":"Jugador {player}","sync.fleet.title":"Mejor flota conocida","sync.fleet.summary":"Jugador: {player} | Puntos de flota: <b>{points}</b> | <a href=\"{profileUrl}\" target=\"_blank\">Perfil PTRE</a> | <a href=\"{reportUrl}\" target=\"_blank\">Mejor informe de espionaje</a>","sync.fleet.ship":"Nave","sync.fleet.count":"Cantidad","sync.note.loading":"Cargando nota...","sync.note.saving":"Guardando nota...","sync.events.loading":"Cargando eventos...","sync.ranks.loading":"Cargando clasificaciones...","sync.ranks.midnight":"a medianoche","sync.ranks.points":"{points} pts","sync.ranks.date":"Fecha","sync.ranks.pointsHeader":"Puntos","sync.ranks.diff":"Dif.","sync.ranks.rank":"Posición","sync.loadingCoords":"Cargando info de {coords}...","sync.buddies.outdated":"<span class=\"ptreWarning\">La lista de amigos puede estar desactualizada:</span> <a href=\"{url}\">abre la página de amigos para actualizarla</a>","sync.buddies.empty":"<span class=\"ptreWarning\">La lista de amigos está vacía:</span> <a href=\"{url}\">abre la página de amigos para añadirlos a esta vista</a>","sync.buddies.disabled":"Los amigos no se usan: puedes activarlos en los ajustes de EasyPTRE","sync.targets.privateNotSent":"(objetivos privados no enviados: {count})","sync.phalanx.updated":"Phalanx actualizados. Lunas: {count} (mín: {min} | máx: {max})","sync.phalanx.fetchFailed":"Error al obtener la info de la cuenta","sync.phalanx.notFound":"No se encontró ningún phalanx en la info de la cuenta","core.galaxy.actionsTitle":"Acciones PTRE","core.update.cantReadVersion":"No se puede leer la última versión","core.update.newVersion":"Nueva versión {version} disponible: <a href=\"{url}\" target=\"_blank\">actualiza EasyPTRE</a>.","core.update.newVersionToast":"Nueva versión de EasyPTRE disponible: actualízala.","core.update.upToDate":"EasyPTRE está actualizado","core.update.httpError":"Error {status} ({statusText})","core.liveUpdate.available":"Nuevos datos del equipo disponibles","core.sync.skipped":"Sincronización global omitida (espera de {seconds} s)","page.toolbar.sentByEasyPTRE":"Enviado por EasyPTRE","page.toolbar.sentByOGLOGI":"Enviado por OGL/OGI","page.toolbar.friendsPhalanx":"AMIGOS Y PHALANX","page.toolbar.galaxyEvents":"EVENTOS DE GALAXIA","page.toolbar.fightEvents":"EVENTOS DE COMBATE","page.toolbar.pushStatus":"Actividades: {activities} | Eventos de galaxia: {events}","page.toolbar.targets":"Objetivos: {count}","page.toolbar.legend":"Leyenda del pop-up","page.toolbar.legendHot":"Objetivo Hot","page.toolbar.legendEvent":"Evento de galaxia","page.toolbar.legendDnp":"No sondear (DNP)","page.toolbar.legendNothing":"Nada","page.toolbar.footer":"Galaxy Pop-up: {popup} | Beta Mode: {beta} | Miner Mode: {miner} | Herramientas detectadas: {tools}","page.messages.sendToPTRE":"Enviar a PTRE","page.messages.counterSpySent":"Contraespionaje enviado a PTRE","page.messages.counterSpyAlreadySent":"Contraespionaje ya enviado a PTRE","page.galaxyBox.title":"EasyPTRE Galaxy Box","page.galaxyBox.close":"Cerrar","page.galaxyBox.itsYou":"Eres tú, pero eso ya lo sabías, ¿verdad?","page.galaxyBox.positionChanged":"¡Esta posición ha cambiado recientemente!","page.galaxyBox.dnp":"No sondees a {player} durante {minutes} min","page.galaxyBox.hot":"{player} espiado recientemente y compartido con PTRE","page.galaxyBox.info":"Información","page.galaxyBox.profile":"Perfil PTRE","page.galaxyBox.activityTable":"Tabla de actividad","page.galaxyBox.newEvents":"Nuevos eventos de la galaxia","page.galaxyBox.actions":"Acciones","page.galaxyBox.fleet":"FLOTA","page.galaxyBox.addToList":"AÑADIR A LA LISTA","page.galaxyBox.removeFromList":"QUITAR DE LA LISTA","page.galaxyBox.syncTargets":"SINCRONIZAR OBJETIVOS","page.galaxyBox.dnpButton":"DNP","page.galaxyBox.dnpButtonMore":"DNP (+)","page.galaxyBox.notes":"Notas (compartidas con tu equipo PTRE)","page.galaxyBox.saveNote":"GUARDAR NOTA","page.galaxyBox.ranks":"Puntos y clasificación, últimos días","page.galaxyBox.ranksDelay":"La clasificación se carga tras 2 segundos...","page.galaxyBox.deepSpace":"Espacio profundo","page.galaxyBox.nothingHere":"Nada por aquí...","nav.overview":"Vista general","nav.settings":"Ajustes","nav.galaxyEvents":"Eventos de galaxia","nav.fightEvents":"Eventos de combate","nav.friendsPhalanx":"Amigos y Phalanx","nav.sharedData":"Datos compartidos","nav.ptreTargets":"Objetivos PTRE","nav.agrTargets":"Objetivos AGR","nav.sharedNotes":"Notas compartidas","nav.help":"Ayuda","nav.toolsCompat":"Compatibilidad","nav.changelog":"Novedades","nav.updates":"Actualizaciones","nav.galaxy":"Galaxia","nav.logs":"Registros","nav.tmKeys":"Claves TM","menu.header.dragTitle":"Arrastra para mover, doble clic para restablecer la posición","menu.header.previous":"Atrás","menu.header.previousTitle":"Vista anterior","menu.header.refresh":"Actualizar","menu.header.refreshTitle":"Actualizar la vista","menu.header.close":"Cerrar","menu.header.closeTitle":"Cerrar (Esc)","menu.footer.website":"Web de PTRE","menu.footer.donate":"Donar","overview.title":"EasyPTRE - Vista general","overview.team.title":"Equipo","overview.team.name":"Nombre del equipo:","overview.team.nameDesc":"<a href=\"{url}\" target=\"_blank\">Gestiona tu equipo en PTRE</a>","overview.team.phalanx":"Phalanx:","overview.team.phalanxDesc":"Última actualización: {date}","overview.team.hot":"Objetivos Hot:","overview.team.hotDesc":"Informes de espionaje recientes","overview.team.galaxyEvents":"Eventos de galaxia:","overview.team.galaxyEventsDesc":"Cambios detectados por tu equipo, aún no presentes en la API pública","overview.team.dnp":"Lista No sondear (DNP):","overview.team.dnpDesc":"Añadidos desde la galaxia","overview.syncButton":"SINCRONIZAR","overview.syncing":"SINCRONIZANDO...","overview.sync.title":"Sincronización","overview.sync.global":"Última sincronización global:","overview.sync.globalDesc":"Todos los datos (phalanx, objetivos, datos del equipo), en ambos sentidos","overview.sync.teamData":"Última sincronización de datos del equipo:","overview.sync.teamDataDesc":"Informes Hot, lista No sondear, eventos de la galaxia (página galaxia, Live Update, sincronización global)","overview.sync.lifeforms":"Investigaciones de formas de vida:","overview.sync.lifeformsDesc":"Actualizadas desde la <a href=\"{fleetUrl}\">página Flota</a>, sincronizadas con <a href=\"{ptreUrl}\" target=\"_blank\">PTRE</a>","overview.tools.title":"Herramientas","overview.tools.detected":"Herramientas detectadas:","overview.tools.detectedDesc":"Otras herramientas activas","overview.error":"<span class=\"ptreBold\">ERROR:</span> {error}","overview.errorDesc":"Se borra con la próxima sincronización correcta o al cambiar la Team Key.","settings.teamKey.format":"Formato: TM-XXXX-XXXX-XXXX-XXXX","settings.teamKey.missing":"Añade tu Team Key de PTRE","settings.teamKey.invalid":"Team Key de PTRE no válida","settings.teamKey.teamName":"Nombre del equipo:","settings.title":"EasyPTRE - Ajustes","settings.label":"{label}:","settings.autoSave":"Se guardan automáticamente (algunos se aplican al recargar la página)","settings.saved":"Guardado","settings.recommendedOn":"Recomendado: activado.","settings.recommendedOff":"Recomendado: desactivado.","settings.language.title":"Idioma","settings.language.label":"Idioma:","settings.language.desc":"Auto: idioma de OGame. Los textos de debug se quedan en inglés. Las páginas del juego se traducen en la próxima carga.","settings.language.auto":"Auto ({language})","settings.team.title":"Equipo","settings.teamKey.wrongFormat":"Formato de Team Key incorrecto: no guardada","settings.features.title":"Funciones","settings.features.buddiesDesc":"Nunca compartida ni guardada por PTRE. <a href=\"{url}\">Actualizar</a>.<br>(Última actualización: {date})","settings.features.galaxyPopupDesc":"Añade un icono PTRE junto a los jugadores en la galaxia.","settings.features.galaxyPopupMinerMode":"Desactiva el Miner Mode para activarlo.","settings.features.toggleEventsDesc":"Requiere la opción de OGame \"Mostrar siempre los eventos\" en \"Ocultar\".","settings.features.simulatorHelperDesc":"Simulador de batalla: conserva solo un tipo de nave de tu flota cargada, con la cantidad elegida (p. ej. para las oleadas de las anomalías Orion).","settings.orion.title":"Orion","settings.orion.militaryTopDesc":"Mostrar los jugadores del top militar X del universo ({range}).","settings.orion.systemRangeDesc":"... situados a menos de Y sistemas de la anomalía ({range}).","settings.orion.helperDesc":"Insignias MSU por litio en el escáner, naves de carga necesarias en las misiones de entrega.","settings.orion.msuTargetDesc":"Colores de las insignias MSU por litio ({range}): {above}, {near}, {below}.","settings.orion.msuAbove":"por encima del objetivo","settings.orion.msuNear":"por encima del 75% del objetivo","settings.orion.msuBelow":"por debajo","settings.orion.msuNeedsHelper":"Activa Orion Helper para usarlo.","settings.advanced.title":"Avanzado","settings.advanced.betaDesc":"No hay funciones Beta por ahora. La anterior: Galaxy Pop-up (ene. 2026).","settings.advanced.debugDesc":"Muestra información de debug en la consola.","settings.advanced.minerModeDesc":"Menos mejoras de interfaz, pero sigues ayudando a tu equipo.<br>Desactiva las funciones activas (Galaxy Toolbar, Galaxy Pop-up).","config.teamKey":"Team Key de PTRE","config.improveAGRSpyTable":"Mejorar la tabla de espionaje de AGR","config.addBuddiesToFriendsAndPhalanx":"Añadir amigos a la vista Amigos y Phalanx","config.enableGalaxyPopup":"Activar Galaxy Pop-up","config.toggleEventsOverview":"Botón de eventos en Vista general","config.enableSimulatorHelper":"Activar Simulator Helper","config.orionMilitaryTop":"Anomalías Orion - Top militar","config.orionSystemRange":"Anomalías Orion - Alcance en sistemas","config.enableOrionHelper":"Activar Orion Helper","config.orionMsuTarget":"Orion Helper - Objetivo MSU/Li","config.enableBetaMode":"Activar Beta Mode","config.enableConsoleDebug":"Activar Debug Mode","config.enableMinerMode":"Activar Miner Mode","help.title":"Ayuda","help.purposeTitle":"EasyPTRE","help.purpose":"EasyPTRE comparte informes de espionaje, actividades y eventos de la galaxia con tu equipo PTRE, solo o junto con AGR, OGLight o Infinity. Cada función se describe en la guía de la web de PTRE.","help.guideButton":"GUÍA DE EASYPTRE","help.teamKeyTitle":"Team Key","help.teamKey":"Crea tu equipo en <a href=\"{url}\" target=\"_blank\">PTRE</a> (o pide su Team Key a tus compañeros: TM-XXXX-XXXX-XXXX-XXXX) y pégala en los Ajustes.","help.moreTitle":"¿Necesitas ayuda?","help.more":"Pregúntanos en <a href=\"{url}\" target=\"_blank\">Discord</a>.","changelog.title":"Novedades","changelog.lastVersions":"Últimas versiones (en inglés):","changelog.fullLink":"Changelog completo en GitHub","updates.title":"EasyPTRE - Actualizaciones","updates.check.title":"Buscar actualizaciones","updates.check.lastCheck":"Última comprobación: {date}","updates.check.button":"COMPROBAR","updates.check.checking":"Comprobando...","updates.auto.title":"Actualizaciones automáticas","updates.auto.text":"Tampermonkey actualiza EasyPTRE automáticamente, pero puede tardar un poco.","updates.manual.title":"Actualización manual","updates.manual.intro":"Para actualizar ahora:","updates.manual.step1":"Haz clic en el icono de Tampermonkey, arriba a la derecha del navegador","updates.manual.step2":"Haz clic en \"Panel de control\"","updates.manual.step3":"Abre la pestaña de los scripts instalados","updates.manual.step4":"Marca la casilla \"EasyPTRE\"","updates.manual.step5":"En el menú de acciones, elige forzar la actualización","updates.manual.step6":"Confirma","updates.manual.step7":"Si Tampermonkey propone sobrescribir el script, acepta","compat.title":"Compatibilidad de herramientas","compat.oglOgi":"OGLight o Infinity está activo: algunas funciones de EasyPTRE se desactivan para dar prioridad a OGL / OGI. Añade también tu Team Key de PTRE en OGL / OGI.","compat.oglOgiStill":"EasyPTRE sigue gestionando:","compat.oglOgiTask1":"La info del Galaxy Event Explorer (página galaxia)","compat.oglOgiTask2":"La sincronización de las investigaciones de formas de vida / combate (para los informes de PTRE)","compat.oglOgiTask3":"El intercambio de phalanx (página galaxia y Discord)","compat.agr":"AGR está activo: tus listas de objetivos de AGR se pueden sincronizar con PTRE.","compat.none":"No se ha detectado ninguna otra herramienta (AGR / OGLight / Infinity): todas las funciones de EasyPTRE están activas.","targets.manageLink":"<a href=\"{url}\" target=\"_blank\">Gestionar la lista en la web de PTRE</a>","targets.reloadButton":"RECARGAR LISTA","targets.syncButton":"SINCRONIZAR OBJETIVOS","targets.fleetButton":"FLOTA","targets.profileLink":"Perfil","targets.header.player":"Jugador","targets.header.type":"Tipo","targets.header.fleet":"Flota","targets.header.profile":"Perfil PTRE","targets.header.private":"Mantener privado","targets.header.remove":"Quitar","targets.privateStatusChanged":"El objetivo ahora es {status}","targets.agr.title":"Lista de objetivos de AGR","targets.agr.disabled":"AGR no está activo.","targets.agr.desc":"Basada en tus listas de AGR (objetivos: {count})","targets.agr.empty":"Ningún objetivo de AGR.","targets.ptre.title":"Lista de objetivos del equipo PTRE","targets.ptre.desc":"Compartida con tu equipo (objetivos: {targets}, <span class=\"ptreSuccess\">HOT</span> espiados recientemente por tu equipo: {hot})","targets.ptre.empty":"Ningún objetivo PTRE: sincroniza los objetivos para obtener la lista de tu equipo.","targets.ptre.hot":"HOT","targets.ptre.hotTitle":"Espiado recientemente y compartido con PTRE por tu equipo","targets.ptre.target":"Objetivo","data.title":"Datos sincronizados","data.player":"Jugador","data.phalanx.title":"Phalanx","data.phalanx.coords":"Coords","data.phalanx.level":"Nivel","data.phalanx.none":"Ningún phalanx","data.phalanx.total":"Total: {count}","data.phalanx.empty":"Nivel desconocido: {count}","data.phalanx.updateButton":"ACTUALIZAR","data.hot.title":"Objetivos Hot","data.hot.desc":"Jugadores espiados recientemente","data.dnp.title":"No sondear (DNP)","data.dnp.duration":"Duración","data.dnp.minutes":"{minutes} min","data.dnp.desc":"No sondees a estos jugadores","data.dnp.liveUpdate":"Requiere Live Update","data.events.title":"Eventos recientes de la galaxia","data.events.count":"Número de eventos de galaxia:","data.events.desc":"Se muestran en la <span class=\"ptreSuccess\">barra PTRE</span><br>de la <a href=\"{url}\">página galaxia</a>","logs.title.all":"Registros - todos los universos","logs.title.universe":"Registros - {universe}","logs.desc":"Solo registros internos (errores, migraciones, etc.), para depuración si los compartes con el desarrollador.<br>Los registros se conservan {days} días (máximo {max} entradas, todos los universos). La exportación incluye los registros de todos los universos.<br><br>","logs.col.date":"Fecha","logs.col.universe":"Universo","logs.col.log":"Registro","logs.btn.currentUniverse":"UNIVERSO ACTUAL","logs.btn.allUniverses":"TODOS LOS UNIVERSOS ({count})","logs.btn.export":"EXPORTAR","logs.btn.purge":"BORRAR REGISTROS","logs.empty":"Sin registros.","galaxy.warn.oglOgi":"OGLight u OGInfinity está activo: EasyPTRE no gestiona los envíos de la galaxia.<br>EasyPTRE sigue obteniendo los eventos de galaxia para resaltar las posiciones actualizadas.","galaxy.retention":"Retención: {days} días","galaxy.lastApi":"Última actualización de la API pública: {date}","galaxy.status.notLoaded":"no cargada","galaxy.status.inSync":"sincronizada","galaxy.status.cacheAhead":"caché adelantada (+{count})","galaxy.col.galaxy":"Galaxia","galaxy.col.stored":"Sistemas guardados","galaxy.col.cached":"Sistemas en caché","galaxy.col.status":"Estado de la caché","galaxy.empty":"Sin datos de galaxia guardados","galaxy.distribution.legend":"X => 10/10 sistemas actualizados recientemente<br>+ => algunos sistemas actualizados recientemente<br><br>","galaxy.distribution.row":"Galaxia {gala} | {line}","galaxy.section.details":"Detalles de la galaxia","galaxy.section.distribution":"Distribución","galaxy.section.reset":"Borrar los datos de la galaxia","galaxy.reset.desc":"Borra los datos de la galaxia de este universo del almacenamiento local.","galaxy.btn.purge":"BORRAR DATOS","galaxy.purge.title":"¿Borrar los datos de la galaxia?","galaxy.purge.warning":"Se borrarán los datos de la galaxia del almacenamiento local.","galaxy.purge.advice":"Se recomienda borrar estos datos solo si tienes problemas con la función de galaxia<br>o si llevas mucho tiempo sin jugar en este universo.<br><br>","galaxy.purge.confirm":"BORRAR DATOS, ¿SEGURO?","tmkeys.title":"Claves de Tampermonkey","tmkeys.gc.title":"Limpieza automática","tmkeys.gc.desc":"Última ejecución: {date} (cada {hours} h)","tmkeys.tkExists":"(TK existe)","tmkeys.tkMissing":"(TK ausente)","tmkeys.current":"(actual)","tmkeys.unknown":"desconocida","tmkeys.trackedSince":"desconocida<br><span class=\"ptreSmall\">(seguimiento desde {date})</span>","tmkeys.btn.export":"EXPORTAR","tmkeys.btn.purge":"BORRAR","tmkeys.perUniverse.title":"Claves de Tampermonkey por universo","tmkeys.perUniverse.desc":"Todas las claves guardadas, agrupadas por universo. La Team Key (TK) se conserva al borrar.<br>Los demás universos se limpian automáticamente: los datos de galaxia tras {galaxyDays} días de inactividad y todas las claves (salvo la TK) tras {fullDays} días.<br><br>","tmkeys.col.universe":"Universo","tmkeys.col.activity":"Última actividad<br><span class=\"ptreSmall\">(última limpieza)</span>","tmkeys.col.keys":"Claves","tmkeys.col.action":"Acción","tmkeys.perUniverse.empty":"No se encontraron claves por universo.","tmkeys.backup.title":"Copia de seguridad de la configuración","tmkeys.backup.exportDesc":"Exportar guarda en un archivo la configuración (ajustes, Team Key, fechas de sincronización) de todos los universos. Los datos (galaxia, objetivos, listas...) no se exportan.<br>","tmkeys.backup.warning":"El archivo contiene tu(s) Team Key: no lo compartas.","tmkeys.backup.importDesc":"Importar restaura la configuración desde un archivo exportado: eliges los universos que quieres restaurar.","tmkeys.btn.exportAll":"EXPORTAR TODO","tmkeys.btn.import":"IMPORTAR","tmkeys.btn.cancel":"CANCELAR","tmkeys.config.title":"Configuración del universo actual ({universe})","tmkeys.config.desc":"Guardada en la clave <span class=\"ptreSmall\">{key}</span>. Un valor no guardado usa su valor por defecto.<br><br>","tmkeys.config.col.setting":"Ajuste","tmkeys.config.col.value":"Valor","tmkeys.config.col.source":"Origen","tmkeys.config.stored":"guardado","tmkeys.config.default":"por defecto","tmkeys.import.title":"Importar configuración","tmkeys.import.yes":"sí","tmkeys.import.no":"no","tmkeys.import.replaced":"reemplazada","tmkeys.import.newUniverse":"universo nuevo","tmkeys.import.warning":"La configuración de los universos seleccionados se REEMPLAZARÁ (los valores que no estén en el archivo tomarán su valor por defecto). Los datos (galaxia, objetivos, listas...) no se modifican.","tmkeys.import.exportedOn":"Archivo exportado el {date} con EasyPTRE {version}.<br><br>","tmkeys.import.col.values":"Valores","tmkeys.import.col.currentConfig":"Config. actual","tmkeys.import.alsoPanel":"Restaurar también la posición del panel de EasyPTRE","tmkeys.import.done":"Configuración importada ({count} universo(s)). Recarga la página para aplicarla.","tmkeys.purge.title":"¿Borrar las claves de {universe}?","tmkeys.purge.withTK":"Borrar también la Team Key (TK): se borrarán todas las claves de este universo","tmkeys.purge.confirm":"BORRAR, ¿SEGURO?","tmkeys.purge.keysTitle":"Claves a borrar","tmkeys.purge.summary":"Se borrarán {count} clave(s) del universo {universe}. ","tmkeys.purge.tkKept":"La Team Key (TK) se conservará.","tmkeys.purge.tkDeleted":"La Team Key (TK) se BORRARÁ.","tmkeys.purge.configReset":" (reiniciada: solo se conserva la Team Key)"},"fr":{"language.name":"Français","common.loading":"Chargement...","common.yes":"Oui","common.no":"Non","common.never":"Jamais","common.none":"Aucun","ship.202":"Petit transporteur","ship.203":"Grand transporteur","ship.204":"Chasseur léger","ship.205":"Chasseur lourd","ship.206":"Croiseur","ship.207":"Vaisseau de bataille","ship.208":"Vaisseau de colonisation","ship.209":"Recycleur","ship.210":"Sonde d'espionnage","ship.211":"Bombardier","ship.212":"Satellite solaire","ship.213":"Destructeur","ship.214":"Étoile de la mort","ship.215":"Traqueur","ship.217":"Foreuse","ship.218":"Faucheur","ship.219":"Éclaireur","ship.unknown":"Vaisseau {id}","maint.import.notJson":"Fichier invalide : ce n'est pas un fichier JSON.","maint.import.notConfigExport":"Fichier invalide : ce n'est pas un export de paramètres EasyPTRE.","maint.import.noUniverse":"Fichier invalide : aucun paramètre d'univers trouvé.","http.error.invalidResponse":"Réponse PTRE invalide (HTTP {status})","http.error.unreachable":"PTRE injoignable","http.error.timeout":"Délai dépassé","http.error.requestFailed":"Échec de la requête PTRE : {reason}","orion.transporters.title":"EasyPTRE : transporteurs nécessaires pour la plus grosse vague ({wave})","orion.transporters.waveCargo":"Fret de la vague : {cargo}","orion.transporters.ship":"{ship} : {amount} ({cargo} chacun)","orion.button.label":"EasyPTRE : infos de l'anomalie","orion.danger.danger":"danger","orion.danger.warning":"attention","orion.danger.safe":"sûr","orion.helper.disableInfo":"EasyPTRE Orion Helper : désactivable<br>dans les paramètres EasyPTRE (Activer Orion Helper).","orion.badge.premium":"Objet premium","orion.badge.premiumTooltip":"EasyPTRE : objet premium dans les récompenses possibles","orion.badge.lithium":"Lithium","orion.badge.lithiumTooltip":"EasyPTRE : Lithium dans les récompenses possibles","orion.badge.lithiumReward":"Récompense en Lithium : {amount}","orion.badge.randomShips":"Vaisseaux","orion.badge.randomShipsTooltip":"EasyPTRE : vaisseaux aléatoires dans les récompenses possibles : {ships}<br>Types inconnus : non comptés dans le MSU/Li","orion.badge.msuLi":"{ratio} MSU/Li","orion.badge.msuLiHours":"{ratio} MSU/Li ({hours} h)","orion.msu.msu":"MSU : {msu}","orion.msu.cost":"Coût en Lithium : {cost}","orion.msu.costHours":"Coût en Lithium : {cost} ({hours} h de production : {prod}/h)","orion.msu.randomShips":"Vaisseaux aléatoires : non comptés","orion.msu.target":"Objectif : {target} MSU/Li (paramètres EasyPTRE)","orion.sort.msuLi":"Trier par MSU/Li","orion.sort.msu":"Trier par MSU","orion.sort.deliveryFirst":"Missions de livraison en premier","orion.popup.title":"EasyPTRE Orion Box","orion.popup.close":"Fermer","orion.popup.anomaly":"Anomalie [{coords}]","orion.popup.footer":"Survolez l'icône PTRE d'une anomalie pour un aperçu. Cliquez dessus pour épingler ce pop-up (ou remplacer celui épinglé).","simulator.box.show":"Afficher EasyPTRE Simulator Helper","simulator.box.minimize":"Réduire","simulator.step.load":"Chargez votre flotte : bouton de rechargement à côté de votre planète (côté attaquant)","simulator.step.loadedShips":"Vaisseaux : {amount}","simulator.noShipType":"Aucun de ces types de vaisseaux dans votre flotte","simulator.step.select":"Choisissez le type de vaisseau et la quantité","simulator.step.save":"Sauvegardez","simulator.step.simulate":"Simulez jusqu'à n'avoir aucune perte","init.missingTeamKey":"Pas de Team Key PTRE : ajoutez-la dans les paramètres EasyPTRE","init.lastEasyPTREUpdate":"Dernière mise à jour EasyPTRE : {date}","init.simulator.researchDetected":"Vos recherches ont été détectées par EasyPTRE et seront envoyées au simulateur","init.simulator.fleetPageLink":"page Flotte du jeu","init.simulator.noLifeformData":"EasyPTRE est installé, mais aucune donnée de formes de vie n'est enregistrée pour <b>{universe}</b>.","init.simulator.visitFleetPage":"Ouvrez votre {link} dans cet univers pour pré-remplir le simulateur avec vos recherches.","lists.phalanx.updated":"Phalange mise à jour","lists.player.removed":"{player} retiré de la liste {list}","lists.player.notInList":"Le joueur n'est pas dans la liste {list}","lists.player.listFull":"La liste de cibles {list} est pleine : retirez d'abord une cible","lists.player.added":"Joueur ajouté à la liste {list}","lists.player.alreadyInList":"Le joueur est déjà dans la liste {list}","lists.privateStatus.shareable":"partageable (synchroniser pour partager)","lists.privateStatus.private":"privée","lists.agr.targetsAdded":"Cibles ajoutées à la liste AGR : {count}","tools.link.otherMoonFacilities":"Ouvrir les installations d'une autre lune","tools.time.now":"maintenant","tools.time.minAgo":"il y a {count} min","tools.time.hoursAgo":"il y a {count} h","tools.time.daysAgo":"il y a {days} j","tools.time.inSec":"dans {count} s","notif.toast.title":"PTRE :","notif.toast.close":"Fermer","notif.galaxy.message":"PTRE : {message}","notif.error.invalidTeamKey":"Format de Team Key invalide (TM-XXXX-XXXX-XXXX-XXXX) : corrigez-la dans les paramètres EasyPTRE.","notif.menu.errorTooltip":"<span class=\"ptreError\">Erreur EasyPTRE :</span> {error}<br>Cliquez pour les détails.","notif.menu.updateTooltip":"Nouvelle version EasyPTRE {version} disponible.<br>Cliquez sur l'icône PTRE pour la mettre à jour.","notif.menu.error":"ERREUR","notif.menu.update":"MAJ DISPO","web.techs.noClass":"Aucune classe","web.techs.classCollector":"Collecteur","web.techs.classGeneral":"Général","web.techs.classDiscoverer":"Explorateur","web.techs.noAllianceClass":"Aucune classe d'alliance","web.techs.allianceClassWarriors":"Guerriers","web.techs.allianceClassTraders":"Marchands","web.techs.allianceClassResearchers":"Chercheurs","web.techs.classTitle":"Classe","web.techs.classes":"{playerClass} &nbsp;|&nbsp; Alliance : {allianceClass}","web.techs.researchTitle":"Recherches","web.techs.shipBonusesTitle":"Bonus des vaisseaux","web.techs.ships":"Vaisseaux","web.techs.speed":"Vitesse","web.techs.armor":"Coque","web.techs.shield":"Bouclier","web.techs.weapon":"Armes","web.techs.cargo":"Fret","web.techs.fuel":"Carburant","sync.galaxy.pushFailed":"Échec de l'envoi de la galaxie ({reason})","sync.activities.pushFailed":"Échec de l'envoi des activités ({reason})","sync.player.title":"Joueur {player}","sync.fleet.title":"Meilleure flotte connue","sync.fleet.summary":"Joueur : {player} | Points flotte : <b>{points}</b> | <a href=\"{profileUrl}\" target=\"_blank\">Profil PTRE</a> | <a href=\"{reportUrl}\" target=\"_blank\">Meilleur RE</a>","sync.fleet.ship":"Vaisseau","sync.fleet.count":"Nombre","sync.note.loading":"Chargement de la note...","sync.note.saving":"Enregistrement de la note...","sync.events.loading":"Chargement des évènements...","sync.ranks.loading":"Chargement des classements...","sync.ranks.midnight":"à minuit","sync.ranks.points":"{points} pts","sync.ranks.date":"Date","sync.ranks.pointsHeader":"Points","sync.ranks.diff":"Écart","sync.ranks.rank":"Rang","sync.loadingCoords":"Chargement des infos pour {coords}...","sync.buddies.outdated":"<span class=\"ptreWarning\">La liste d'amis est peut-être obsolète :</span> <a href=\"{url}\">ouvrez la page des amis pour la mettre à jour</a>","sync.buddies.empty":"<span class=\"ptreWarning\">La liste d'amis est vide :</span> <a href=\"{url}\">ouvrez la page des amis pour les ajouter à cette vue</a>","sync.buddies.disabled":"Les amis ne sont pas utilisés : vous pouvez les activer dans les paramètres EasyPTRE","sync.targets.privateNotSent":"(cibles privées non envoyées : {count})","sync.phalanx.updated":"Phalanges mises à jour. Lunes : {count} (min : {min} | max : {max})","sync.phalanx.fetchFailed":"Échec de la récupération des infos du compte","sync.phalanx.notFound":"Aucune phalange trouvée dans les infos du compte","core.galaxy.actionsTitle":"Actions PTRE","core.update.cantReadVersion":"Impossible de lire la dernière version","core.update.newVersion":"Nouvelle version {version} disponible : <a href=\"{url}\" target=\"_blank\">mettez à jour EasyPTRE</a>.","core.update.newVersionToast":"Nouvelle version d'EasyPTRE disponible : pensez à la mettre à jour.","core.update.upToDate":"EasyPTRE est à jour","core.update.httpError":"Erreur {status} ({statusText})","core.liveUpdate.available":"Nouvelles données de l'équipe disponibles","core.sync.skipped":"Global Sync ignorée (délai de {seconds} s)","page.toolbar.sentByEasyPTRE":"Envoyé par EasyPTRE","page.toolbar.sentByOGLOGI":"Envoyé par OGL/OGI","page.toolbar.friendsPhalanx":"FRIENDS & PHALANX","page.toolbar.galaxyEvents":"GALAXY EVENTS","page.toolbar.fightEvents":"FIGHT EVENTS","page.toolbar.pushStatus":"Activités : {activities} | Galaxy Events : {events}","page.toolbar.targets":"Cibles : {count}","page.toolbar.legend":"Légende du pop-up","page.toolbar.legendHot":"Cible récente","page.toolbar.legendEvent":"Galaxy Event","page.toolbar.legendDnp":"Ne pas sonder (DNP)","page.toolbar.legendNothing":"Rien","page.toolbar.footer":"Galaxy Pop-up : {popup} | Beta Mode : {beta} | Miner Mode : {miner} | Outils détectés : {tools}","page.messages.sendToPTRE":"Envoyer à PTRE","page.messages.counterSpySent":"Contre-espionnage envoyé à PTRE","page.messages.counterSpyAlreadySent":"Contre-espionnage déjà envoyé à PTRE","page.galaxyBox.title":"EasyPTRE Galaxy Box","page.galaxyBox.close":"Fermer","page.galaxyBox.itsYou":"C'est vous, mais vous le saviez déjà, non ?","page.galaxyBox.positionChanged":"Cette position a changé récemment !","page.galaxyBox.dnp":"Ne pas sonder {player} pendant {minutes} min","page.galaxyBox.hot":"{player} espionné récemment et partagé avec PTRE","page.galaxyBox.info":"Informations","page.galaxyBox.profile":"Profil PTRE","page.galaxyBox.activityTable":"Table d'activité","page.galaxyBox.newEvents":"Nouveaux évènements de la galaxie","page.galaxyBox.actions":"Actions","page.galaxyBox.fleet":"FLOTTE","page.galaxyBox.addToList":"AJOUTER À LA LISTE","page.galaxyBox.removeFromList":"RETIRER DE LA LISTE","page.galaxyBox.syncTargets":"SYNCHRO CIBLES","page.galaxyBox.dnpButton":"DNP","page.galaxyBox.dnpButtonMore":"DNP (+)","page.galaxyBox.notes":"Notes (partagées avec votre équipe PTRE)","page.galaxyBox.saveNote":"ENREGISTRER","page.galaxyBox.ranks":"Points et classements, derniers jours","page.galaxyBox.ranksDelay":"Les classements sont chargés après 2 secondes...","page.galaxyBox.deepSpace":"Espace lointain","page.galaxyBox.nothingHere":"Rien ici...","nav.overview":"Vue d'ensemble","nav.settings":"Paramètres","nav.galaxyEvents":"Galaxy Events","nav.fightEvents":"Fight Events","nav.friendsPhalanx":"Friends & Phalanx","nav.sharedData":"Shared Data","nav.ptreTargets":"PTRE Targets","nav.agrTargets":"AGR Targets","nav.sharedNotes":"Shared Notes","nav.help":"Aide","nav.toolsCompat":"Tools Compat","nav.changelog":"Nouveautés","nav.updates":"Mises à jour","nav.galaxy":"Galaxie","nav.logs":"Logs","nav.tmKeys":"Clés TM","menu.header.dragTitle":"Glisser pour déplacer, double-clic pour réinitialiser la position","menu.header.previous":"Retour","menu.header.previousTitle":"Vue précédente","menu.header.refresh":"Actualiser","menu.header.refreshTitle":"Actualiser la vue","menu.header.close":"Fermer","menu.header.closeTitle":"Fermer (Échap)","menu.footer.website":"Site PTRE","menu.footer.donate":"Faire un don","overview.title":"EasyPTRE - Vue d'ensemble","overview.team.title":"Équipe","overview.team.name":"Nom de l'équipe :","overview.team.nameDesc":"<a href=\"{url}\" target=\"_blank\">Gérer votre équipe sur PTRE</a>","overview.team.phalanx":"Phalanges :","overview.team.phalanxDesc":"Dernière mise à jour : {date}","overview.team.hot":"Cibles récentes :","overview.team.hotDesc":"RE récents","overview.team.galaxyEvents":"Galaxy Events :","overview.team.galaxyEventsDesc":"Changements détectés par votre équipe, pas encore dans l'API publique","overview.team.dnp":"Liste Ne pas sonder (DNP) :","overview.team.dnpDesc":"Ajoutés depuis la galaxie","overview.syncButton":"SYNCHRONISER","overview.syncing":"SYNCHRO...","overview.sync.title":"Synchronisation","overview.sync.global":"Dernière Global Sync :","overview.sync.globalDesc":"Toutes les données (phalanges, cibles, données de l'équipe), dans les deux sens","overview.sync.teamData":"Dernière synchro des données de l'équipe :","overview.sync.teamDataDesc":"RE récents, liste Ne pas sonder, évènements de la galaxie (page galaxie, Live Update, Global Sync)","overview.sync.lifeforms":"Recherches formes de vie :","overview.sync.lifeformsDesc":"Mises à jour depuis la <a href=\"{fleetUrl}\">page Flotte</a>, synchronisées avec <a href=\"{ptreUrl}\" target=\"_blank\">PTRE</a>","overview.tools.title":"Outils","overview.tools.detected":"Outils détectés :","overview.tools.detectedDesc":"Autres outils actifs","overview.error":"<span class=\"ptreBold\">ERREUR :</span> {error}","overview.errorDesc":"Effacée à la prochaine synchro réussie ou au changement de Team Key.","settings.teamKey.format":"Format : TM-XXXX-XXXX-XXXX-XXXX","settings.teamKey.missing":"Ajoutez votre Team Key PTRE","settings.teamKey.invalid":"Team Key PTRE invalide","settings.teamKey.teamName":"Nom de l'équipe :","settings.title":"EasyPTRE - Paramètres","settings.label":"{label} :","settings.autoSave":"Enregistrés automatiquement (certains s'appliquent au prochain chargement de page)","settings.saved":"Enregistré","settings.recommendedOn":"Recommandé : activé.","settings.recommendedOff":"Recommandé : désactivé.","settings.language.title":"Langue","settings.language.label":"Langue :","settings.language.desc":"Auto : langue d'OGame. Les textes de debug restent en anglais. Les pages du jeu sont traduites au prochain chargement.","settings.language.auto":"Auto ({language})","settings.team.title":"Équipe","settings.teamKey.wrongFormat":"Format de Team Key incorrect : non enregistrée","settings.features.title":"Fonctionnalités","settings.features.buddiesDesc":"Jamais partagée ni stockée par PTRE. <a href=\"{url}\">Mettre à jour</a>.<br>(Dernière mise à jour : {date})","settings.features.galaxyPopupDesc":"Ajoute une icône PTRE à côté des joueurs dans la galaxie.","settings.features.galaxyPopupMinerMode":"Désactivez le Miner Mode pour l'activer.","settings.features.toggleEventsDesc":"Nécessite l'option OGame « Toujours afficher les évènements » sur « Masquer ».","settings.features.simulatorHelperDesc":"Simulateur de combat : ne garder qu'un type de vaisseau de votre flotte chargée, avec la quantité choisie (par exemple pour les vagues d'anomalies Orion).","settings.orion.title":"Orion","settings.orion.militaryTopDesc":"Afficher les joueurs du top militaire X de l'univers ({range}).","settings.orion.systemRangeDesc":"... situés à moins de Y systèmes de l'anomalie ({range}).","settings.orion.helperDesc":"Badges MSU par Lithium dans le scanner, transporteurs nécessaires pour les missions de livraison.","settings.orion.msuTargetDesc":"Couleurs des badges MSU par Lithium ({range}) : {above}, {near}, {below}.","settings.orion.msuAbove":"au-dessus de l'objectif","settings.orion.msuNear":"au-dessus de 75 % de l'objectif","settings.orion.msuBelow":"en dessous","settings.orion.msuNeedsHelper":"Activez Orion Helper pour l'utiliser.","settings.advanced.title":"Avancé","settings.advanced.betaDesc":"Aucune fonctionnalité Beta pour le moment. Précédente : Galaxy Pop-up (janv. 2026).","settings.advanced.debugDesc":"Affiche des informations de debug dans la console.","settings.advanced.minerModeDesc":"Moins d'améliorations de l'interface, mais vous aidez toujours votre équipe.<br>Désactive les fonctionnalités actives (Galaxy Toolbar, Galaxy Pop-up).","config.teamKey":"Team Key PTRE","config.improveAGRSpyTable":"Améliorer le tableau d'espionnage AGR","config.addBuddiesToFriendsAndPhalanx":"Ajouter les amis à Friends & Phalanx","config.enableGalaxyPopup":"Activer le Galaxy Pop-up","config.toggleEventsOverview":"Bouton évènements sur la Vue d'ensemble","config.enableSimulatorHelper":"Activer Simulator Helper","config.orionMilitaryTop":"Anomalies Orion - Top militaire","config.orionSystemRange":"Anomalies Orion - Portée en systèmes","config.enableOrionHelper":"Activer Orion Helper","config.orionMsuTarget":"Orion Helper - Objectif MSU/Li","config.enableBetaMode":"Activer le Beta Mode","config.enableConsoleDebug":"Activer le Debug Mode","config.enableMinerMode":"Activer le Miner Mode","help.title":"Aide","help.purposeTitle":"EasyPTRE","help.purpose":"EasyPTRE partage les rapports d'espionnage, les activités et les évènements de la galaxie avec votre équipe PTRE, seul ou avec AGR, OGLight ou Infinity. Chaque fonctionnalité est décrite dans le guide du site PTRE.","help.guideButton":"GUIDE EASYPTRE","help.teamKeyTitle":"Team Key","help.teamKey":"Créez votre équipe sur <a href=\"{url}\" target=\"_blank\">PTRE</a> (ou demandez sa Team Key à vos coéquipiers : TM-XXXX-XXXX-XXXX-XXXX), puis collez-la dans les Paramètres.","help.moreTitle":"Besoin d'aide ?","help.more":"Posez vos questions sur <a href=\"{url}\" target=\"_blank\">Discord</a>.","changelog.title":"Nouveautés","changelog.lastVersions":"Dernières versions (en anglais) :","changelog.fullLink":"Changelog complet sur GitHub","updates.title":"EasyPTRE - Mises à jour","updates.check.title":"Vérifier les mises à jour","updates.check.lastCheck":"Dernière vérification : {date}","updates.check.button":"VÉRIFIER","updates.check.checking":"Vérification...","updates.auto.title":"Mises à jour automatiques","updates.auto.text":"Tampermonkey met à jour EasyPTRE automatiquement, mais cela peut prendre un peu de temps.","updates.manual.title":"Mise à jour manuelle","updates.manual.intro":"Pour mettre à jour maintenant :","updates.manual.step1":"Cliquez sur l'icône Tampermonkey en haut à droite de votre navigateur","updates.manual.step2":"Cliquez sur « Tableau de bord »","updates.manual.step3":"Ouvrez l'onglet des scripts installés","updates.manual.step4":"Cochez la case « EasyPTRE »","updates.manual.step5":"Dans le menu des actions, choisissez de déclencher la mise à jour","updates.manual.step6":"Validez","updates.manual.step7":"Si Tampermonkey propose d'écraser le script, acceptez","compat.title":"Compatibilité des outils","compat.oglOgi":"OGLight ou Infinity est activé : certaines fonctionnalités d'EasyPTRE sont désactivées pour laisser la priorité à OGL / OGI. Ajoutez aussi votre Team Key PTRE dans OGL / OGI.","compat.oglOgiStill":"EasyPTRE gère toujours :","compat.oglOgiTask1":"Les infos du Galaxy Event Explorer (page galaxie)","compat.oglOgiTask2":"La synchro des recherches formes de vie / combat (pour les RE PTRE)","compat.oglOgiTask3":"Le partage des phalanges (page galaxie et Discord)","compat.agr":"AGR est activé : vos listes de cibles AGR peuvent être synchronisées avec PTRE.","compat.none":"Aucun autre outil détecté (AGR / OGLight / Infinity) : toutes les fonctionnalités d'EasyPTRE sont activées.","targets.manageLink":"<a href=\"{url}\" target=\"_blank\">Gérer la liste sur le site PTRE</a>","targets.reloadButton":"RECHARGER","targets.syncButton":"SYNCHRO CIBLES","targets.fleetButton":"FLOTTE","targets.profileLink":"Profil","targets.header.player":"Joueur","targets.header.type":"Type","targets.header.fleet":"Flotte","targets.header.profile":"Profil PTRE","targets.header.private":"Garder privée","targets.header.remove":"Retirer","targets.privateStatusChanged":"La cible est maintenant {status}","targets.agr.title":"Liste de cibles AGR","targets.agr.disabled":"AGR n'est pas activé.","targets.agr.desc":"Basée sur vos listes AGR (cibles : {count})","targets.agr.empty":"Aucune cible AGR.","targets.ptre.title":"Liste de cibles de l'équipe PTRE","targets.ptre.desc":"Partagée avec votre équipe (cibles : {targets}, <span class=\"ptreSuccess\">récentes</span> : {hot})","targets.ptre.empty":"Aucune cible PTRE : synchronisez les cibles pour récupérer la liste de votre équipe.","targets.ptre.hot":"RÉCENTE","targets.ptre.hotTitle":"Espionnée récemment et partagée avec PTRE par votre équipe","targets.ptre.target":"Cible","data.title":"Données synchronisées","data.player":"Joueur","data.phalanx.title":"Phalanges","data.phalanx.coords":"Coords","data.phalanx.level":"Niveau","data.phalanx.none":"Aucune phalange","data.phalanx.total":"Total : {count}","data.phalanx.empty":"Niveau inconnu : {count}","data.phalanx.updateButton":"METTRE À JOUR","data.hot.title":"Cibles récentes","data.hot.desc":"Joueurs espionnés récemment","data.dnp.title":"Ne pas sonder (DNP)","data.dnp.duration":"Durée","data.dnp.minutes":"{minutes} min","data.dnp.desc":"Ne sondez pas ces joueurs","data.dnp.liveUpdate":"Nécessite le Live Update","data.events.title":"Évènements récents de la galaxie","data.events.count":"Nombre de Galaxy Events :","data.events.desc":"Affichés dans la <span class=\"ptreSuccess\">barre PTRE</span><br>de la <a href=\"{url}\">page galaxie</a>","logs.title.all":"Logs - tous les univers","logs.title.universe":"Logs - {universe}","logs.desc":"Logs internes uniquement (erreurs, migrations, etc.), utiles au debug si vous les partagez avec le développeur.<br>Les logs sont conservés {days} jours ({max} entrées max, tous univers confondus). L'export contient les logs de tous les univers.<br><br>","logs.col.date":"Date","logs.col.universe":"Univers","logs.col.log":"Log","logs.btn.currentUniverse":"UNIVERS ACTUEL","logs.btn.allUniverses":"TOUS LES UNIVERS ({count})","logs.btn.export":"EXPORTER","logs.btn.purge":"VIDER LES LOGS","logs.empty":"Aucun log.","galaxy.warn.oglOgi":"OGLight ou OGInfinity est activé : EasyPTRE ne gère pas les envois de la galaxie.<br>EasyPTRE récupère toujours les évènements de la galaxie pour mettre en évidence les positions modifiées.","galaxy.retention":"Conservation : {days} jours","galaxy.lastApi":"Dernière mise à jour de l'API publique : {date}","galaxy.status.notLoaded":"non chargé","galaxy.status.inSync":"synchronisé","galaxy.status.cacheAhead":"cache en avance (+{count})","galaxy.col.galaxy":"Galaxie","galaxy.col.stored":"Systèmes stockés","galaxy.col.cached":"Systèmes en cache","galaxy.col.status":"État du cache","galaxy.empty":"Aucune donnée de galaxie stockée","galaxy.distribution.legend":"X => 10/10 systèmes mis à jour récemment<br>+ => quelques systèmes mis à jour récemment<br><br>","galaxy.distribution.row":"Galaxie {gala} | {line}","galaxy.section.details":"Détails de la galaxie","galaxy.section.distribution":"Répartition","galaxy.section.reset":"Réinitialiser les données de la galaxie","galaxy.reset.desc":"Supprime les données de la galaxie de cet univers du stockage local.","galaxy.btn.purge":"SUPPRIMER LES DONNÉES","galaxy.purge.title":"Supprimer les données de la galaxie ?","galaxy.purge.warning":"Les données de la galaxie seront supprimées du stockage local.","galaxy.purge.advice":"Supprimez ces données uniquement si vous avez des problèmes avec la galaxie<br>ou si vous n'avez pas joué cet univers depuis longtemps.<br><br>","galaxy.purge.confirm":"SUPPRIMER, VRAIMENT ?","tmkeys.title":"Clés Tampermonkey","tmkeys.gc.title":"Nettoyage automatique","tmkeys.gc.desc":"Dernier passage : {date} (toutes les {hours} h)","tmkeys.tkExists":"(TK présente)","tmkeys.tkMissing":"(TK absente)","tmkeys.current":"(actuel)","tmkeys.unknown":"inconnue","tmkeys.trackedSince":"inconnue<br><span class=\"ptreSmall\">(suivi depuis {date})</span>","tmkeys.btn.export":"EXPORTER","tmkeys.btn.purge":"SUPPRIMER","tmkeys.perUniverse.title":"Clés Tampermonkey par univers","tmkeys.perUniverse.desc":"Toutes les clés stockées, regroupées par univers. La Team Key (TK) est conservée lors de la suppression.<br>Les autres univers sont nettoyés automatiquement : données de galaxie après {galaxyDays} jours d'inactivité, toutes les clés (sauf la TK) après {fullDays} jours.<br><br>","tmkeys.col.universe":"Univers","tmkeys.col.activity":"Dernière activité<br><span class=\"ptreSmall\">(dernier nettoyage)</span>","tmkeys.col.keys":"Clés","tmkeys.col.action":"Action","tmkeys.perUniverse.empty":"Aucune clé par univers.","tmkeys.backup.title":"Sauvegarde de la configuration","tmkeys.backup.exportDesc":"L'export enregistre dans un fichier la configuration (paramètres, Team Key, dates de synchro) de tous les univers. Les données (galaxie, cibles, listes...) ne sont pas exportées.<br>","tmkeys.backup.warning":"Le fichier contient vos Team Keys : ne le partagez pas.","tmkeys.backup.importDesc":"L'import restaure la configuration depuis un fichier exporté : vous choisissez les univers à restaurer.","tmkeys.btn.exportAll":"TOUT EXPORTER","tmkeys.btn.import":"IMPORTER","tmkeys.btn.cancel":"ANNULER","tmkeys.config.title":"Configuration de l'univers actuel ({universe})","tmkeys.config.desc":"Stockée dans la clé <span class=\"ptreSmall\">{key}</span>. Une valeur non stockée prend sa valeur par défaut.<br><br>","tmkeys.config.col.setting":"Paramètre","tmkeys.config.col.value":"Valeur","tmkeys.config.col.source":"Source","tmkeys.config.stored":"stockée","tmkeys.config.default":"par défaut","tmkeys.import.title":"Importer la configuration","tmkeys.import.yes":"oui","tmkeys.import.no":"non","tmkeys.import.replaced":"remplacée","tmkeys.import.newUniverse":"nouvel univers","tmkeys.import.warning":"La configuration des univers sélectionnés sera REMPLACÉE (les valeurs absentes du fichier reprennent leur valeur par défaut). Les données (galaxie, cibles, listes...) ne sont pas modifiées.","tmkeys.import.exportedOn":"Fichier exporté le {date} par EasyPTRE {version}.<br><br>","tmkeys.import.col.values":"Valeurs","tmkeys.import.col.currentConfig":"Config. actuelle","tmkeys.import.alsoPanel":"Restaurer aussi la position du panneau EasyPTRE","tmkeys.import.done":"Configuration importée (univers : {count}). Rechargez la page pour l'appliquer.","tmkeys.purge.title":"Supprimer les clés de {universe} ?","tmkeys.purge.withTK":"Supprimer aussi la Team Key (TK) : toutes les clés de cet univers seront supprimées","tmkeys.purge.confirm":"SUPPRIMER, VRAIMENT ?","tmkeys.purge.keysTitle":"Clés à supprimer","tmkeys.purge.summary":"Clés supprimées pour l'univers {universe} : {count}. ","tmkeys.purge.tkKept":"La Team Key (TK) sera conservée.","tmkeys.purge.tkDeleted":"La Team Key (TK) sera SUPPRIMÉE.","tmkeys.purge.configReset":" (réinitialisée : seule la Team Key est conservée)"}};

// ****************************************
// I18N
// Dictionaries: i18n/<lang>.json (en.json is the reference), injected by build.sh as ptreI18nData
// Every text displayed to the player goes through t(key, params): debug texts (console, Logs, TM Keys) stay in English
// ****************************************

const ptreLanguageKey = 'ptre-Language'; // Global (per browser): 'auto' or a language code of ptreI18nData
const ptreDefaultLanguage = 'en';
// OGame language codes that are not language codes
// pt (Portugal servers): Brazilian Portuguese until a Portugal translation exists
const ptreOGameLanguageAliases = {pt: 'br', mx: 'es', ar: 'es', us: 'en'};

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
// No plural forms: write texts where a number does not change any word ("Targets: {count}", "{count} min ago")
function t(key, params) {
    let text = getI18nText(key);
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

// ****************************************
// INIT
// ****************************************

console.log("[EasyPTRE] Version " + GM_info.script.version);
// Check current website
var modeEasyPTRE = "ingame";
if (/ptre.chez.gg/.test(location.href)) {
    modeEasyPTRE = "ptre";
    console.log("[EasyPTRE] Mode PTRE");
} else if (/page=standalone/.test(location.href)) {
    // Empire, combat simulator...: no game time (serverTime) on these pages
    modeEasyPTRE = "standalone";
}

// Settings
const ptreMessageDisplayTime = 5*1000;
const ptreErrorMessageDisplayTime = 8*1000; // Errors and warnings stay longer
const ptreMaxToasts = 5;
const ptreMenuImageDisplayTime = 3*1000;
const ptrePushDelayMiliSec = 500;
const ptreVersionCheckTimeout = 6*60*60;
const ptreTechnosCheckTimeout = 3*60;
const ptreDataSharingDelay = 200;
const ptreImprovePageDelay = 200;
const ptreTargetListMaxSize = 300;
const ptreLogsRetentionDuration = 15*24*60*60;
const ptreLogsMaxEntries = 1000; // All universes
const ptreGlobalPTRESyncTimeout = 4*60*60; // Global sync (all data, both ways) on any page
const ptreMenuGlobalSyncTimeout = 15*60; // Global sync when opening the menu (Overview)
const ptreGlobalSyncRetryDelay = 15*60; // Min delay before retrying a failed Global sync
const ptreMinSyncCooldown = 60; // Min delay between 2 automatic syncs of the same kind
const ptreGalaxyTeamDataSyncCooldown = 5*60; // Min delay since the last Team data sync before syncing again when opening the galaxy page
const ptreSyncPullTeamData = ['dnp', 'hot', 'galaxy_events', 'live', 'universe']; // Team data pulled by syncWithPTRE()
const ptreGarbageCollectionTimeout = 24*60*60;
const ptreInactiveUniverseFullPurgeDays = 365; // Other universes: all keys (except TK) are deleted after this inactivity
const ptreGalaxyStorageRetention = 7; // nb of days we keep planets infos
const ptreGalaxyFlushDelayMiliSec = 2*1000; // Galaxy storage is written after this idle delay
const ptreHttpTimeoutMiliSec = 15*1000;
const ptreBorderStyleHotList = "3px solid green"; // For player with recent Spy Report
const ptreBorderStyleGalaxyEvent = "3px solid orange"; // For galaxy position recently updated
const ptreBorderStyleDnpList = "3px solid red"; // For player part of the Do Not Probe list
// TODO: [LOW] Set ptreAGRTargetListMaxSize

// Consts
const ptreShipNames = {202:"Small Cargo",203:"Large Cargo",204:"Light Fighter",205:"Heavy Fighter",206:"Cruiser",207:"Battleship",208:"Colony Ship",209:"Recycler",210:"Espionage Probe",211:"Bomber",212:"Solar Satellite",213:"Destroyer",214:"Deathstar",215:"Battlecruiser",217:"Crawler",218:"Reaper",219:"Pathfinder"};
const ptreToolName = 'EasyPTRE';
const ptreID = "ptre-id";
const ptreMissingTKMessage = t('init.missingTeamKey');
const ptreTeamKeyRejectedCodes = [21]; // PTRE return codes of a Team Key unknown by PTRE: Team name is removed
const ptreUpdateUrl = "https://openuserjs.org/scripts/GeGe_GM/EasyPTRE";

// Variables
var ogameVersion = "";
var server = -1;
var country = "";
var universe = -1;
var currentPlayerID = -1;
var currentPlayerName = "";
var currentPlanetID = -1;
var currentPlanetCoords = "";
var currentPlanetType = "";
var ptreCurrentView = null; // Set by each view before calling setupMainBox()
var ptreDisplayedView = null; // View displayed in the main box (managed by setupMainBox)
var ptrePreviousView = null; // Only the previous view is kept, not the whole history
var ptreKeepViewHistory = false; // true while refreshing the current view

var ptreGalaxyActivityCount = 0;
var ptreGalaxyEventCount = 0;
var ptreGalaxyInitMiliTS = 0;
var ptreGalaxyCache = {};
var ptreGalaxyPendingWrites = new Set(); // Galaxies updated in cache but not yet written to storage
var ptreGalaxyFlushTimer = null;
var ptrePushActivities = true;
var ptreSendGalaEvents = true;
var ptreCheckOGLorOGI = true; // Galaxy: OGL / OGI detection, until a tool (AGR / OGL / OGI) is found
var ptreDisplayGalaPopup = true;
var ptreEnableConsoleDebugValue = false;
var ptreLogsShowAllUniverses = false; // Logs menu: current universe only, or every universes

var ptrePageLoadClientMiliTS = 0; // Client timestamp (en ms)
var ptrePageLoadServerMiliTS = 0; // Server clock (en ms et TZ dependant)
var ptrePageLoadUnixTS = 0;
var ptreTimezoneDiffSec = 0;

if (modeEasyPTRE == "ingame" || modeEasyPTRE == "standalone") {
    ptrePageLoadClientMiliTS = Date.now();
    ptrePageLoadUnixTS = Number(document.getElementsByName('ogame-timestamp')[0].content); // Unix Timestamp
    ogameVersion = document.getElementsByName('ogame-version')[0].content;
    console.log("[EasyPTRE] OGame version: " + ogameVersion);
    if (modeEasyPTRE == "ingame") {
        // Only get serverTime one time
        // this is NOT a UNIX timestamp
        ptrePageLoadServerMiliTS = serverTime.getTime();
        if (unsafeWindow.timeZoneDiffSeconds !== undefined) {
            ptreTimezoneDiffSec = Number(unsafeWindow.timeZoneDiffSeconds);
        }
        console.log("[EasyPTRE] UNIX TS: " + ptrePageLoadUnixTS + " | Server time: " + new Date(ptrePageLoadServerMiliTS).toLocaleString() + " (timestamp: " + ptrePageLoadServerMiliTS/1000 + ") | ptreTimezoneDiffSec: " + (ptreTimezoneDiffSec/3600) + " hours");
        //console.log("[EasyPTRE] Client time: " + new Date(ptrePageLoadClientMiliTS).toLocaleString() + " (timestamp: " + ptrePageLoadClientMiliTS/1000 + ")");
    } else {
        // No game time: IG timestamps (getIGCurrentTS) must not be used in standalone mode
        console.log("[EasyPTRE] Mode standalone | UNIX TS: " + ptrePageLoadUnixTS);
    }
    server = document.getElementsByName('ogame-universe')[0].content;
    var splitted = server.split('-');
    universe = splitted[0].slice(1);
    var splitted2 = splitted[1].split('.');
    country = splitted2[0];
    currentPlayerID = document.getElementsByName('ogame-player-id')[0].content;
    currentPlayerName = document.getElementsByName('ogame-player-name')[0].content;
    currentPlanetID = document.getElementsByName('ogame-planet-id')[0].content;
    currentPlanetCoords = document.getElementsByName('ogame-planet-coordinates')[0].content;
    currentPlanetType = document.getElementsByName('ogame-planet-type')[0].content;
    if (['', '0'].includes(String(GM_getValue(ptreID, '')))) {
        GM_setValue(ptreID, generateEPID());
    }
} else {
    // Website mode: get country and universe from the page meta tags
    country = document.getElementsByName('ptre-country')[0].content;
    universe = document.getElementsByName('ptre-universe')[0].content;
    const sitePtreID = document.getElementsByName('ptre-id')[0]?.content;
    if (sitePtreID && sitePtreID != '0') {
        GM_setValue(ptreID, sitePtreID);
    }
}

const ptrePerUniKeysPrefix = "ptre-" + country + "-" + universe + "-";// Do not change!

// GM keys (common to every universes)
const ptreLastAvailableVersion = "ptre-LastAvailableVersion";
const ptreLastAvailableVersionRefresh = "ptre-LastAvailableVersionRefresh";// Unix TS
const ptreLogsList = "ptre-Logs";// Unix TS
const ptreMainPanelPosition = "ptre-MainPanelPosition";// {left, top} in px, set when the panel is dragged

// GM keys (specific to each universes)
// Suffixes also used to build keys of OTHER universes (GC cleanup)
const ptreLastGarbageCollectionKeySuffix = "LastGarbageCollection";
const ptreLastGarbageCollection = ptrePerUniKeysPrefix + ptreLastGarbageCollectionKeySuffix;// Unix TS, only written by the universe own GC
const ptreInactivitySinceKeySuffix = "InactivitySince";
const ptreInactivitySince = ptrePerUniKeysPrefix + ptreInactivitySinceKeySuffix;// Unix TS, written by another universe GC when activity is unknown
// Data keys (configuration values are stored in ptreConfig, see ptreConfigSchema)
const ptrePTREPlayerListJSON = ptrePerUniKeysPrefix + "PTREPlayerListJSON";
const ptreAGRPlayerListJSON = ptrePerUniKeysPrefix + "AGRPlayerListJSON";
const ptreAGRPrivatePlayerListJSON = ptrePerUniKeysPrefix + "AGRPrivatePlayerListJSON";
const ptreTechnosJSON = ptrePerUniKeysPrefix + "Technos";
const ptreDataToSync = ptrePerUniKeysPrefix + "DataToSync";
const ptreGalaxyData = ptrePerUniKeysPrefix + "GalaxyDataG"; // Object
const ptreBuddiesList = ptrePerUniKeysPrefix + "BuddiesList";
const ptreGalaxyEventsPos = ptrePerUniKeysPrefix + "GalaxyEventsPos"; // Array
const ptreHighlightedPlayers = ptrePerUniKeysPrefix + "HighlightedPlayers"; // Object
const ptreOrionCacheKeySuffix = "OrionCache";
const ptreOrionCache = ptrePerUniKeysPrefix + ptreOrionCacheKeySuffix; // Object, PTRE infos of Orion anomalies (see 14-orion.js)
const ptreOrionCacheDuration = 30*60; // Unix seconds
const ptreOrionCacheMaxEntries = 50;
const ptreAnomaliesSeenKeySuffix = "AnomaliesSeen";
const ptreAnomaliesSeen = ptrePerUniKeysPrefix + ptreAnomaliesSeenKeySuffix; // Object, Orion anomalies sent to PTRE per system (see 14-orion.js)
const ptreAnomalySeenDefaultDuration = 60*60; // IG seconds, when the end of an anomaly is unknown
const ptreOwnAnomaliesMax = 20;

// ----------------------------------------
// Per-universe configuration
// Every value is stored in ONE object key: ptre-<country>-<universe>-Config
// Read / write it only via getConfig() / setConfig() / setConfigs() (11-maintenance.js)
// A field missing from the stored object has its default value
// Schema: name (field in the JSON), label (displayed to the user), type ('bool' | 'number' | 'string'),
//   default, min / max (numbers are clamped), ts ('ig' | 'unix': timestamp type, display only),
//   legacy (key suffix used before Config v2, only used by the migration, omitted for fields added after Config v2)
// ----------------------------------------
const ptreConfigKeySuffix = "Config";
const ptreConfigVersionKeySuffix = "ConfigVersion";
const ptreConfig = ptrePerUniKeysPrefix + ptreConfigKeySuffix;
const ptreConfigVersion = ptrePerUniKeysPrefix + ptreConfigVersionKeySuffix;
const ptreConfigVersionCurrent = 2;
const ptreConfigSchema = [
    // Team
    {name: 'teamKey',                       label: 'PTRE Team Key',                       type: 'string', default: '',    legacy: 'TK'},
    {name: 'teamName',                      label: 'Team Name',                           type: 'string', default: '',    legacy: 'TeamName'},
    {name: 'lastError',                     label: 'Last error sent by PTRE',             type: 'string', default: ''},
    {name: 'playerId',                      label: 'Player ID',                           type: 'number', default: -1,    legacy: 'PlayerID'},
    // Settings (EasyPTRE Settings menu)
    {name: 'improveAGRSpyTable',            label: 'Improve AGR Spy Table',               type: 'bool',   default: true,  legacy: 'ImproveAGRSpyTable'},
    {name: 'addBuddiesToFriendsAndPhalanx', label: 'Add Buddies to Friends & Phalanx feature', type: 'bool', default: true, legacy: 'AddBuddiesToFriendsAndPhalanx'},
    {name: 'enableGalaxyPopup',             label: 'Enable Galaxy Pop-up',                type: 'bool',   default: true,  legacy: 'EnableGalaxyPopup'},
    {name: 'toggleEventsOverview',          label: 'Toggle Events on Overview Page',      type: 'bool',   default: false, legacy: 'ToogleEventsOverview'},
    {name: 'enableSimulatorHelper',         label: 'Enable Simulator Helper',             type: 'bool',   default: true},
    {name: 'orionMilitaryTop',              label: 'Orion anomalies - Military top',      type: 'number', default: 30, min: 1, max: 200, legacy: 'OrionMilitaryTop'},
    {name: 'orionSystemRange',              label: 'Orion anomalies - Systems range',     type: 'number', default: 10, min: 0, max: 50,  legacy: 'OrionSystemRange'},
    {name: 'enableOrionHelper',             label: 'Enable Orion Helper',                 type: 'bool',   default: true},
    {name: 'orionMsuTarget',                label: 'Orion Helper - MSU/Li target',        type: 'number', default: 20, min: 1, max: 1000},
    {name: 'orionSortMsuLi',                label: 'Orion scanner - Sort by MSU/Li',      type: 'bool',   default: false},
    {name: 'orionSortMsu',                  label: 'Orion scanner - Sort by MSU',         type: 'bool',   default: false},
    {name: 'orionDeliveryFirst',            label: 'Orion scanner - Delivery missions first', type: 'bool', default: false},
    {name: 'enableBetaMode',                label: 'Enable Beta Mode',                    type: 'bool',   default: false, legacy: 'EnableBetaMode'},
    {name: 'enableConsoleDebug',            label: 'Enable Debug Mode',                   type: 'bool',   default: false, legacy: 'EnableConsoleDebug'},
    {name: 'enableMinerMode',               label: 'Enable Miner Mode',                   type: 'bool',   default: false, legacy: 'EnableMinerMode'},
    // Internal state
    {name: 'maxCounterSpyTsSeen',           label: 'Last counter-spy message pushed',     type: 'number', default: 0,     legacy: 'MaxCounterSpyTsSeen'},
    {name: 'lastGlobalSync',                label: 'Last Global Sync',                    type: 'number', default: 0, ts: 'ig',   legacy: 'LastGlobalSync'},
    {name: 'lastGlobalSyncAttempt',         label: 'Last Global Sync attempt',            type: 'number', default: 0, ts: 'ig'},
    {name: 'lastTeamDataSync',              label: 'Last Team Data Sync',                 type: 'number', default: 0, ts: 'ig',   legacy: 'LastSharedDataSync'},
    {name: 'lastUpdateCheck',               label: 'Last Live Update check',              type: 'number', default: 0, ts: 'ig',   legacy: 'LastUpdateCheck'},
    {name: 'checkForUpdateCooldown',        label: 'Live Update cooldown (sec, set by PTRE)', type: 'number', default: 0, legacy: 'CheckForUpdateCooldown'},
    {name: 'currentBackendUpdateTS',        label: 'Backend update TS (set by PTRE)',     type: 'number', default: 0,     legacy: 'CurrentBackendUpdateTS'},
    {name: 'galaxyAPIUpdateIGTS',           label: 'Last Public API Update',              type: 'number', default: 0, ts: 'ig',   legacy: 'ptreGalaxyAPIUpdateIGTS'},
    {name: 'lastTechnosRefresh',            label: 'Lifeforms researchs update',          type: 'number', default: 0, ts: 'ig',   legacy: 'LastTechnosRefresh'},
    {name: 'lastTechnosRefreshUnix',        label: 'Lifeforms researchs update (Unix)',   type: 'number', default: 0, ts: 'unix', legacy: 'LastTechnosRefreshUnix'}, // Usable on PTRE website context
    {name: 'buddiesListLastRefresh',        label: 'Buddies list last refresh',           type: 'number', default: 0, ts: 'ig',   legacy: 'BuddiesListLastRefresh'},
    {name: 'empireMoonLastRefresh',         label: 'Phalanx last update',                 type: 'number', default: 0, ts: 'ig',   legacy: 'EmpireMoonLastRefresh'},
];
const ptreConfigFields = Object.fromEntries(ptreConfigSchema.map(field => [field.name, field]));
// Keys of features removed from EasyPTRE: deleted by the Config v2 migration
const ptreObsoletePerUniKeySuffixes = ['GalaxyStorageVersion', 'CRSharingEnabled', 'CRPublicSharingEnabled', 'CRSharingSyncedSR', 'LastTargetsSync'];
const ptreObsoleteGlobalKeys = ['ptre-CheckForUpdateCooldown', 'ptre-LastGarbageCollection', 'GalaxyDataTEST', 'undefined'];

// ----------------------------------------
// Per-universe account data (read from game pages, not settings: not exported with the config)
// Every value is stored in ONE object key: ptre-<country>-<universe>-AccountData
// Read / write it only via getAccountData() / setAccountData() (11-maintenance.js)
// A field missing from the stored object has its default value
// ----------------------------------------
const ptreAccountData = ptrePerUniKeysPrefix + "AccountData";
const ptreAccountDataDefaults = {
    lithiumHourlyProd: -1,              // -1: unknown
    lithiumHourlyProdUpdate: 0,         // IG TS
    shipsCargo: {},                     // {shipId: cargo capacity per ship, bonuses included}
    shipsCargoUpdate: 0,                // IG TS
    ownAnomalyIds: [],                  // Anomaly ids of our Orion missions (never modify the returned array)
};

// Config v2 migration: must run before any getConfig()
migrateConfigToV2();
if (modeEasyPTRE == "ingame") {
    setConfig('playerId', currentPlayerID);
}

// Images
var imgPTRE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAB1FBMVEUAAEAAAEE1IjwvHTsEA0GBTCquYhxbNjINCUAFBEEqGjwyIDsAAUAYED+kXR++aBS7aBaKUCctHDwTDUBDKTeBSymwYxuYVyQPCkA8JTm4Zxi7ZxW9aBSrYR2fWyG+aRS8ZxS2Zhg6JDlqPzC+aRW8ZxV1RCwBAkEMCEGUVSW8aBSlXh8bET8oGj27aBdNLzZSMjW8aBaHTigGBUEXDz5kOS1qOymbWCG9aRayZBt0QihnOisiFj0PCj9FKjdKLDVIKzVGKjZHKjZILDYXDz8BAUENCD4OCD4KBj8OCT4MCD8CAkEiFj6MUSadWB+fWR2NUSYVDj8HBUBqPzGJTyeYViGeWB6fWR8+JzkFA0AWDj4kFz2ITiazZBl2RSwIBkASDD8ZED5hOTCwYhqbWSIHBD80IDodEz4PCT8kFjsKB0AhFDwTDD8DA0E1IToQCTybVh6pYB6ETSlWNDQrGzwHBUEjFj1PMDV+SSqoXhwfETmdVhyxZBuWViRrPy8DAkFjOzGPUiarXhgeETm9aBWiXCB9SSp4RiyeWiG1ZRm9aRW8aBWrXhmdVxysXhgPCT2UVCKzZRyxZByyZRyiXB8dEDoDAkAhFj4oGj4kGD4GBED///9i6fS4AAAAAWJLR0Sb79hXhAAAAAlwSFlzAAAOwgAADsIBFShKgAAAAAd0SU1FB+YMAw4EFzatfRkAAAE3SURBVCjPY2AgDBhxSzEx45JkYWVj5wDq5eTi5kGT4uXjFxAUEhYRFROXQLNJUkpaWkZWTkpeQVEJ1WRGZRVpaWlVGSChoqaOIqWhCRIFAy1tHRQpXTFVmJS0nj6yiYwGhnAZaX4jY7iEiamZuYUAHBhaWlnbQKVs7ewdHEHAyQlC2Tu7wM1jdHVzd3PzYGT08HRz8/JmRLbMh9XXzz8gMCg4JDQsPALFY5FR0TGxcfEMCYlJySnRcOHUtHROoLqMzCywouwcxlzePDewVH5BYVFxCQfUAsbSsvIKvsoqiFS1vLxhTW2dpEu9q3BeQyOboTx/UzNUqgUUfCpSrW3tHZ1d/MBw6e5BkgIBGXl5aEhiSCEAXKqXXxUNyPRBpPonTJyEBiZPmQqWmjZ9BgaYOYuIRIgVAABizF3wXn23IAAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxNDowNDoxNyswMDowMEeHM70AAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTQ6MDQ6MTcrMDA6MDA22osBAAAAAElFTkSuQmCC';
var imgPTRESaveOK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABg1BMVEUSFhoRFBn///+03f9fdpECAwQAAAACAgMAAAAhKTElLTYlLTYkLTYlLTYhKTEeJS0gJzAgJzAeJS0WGyEcIyscIysWGyEWGyEWGyEVGh8UGR8UGR8UGR4UGR8TGB0TGB0QFBgQFBgKDA8TGB0TGB0JDA4LDhETFx0TFxwLDhEJCw0OERUQFBkRFRkQFBgNERUICw0cIioaICcZICcZHyYZHiYZISUYJiQYJyMXMCAPZg0NdAgNdggNdAkNdQgNdwcTShcPZA4TTBYMfQUURRkVOxwVPBwSUhQMegYSUBUNeQcTSxcYJSQNcwkXMSAYKiIZHScZHCcTSBgUQBsWMiAXLCIVPRwUQBoNegcWNh4VPxsNcgkZHicMfAYURxgRWxEYKCMQYw4ObAsObQsRWBIZIiUVPRsZICYYJCQSURURWhESURQMfgUQYQ8WMSAXKiIWMx8PagwPaQwXKyIUQxkURhgUQhoYKSIWMh8OcgkOcQoXMiAPZQ4TTRYYHSQXHST////VYAyAAAAAMXRSTlMAAAAAAAAAAAFIs+HlsUVh6uhePOXjOJqUx8HMxcXHwZmTO+TiN2Dp6F1GseDl4K9EdwVsxAAAAAFiS0dEAmYLfGQAAAAJcEhZcwAACxIAAAsSAdLdfvwAAAAHdElNRQfmDAMOAyYoMuvkAAABm0lEQVQoz22S61vTMBSHI6gMUbmIIiL3myIojCxZ1zQMaLPBegmKwyFKYWBhAkWHclmBf510K2UD3k/nyfv8niTnHAAijU+ant6i6dnzyANQ19wyFb3DVGtbPXjRPg1DYoJKFX35CnRExQnCGMcDcOBeg05hpIRMFEWRBXSGJivuDeiCECVm5+ZVjQm0VHphMVNWb32lG8ykFud8iX3WDP1LOhMqrLBl8lXcz1OJrIFjK9+S1you+6klkcqtat9xbC1D8bWizPyx8NNHXac65JocD1XW3tiskN/ahpxVqV8cOgHi2zUqu7NbCPmtVysm7e0X1ssU9vek6rvYAXW5gxByHO7SgxplUvfwTz6f3/x76FJTozWpon30T1XV/3ZRpG6ULLpRdGzXPT62nSJZvnmGaNQJsXKnhFJ6lrPICVNwVXuJhaRSqWRKyCImM/RAIc87F0MJUOfPPQ9B2A16/FF6BjEMuYwhSk8SY+gFfRf+AujhBohCR8Jc9IOBQXgvQ8OgbmT08q64fPf+IXgUGfswPnGLj58mHzdcAcEAo6hY/dQmAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDE0OjAzOjMyKzAwOjAwtUYAHgAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxNDowMzozMiswMDowMMQbuKIAAAAASUVORK5CYII=';
var imgPTREOK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAACEFBMVEXO6eHO6ODP7ejL07/KyrHQ9fTO597O593O6+TO6eDP8/HFqXy6YArFroXO7ObP7unO6N/P8/DN4tbO6uPP7ujAh0e6Xwm6Xge/gj/P8vDP7+rP8u/N4NPHtpG+eTLBklnP8O3O59/M3My8bB27ZhS7ahm6YQu7ZhPKz7nCmmW8byK8axvM28zP8e7IvZy7aRi7ZxW7ZBC7ZRG8ahrGsYnP8u7CmGK7aBa7aBe6YQy/gkDO6uK9eC+6Yw+7Zxa7ZBHKzra6XgbDoXDFq3+7aRm9dizO5tzAhkbIwKDP8e3O5t29dSq7ZRK6Yg29dy7L1MDKzrfJx6zJya/KzLTKy7PKzLPKzbXKy7LJyK3N5NnP7+vQ8/HQ+frQ+PnQ9/fQ9vbQ9/bP8OzJxKjAiEnBjlLBk1rEonHGtY+/gT7AiUrBj1TAjE/Fr4XP7efP7ObL1cLFrYPGtI24VQC4UQDO7OW5VwC3TwDCl2HQ9/jL1cHAi07BkljM28vJx6u/hUXDm2fIwqTN49fO6+XN5tzFqX3M2ce9dCq5XAO9cyjBkVbL1sTM3c7Iv5++eTHK0Lq+fjm6XwjEpXfJyrHN5dvL077GsIjAi028biC6YAnL0r2+fDa7ZxS6Yg7Cll7Iv57DoG6+fTi7aRfL0ry6Ygy+fTe9dy+5XAS6Yw7K0bvIwqPHuJTHupjHupfHu5jN4dT///8mUFEXAAAAAWJLR0SvzmyjMQAAAAlwSFlzAAAOwwAADsMBx2+oZAAAAAd0SU1FB+YMAw4AFMvI6acAAAHoSURBVCjPY2AAAUYmZhZWBjYQi52Bg5MBCbBxcfPw8vGzC7BxCDIICSNLCYiIiolLMEtKScvIyskrKCJkGPmUlFVU1dR5NTS1xHm0dfgYEebp6onpG+irqxmKG+kbi5tIsiGkTM3E9Q0MzC3M9c0NLCytELo4rdltbM0NYMDOXkNKAKZJysEQIWOg7+gkyQ53urOjC0LKwtDVjQMsYS3MyORuqW+OAPpqHp6MQM9Ze4l62/jYGiIDX2U5P39+oLaAwKDgkNCQkJDQsDAQIzQ8OCQiKBIUJlIKUdExsXHxCfFR/KwgRhxrVGIiOLQEvESSrJJTUlPS2PjTMzKzUrNzctnBrmdjE8jLLyjUKirOyC0JLeC1LS0rlwYGNDD8PT052DmkKyqrqmty2aSiK2rr6oUYGKKkhRnYChoaPXWb3Dj4E3MZGQTYmnNFuLh02RxaWhkY29o7OmW7+HT5Ob3YFNkY+D35u3s0e23F+hgY+219JohbZEycNFnXM1FSeMrUadNniNsaaM9kYJzlq6+vP9vScY7r3Hm18xeoOPL46OtbqCxcBJKyAAWcvrmtOM9iR18DfX1QUCNJAYG5/kILfSgbTQoFqOgDpZbY6ltgAjtVoDOWLlvuiwnUbFcwcK5ctXoNFrB2HQBKf5KDmlHLoAAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxMzo1OTo1NyswMDowMDoXHO0AAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTM6NTk6NTcrMDA6MDBLSqRRAAAAAElFTkSuQmCC';
var imgPTREKO = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAMAAACelLz8AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABfVBMVEXEDxjEDhjCLR/CKR3EDxnEEhq+UB28YxnAPh7EFxvEExrDJh3CKx7DHRy9Xxq7aBS7aBa+VBzCKB3DGhzBMx68ZBi9WhzEGBvEDRjCMB67Zxe7ZxW7aBW8Yhm9XRu7ZhfCLh7ARR67aRW/Sh3EEBnEFhu+WBzDHhzDJR28ZBnBOB7BOh6+UxzDHBvAQBq/Qhi9Wxq7aRa8ZRm/Rxm/QRnDIhzBNR3BNB3BMx3BNR7DHBzDFhnEFRnEFBnEFhnDIh2/UB69Wxi8Wxe+VRzDGxvARh+9WRq9Wxe9XBnCMR7EEhnDIxy+Uhu8ZRe/Sx3EFBrDGRvDHRvAQB28Yxi9WxvDIx3EExnCKx3DHxzDFxrDIhvEFRrDIBvDGhvEERrCLB3DFxi9WRe8YRq+UR3BPB7CJx3EDBjEDhm/Th28XxjDHRjDFhi8WRW9WRzARh7CLx7EERnAQh6+Vhy8YBW9Xhq9XBu8ZhjDHRe9Vxm8Zhq8ZRrDJh/DJh7DJB7///+TS0aXAAAAAWJLR0R+P7hBcwAAAAlwSFlzAAAWJQAAFiUBSVIk8AAAAAd0SU1FB+YMAw4FCdW5cTsAAAE5SURBVCjPY2AgAjDilGFiZgFLMmIoYWVj5+BkZGTk4uZBN42Xj19AUEhYhE1UTBxVn4SklLS0jKyclIy0vAKqFIuikjQQyICwsgqKlKoaSBQMZPjUkbUxamhKw4GAFpIUo4S2AEJKRocLJseoq6dvYCiAAEbGJqYQSUZxETNzCxAwh1JmllYwfRISKtZAYMPIaGttbWenIiGBsI3R3kHQ0cnZhctVx83dwxNJgpHBS9fbx9fPnyEgMCg4JJQRFpBh4RFcjBISkVHRIFVeMbGMcbzx1mCphMSk5JRUTpY0RpBUur+pVgZfZhZYX3aOjIyAaG5evlWBinB4YRG7gIxMMVwK5FElqZIMv9IyGXCIoUiBZGVkYCGJLoUEcEvJFJdDpCoqq9BBCURXgX11DRqorg2DhQYmwJ8wAVajTZNVjYEMAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDE0OjA1OjA1KzAwOjAw83BJNAAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxNDowNTowNSswMDowMIIt8YgAAAAASUVORK5CYII=';
var imgAddPlayer = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAMAAAC6V+0/AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAABIFBMVEV+oLt6mrRcdotVbYFMXm5ZcIJcdIhcdYlcdYhcdIhZcIJLXm1GWWhZcYVZcYVGWGdQZ3lQZnhRaHtRaHpRZ3pQZ3lQZ3lPZnlRaHpPZXdOZXZDVmVCVWQpNT9IXG1HXGwpND4nMjs8TVtFWWlGWmpFWWo8TVomMTpdd4xcdotbdYpkfI9lfI9cdoqSoa3b3uLb3+KUo65whZbp6+z////r7e5xhpdadIp+kJ/29/f4+PmAkqH3+PhYc4h8j55+kaBYcoiYprH4+fn5+fqaqLKVo67q7O1lfY/d4eRmfZDe4eSXpbDs7e/5+vpyh5ecqbNXcohxhpbr7O7s7u9zh5hac4fg4+Xg4+aZp7JddotZc4dZcodnfpBnfpFcdYpZcobNc5NHAAAAKHRSTlMAAAAAOrnq7Ozstzk11NMzqKTY09rV2tXa2NOnozTU0jI6t+rs7LY38nTtTwAAAAFiS0dENKmx6f0AAAAJcEhZcwAACxIAAAsSAdLdfvwAAAAHdElNRQfmDAMNMw+3gPsiAAAA/0lEQVQY022QeVPCMBDF1wuKJ4qANwqiEI1HXU3axBa5oYAH4H18/29hk8wwMMP+s29/s0leHsD8QiRqWVY0FtMtsrg0A8srhaIqcnZOtCisrkFcqyK9uLy6pkavw4bZs28Qb+/MbgI2dWfcQXQF00NyHMpxSBi79xT0S4wRA6nNufdQRqxUPc5tqiCp1R3HCRliORT1GklCqtHEiWo20pBqtSdhu5UOjwcdV8qKmrtSup2A6Id6QvjV8NLuoy9Ej44slYylp5GlKea3pn1z2wTy/ILYH5hAdmB3aKILXt/eP7T83IP9gy+z+/3zq8Vf5hBmj7K5Y1X5vG65k9O5fzTlR68NJU1NAAAAJXRFWHRkYXRlOmNyZWF0ZQAyMDIyLTEyLTAzVDEzOjUxOjA3KzAwOjAwYSBSfQAAACV0RVh0ZGF0ZTptb2RpZnkAMjAyMi0xMi0wM1QxMzo1MTowNyswMDowMBB96sEAAAAASUVORK5CYII=';
var imgSupPlayer = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAMAAAC6V+0/AAAABGdBTUEAALGPC/xhBQAAACBjSFJNAAB6JgAAgIQAAPoAAACA6AAAdTAAAOpgAAA6mAAAF3CculE8AAAAvVBMVEV+oLt6mrRcdotVbYFMXm5ZcIJcdIhcdYlcdYhZcIJLXm1GWWhZcYVZcYVGWGdQZ3lQZnhRaHtRaHpRZ3pQZ3lQZ3lPZnlRaHpPZXdOZXZDVmVCVWQpNT9IXG1HXGwpND4nMjs8TVtFWWlGWmo8TVomMTpdd4xcdotbdYpadIpcdopwhZZ+kJ+Vo67q7O329/dlfY/d4eT///9mfZDe4eSXpbDs7e/4+Pn3+Phyh5eAkqFac4dZc4dZcodZcoZxO/KfAAAAJnRSTlMAAAAAOrnq7Oy3OTXU0zOopNjT2tXa1drY06ejNNTSMjq36uy2N8+M6pEAAAABYktHRDJA0kzIAAAACXBIWXMAAAsSAAALEgHS3X78AAAAB3RJTUUH5gwDDgk1VmNCsAAAAJNJREFUGNN1ztcOgkAURdFjA3sF7KKoMA6CIE1s//9ZtoTMOLAfV3JzD1CtSXI9S5YazRJabdPiMjtd9CyhPgYiDjESUSlEcmAiP6T2kcmmHySOe2JyHaJA9fwzl+9pUIOQxzDQ3udRnFyykjgi30fplSmlxZNyxo/zcCLiFLPbv93nWCwfvD1XOsrrjbFlMnb7ygvg8zvdxWLNowAAACV0RVh0ZGF0ZTpjcmVhdGUAMjAyMi0xMi0wM1QxNDowOTo0OCswMDowMAzRxoAAAAAldEVYdGRhdGU6bW9kaWZ5ADIwMjItMTItMDNUMTQ6MDk6NDgrMDA6MDB9jH48AAAAAElFTkSuQmCC';

// PTRE URLs
var galaxyContentLinkTest = "https:\/\/"+server+"\/game\/index.php?page=ingame&component=galaxy&action=fetchGalaxyContent&ajax=1&asJson=1";
var urlToScriptMetaInfos = 'https://openuserjs.org/meta/GeGe_GM/EasyPTRE.meta.js';
var ptreCommonUrlParams = '?tool=' + ptreToolName + '&country=' + country + '&univers=' + universe;
// ui_lang: language of EasyPTRE texts (not 'lang': PTRE system/lang.php would change the PTRE website language cookie)
var ptreEasyPTREUrlParams = ptreCommonUrlParams + '&version=' + GM_info.script.version + '&current_player_id=' + currentPlayerID + '&ptre_id=' + GM_getValue(ptreID, '') + '&ui_lang=' + ptreLang;
// Common endpoints (with OGL / OGI / EasyPTRE)
var urlPTREImportSR = 'https://ptre.chez.gg/scripts/oglight_import.php?tool=' + ptreToolName;
var urlPTREPushActivity = 'https://ptre.chez.gg/scripts/oglight_import_player_activity.php' + ptreCommonUrlParams;
var urlPTREGetPlayerInfos = 'https://ptre.chez.gg/scripts/oglight_get_player_infos.php' + ptreCommonUrlParams;
var urlPTREPushGalaUpdate = 'https://ptre.chez.gg/scripts/api_galaxy_import_infos.php' + ptreCommonUrlParams;
var urlPTREPushAnomalies = 'https://ptre.chez.gg/scripts/api_anomalies_import.php' + ptreCommonUrlParams;
var urlPTREGetRanks = 'https://ptre.chez.gg/scripts/api_get_ranks.php' + ptreCommonUrlParams;
// EasyPTRE specific endpoints
var urlPTRESyncDataV2 = 'https://ptre.chez.gg/scripts/api_sync_data_v2.php' + ptreEasyPTREUrlParams; // Every data sync (see syncWithPTRE)
var urlPTREGetPhalanxInfos = 'https://ptre.chez.gg/scripts/api_get_phalanx_infos.php' + ptreEasyPTREUrlParams;
var urlPTREGetGEEInfos = 'https://ptre.chez.gg/scripts/api_get_gee_infos_v2.php' + ptreEasyPTREUrlParams;
var urlPTREGetXpdEvents = 'https://ptre.chez.gg/scripts/api_get_xpd_events.php' + ptreEasyPTREUrlParams;
var urlcheckForPTREUpdate = 'https://ptre.chez.gg/scripts/api_check_updates.php' + ptreEasyPTREUrlParams;
var urlPTREIngameAction = 'https://ptre.chez.gg/scripts/api_ingame_action.php' + ptreEasyPTREUrlParams;
var urlPTREIngamePopUp = 'https://ptre.chez.gg/scripts/api_ingame_popup.php' + ptreEasyPTREUrlParams;
var urlPTREGetOrionInfos = 'https://ptre.chez.gg/scripts/api_get_orion_infos.php' + ptreEasyPTREUrlParams;

// Load debug value once
ptreEnableConsoleDebugValue = getConfig('enableConsoleDebug');

// ****************************************
// MAIN EXEC
// OGame pages
// ****************************************

if (modeEasyPTRE == "ingame") {
    // Run on EVERY pages (Empire page is in standalone mode)
    consoleDebug("[INIT] Any page detected");
    setTimeout(improvePageAny, ptreImprovePageDelay);

    // Global Sync (no need to run it if only browsing pages)
    const globalSyncDue = isGlobalSyncDue(ptreGlobalPTRESyncTimeout);
    if (globalSyncDue) {
        setTimeout(globalPTRESync, 3000);
    }

    // Check for new script version only (no need to run it if only browsing pages)
    setTimeout(updateLastAvailableVersion, 4000);

    // Prepare next Backend Check
    // This is not enabled by default (checkForUpdateCooldown <= 0)
    // It only check if update is needed, it does not do the update
    setTimeout(runAutoCheckForPTREUpdate, 5000);

    // Run garbage collector
    if (getCurrentUnixTS() > (Number(GM_getValue(ptreLastGarbageCollection, 0)) + ptreGarbageCollectionTimeout)) {
        setTimeout(runGarbageCollection, 6000);
    }

    // SPECIFIC PAGES
    if (/component=overview/.test(location.href)) {
        // Toggle events on Overview page
        if (getConfig('toggleEventsOverview')) {
            toggleEvents();
        }
    } else if (/component=galaxy/.test(location.href)) {
        // Galaxy page: Set routines
        consoleDebug("[INIT] Galaxy page detected");
        setTimeout(improvePageGalaxy, ptreImprovePageDelay);
        // Get latest Team data (DNP / Hot / galaxy events) before browsing:
        // icons are colored when systems are displayed, and re-colored when sync answers
        // Not needed if a Global sync is starting (it gets the same data)
        if (globalSyncDue) {
            consoleDebug("[INIT] Team data sync skipped (Global sync starting)");
        } else if (getConfig('teamKey') != '' && getIGCurrentTS() > (getConfig('lastTeamDataSync') + ptreGalaxyTeamDataSyncCooldown)) {
            syncWithPTRE({pull: ptreSyncPullTeamData});
        } else {
            consoleDebug("[INIT] Team data sync skipped (" + ptreGalaxyTeamDataSyncCooldown + "-sec cooldown)");
        }
    } else if (/component=messages/.test(location.href)) {
        // Message page: Add PTRE send SR button
        consoleDebug("[INIT] Message page detected");
        setTimeout(improvePageMessages, ptreImprovePageDelay);
    } else if (/page=ingame&component=fleetdispatch/.test(location.href)) {
        // Save fleeters techs in order to send it to simulator from PTRE pages
        // Huge QOL to not add them manually
        consoleDebug("[INIT] Fleet page detected");
        setTimeout(improvePageFleet, ptreImprovePageDelay);
    } else if (/page=ingame&component=facilities/.test(location.href)) {
        // Capture Phalanx level
        consoleDebug("[INIT] Facilities page detected");
        setTimeout(improvePageFacilities, ptreImprovePageDelay);
    } else if (/page=ingame&component=buddies/.test(location.href)) {
        // Buddies Page
        consoleDebug("[INIT] Buddies page detected");
        setTimeout(improvePageBuddies, ptreImprovePageDelay);
    } else if (/page=ingame&component=orion/.test(location.href)) {
        // Orion page: tabs are loaded with AJAX, improvePageOrion handles them all
        consoleDebug("[INIT] Orion page detected");
        setTimeout(improvePageOrion, ptreImprovePageDelay);
    }
}

// ****************************************
// MAIN EXEC
// OGame standalone pages (no game time)
// Empire page: nothing must run on it
// ****************************************

if (modeEasyPTRE == "standalone") {
    if (/component=combatsim/.test(location.href)) {
        consoleDebug("[INIT] Combat simulator page detected");
        setTimeout(improvePageCombatSim, ptreImprovePageDelay);
    }
}

// ****************************************
// MAIN EXEC
// PTRE pages only
// ****************************************

if (modeEasyPTRE == "ptre") {
    // Remove EasyPTRE notification from PTRE website
    if (document.getElementById("easyptre_install_notification")) {
        document.getElementById("easyptre_install_notification").remove();
    }

    // Display Lifeforms research on PTRE Lifeforms page
    if (/ptre.chez.gg\/\?page=lifeforms_researchs/.test(location.href)){
        if (universe != 0) {
            console.log("[EasyPTRE] [LF] PTRE Lifeforms page detected: "+country+"-"+universe);
            const json = GM_getValue(ptreTechnosJSON, '');
            if (json != '') {
                const tab = parsePlayerResearchs(json, "tab");
                const lastRefreshUnix = getConfig('lastTechnosRefreshUnix');
                const lastRefreshLabel = '<div>' + t('init.lastEasyPTREUpdate', {date: getUnixTSLabel(lastRefreshUnix)}) + '</div>';
                document.getElementById("tech_from_easyptre").innerHTML = lastRefreshLabel + tab;
                console.log("[EasyPTRE] [LF] Updating lifeforms page");
            } else {
                console.log("[EasyPTRE] [LF] No lifeforms data saved");
            }
        }
    }

    // Update PTRE Spy Report Pages
    if (/ptre.chez.gg\/\?iid/.test(location.href)){
        console.log("[EasyPTRE] [SR] PTRE Spy Report page detected: "+country+"-"+universe);
        const json = GM_getValue(ptreTechnosJSON, '');
        if (json != '') {
            const linkElement = document.getElementById("simulate_link");
            let hrefValue = linkElement.getAttribute("href");
            var prefill = parsePlayerResearchs(json, "prefill");
            hrefValue = hrefValue.replace("replaceme", prefill);
            linkElement.setAttribute("href", hrefValue);
            document.getElementById("simulator_comment").innerHTML = t('init.simulator.researchDetected');
            console.log("[EasyPTRE] [SR] Updating simulator link");
        } else {
            console.log("[EasyPTRE] [SR] No lifeforms data saved");
        }
    }

    // Simulate landing page - inject local techs into prefill + show tech preview
    if (/ptre\.chez\.gg\/scripts\/simulate\.php/.test(location.href)) {
        var landingMeta = document.querySelector('meta[name="ptre-simulate-landing"]');
        if (landingMeta) {
            console.log("[EasyPTRE] [SIM] Simulate landing page detected: "+country+"-"+universe);
            const srKey = document.querySelector('meta[name="ptre-sr-key"]').content;
            const simUrlBase = document.querySelector('meta[name="ptre-simulator-url-base"]').content;
            const techsJSON = GM_getValue(ptreTechnosJSON, '');
            const techsDiv = document.getElementById('ptre-detected-techs');
            const updateDiv = document.getElementById('ptre-last-update');
            const continueBtn = document.getElementById('ptre-continue-btn');

            if (techsJSON != '') {
                try {
                    const prefill = parsePlayerResearchs(techsJSON, 'prefill');
                    if (continueBtn) {
                        continueBtn.href = simUrlBase + '/en?SR_KEY=' + srKey + '#prefill=' + prefill;
                    }
                    if (updateDiv) {
                        updateDiv.innerHTML = t('init.lastEasyPTREUpdate', {date: getUnixTSLabel(getConfig('lastTechnosRefreshUnix'))});
                    }
                    if (techsDiv) {
                        techsDiv.innerHTML = parsePlayerResearchs(techsJSON, 'tab');
                    }
                    console.log("[EasyPTRE] [SIM] Prefill built from local techs ("+country+"-"+universe+")");
                } catch (e) {
                    console.error("[EasyPTRE] [SIM] Failed to build prefill", e);
                }
            } else {
                if (techsDiv) {
                    var fleetUrl = 'https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=fleetdispatch';
                    const fleetLink = '<a href="'+fleetUrl+'" target="_blank" style="color: var(--clr-primary);">' + t('init.simulator.fleetPageLink') + '</a>';
                    techsDiv.innerHTML = '<div class="ptre-warning">'
                        + '&#9888; ' + t('init.simulator.noLifeformData', {universe: country+'-'+universe}) + '<br>'
                        + t('init.simulator.visitFleetPage', {link: fleetLink})
                        + '</div>';
                }
                console.log("[EasyPTRE] [SIM] No local techs cached for "+country+"-"+universe);
            }
        }
    }
}

// ****************************************
// Add PTRE styles
// Every color / size used by EasyPTRE is a --ptre-* variable (OGame look)
// ****************************************
GM_addStyle(`
:root {
    --ptre-success: #99CC00;
    --ptre-error: #D43635;
    --ptre-warning: #D29D00;
    --ptre-vacation: aqua;
    --ptre-title: #6f9fc8;
    --ptre-accent: #299f9b;
    --ptre-bg: #171d22;
    --ptre-bg-dark: #101518;
    --ptre-border: #2a3540;
    --ptre-border-dark: black;
    --ptre-cell: #12171C;
    --ptre-cell-alt: #0d1014;
    --ptre-cell-highlight: #1031a0;
    --ptre-radius: 8px;
    --ptre-radius-small: 6px;
}
.ptreSuccess {
    color: var(--ptre-success);
}
.ptreError {
    color: var(--ptre-error);
}
.ptreWarning {
    color: var(--ptre-warning);
}
.ptreVacation {
    color: var(--ptre-vacation);
}
.ptreBold {
    font-weight: bold;
}
.ptreSmall {
    font-size: 8pt;
    font-weight: normal;
}
.ptreCategoryTitle {
    color: var(--ptre-title);
    font-weight: bold;
    margin: 10px;
}
.ptreSubTitle {
    color: var(--ptre-title);
    margin: 10px;
}
.ptreNotificationTitle {
    color: var(--ptre-title);
    font-weight: bold;
}
.ptre_ship {
    background-image: url('https://gf3.geo.gfsrv.net/cdn84/3b19b4263662f5a383524052047f4f.png');
    background-repeat: no-repeat;
    height: 28px;
    width: 28px;
    display: block;
}
.ptre_ship_202 {
    background-position: 0 0;
}
.ptre_ship_203 {
    background-position: -28px 0;
}
.ptre_ship_204 {
    background-position: -56px 0;
}
.ptre_ship_205 {
    background-position: -84px 0;
}
.ptre_ship_206 {
    background-position: -112px 0;
}
.ptre_ship_207 {
    background-position: -140px 0;
}
.ptre_ship_208 {
    background-position: -168px 0;
}
.ptre_ship_209 {
    background-position: -196px 0;
}
.ptre_ship_210 {
    background-position: -224px 0;
}
.ptre_ship_211 {
    background-position: -252px 0;
}
.ptre_ship_212 {
    background-position: -280px 0;
}
.ptre_ship_213 {
    background-position: -308px 0;
}
.ptre_ship_214 {
    background-position: -336px 0;
}
.ptre_ship_215 {
    background-position: -364px 0;
}
.ptre_ship_217 {
    background-position: -448px 0;
}
.ptre_ship_218 {
    background-position: -392px 0;
}
.ptre_ship_219 {
    background-position: -420px 0;
}
/* EasyPTRE buttons only (OGame / other tools buttons are not affected), :where() keeps a low specificity */
:where(#ptreMainWrapper, .ptrePopup, #ptreGalaxyToolBar, #ptreTopRightMenuButton) .button,
:where(.ptreButton) {
    padding: 0px;
}
/* ---------- UI helpers (13-ui.js) ---------- */
.ptreTable {
    width: 100%;
    border-collapse: separate;
    border-spacing: 2px;
}
.ptreTable th, .ptreTable td {
    padding: 3px 6px;
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius-small);
    background-color: var(--ptre-cell-alt);
    font-weight: normal;
    vertical-align: middle;
}
.ptreTable th {
    background-color: var(--ptre-cell);
    color: var(--ptre-title);
    text-align: center;
}
.ptreTable tbody tr:nth-child(even) td {
    background-color: var(--ptre-cell);
}
.ptreTable tbody tr.ptreRowHighlight td {
    background-color: var(--ptre-cell-highlight);
}
.ptreNoteTextarea {
    width: 100%;
    min-height: 60px;
    box-sizing: border-box;
}
.ptreAlign-left {
    text-align: left;
}
.ptreAlign-center {
    text-align: center;
}
.ptreAlign-right {
    text-align: right;
}
.ptreInfoTable td:last-child {
    width: 35%;
}
.ptreSection {
    margin-bottom: 14px;
}
.ptreSectionHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
}
.ptreSectionHeader .ptreCategoryTitle {
    margin: 0;
}
.ptreSectionActions {
    display: flex;
    gap: 4px;
}
.ptreButton {
    cursor: pointer;
}
.ptreButton.ptreButtonBusy {
    cursor: progress;
    opacity: 0.6;
    pointer-events: none;
}
.ptreList {
    margin: 4px 0 4px 20px;
    padding: 0;
}
ol.ptreList {
    list-style: decimal;
}
ul.ptreList {
    list-style: disc;
}
.ptreColumns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
    text-align: center;
}
.ptreColumn .ptreTable {
    margin-bottom: 6px;
}
.ptreColumn .ptreSubTitle {
    margin: 0 0 6px 0;
}
.ptreMonospace {
    font-family: monospace;
    white-space: pre;
}
.ptreLoading {
    text-align: center;
    padding: 20px;
    color: var(--ptre-warning);
}
.ptreSpinner {
    display: inline-block;
    width: 12px;
    height: 12px;
    margin-right: 8px;
    vertical-align: middle;
    border: 2px solid var(--ptre-title);
    border-top-color: transparent;
    border-radius: 50%;
    animation: ptreSpin 0.8s linear infinite;
}
@keyframes ptreSpin {
    to { transform: rotate(360deg); }
}
.ptreMessageBlock {
    padding: 6px 10px;
    margin: 6px 0;
    border-left: 3px solid var(--ptre-title);
    border-radius: var(--ptre-radius-small);
    background-color: var(--ptre-bg-dark);
}
.ptreMessageBlock-success {
    border-left-color: var(--ptre-success);
}
.ptreMessageBlock-error {
    border-left-color: var(--ptre-error);
}
.ptreMessageBlock-warning {
    border-left-color: var(--ptre-warning);
}
/* ---------- Main panel ---------- */
#ptreMainWrapper {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 11000;
    width: min(750px, calc(100vw - 20px));
    font-size: 10pt;
}
#ptreMainBox {
    display: flex;
    flex-direction: column;
    /* Keep room for the OGame fixed footer bar (#siteFooter) */
    max-height: min(820px, calc(100vh - 60px));
    background-color: var(--ptre-bg);
    border: 2px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
    overflow: hidden;
}
#ptreMainHeader {
    display: flex;
    flex-direction: column;
    padding: 5px 10px;
    border-bottom: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
#ptreMainHeaderTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    cursor: move;
    user-select: none;
}
#ptreMainTitle {
    color: var(--ptre-title);
    font-weight: bold;
    font-size: 11pt;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
#ptreMainHeaderButtons {
    display: flex;
    gap: 4px;
    flex-shrink: 0;
    cursor: default;
}
.ptreHeaderBtn {
    cursor: pointer;
    padding: 4px 8px;
    min-width: 0;
}
#ptreMainBody {
    display: flex;
    flex: 1 1 auto;
    min-height: 0;
}
#ptreMainContent {
    flex: 1;
    padding: 10px;
    overflow-y: auto;
    min-width: 0;
}
#ptreMainNav {
    width: 110px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 8px 6px;
    overflow-y: auto;
    border-left: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptreNavBtn {
    display: block;
    text-align: center;
    cursor: pointer;
    padding: 4px 2px;
    min-width: 0;
}
.ptreNavBtn.ptreNavActive {
    outline: 2px solid var(--ptre-accent);
}
.ptreNavSeparator {
    border-top: 1px solid var(--ptre-border);
    margin: 4px 0;
}
#ptreMainWrapper.ptreDragging {
    opacity: 0.85;
}
/* Narrow windows: icons only in navigation and header buttons */
@media (max-width: 900px) {
    #ptreMainNav {
        width: 36px;
    }
    .ptreNavLabel, .ptreHeaderBtnLabel {
        display: none;
    }
}
#ptreMainFooter {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 4px 10px;
    border-top: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
    font-size: 9pt;
}
#ptreMainFooterMsg {
    padding: 2px 10px 4px 10px;
    background-color: var(--ptre-bg-dark);
    font-size: 9pt;
    text-align: center;
}
#ptreMainFooterMsg:has(#ptreUpdateVersionMessage:empty) {
    display: none;
}
#ptreToasts {
    position: fixed;
    bottom: 30px;
    right: 10px;
    z-index: 11001;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 6px;
    pointer-events: none;
}
.ptreToast {
    pointer-events: auto;
    display: flex;
    align-items: flex-start;
    gap: 8px;
    min-width: 220px;
    max-width: 380px;
    padding: 8px 10px;
    font-size: 9pt;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-left: 4px solid var(--ptre-title);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.6);
    animation: ptreToastIn 0.2s ease-out;
    transition: opacity 0.2s, transform 0.2s;
}
.ptreToast.ptreToastOut {
    opacity: 0;
    transform: translateX(20px);
}
@keyframes ptreToastIn {
    from { opacity: 0; transform: translateX(20px); }
    to { opacity: 1; transform: translateX(0); }
}
.ptreToastIcon {
    font-weight: bold;
    color: var(--ptre-title);
}
.ptreToastBody {
    flex: 1;
    word-break: break-word;
}
.ptreToastClose {
    cursor: pointer;
    opacity: 0.6;
}
.ptreToastClose:hover {
    opacity: 1;
}
.ptreToast-success {
    border-left-color: var(--ptre-success);
}
.ptreToast-success .ptreToastIcon {
    color: var(--ptre-success);
}
.ptreToast-warning {
    border-left-color: var(--ptre-warning);
}
.ptreToast-warning .ptreToastIcon {
    color: var(--ptre-warning);
}
.ptreToast-error {
    border-left-color: var(--ptre-error);
}
.ptreToast-error .ptreToastIcon {
    color: var(--ptre-error);
}
.ptreSavedMark {
    margin-left: 6px;
    font-size: 8pt;
    color: var(--ptre-success);
    white-space: nowrap;
}
#ptreGalaxyToolBar {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
    padding: 6px 10px;
    font-weight: revert;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
}
.ptreToolbarRow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
}
.ptreToolbarTitle {
    color: var(--ptre-title);
    font-weight: bold;
}
.ptreLegendToggle {
    position: relative;
    margin-left: auto;
    cursor: pointer;
}
.ptreLegendPopup {
    display: none;
    position: absolute;
    right: 0;
    bottom: calc(100% + 4px);
    z-index: 1000;
    flex-direction: column;
    gap: 4px;
    padding: 6px 10px;
    white-space: nowrap;
    background-color: var(--ptre-bg);
    border: 1px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
}
.ptreLegendToggle:hover .ptreLegendPopup,
.ptreLegendToggle.ptreOpen .ptreLegendPopup {
    display: flex;
}
.ptreLegendItem {
    display: inline-flex;
    align-items: center;
    gap: 4px;
}
.ptreLegendIcon {
    width: 10px;
    height: 10px;
    border: 3px solid transparent;
}
.ptreLegend-hot {
    border-color: green;
}
.ptreLegend-event {
    border-color: orange;
}
.ptreLegend-dnp {
    border-color: red;
}
.ptreToolbarFooter {
    padding-top: 4px;
    border-top: 1px solid var(--ptre-border);
    color: #848484;
}
/* ---------- Pop-ups (galaxy, Orion) ---------- */
.ptrePopup {
    font-size: 10pt;
    background-color: var(--ptre-bg);
    border: 2px solid var(--ptre-border-dark);
    border-radius: var(--ptre-radius);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6);
    overflow: hidden;
}
.ptrePopupHeader {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 5px 10px;
    border-bottom: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptrePopupTitle {
    color: var(--ptre-title);
    font-weight: bold;
    font-size: 11pt;
}
.ptrePopupBody {
    padding: 8px 10px;
}
#ptreGalaxyPopUp {
    position: absolute;
    z-index: 10000;
    width: 420px;
    max-width: calc(100vw - 20px);
}
#ptreOrionPopUp {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 11000;
    display: flex;
    flex-direction: column;
    min-width: 350px;
    max-width: min(600px, calc(100vw - 20px));
    max-height: calc(100vh - 60px);
}
#ptreOrionPopUp .ptrePopupBody {
    overflow-y: auto;
}
#ptreCombatSimBox {
    position: fixed;
    top: 30px;
    right: 10px;
    z-index: 100; /* Above the simulator (up to 10), under the game dialogs (jQuery UI: 1000+) */
    width: 360px;
}
#ptreCombatSimBox.ptreMinimized {
    width: auto;
    padding: 3px;
    line-height: 0;
}
.ptreCombatSimTable {
    margin: 4px 0;
    border-collapse: collapse;
}
.ptreCombatSimTable th, .ptreCombatSimTable td {
    padding: 2px;
    text-align: center;
}
.ptreCombatSimTable .ptreCombatSimShip {
    min-width: 60px;
}
.ptreCombatSimTable .ptreCombatSimShip.ptreSelected {
    outline: 2px solid var(--ptre-success);
}
.ptrePopupFooter {
    padding: 4px 10px;
    border-top: 1px solid var(--ptre-border);
    background-color: var(--ptre-bg-dark);
}
.ptreOrionButton {
    vertical-align: middle;
    margin-left: 4px;
    padding: 1px;
    border: 1px solid var(--ptre-accent);
    border-radius: 4px;
}
/* Border around the icon, not inside its size: more specific than OGame "box-sizing: border-box" rules
   ("#orioncomponent .orionTabContentWrapper *" on missions tab, "#scanner .scannerResultCard *" on scanner tab) */
#orioncomponent .orionTabContentWrapper .ptreOrionButton,
#scanner .scannerResultCard .ptreOrionButton {
    box-sizing: content-box;
}
/* Own line in the rewards list (flex wrap) */
.ptreOrionTransporters {
    flex-basis: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 6px;
}
/* EasyPTRE framed boxes on Orion pages: PTRE icon on the left */
.ptreOrionTransportersBox, .ptreOrionDanger {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 2px;
    padding: 2px 8px 2px 4px;
    border: 1px solid var(--ptre-accent);
    border-radius: var(--ptre-radius);
    font-weight: bold;
}
.ptreOrionDanger {
    margin: 0 0 0 6px;
    font-size: 11px;
    white-space: nowrap;
    vertical-align: middle;
    cursor: pointer;
}
.ptreOrionTitle {
    display: flex;
    align-items: center;
    gap: 6px;
}
.ptreOrionBox {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
    font: bold 12px Verdana, Arial, sans-serif;
    -webkit-font-smoothing: antialiased;
}
/* OGame title text-shadow / filter make the text blurry */
.scannerResultCard .ptreOrionBox, .scannerResultCard .ptreOrionBox *,
.scannerResultCard .ptreOrionDanger, .scannerResultCard .ptreOrionDanger * {
    text-shadow: none;
    filter: none;
}
/* EasyPTRE Orion badges (MSU/Li, Premium item, Lithium, Random ships): framed, with PTRE logo */
.ptreOrionBadge {
    padding: 1px 8px;
    border: 1px solid currentColor;
    border-radius: 5px;
    line-height: 16px;
    white-space: nowrap;
}
.ptreOrionBadge img {
    vertical-align: middle;
    margin: -2px 4px 0 0;
}
/* Scanner sort bar (under the "Scanned anomalies" title) */
.ptreOrionScannerBar {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 14px;
    margin: 4px 0 8px;
    padding: 4px 10px;
    border: 1px solid var(--ptre-accent);
    border-radius: 5px;
    font: bold 11px Verdana, Arial, sans-serif;
    color: var(--ptre-title);
}
.ptreOrionScannerBar label {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    cursor: pointer;
}
.ptreOrionScannerBar input {
    margin: 0;
    cursor: pointer;
}
.scannerResultCard.ptreOrionHighlight {
    outline: 2px solid var(--ptre-warning);
    outline-offset: -2px;
    border-radius: 4px;
    animation: ptreOrionGlow 1.8s ease-in-out infinite;
}
@keyframes ptreOrionGlow {
    0%, 100% { box-shadow: 0 0 6px 1px var(--ptre-warning); }
    50% { box-shadow: 0 0 16px 4px var(--ptre-warning); }
}
.ptreIconAnim {
    cursor: pointer;
    transition: transform 0.15s ease, filter 0.15s ease;
}
.ptreIconAnim:hover {
    transform: scale(1.25);
    filter: brightness(1.3);
}
.ptreIconAnim:active {
    transform: scale(0.9);
}
.ptreIconActive {
    animation: ptreIconPulse 1s ease-in-out infinite;
}
@keyframes ptreIconPulse {
    0%, 100% { transform: scale(1); filter: drop-shadow(0 0 0 var(--ptre-title)); }
    50% { transform: scale(1.3); filter: drop-shadow(0 0 4px var(--ptre-title)); }
}
/* Error / update modes (same display): top right button background (OGame sprite) replaced by a plain color */
#ptreTopRightMenuButton[data-state="error"],
#ptreTopRightMenuButton[data-state="update"] {
    background: var(--ptre-error) !important;
    border-radius: 4px;
    color: white !important;
    font-weight: bold;
}
#ptreTopRightMenuButton[data-state="error"]:hover,
#ptreTopRightMenuButton[data-state="update"]:hover {
    filter: brightness(1.15);
}
/* Error / update modes: menu entry keeps OGame style, only its icon pulses (label color set by refreshMenuButton()) */
#optionPTRE[data-state="error"] #ptreMenuImg,
#optionPTRE[data-state="update"] #ptreMenuImg {
    animation: ptreIconPulse 1.5s ease-in-out infinite;
}
#ptreTopRightMenuButton {
    position: fixed;
    top: 10px;
    right: 10px;
    z-index: 10000;
    padding: 3px 0;
    cursor: pointer;
}
`);

// ****************************************
// IMPROVE VIEWS
// ****************************************

// Improve any pages except Empire page
function improvePageAny() {
    console.log("[EasyPTRE] Improving Any Page");

    // Setup Menu Button (label, link and state are set by refreshMenuButton())
    var aff_option = '<span class="menu_icon"><a id="ptreMenuIcon" href="https://ptre.chez.gg" target="_blank"><img id="ptreMenuImg" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a></span>';
    aff_option += '<a id="ptreMenuText" class="menubutton" href="#" target="_self"><span class="textlabel" id="ptreMenuName">' + ptreToolName + '</span></a>';

    var tab = document.createElement("li");
    tab.innerHTML = aff_option;
    tab.id = 'optionPTRE';
    document.getElementById('menuTableTools').appendChild(tab);

    document.getElementById('ptreMenuText').addEventListener("click", function (event) {
        event.preventDefault();
        displayOverview();
    }, true);
    // Error mode: icon opens the Overview (error details) instead of the PTRE website
    document.getElementById('ptreMenuIcon').addEventListener("click", function (event) {
        if (getCurrentError() != '') {
            event.preventDefault();
            displayOverview();
        }
    }, true);

    // Add fixed button in top right corner
    var badge = document.createElement("div");
    badge.id = 'ptreTopRightMenuButton';
    badge.classList.add('button', 'btn_blue');
    badge.innerHTML = '&#9881; EasyPTRE';
    document.body.appendChild(badge);
    document.getElementById('ptreTopRightMenuButton').addEventListener("click", function (event) {
        displayOverview();
    });

    refreshMenuButton();

    if (isAGREnabled() && !isOGLorOGIEnabled()) {
        if (document.getElementById('ago_panel_Player')) {
            let observer2 = new MutationObserver(updateLocalAGRList);
            var node2 = document.getElementById('ago_panel_Player');
            observer2.observe(node2, {
                attributes: true,
                childList: true, // observer les enfants directs
                subtree: true, // et les descendants aussi
                characterDataOldValue: true // transmettre les anciennes données au callback
            });
        }
        if (document.getElementById('ago_box_title')) {
            // Add PTRE link to AGR pinned player
            const pseudoAGR = document.getElementById('ago_box_title').innerHTML;
            updateLocalAGRList();
            const playerID = getAGRPlayerIDFromPseudo(pseudoAGR);
            if (playerID != 0) {
                document.getElementById('ago_box_title').innerHTML = pseudoAGR + ' [<a href="' + buildPTRELinkToPlayer(playerID) + '" target="_blank">PTRE</a>]';
            }
        }
    }
}

// Add PTRE buttons to messages page
function improvePageMessages() {
    console.log("[EasyPTRE] Improving Messages Page");
    if (!isOGLorOGIEnabled()) {
        if (getConfig('teamKey') != '') {
            // Update Message Page (spy report part)
            setTimeout(addPTREStuffsToMessagesPage, 1000);
            // Update AGR Spy Table
            if (isAGREnabled() && getConfig('improveAGRSpyTable')) {
                var nodeSpyTable = document.getElementById('messagescomponent');
                if (nodeSpyTable) {
                    let spyTableObserver = new MutationObserver(improveAGRSpyTable);
                    spyTableObserver.observe(nodeSpyTable, {
                        attributes: true,
                        childList: true, // observer les enfants directs
                        subtree: true, // et les descendants aussi
                    });
                } else {
                    consoleDebug("[SPY-TABLE] #messagescomponent not found. AGR Spy Table not improved.");
                }
            }
        }
    }
}

/*
    Called when Galaxy page is displayed
    - add PTRE TOOLBAR at the bottom of the page
    - setup the wait for the galaxy to be displayed
*/
function improvePageGalaxy() {
    console.log("[EasyPTRE] Improving Galaxy Page");
    const minerMode = getConfig('enableMinerMode');
    const galaxyPopupMode = getConfig('enableGalaxyPopup');
    const betaMode = getConfig('enableBetaMode');
    const ptreStoredTK = getConfig('teamKey');
    const detectedTools = getDetectedTools();

    // Enable Galaxy Pop-up for the entire galaxy browsing session
    if (!galaxyPopupMode || minerMode) {
        ptreDisplayGalaPopup = false;
    }

    // Write pending galaxy storage when leaving or hiding the page
    window.addEventListener('pagehide', flushGalaxyStorage);
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            flushGalaxyStorage();
        }
    });

    if (!minerMode) {
        // Add PTRE Toolbar (not if miner mode)
        // Counters (ptreGalaxyActivityCount, ptreGalaxyEventCount, ptreTrackedPlayerCount) are updated while browsing the galaxy
        const pushStatus = (id, sentByEasyPTRE) => sentByEasyPTRE
            ? '<span id="' + id + '" class="ptreSuccess" title="' + t('page.toolbar.sentByEasyPTRE') + '">' + t('common.yes') + '</span>'
            : '<span id="' + id + '" class="ptreWarning" title="' + t('page.toolbar.sentByOGLOGI') + '">' + t('common.no') + '</span>';
        const legendItem = (className, label) => '<span class="ptreLegendItem"><img class="ptreLegendIcon ' + className + '" src="' + imgPTREOK + '">' + label + '</span>';

        var tempContent = '';
        if (ptreStoredTK == '') {
            tempContent += ptreMessageBlock('error', ptreMissingTKMessage);
        }
        tempContent += '<div class="ptreToolbarRow">';
        tempContent += '<span class="ptreToolbarTitle">EasyPTRE</span>';
        tempContent += '<span class="ptreSectionActions">'
            + ptreButton('ptreGalaxyPhalanxButton', '&#128101; ' + t('page.toolbar.friendsPhalanx'))
            + ptreButton('ptreGalaxyGEEButton', '&#128225; ' + t('page.toolbar.galaxyEvents'))
            + ptreButton('ptreGalaxyFightEventsButton', '&#9876; ' + t('page.toolbar.fightEvents')) + '</span>';
        tempContent += '</div>';
        // Without Team Key, nothing is sent and there is no pop-up: no stats nor legend
        if (ptreStoredTK != '') {
            tempContent += '<div class="ptreToolbarRow">';
            tempContent += '<span>' + t('page.toolbar.pushStatus', {activities: pushStatus('ptreGalaxyActivityCount', ptrePushActivities === true),
                events: pushStatus('ptreGalaxyEventCount', ptreSendGalaEvents === true)});
            if (ptrePushActivities === true) {
                tempContent += '<span id="ptreTrackedPlayerBlock"> | ' + t('page.toolbar.targets', {count: '<span id="ptreTrackedPlayerCount" class="ptreSuccess">?</span>'}) + '</span>';
            }
            tempContent += '</span>';
            if (ptreDisplayGalaPopup === true) {
                // Displayed on hover (desktop) or click (mobile)
                tempContent += '<span id="ptreLegendToggle" class="ptreLegendToggle"><span class="ptreToolbarTitle">&#9432; ' + t('page.toolbar.legend') + '</span>'
                    + '<span class="ptreLegendPopup">'
                    + legendItem('ptreLegend-hot', t('page.toolbar.legendHot'))
                    + legendItem('ptreLegend-event', t('page.toolbar.legendEvent'))
                    + legendItem('ptreLegend-dnp', t('page.toolbar.legendDnp'))
                    + legendItem('', t('page.toolbar.legendNothing')) + '</span></span>';
            }
            tempContent += '</div>';
        }
        const yesNo = value => (value ? t('common.yes') : t('common.no'));
        tempContent += '<div class="ptreToolbarFooter ptreSmall">' + t('page.toolbar.footer', {popup: yesNo(galaxyPopupMode), beta: yesNo(betaMode), miner: yesNo(minerMode),
            tools: '<span id="ptreDetectedTools">' + (detectedTools.length > 0 ? detectedTools.join(', ') : t('common.none')) + '</span>'}) + '</div>';

        var tempDiv = document.createElement("div");
        tempDiv.innerHTML = tempContent;
        tempDiv.id = 'ptreGalaxyToolBar';
        const galaxyTables = document.getElementsByClassName("galaxyTable");
        if (galaxyTables.length > 0) {
            galaxyTables[0].appendChild(tempDiv);
        } else {
            consoleDebug("[GALAXY] .galaxyTable not found (vacation mode? V13 change?). Toolbar not attached.");
        }
        if (document.getElementById('ptreGalaxyPhalanxButton')) {
            document.getElementById('ptreGalaxyPhalanxButton').addEventListener("click", function (event) {
                getPhalanxInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyGEEButton')) {
            document.getElementById('ptreGalaxyGEEButton').addEventListener("click", function (event) {
                getGEEInfosFromGala();
            });
        }
        if (document.getElementById('ptreGalaxyFightEventsButton')) {
            document.getElementById('ptreGalaxyFightEventsButton').addEventListener("click", function (event) {
                getFightEventsFromXPD();
            });
        }
        if (document.getElementById('ptreLegendToggle')) {
            document.getElementById('ptreLegendToggle').addEventListener("click", function (event) {
                this.classList.toggle('ptreOpen');
            });
        }
    }

    // Toolbar is created first: its counters are updated while processing the galaxy
    if (ptreStoredTK == '') {
        consoleDebug("[GALAXY] No Team Key found: galaxy features disabled.");
    } else {
        // Prepare galaxy check and update
        waitForGalaxyToBeLoaded();
    }
}

// OGL / OGI detected: leave them the pushes and refresh the galaxy toolbar
function leaveGalaxyPushesToOGLorOGI() {
    consoleDebug("[GALAXY] OGL/OGI detected: leaving activities and galaxy events pushes to it");
    ptrePushActivities = false;
    ptreSendGalaEvents = false;
    ['ptreGalaxyActivityCount', 'ptreGalaxyEventCount'].forEach(function (id) {
        const elem = document.getElementById(id);
        if (elem) {
            elem.className = 'ptreWarning';
            elem.title = t('page.toolbar.sentByOGLOGI');
            elem.textContent = t('common.no');
        }
    });
    document.getElementById('ptreTrackedPlayerBlock')?.remove();
    updateHtmlById('ptreDetectedTools', getDetectedTools().join(', '));
}

// Save ships cargo capacity (each visit)
// Save lifeforms researchs
// Save JSON "API 2" from fleet page
function improvePageFleet() {
    console.log("[EasyPTRE] Improving Fleet Page");
    saveShipsCargo();
    var currentTime = getIGCurrentTS();
    var lastRefresh = getConfig('lastTechnosRefresh');
    var nextAllowed = lastRefresh + ptreTechnosCheckTimeout;
    if (currentTime <= nextAllowed) {
        consoleDebug("[FLEET] Skipping techs refresh: cooldown active (last IG TS: " + lastRefresh + ", next allowed: " + nextAllowed + ", now: " + currentTime + ", " + (nextAllowed - currentTime) + " sec remaining)");
        return;
    }
    var spanElement = document.querySelector('.show_fleet_apikey');
    if (!spanElement) {
        //console.log("[EasyPTRE] [FLEET] Cant find .show_fleet_apikey element. Fleet page structure may have changed.");
        return;
    }
    consoleDebug("[FLEET] Found .show_fleet_apikey element");
    var tooltipContent = spanElement.getAttribute('data-tooltip-title');
    if (!tooltipContent) {
        //console.log("[EasyPTRE] [FLEET] .show_fleet_apikey has no data-tooltip-title attribute (empty or missing).");
        return;
    }
    //consoleDebug("[FLEET] data-tooltip-title length: " + tooltipContent.length);
    var tempDiv = document.createElement('div');
    tempDiv.innerHTML = tooltipContent;
    // New format: single input #FLEETAPI_JSON. Old format: 2 inputs, JSON in the second one.
    var jsonInput = tempDiv.querySelector('#FLEETAPI_JSON');
    if (!jsonInput) {
        var inputElements = tempDiv.querySelectorAll('input');
        consoleDebug("[FLEET] No #FLEETAPI_JSON input, falling back to last of " + inputElements.length + " input(s)");
        jsonInput = inputElements[inputElements.length - 1];
    }
    if (!jsonInput || !jsonInput.value) {
        console.log("[EasyPTRE] [FLEET] Cant find techs JSON input in tooltip. Tooltip HTML sample: " + tooltipContent.slice(0, 300));
        return;
    }
    var techJSON = jsonInput.value;
    try {
        var parsedTechs = JSON.parse(techJSON);
        if (!parsedTechs.researches || !parsedTechs.ships) {
            console.log("[EasyPTRE] [FLEET] Techs JSON missing expected keys (researches/ships).");
            return;
        }
    } catch (e) {
        console.log("[EasyPTRE] [FLEET] Invalid techs JSON: " + e);
        return;
    }
    consoleDebug("[FLEET] Techs JSON length: " + techJSON.length + " (sample: " + techJSON.slice(0, 120) + ")");
    GM_setValue(ptreTechnosJSON, techJSON);
    consoleDebug("[FLEET] Lifeforms researches saved");
    // Update last check TS (IG for cooldown, Unix companion for cross-context display on PTRE website)
    setConfigs({lastTechnosRefresh: currentTime, lastTechnosRefreshUnix: getCurrentUnixTS()});
    updateHtmlById("ptreLastTechnosRefreshField", getLastUpdateLabel(currentTime));
}

// Cargo capacity of each ship given by the game (shipsData of the fleet page): research, lifeforms and class bonuses included
function saveShipsCargo() {
    const shipsData = unsafeWindow.shipsData;
    if (!shipsData || typeof shipsData !== 'object') {
        consoleDebug("[FLEET] shipsData not found: ships cargo not saved");
        return;
    }
    const cargo = {};
    Object.keys(shipsData).forEach(id => {
        const value = Number(shipsData[id] && shipsData[id].baseCargoCapacity);
        if (value > 0) {
            cargo[id] = value;
        }
    });
    if (Object.keys(cargo).length === 0) {
        consoleDebug("[FLEET] No cargo capacity in shipsData: ships cargo not saved");
        return;
    }
    setAccountData({shipsCargo: cargo, shipsCargoUpdate: getIGCurrentTS()});
    consoleDebug("[FLEET] Ships cargo saved: " + JSON.stringify(cargo));
}

// Update Phalanx data
function improvePageFacilities() {
    console.log("[EasyPTRE] Improving Facilities Page");
    if (document.getElementById('technologies')) {
        const technologiesDiv = document.getElementById('technologies');
        if (technologiesDiv.querySelector('li.sensorPhalanx')) {
            const sensorPhalanxLi = technologiesDiv.querySelector('li.sensorPhalanx');
            const levelSpan = sensorPhalanxLi.querySelector('span.level');
            var phalanxLevel = levelSpan.getAttribute('data-value');
            var coords = document.getElementsByName('ogame-planet-coordinates')[0].content;
            var moonID = document.getElementsByName('ogame-planet-id')[0].content;
            consoleDebug("[PHALANX] " + coords + ': Found Phalanx level '+phalanxLevel);
            refreshPhalanxStorage(moonID, coords, phalanxLevel);
        }
    } else {
        consoleDebug("[PHALANX] Cant find technologies element");
    }
}

// Parse Buddies page
function improvePageBuddies() {
    console.log("[EasyPTRE] [BUDDIES] Improving Buddies Page");
    const currentTime = getIGCurrentTS();
    const playerLinks = document.querySelectorAll('a[data-playerid]');
    const playerIds = Array.from(playerLinks).map(link => link.getAttribute('data-playerid'));
    consoleDebug("[BUDDIES] " + playerIds);
    const dataJSON = JSON.stringify(playerIds);
    GM_setValue(ptreBuddiesList, dataJSON);
    setConfig('buddiesListLastRefresh', currentTime);
    consoleDebug("[BUDDIES] Buddies list saved (" + playerIds.length + " players)");
}

// Orion page: tabs are loaded without page reload, the displayed one is improved on each content change (see 14-orion.js)
function improvePageOrion() {
    console.log("[EasyPTRE] [ORION] Improving Orion Page");
    let debounceTimer = null;
    improveOrionActiveTab();

    const observerRoot = document.getElementById('orion') || document.getElementById('middle') || document.body;
    const observer = new MutationObserver(mutations => {
        if (!mutations.some(isOrionContentMutation)) {
            return;
        }
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(improveOrionActiveTab, 300);
    });
    observer.observe(observerRoot, {childList: true, subtree: true});
}

// This function adds PTRE send SR button to AGR Spy Table
function improveAGRSpyTable(mutationList, observer) {
    if (document.getElementById('agoSpyReportOverview')) {
        // Stop observer
        observer.disconnect();
        var TKey = getConfig('teamKey');
        if (TKey != '') {
            console.log("[EasyPTRE] [SPY-TABLE] Updating AGR Spy Table");
            var table = document.getElementsByClassName("ago_reports")[0];
            for (var i = 0, row; row = table.rows[i]; i++) {
                var nbCol = row.cells.length;
                if (row.cells[0].tagName == "TD") {
                    var rowCurrent = table.getElementsByTagName("tr")[i];
                    // AGR row ID format: "m_<messageID>"
                    var messageID = rowCurrent.id.slice(2);
                    // Find API Key in page
                    var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                    if (rawMessageData) {
                        var apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                        var tdAGRButtons = rowCurrent.getElementsByTagName("td")[nbCol-1];
                        tdAGRButtons.style.width = "110px";
                        // Create PTRE button
                        var PTREbutton = document.createElement('a');
                        PTREbutton.style.cursor = 'pointer';
                        PTREbutton.className = "spyTableIcon icon_galaxy mouseSwitch";
                        PTREbutton.id = "sendSRFromAGRTable-" + apiKeyRE;
                        PTREbutton.setAttribute('apikey', apiKeyRE);
                        PTREbutton.innerHTML = "P";
                        tdAGRButtons.append(PTREbutton);
                        // Add event to button
                        document.getElementById('sendSRFromAGRTable-' + apiKeyRE).addEventListener("click", function (event) {
                            const srKey = this.getAttribute("apikey");
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: srKey}})
                                .then(function(reponse) {
                                    if (reponse.code == 1) {
                                        document.getElementById('sendSRFromAGRTable-'+srKey).remove();
                                    } else {
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        console.log("[EasyPTRE] [SPY-TABLE] Error. Cant find spy report data for message " + messageID);
                    }
                }
            }
        }
    }
}

// Add PTRE button to spy reports
function addPTREStuffsToMessagesPage() {

    // Add PTRE button to messages
    var TKey = getConfig('teamKey');
    if (TKey != '') {
        if (document.getElementsByClassName('messagesHolder')[0]) {
            var maxCounterSpyTsSeen = getConfig('maxCounterSpyTsSeen');
            var maxCounterSpyTsSeenNow = 0;
            var tabActiPos = [];
            var messages = document.getElementsByClassName('msgWithFilter');
            Array.prototype.forEach.call(messages, function(current_message) {
                var apiKeyRE = "";

                var messageID = current_message.getAttributeNode("data-msg-id").value;
                var rawMessageData = document.querySelector('div.msg[data-msg-id="' + messageID + '"] .rawMessageData');
                if (rawMessageData) {
                    // Obtenir la valeur de data-raw-hashcode
                    apiKeyRE = rawMessageData.getAttribute('data-raw-hashcode');
                    if (currentPlayerID !== rawMessageData.getAttribute('data-raw-targetplayerid')) {
                        // This is a Spy Report
                        var spanBtnPTRE = document.createElement("span"); // Create new div
                        spanBtnPTRE.innerHTML = '<a class="tooltip" target="ptre" title="' + t('page.messages.sendToPTRE') + '"><img id="sendRE-' + apiKeyRE + '" apikey="' + apiKeyRE + '" style="cursor:pointer;" class="mouseSwitch" src="' + imgPTRE + '" height="26" width="26"></a>';
                        spanBtnPTRE.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE);
                        document.getElementById('sendRE-' + apiKeyRE).addEventListener("click", function (event) {
                            ptreRequest(urlPTREImportSR, {method: 'GET', params: {team_key: TKey, sr_id: apiKeyRE}})
                                .then(function(reponse) {
                                    consoleDebug('[PUSH] [FROM PTRE] ' + reponse.message_verbose);
                                    if (reponse.code == 1) {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREOK;
                                    } else {
                                        document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                        addToLogs('[PUSH] ' + reponse.message_verbose);
                                    }
                                    displayPTREPopUpMessage(reponse.message_verbose, reponse.code == 1 ? 'success' : 'error');
                                })
                                .catch(function(error) {
                                    document.getElementById('sendRE-'+apiKeyRE).src = imgPTREKO;
                                    displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                                });
                        });
                    } else {
                        var planet_acti;
                        var jsonLune;
                        const message_ts = Number(rawMessageData.dataset.rawTimestamp);
                        const spy_message_ts = message_ts * 1000;
                        var alreadySent = false;

                        if (message_ts > maxCounterSpyTsSeen) {
                            if (message_ts > maxCounterSpyTsSeenNow) {
                                maxCounterSpyTsSeenNow = message_ts;
                            }
                            // Get Spy coords
                            var temp = current_message.getElementsByClassName("msgTitle")[0].innerHTML;
                            const regex = /\[(\d+):(\d+):(\d+)\]/;
                            var coords;
                            coords = temp.match(regex);
                            // Set both position as active
                            // TODO: [LOW] find a way to find out if planet or moon in text :(
                            planet_acti = "*";
                            jsonLune = {activity:"*"};
                            // Find Player ID
                            const tmpHTML = document.createElement('div');
                            tmpHTML.insertAdjacentHTML("afterbegin", current_message.querySelector("span.player").dataset.tooltipTitle);
                            const playerID = tmpHTML.querySelector("[data-playerId]").dataset.playerid;

                            // Send counter-spy messages
                            var jsonActiPos = {
                                messageID : messageID,
                                player_id : playerID,
                                teamkey : TKey,
                                coords : coords[1]+':'+coords[2]+':'+coords[3],
                                galaxy : coords[1],
                                system : coords[2],
                                position : coords[3],
                                main : false,
                                activity : planet_acti,
                                moon : jsonLune,
                                spy_message_ts: spy_message_ts
                            };
                            tabActiPos.push(jsonActiPos);
                        } else {
                            alreadySent = true;
                        }

                        // Add button
                        var spanBtnPTRE2 = document.createElement("span"); // Create new div
                        spanBtnPTRE2.innerHTML = '<a class="tooltip" target="ptre" title="' + (alreadySent ? t('page.messages.counterSpyAlreadySent') : t('page.messages.counterSpySent')) + '"><img style="cursor:pointer;" class="mouseSwitch" src="' + imgPTREOK + '" height="26" width="26"></a>';
                        spanBtnPTRE2.className = 'ptreMessageButton';
                        current_message.getElementsByClassName("msg_actions")[0].getElementsByTagName("message-footer-actions")[0].appendChild(spanBtnPTRE2);
                    }
                }
            });

            if (tabActiPos.length > 0){
                // Build JSON
                const jsonSystemObj = {};
                tabActiPos.forEach(function(jsonPos) {
                    jsonSystemObj[jsonPos.coords+'-'+jsonPos.messageID] = jsonPos;
                });

                // Sent to PTRE
                ptreRequest(urlPTREPushActivity, {body: jsonSystemObj})
                    .then(function(reponseDecode) {
                        // PTRE answered: save new max TS to not re-send same counter spy messages
                        // (on network failure, it is not saved so messages will be pushed again next time)
                        setConfig('maxCounterSpyTsSeen', maxCounterSpyTsSeenNow);
                        displayPTREPopUpMessage(reponseDecode.message, reponseDecode.code == 1 ? 'success' : 'error');
                        if (reponseDecode.code != 1) {
                            addToLogs('[C-SPY] ' + reponseDecode.message);
                        }
                    })
                    .catch(function(error) {
                        displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                    });
                console.log('[EasyPTRE] [PUSH] Pushing counter spy messages');
            }
        }
    }
}

// Called when user clicks on the PTRE icon in galaxy view
function openPTREGalaxyActions(galaxy, system, pos, playerId, playerName) {
    consoleDebug("[POP-UP] Click on pos " + galaxy + ":" + system + ":" + pos);
    const currentTime = getIGCurrentTS();

    // Close PTRE menu
    closePTREMenu();

    // Clean previous Galaxy box
    if (window.ptreGalaxyCleanup) {
        window.ptreGalaxyCleanup();
    }

    const button = document.getElementById('ptreActionPos-' + galaxy + ":" + system + ":" + pos);
    if (button) {
        var dnpButtonLabel = t('page.galaxyBox.dnpButton');
        var targetComment = "";

        // If it our player
        if (playerId == Number(currentPlayerID)) {
            targetComment+= '<span class="ptreSuccess">' + t('page.galaxyBox.itsYou') + '</span><br>';
        }

        // Lookup in galaxy events
        const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
        if (galaEventsList.includes(galaxy+":"+system+":"+pos)) {
            targetComment+= '<span class="ptreWarning">' + t('page.galaxyBox.positionChanged') + '</span><br>';
        }

        // Get players to highlight
        const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
        if (highlightedPlayersList[playerId]) {
            if (highlightedPlayersList[playerId]["status"] == "dnp") {
                const duration = round((highlightedPlayersList[playerId]["ts"] - currentTime) / 60);
                targetComment+= '<span class="ptreError">' + t('page.galaxyBox.dnp', {player: playerName, minutes: duration}) + '</span><br>';
                dnpButtonLabel = t('page.galaxyBox.dnpButtonMore');
            } else if (highlightedPlayersList[playerId]["status"] == "hot") {
                targetComment+= '<span class="ptreSuccess">' + t('page.galaxyBox.hot', {player: playerName}) + '</span><br>';
            }
        }

        // Create panel
        const posKey = galaxy + ':' + system + ':' + pos;
        var body = ptreSection(t('page.galaxyBox.info'), '<div id="ptreGalaxyActionsContent">[' + posKey + '] - <b>' + playerName + '</b> - <a href="' + buildPTRELinkToPlayer(playerId) + '" target="_blank">' + t('page.galaxyBox.profile') + '</a> - <a href="' + buildPTRELinkToAdvancedActivityTable(playerId) + '" target="_blank">' + t('page.galaxyBox.activityTable') + '</a>'
            + (targetComment != '' ? '<br><br>' + targetComment : '') + '</div>');
        body += ptreSection(t('page.galaxyBox.newEvents'), '<div id="ptreGalaxyPosEvent-' + posKey + '"></div>');
        if (playerId > 0) {
            body += ptreSection(t('page.galaxyBox.actions'), '<div class="ptreSectionActions">'
                + ptreButton('btnGetPlayerInfos2' + playerId, t('page.galaxyBox.fleet'))
                + ptreButton('btnManageList', t('page.galaxyBox.addToList'))
                + ptreButton('synctTargetsWithPTREViaGalaxy', t('page.galaxyBox.syncTargets'))
                + ptreButton('btnDNP', dnpButtonLabel) + '</div>');
            body += ptreSection(t('page.galaxyBox.notes'),
                '<div id="ptreGalaxyPlayerNoteStatus-' + playerId + '" class="ptreSmall"></div>'
                + '<textarea name="note" class="ptreNoteTextarea" id="ptreGalaxyPlayerNote-' + playerId + '" rows="4"></textarea>',
                ptreButton('savePlayerNote', t('page.galaxyBox.saveNote')));
            body += ptreSection(t('page.galaxyBox.ranks'), '<div id="ptreGalaxyPlayerRanksPopUp"><div id="ptreGalaxyPlayerRanksPlaceholder-' + playerId + '" class="ptreSmall">' + t('page.galaxyBox.ranksDelay') + '</div></div>');
        } else {
            body += ptreSection(t('page.galaxyBox.deepSpace'), t('page.galaxyBox.nothingHere'));
        }
        const panel = document.createElement('div');
        panel.id = 'ptreGalaxyPopUp';
        panel.className = 'ptrePopup';
        panel.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">' + t('page.galaxyBox.title') + '</span>'
            + '<div id="btnCloseGalaxyActions" class="button btn_blue ptreHeaderBtn" title="' + t('page.galaxyBox.close') + '">&#10005; ' + t('page.galaxyBox.close') + '</div></div>'
            + '<div class="ptrePopupBody">' + body + '</div>';

        // Position panel next to button
        const planetList = document.getElementById('planetList');
        const rect = planetList.getBoundingClientRect();
        panel.style.top = (window.scrollY + rect.top) + 'px';
        panel.style.left = (window.scrollX + rect.left) + 'px';
        document.body.appendChild(panel);
        // Keep the pop-up inside the window
        const overflow = panel.getBoundingClientRect().right - (window.innerWidth - 10);
        if (overflow > 0) {
            panel.style.left = Math.max(window.scrollX + 10, window.scrollX + rect.left - overflow) + 'px';
        }

        // Close if we click outside the Div
        const cleanupGalaxyBox = () => {
            if (panel && panel.parentNode) {
                panel.parentNode.removeChild(panel);
            }
            document.removeEventListener('click', clickHandler);
        };
        const clickHandler = (event) => {
            if (!panel.contains(event.target) && event.target !== button) {
                cleanupGalaxyBox();
            }
        };
        document.addEventListener('click', clickHandler);
        window.ptreGalaxyCleanup = cleanupGalaxyBox;
        // Close button
        const closeBtn = document.getElementById('btnCloseGalaxyActions');
        if (closeBtn) {
            closeBtn.addEventListener("click", cleanupGalaxyBox);
        }

        if (playerId > 0) {
            // Target sync button
            if (document.getElementById('synctTargetsWithPTREViaGalaxy')) {
                document.getElementById('synctTargetsWithPTREViaGalaxy').addEventListener("click", function (event) {
                    syncTargets("manual");
                });
            }
            // Target list button
            const btnManageList = document.getElementById('btnManageList');
            if (btnManageList) {
                if (isPlayerInTheList(playerId, 'PTRE')) {
                    btnManageList.innerHTML = t('page.galaxyBox.removeFromList');
                    btnManageList.addEventListener("click", function (event) {
                        var retSupp = deletePlayerFromList(playerId, 'PTRE');
                        displayPTREPopUpMessage(retSupp);
                        btnManageList.style.display = 'none';
                    });
                } else {
                    btnManageList.addEventListener("click", function (event) {
                        var retAdd = addPlayerToList(playerId, playerName, 'PTRE');
                        displayPTREPopUpMessage(retAdd[1]);
                        btnManageList.style.display = 'none';
                    });
                }
            }
            // DNP button
            if (document.getElementById('btnDNP')) {
                document.getElementById('btnDNP').addEventListener("click", function (event) {
                    consoleDebug("[DNP] Adding " + playerId + " to DNP list");
                    // Push data to PTRE
                    ptreRequest(urlPTREIngameAction, {params: {team_key: getConfig('teamKey')}, body: {"0": {type: "dnp", id: playerId, val: 0, name: playerName}}})
                        .then(function(reponseDecode) {
                            displayPTREPopUpMessage(reponseDecode.message, reponseDecode.updated > 0 ? 'success' : 'warning');
                            if (reponseDecode.updated > 0) {
                                // Update button color
                                button.style.border = ptreBorderStyleDnpList;
                                // Add player to local list (this will be rewritten by the real update after)
                                const temp = GM_getValue(ptreHighlightedPlayers, {});
                                const ts_tmp = currentTime + 2*60*60;
                                temp[String(playerId)] = {name: playerName, status: "dnp", ts: ts_tmp};
                                GM_setValue(ptreHighlightedPlayers, temp);
                                // Enable Live
                                updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, -1);
                                consoleDebug("[DNP] Added player "+playerName+" to DNP ("+ts_tmp+")");
                            } else {
                                addToLogs('[DNP] ' + reponseDecode.message);
                            }
                        })
                        .catch(function(error) {
                            displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
                        });
                });
            }
            // Note button
            if (document.getElementById('savePlayerNote')) {
                document.getElementById('savePlayerNote').addEventListener("click", function (event) {
                    pushPlayerNote(playerId);
                });
            }
            // Fleet button
            if (document.getElementById('btnGetPlayerInfos2'+playerId)) {
                document.getElementById('btnGetPlayerInfos2'+playerId).addEventListener("click", function (event) {
                    getPlayerInfos(playerId, playerName);
                });
            }
            // Get ranks call
            // Set a delay, so we dont fetch data if player closes the box too fast
            // Once function is run, it will check if Pop-up is still waiting
            setTimeout(function() {updateGalaxyBoxWithPlayerRanks(playerId)}, 2000);
        }
        // We still want event for empty positions
        setTimeout(function() {updateGalaxyBoxWithEventsAndPlayerNote(playerId, galaxy, system, pos)}, 200);
    }
}

// ****************************************
// PTRE/AGR LIST RELATED
// ****************************************

// Add data to sharable structure
// Element should be like: {type: string_type, id: ID, coords: coords, val: a_value};
// Not called at the moment
/*
function addDataToPTREData(newData, syncToPTRE = true) {
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');
    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
    }

    // Look for same entry
    var idASup = -1;
    dataList.forEach(function(elem, i) {
        //console.log("[EasyPTRE] Checking elem " + elem.type + " / " + elem.id);
        if (elem.type == newData.type && elem.id == newData.id) {
            if (elem.val == newData.val) {
                consoleDebug("Element " + newData.type + " has not changed. No update.");
                idASup = -2;
            } else {
                consoleDebug("Element " + newData.type + " has changed (" + newData.val + " VS " + elem.val + "). Need to update.");
                idASup = i;
            }
        }
    });
    if (idASup == -2) {
        return -1;
    } else if (idASup != -1) {
        // Delete entry if found
        dataList.splice(idASup, 1);
    }
    // Add the new entry
    console.log("[EasyPTRE] Adding/Updating " + newData.type + " ID:" + newData.id + " / val: " + newData.val, newData);
    dataList.push(newData);

    // Save list
    dataJSON = JSON.stringify(dataList);
    GM_setValue(ptreDataToSync, dataJSON);

    //debugSharableData();

    // Sync data to PTRE
    if (syncToPTRE === true) {
        setTimeout(() => syncWithPTRE({push: ['phalanx']}), ptreDataSharingDelay);
    }
}
*/

function refreshPhalanxStorage(moonIdNew, coordsNew, phalanxLevelNew, syncToPTRE = true) {
    phalanxLevelNew = Number(phalanxLevelNew);
    consoleDebug("[PHALANX] Checking Phalanx update for " + moonIdNew + " at " + coordsNew + " (level " + phalanxLevelNew + ")");

    var dataJSON = GM_getValue(ptreDataToSync, '');
    var dataList = dataJSON != '' ? JSON.parse(dataJSON) : [];

    var found = false;
    var needToSave = false;

    dataList.forEach(function(elem) {
        if (elem.type == "phalanx" && elem.id == moonIdNew) {
            found = true;
            if (elem.coords == coordsNew && elem.val == phalanxLevelNew) {
                consoleDebug("[PHALANX] Already up to date, no change");
            } else {
                consoleDebug("[PHALANX] Updated: coords " + elem.coords + " -> " + coordsNew + ", level " + elem.val + " -> " + phalanxLevelNew);
                elem.coords = coordsNew;
                elem.val = phalanxLevelNew;
                needToSave = true;
            }
        }
    });

    if (!found) {
        consoleDebug("[PHALANX] New entry, inserting");
        dataList.push({type: "phalanx", id: moonIdNew, coords: coordsNew, val: phalanxLevelNew});
        needToSave = true;
    }

    if (needToSave) {
        GM_setValue(ptreDataToSync, JSON.stringify(dataList));
        displayPTREPopUpMessage(t('lists.phalanx.updated'), 'success');
        consoleDebug("[PHALANX] 1 phalanx updated");
        if (syncToPTRE === true) {
            setTimeout(() => syncWithPTRE({push: ['phalanx']}), ptreDataSharingDelay);
        }
    }
}

function debugSharableData() {
    var dataJSON = '';
    dataJSON = GM_getValue(ptreDataToSync, '');

    var dataList = [];
    if (dataJSON != '') {
        dataList = JSON.parse(dataJSON);
        dataList.forEach(function(elem) {
            console.log("[" + elem.type + "] " + elem.id + " => " + elem.val + " (" + elem.coords + ")");
        });
    } else {
        console.log("[EasyPTRE] No data to display");
    }
}

// Remove player from PTRE/AGR list
function deletePlayerFromList(playerId, type) {

    // Check if player is part of the list
    if (isPlayerInTheList(playerId, type)) {
        // Get list content depending on if its PTRE or AGR list
        var targetJSON = '';
        var pseudo = '';
        if (type == 'PTRE') {
            targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
        } else if (type == 'AGR') {
            targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        }
        var targetList = [];
        var idASup = '_';
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON);
        }

        targetList.forEach(function(PlayerCheck, i) {
            if (PlayerCheck.id == playerId) {
                idASup = i;
                pseudo = PlayerCheck.pseudo;
            }
        });

        if (idASup != '_') {
            targetList.splice(idASup, 1);
        }

        // Save list
        targetJSON = JSON.stringify(targetList);
        if (type == 'PTRE') {
            GM_setValue(ptrePTREPlayerListJSON, targetJSON);
        } else if (type == 'AGR') {
            GM_setValue(ptreAGRPlayerListJSON, targetJSON);
        }

        return t('lists.player.removed', {player: escapeHTML(pseudo), list: type});
    } else {
        return t('lists.player.notInList', {list: type});
    }
}

// Add player to PTRE/AGR list
function addPlayerToList(playerId, playerPseudo, type) {

    // Check if player is part of the list
    if (!isPlayerInTheList(playerId, type)) {
        // Get list content depending on if its PTRE or AGR list
        var targetJSON = '';
        if (type == 'PTRE') {
            targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
        } else if (type == 'AGR') {
            targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        }

        var targetList = [];
        if (targetJSON != '') {
            targetList = JSON.parse(targetJSON);
        }
        if (type == 'PTRE' && targetList.length >= ptreTargetListMaxSize) {
            return [0, t('lists.player.listFull', {list: type})];
        } else {
            // Add player to list
            var player = {id: playerId, pseudo: playerPseudo};
            targetList.push(player);

            // Save list
            targetJSON = JSON.stringify(targetList);
            var ret_code = 0;
            if (type == 'PTRE') {
                GM_setValue(ptrePTREPlayerListJSON, targetJSON);
            } else if (type == 'AGR') {
                GM_setValue(ptreAGRPlayerListJSON, targetJSON);
                // We want to detect and notify when an AGR target is added
                ret_code = 1;
            }
            consoleDebug('[LIST] [' + type + '] Player ' + playerPseudo + ' has been added to ' + type + ' list');
            return [ret_code, t('lists.player.added', {list: type})];
        }
    } else {
        return [0, t('lists.player.alreadyInList', {list: type})];
    }
}

// This list contains targets that should not be shared to PTRE Team
function toogleTargetPrivateStatus(playerId) {
    var targetJSON = '';
    var targetList = [];
    var status = '';
    targetJSON = GM_getValue(ptreAGRPrivatePlayerListJSON , '');

    var idASup = -1;
    if (targetJSON != '') {
        targetList = JSON.parse(targetJSON);

        targetList.forEach(function(PlayerCheck, i) {
            if (PlayerCheck.id == playerId) {
                // Present => Delete
                idASup = i;
            }
        });
        if (idASup != -1) {
            targetList.splice(idASup, 1);
            status = t('lists.privateStatus.shareable');
            consoleDebug("[LIST] [AGR] Deleting private player (" + idASup + "): " + playerId);
        }
    }
    if (idASup == -1) {
        var player = {id: playerId};
        targetList.push(player);
        status = t('lists.privateStatus.private');
        consoleDebug("[LIST] [AGR] Adding private player " + playerId);
    }
    // Save new list
    targetJSON = JSON.stringify(targetList);
    GM_setValue(ptreAGRPrivatePlayerListJSON, targetJSON);

    return status;
}

// Returns a Set of private targets IDs (as strings)
function getPrivateTargetIds() {
    const targetJSON = GM_getValue(ptreAGRPrivatePlayerListJSON, '');
    if (targetJSON == '') {
        return new Set();
    }
    return new Set(JSON.parse(targetJSON).map(PlayerCheck => String(PlayerCheck.id)));
}

function debugListContent() {

    var targetJSON = '';

    targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    var targetList = JSON.parse(targetJSON);
    console.log("[EasyPTRE] [AGR] list: ");
    console.log(targetList);

    targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    targetList = JSON.parse(targetJSON);
    console.log("[EasyPTRE] [PTRE] list: ");
    console.log(targetList);
}

function isPlayerInTheList(playerId, type = 'PTRE') {

    var targetJSON = '';
    if (type == 'PTRE') {
        targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    } else if (type == 'AGR') {
        targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    }

    var ret = false;
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);

        targetList.forEach(function(PlayerCheck) {
            if (PlayerCheck.id == playerId) {
                ret = true;
            }
        });
    }
    return ret;
}

/*
    Send back a merged list of AGR and PTRE targets list
    Sent int back, not strings
*/
function getMergedTargetsList() {
    var targetJSON = '';
    var mergedTargetsList = [];
    targetJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (!mergedTargetsList.includes(Number(PlayerCheck.id))) {
                mergedTargetsList.push(Number(PlayerCheck.id));
            }
        });
    }
    targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (!mergedTargetsList.includes(Number(PlayerCheck.id))) {
                mergedTargetsList.push(Number(PlayerCheck.id));
            }
        });
    }
    return mergedTargetsList;
}

function getAGRPlayerIDFromPseudo(playerPseudo) {
    var ret = 0;
    var targetJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    if (targetJSON != '') {
        var targetList = JSON.parse(targetJSON);
        targetList.forEach(function(PlayerCheck) {
            if (PlayerCheck.pseudo == playerPseudo) {
                ret = PlayerCheck.id;
            }
        });
    }
    return ret;
}

// Copy AGR internal players list to local AGR list
// AGR list IDs
// Friend: 52 => NO
// Trader: 55 => NO
// Watch: 62 => YES
// Miner: 64 => YES
// Target: 66 => YES
// To attack: 67 => YES
function updateLocalAGRList() {
    console.log("[EasyPTRE] [LIST] [AGR] Update AGR local list");
    var tabAgo = document.getElementsByClassName('ago_panel_overview');

    var count = 0;
    if (tabAgo && tabAgo[1] && tabAgo[1].children) {
        Array.from(tabAgo[1].children).forEach(function(ligneJoueurAGR) {
            if (ligneJoueurAGR.getAttributeNode('ago-data')) {
                var txtjsonDataAgo = ligneJoueurAGR.getAttributeNode('ago-data').value;
                var jsonDataAgo = JSON.parse(txtjsonDataAgo);
                var token = jsonDataAgo.action.token;
                // Do not add Friends and Traders to target list
                // This will add user custom list too
                if (token != 52 && token != 55) {
                    var IdPlayer = jsonDataAgo.action.id;
                    var PseudoPlayer = ligneJoueurAGR.children[1].innerText;
                    //consoleDebug('AGR native list member: ' + PseudoPlayer + ' (' + IdPlayer + ') | token:' + token + ')');
                    var ret = addPlayerToList(IdPlayer, PseudoPlayer, 'AGR');
                    count+= ret[0];
                }
            }
        });
    }
    if (count > 0) {
        displayPTREPopUpMessage(t('lists.agr.targetsAdded', {count: count}), 'success');
        console.log("[EasyPTRE] [LIST] [AGR] " + count + " targets added to AGR list");
    }
}

// ****************************************
// MENUS
// ****************************************

// Main panel navigation: [navKey, icon, label, function] (null = separator)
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
        ['Galaxy', '&#128506;', t('nav.galaxy'), displayGalaxyTracking],
        ['Updates', '&#128640;', t('nav.updates'), displayUpdateBox],
        ['Logs', '&#128220;', t('nav.logs'), displayLogs],
        ['TMKeys', '&#128273;', t('nav.tmKeys'), displayTamperMonkeyKeys]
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
    mark.textContent = '\u2713 ' + t('settings.saved');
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
    // Full guide on the PTRE website (languages of the website: fr, en, es, br)
    const guideUrl = 'https://ptre.chez.gg/?page=easyptre_help&lang=' + (['fr', 'en', 'es', 'br'].includes(ptreLang) ? ptreLang : 'en');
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
    setupMainBox(t('nav.logs'), 'Logs');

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
    const header = ptreLogsShowAllUniverses ? [t('logs.col.date'), t('logs.col.universe'), t('logs.col.log')] : [t('logs.col.date'), t('logs.col.log')];

    var actions = ptreButton('toggleLogsScope', ptreLogsShowAllUniverses ? t('logs.btn.currentUniverse') : t('logs.btn.allUniverses', {count: allCount}));
    actions += ptreButton('exportLogs', t('logs.btn.export'));
    if (!ptreLogsShowAllUniverses) {
        actions += ptreButton('purgeLogs', t('logs.btn.purge'));
    }
    const title = ptreLogsShowAllUniverses ? t('logs.title.all') : t('logs.title.universe', {universe: currentUni});
    var content = ptreSection(title, t('logs.desc', {days: ptreLogsRetentionDuration/(24*60*60), max: ptreLogsMaxEntries})
        + ptreTable(rows, {id: 'logTable', header: header, empty: '<span class="ptreWarning">' + t('logs.empty') + '</span>'}),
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
    setupMainBox(t('nav.galaxy'), 'Galaxy');

    var details = '';
    if (isOGLorOGIEnabled()) {
        details += ptreMessageBlock('warning', t('galaxy.warn.oglOgi'));
    }
    details += t('galaxy.retention', {days: ptreGalaxyStorageRetention}) + '<br>';
    details += t('galaxy.lastApi', {date: getLastUpdateLabel(getConfig('galaxyAPIUpdateIGTS'))}) + '<br><br>';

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
            statusLabel = '<span class="ptreWarning">' + t('galaxy.status.notLoaded') + '</span>';
        } else if (cachedCount === storedCount) {
            statusLabel = '<span class="ptreSuccess">' + t('galaxy.status.inSync') + '</span>';
        } else {
            statusLabel = '<span class="ptreWarning">' + t('galaxy.status.cacheAhead', {count: cachedCount - storedCount}) + '</span>';
        }
        return [{html: 'G' + gala, align: 'center'}, {html: storedCount, align: 'center'}, {html: cachedCount, align: 'center'}, {html: statusLabel, align: 'center'}];
    });
    details += ptreTable(rows, {header: [t('galaxy.col.galaxy'), t('galaxy.col.stored'), t('galaxy.col.cached'), t('galaxy.col.status')],
        empty: '<span class="ptreWarning">' + t('galaxy.empty') + '</span>'});

    var distribution = t('galaxy.distribution.legend');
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
        distribution += '<div>' + t('galaxy.distribution.row', {gala: String(gala).padStart(2, ' '), line: line}) + '</div>';
    }
    distribution += '</div>';

    var content = ptreSection(t('galaxy.section.details'), details);
    content += ptreSection(t('galaxy.section.distribution'), distribution);
    content += ptreSection(t('galaxy.section.reset'), t('galaxy.reset.desc'), ptreButton('purgeGalaxyTracking', t('galaxy.btn.purge')));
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
    setupMainBox(t('galaxy.purge.title'), 'Galaxy');
    var content = ptreMessageBlock('error', t('galaxy.purge.warning'));
    content += t('galaxy.purge.advice');
    content += ptreButton('purgeGalaxyTracking', t('galaxy.purge.confirm'));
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
    setupMainBox(t('tmkeys.title'), 'TMKeys');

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

    var content = ptreSection(t('tmkeys.gc.title'), t('tmkeys.gc.desc', {date: getUnixTSLabel(GM_getValue(ptreLastGarbageCollection, 0)), hours: ptreGarbageCollectionTimeout/3600}));

    const uniKeys = Object.keys(uniMap).sort();
    const uniRows = uniKeys.map(function(uniKey) {
        const entry = uniMap[uniKey];
        const isCurrent = (entry.country === country && entry.universe === universe);
        const hasTK = getUniverseTeamKey('ptre-' + uniKey + '-', allKeys) !== '';
        const label = entry.country + '-' + entry.universe
            + (hasTK ? ' <span class="ptreSuccess">' + t('tmkeys.tkExists') + '</span>' : ' <span class="ptreWarning">' + t('tmkeys.tkMissing') + '</span>')
            + (isCurrent ? ' <span class="ptreError">' + t('tmkeys.current') + '</span>' : '');
        const lastGC = Number(GM_getValue('ptre-' + uniKey + '-' + ptreLastGarbageCollectionKeySuffix, 0));
        const inactivitySince = Number(GM_getValue('ptre-' + uniKey + '-' + ptreInactivitySinceKeySuffix, 0));
        var activityLabel = t('tmkeys.unknown');
        if (lastGC > 0) {
            activityLabel = getUnixTSLabel(lastGC);
        } else if (inactivitySince > 0) {
            activityLabel = t('tmkeys.trackedSince', {date: getUnixTSLabel(inactivitySince)});
        }
        return [label, {html: activityLabel, align: 'center'}, {html: entry.keys.length, align: 'center'},
            {html: ptreButton('exportUniConfig_' + entry.country + '_' + entry.universe, t('tmkeys.btn.export'))
                + ptreButton('purgeUniKeys_' + entry.country + '_' + entry.universe, t('tmkeys.btn.purge')), align: 'center'}];
    });
    content += ptreSection(t('tmkeys.perUniverse.title'),
        t('tmkeys.perUniverse.desc', {galaxyDays: ptreGalaxyStorageRetention, fullDays: ptreInactiveUniverseFullPurgeDays})
        + ptreTable(uniRows, {header: [t('tmkeys.col.universe'), t('tmkeys.col.activity'), t('tmkeys.col.keys'), t('tmkeys.col.action')],
            empty: '<span class="ptreWarning">' + t('tmkeys.perUniverse.empty') + '</span>'}));

    // Configuration backup
    content += ptreSection(t('tmkeys.backup.title'),
        t('tmkeys.backup.exportDesc')
        + '<span class="ptreWarning">' + t('tmkeys.backup.warning') + '</span><br>'
        + t('tmkeys.backup.importDesc')
        + '<div id="ptreConfigImportMessage"></div><input type="file" id="ptreConfigImportFile" accept=".json,application/json" style="display:none;">',
        ptreButton('exportAllConfig', t('tmkeys.btn.exportAll')) + ptreButton('importConfig', t('tmkeys.btn.import')));

    // Current universe configuration
    content += ptreSection(t('tmkeys.config.title', {universe: country + '-' + universe}),
        t('tmkeys.config.desc', {key: escapeHTML(ptreConfig)})
        + ptreTable(getConfigRows(readStoredConfig()), {header: [t('tmkeys.config.col.setting'), t('tmkeys.config.col.value'), t('tmkeys.config.col.source')]}));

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
            // Never displayed, not even partially: only tells whether a Team Key is set
            valueHtml = value ? '****' : '-';
        } else if (field.type === 'bool') {
            valueHtml = value ? '<span class="ptreSuccess">ON</span>' : 'OFF';
        } else if (field.ts && value > 0) {
            valueHtml = (field.ts === 'ig' ? getLastUpdateLabel(value) : getUnixTSLabel(value)) + '<br><span class="ptreSmall">' + value + '</span>';
        } else {
            valueHtml = value === '' ? '-' : escapeHTML(value);
        }
        // Settings fields have a translation (config.<name>), internal fields keep their schema label
        const label = ptreI18nData[ptreDefaultLanguage]['config.' + field.name] !== undefined ? t('config.' + field.name) : field.label;
        return [label + '<br><span class="ptreSmall">' + field.name + '</span>', {html: valueHtml, align: 'center'},
            {html: isStored ? t('tmkeys.config.stored') : '<span class="ptreSmall">' + t('tmkeys.config.default') + '</span>', align: 'center'}];
    });
}

// Import: choose the universes to restore from a parsed export file (see parseConfigImport)
function displayConfigImport(importData) {
    ptreCurrentView = () => displayConfigImport(importData);
    setupMainBox(t('tmkeys.import.title'), 'TMKeys');
    const allKeys = GM_listValues();
    const uniKeys = Object.keys(importData.universes).sort();
    const rows = uniKeys.map(function(uniKey) {
        const config = importData.universes[uniKey];
        const isCurrent = (uniKey === country + '-' + universe);
        const hasConfig = allKeys.some(k => k.startsWith('ptre-' + uniKey + '-'));
        return [{html: '<input type="checkbox" class="ptreConfigImportUni" value="' + uniKey + '" checked>', align: 'center'},
            uniKey + (isCurrent ? ' <span class="ptreError">' + t('tmkeys.current') + '</span>' : ''),
            {html: Object.keys(config).length, align: 'center'},
            {html: config.teamKey ? '<span class="ptreSuccess">' + t('tmkeys.import.yes') + '</span>' : '<span class="ptreWarning">' + t('tmkeys.import.no') + '</span>', align: 'center'},
            {html: hasConfig ? '<span class="ptreWarning">' + t('tmkeys.import.replaced') + '</span>' : t('tmkeys.import.newUniverse'), align: 'center'}];
    });
    var content = ptreMessageBlock('warning', t('tmkeys.import.warning'));
    content += t('tmkeys.import.exportedOn', {date: escapeHTML(importData.exportDate), version: escapeHTML(importData.version)});
    content += ptreTable(rows, {header: ['', t('tmkeys.col.universe'), t('tmkeys.import.col.values'), 'Team Key', t('tmkeys.import.col.currentConfig')]});
    if (importData.global.mainPanelPosition) {
        content += '<br><label><input type="checkbox" id="ptreConfigImportGlobal" checked> ' + t('tmkeys.import.alsoPanel') + '</label>';
    }
    content += '<br><br><div class="ptreSectionActions">' + ptreButton('confirmConfigImport', t('tmkeys.btn.import')) + ptreButton('cancelConfigImport', t('tmkeys.btn.cancel')) + '</div>';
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
        updateHtmlById('ptreConfigImportMessage', ptreMessageBlock('success', t('tmkeys.import.done', {count: selected.length})));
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

// ****************************************
// CALLS TO PTRE
// ****************************************

// Process galaxy data
// Sends player activity and galaxy updates
/*
    playerId != -1 => Player is here (at least a planet)
        moonId != -1 => Player also has a moon

    playerId == -1 => No player here
        planetId != -1 => This is his previous planet
        moonId != -1 => This is his previous moon
*/
function processGalaxyUpdates(galaxy, system, newSystemInfos, additionnalSSInfos) {
    var previousSystemFound = false;
    var updatedPositions = 0;
    var newSystemToPush = [];
    const ptreStoredTK = getConfig('teamKey');

    if (ptreStoredTK == '') {
        return;
    }

    consoleDebug("[GALAXY] Process Galaxy Updates");
    // Get LOCAL Galaxy content from Storage
    var previousSystem = null;
    previousSystem = fetchSystemV2(galaxy, system);
    if (previousSystem) {
        previousSystemFound = true;
    } else {
        consoleDebug("[GALAXY] No previous system " + galaxy + ":" + system);
        // We prepare an empty system
        previousSystem = generateEmptySystem();
    }

    // Go throught gala pos
    for(let pos = 1; pos <= 15 ; pos++) {
        // Compare new positions with previous one
        //consoleDebug("[GALAXY] [" + galaxy + ":" + system + ":" + pos + "] Player "+previousSystem[pos].playerId+"=>"+newSystemInfos[pos].playerId+" | Planet: "+previousSystem[pos].planetId+"=>"+newSystemInfos[pos].planetId+" | Moon: "+previousSystem[pos].moonId+"=>"+newSystemInfos[pos].moonId+" ("+additionnalSSInfos[pos].playerName + " - "+additionnalSSInfos[pos].playerRank+")");
        if (previousSystemFound === false || newSystemInfos[pos].playerId != previousSystem[pos].playerId || newSystemInfos[pos].planetId != previousSystem[pos].planetId || newSystemInfos[pos].moonId != previousSystem[pos].moonId) {
            if (newSystemInfos[pos].playerId != -1 || previousSystem[pos].playerId != -1) {
                consoleDebug("[GALAXY] [" + galaxy + ":" + system + ":" + pos + "] has changed: Player "+previousSystem[pos].playerId+"=>"+newSystemInfos[pos].playerId+" | Planet: "+previousSystem[pos].planetId+"=>"+newSystemInfos[pos].planetId+" | Moon: "+previousSystem[pos].moonId+"=>"+newSystemInfos[pos].moonId+" ("+additionnalSSInfos[pos].playerName + " - "+additionnalSSInfos[pos].playerRank+")");
                updatedPositions++;
                // Build data to send to PTRE
                // Use Mili-sec TS
                const jsonLuneG = {id: newSystemInfos[pos].moonId, size: additionnalSSInfos[pos].moonSize};
                const jsonTemp = {player_id : newSystemInfos[pos].playerId,
                                teamkey : ptreStoredTK,
                                timestamp_ig : additionnalSSInfos[pos].timestamp_ig,
                                id : newSystemInfos[pos].planetId,
                                coords : galaxy+":"+system+":"+pos,
                                galaxy : Number(galaxy),
                                system : Number(system),
                                position : pos,
                                name: additionnalSSInfos[pos].playerName,
                                old_player_id: previousSystem[pos].playerId,
                                old_name: "",
                                status: additionnalSSInfos[pos].playerStatus,
                                rank: additionnalSSInfos[pos].playerRank,
                                moon : jsonLuneG};
                //console.log(jsonTemp);
                newSystemToPush.push(jsonTemp);
            }
        }
    }

    // If change were detected
    if (updatedPositions > 0) {
        // Save current System to storage
        updateSystemV2(galaxy, system, newSystemInfos);
        // Orion anomalies of this galaxy: next visit asks PTRE again (planets changes are pushed below)
        clearOrionCacheGalaxy(galaxy);
        // Push to PTRE
        const jsonSystemObj = {};
        newSystemToPush.forEach(function(jsonPos) {
            jsonSystemObj[jsonPos.coords] = jsonPos;
        });
        // Send to PTRE
        ptreRequest(urlPTREPushGalaUpdate, {body: jsonSystemObj})
            .then(function(reponseDecode) {
                if (reponseDecode.code == 1) {
                    console.log("[EasyPTRE] [GALAXY] [FROM PTRE] " + reponseDecode.message);
                    // If we saw real events (confirmed by PTRE)
                    if (reponseDecode.event_count > 0) {
                        // Update counter indicator
                        ptreGalaxyEventCount += reponseDecode.event_count;
                        updateHtmlById('ptreGalaxyEventCount', ptreGalaxyEventCount);
                        // Display message at the bottom of the galaxy
                        displayGalaxyMiniMessage(reponseDecode.message);
                        // Highlight galaxy events!!!
                        let updated = 0;
                        let list = GM_getValue(ptreGalaxyEventsPos, []);
                        reponseDecode.event_array.forEach(function(elem) {
                            //consoleDebug("[GALAXY] Event at " + elem);
                            // Update galaxy icon
                            const btnTmp = document.getElementById('ptreActionPos-'+elem);
                            if (btnTmp) {
                                btnTmp.style.border = ptreBorderStyleGalaxyEvent;
                            }
                            // Add to LOCAL list of events
                            if (!list.includes(elem)) {
                                list.push(elem);
                                updated++;
                            }
                        });
                        // Store new list
                        if (updated > 0) {
                            GM_setValue(ptreGalaxyEventsPos, list);
                            consoleDebug("[GALAXY] Galaxy Events list updated");
                        }
                    }
                } else {
                    // Something went wrong
                    displayGalaxyMiniMessage(reponseDecode.message);
                    addToLogs('[GALA PUSH] ' + reponseDecode.message);
                }
            })
            .catch(function(error) {
                displayGalaxyMiniMessage(t('sync.galaxy.pushFailed', {reason: error.playerMessage || error.message}));
            });
        consoleDebug('[GALAXY] [' + galaxy + ':' + system + '] Pushing ' + updatedPositions + ' Galaxy updates to PTRE');
    }
}

function processPlayerActivities(galaxy, system, activityTab) {
    const ptreStoredTK = getConfig('teamKey');

    if (ptreStoredTK == '') {
        return;
    }
    // Send to PTRE
    ptreRequest(urlPTREPushActivity, {body: activityTab})
        .then(function(reponseDecode) {
            console.log("[EasyPTRE] [GALAXY] [FROM PTRE] " + reponseDecode.message);
            displayGalaxyMiniMessage(reponseDecode.message);
            if (reponseDecode.code == 1) {
                ptreGalaxyActivityCount = ptreGalaxyActivityCount + reponseDecode.activity_count;
                updateHtmlById('ptreGalaxyActivityCount', ptreGalaxyActivityCount);
            } else {
                addToLogs('[ACTI PUSH] ' + reponseDecode.message);
            }
        })
        .catch(function(error) {
            displayGalaxyMiniMessage(t('sync.activities.pushFailed', {reason: error.playerMessage || error.message}));
        });
    consoleDebug('[GALAXY] [' + galaxy + ':' + system + '] Pushing Activities to PTRE');
}

// This function calls PTRE backend to get player informations
// And sends results to Info Box
function getPlayerInfos(playerID, pseudo) {
    const TKey = getConfig('teamKey');
    ptreCurrentView = () => getPlayerInfos(playerID, pseudo);
    setupMainBox(t('sync.player.title', {player: pseudo}), null);
    if (TKey == '') {
        displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        updateHtmlById('ptreMainContent', ptreMessageBlock('error', ptreMissingTKMessage));
        return;
    }
    ptreRequest(urlPTREGetPlayerInfos, {method: 'GET', params: {team_key: TKey, player_id: playerID, pseudo: pseudo, noacti: 'yes'}})
        .then(function(reponse) {
            var content = '';
            if (reponse.code == 1) {
                const rows = reponse.fleet_json.map(function(item) {
                    const shipName = getShipName(item.ship_type);
                    return [shipName, {html: '<span class="ptre_ship ptre_ship_' + item.ship_type + '"></span>', align: 'center'}, {html: '<span class="ptreBold">' + setNumber(item.count) + '</span>', align: 'right'}];
                });
                content = ptreSection(t('sync.fleet.title'),
                    t('sync.fleet.summary', {player: pseudo, points: setNumber(reponse.top_sr_fleet_points), profileUrl: buildPTRELinkToPlayer(playerID), reportUrl: reponse.top_sr_link}) + '<br><br>'
                    + ptreTable(rows, {header: [t('sync.fleet.ship'), '', t('sync.fleet.count')], empty: '-'}));
            } else {
                content = ptreMessageBlock('error', reponse.message);
                addToLogs('[PLAYER INFOS] ' + reponse.message);
            }
            updateHtmlById('ptreMainContent', content);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

function updateGalaxyBoxWithEventsAndPlayerNote(playerId, galaxy, system, pos) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        // Check if Galaxy Box is still waiting the infos
        if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId) || document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos)) {
            consoleDebug("[POP-UP] Getting Player notes");
            updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, t('sync.note.loading'));
            updateHtmlById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos, ptreLoading(t('sync.events.loading')));
            ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'get', player_id: playerId, galaxy: galaxy, system: system, pos: pos}})
                .then(function (reponseDecode) {
                    consoleDebug("[POP-UP] [FROM PTRE] " + reponseDecode.message);
                    if (reponseDecode.code == 1) {
                        // Message
                        if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId)) {
                            document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId).innerHTML = reponseDecode.message;
                            addToLogs('[POP-UP] ' + reponseDecode.message);
                        }
                        // Update note content
                        if (document.getElementById("ptreGalaxyPlayerNote-" + playerId)) {
                            document.getElementById("ptreGalaxyPlayerNote-" + playerId).value = reponseDecode.note;
                        }
                        // Galaxy event
                        if (document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos)) {
                            document.getElementById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos).innerHTML = decodeBase64UTF8(reponseDecode.event);
                        }
                    }
                })
                .catch(function (error) {
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, getPTRERequestErrorLabel(error));
                    updateHtmlById("ptreGalaxyPosEvent-" + galaxy + ":" + system + ":" + pos, ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
                });
        }
    }
}

function pushPlayerNote(playerId) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        if (document.getElementById("ptreGalaxyPlayerNote-" + playerId)) {
            if (document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId)) {
                document.getElementById("ptreGalaxyPlayerNoteStatus-" + playerId).innerHTML = t('sync.note.saving');
            }
            const note = document.getElementById("ptreGalaxyPlayerNote-" + playerId).value;
            consoleDebug("[IG NOTES] Saving note for " + playerId);
            ptreRequest(urlPTREIngamePopUp, {params: {team_key: TKey, action: 'set', player_id: playerId}, form: {note: note}})
                .then(function (reponseDecode) {
                    consoleDebug("[IG NOTES] [FROM PTRE] " + reponseDecode.message);
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, reponseDecode.message);
                })
                .catch(function (error) {
                    updateHtmlById("ptreGalaxyPlayerNoteStatus-" + playerId, getPTRERequestErrorLabel(error));
                });
        }
    }
}

// Get ranks
function updateGalaxyBoxWithPlayerRanks(playerId) {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        // Check if Galaxy Box is still waiting the infos
        if (!document.getElementById("ptreGalaxyPlayerRanksPlaceholder-" + playerId)) {
            consoleDebug("[POP-UP] Rank update canceled");
            return;
        }
        updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreLoading(t('sync.ranks.loading')));
        ptreRequest(urlPTREGetRanks, {params: {team_key: TKey, player_id: playerId}})
            .then(function(reponseDecode) {
                consoleDebug("[POP-UP] [FROM PTRE] " + reponseDecode.message);
                displayGalaxyMiniMessage(reponseDecode.message);
                if (reponseDecode.code == 1) {
                    const rows = reponseDecode.ranks_array.map(function(rank, i) {
                        const previousRank = reponseDecode.ranks_array[i + 1];
                        var classR = "";
                        var diff = "-";
                        if (previousRank) {
                            if (Number(rank.total_score) < Number(previousRank.total_score)) {
                                classR = "ptreError";
                                diff = setNumber(Number(rank.total_score) - Number(previousRank.total_score));
                            } else if (Number(rank.total_score) > Number(previousRank.total_score)) {
                                classR = "ptreSuccess";
                                diff = "+" + setNumber(Number(rank.total_score) - Number(previousRank.total_score));
                            }
                        }
                        const when = (i == 0) ? t('sync.ranks.midnight') : t('tools.time.daysAgo', {days: i});
                        return [{html: when, align: 'center'}, {html: t('sync.ranks.points', {points: setNumber(rank.total_score)}), align: 'right'},
                            {html: '<span class="' + classR + '">' + diff + '</span>', align: 'right'}, {html: '#' + rank.total_rank, align: 'center'}];
                    });
                    updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreTable(rows, {header: [t('sync.ranks.date'), t('sync.ranks.pointsHeader'), t('sync.ranks.diff'), t('sync.ranks.rank')], empty: '-'}));
                } else {
                    updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreMessageBlock('error', reponseDecode.message));
                    addToLogs('[RANKS] ' + reponseDecode.message);
                }
            })
            .catch(function(error) {
                updateHtmlById("ptreGalaxyPlayerRanksPopUp", ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
            });
    } else {
        displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
    }
}

// This function fetchs closest friend phalanx
function getPhalanxInfosFromGala() {
    const currentTime = getIGCurrentTS();
    const splitted = currentPlanetCoords.split(':');
    var galaxy = splitted[0];
    var system = splitted[1];
    //var position = splitted[2];
    if (/component=galaxy/.test(location.href)) {
        galaxy = document.getElementById('galaxy_input').value;
        system = document.getElementById('system_input').value;
    }
    var warning = '';
    ptreCurrentView = getPhalanxInfosFromGala;
    setupMainBox(t('nav.friendsPhalanx'), 'FriendsPhalanx');
    document.getElementById('ptreMainContent').innerHTML = ptreLoading(t('sync.loadingCoords', {coords: galaxy + ':' + system}));
    const teamKey = getConfig('teamKey');

    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }

    // Buddies List warnings
    var dataJSON = '';
    if (getConfig('addBuddiesToFriendsAndPhalanx')) {
        dataJSON = GM_getValue(ptreBuddiesList, '');
        if (dataJSON != '') {
            if ((currentTime - getConfig('buddiesListLastRefresh')) > 7*24*60*60) {
                warning = ptreMessageBlock('warning', t('sync.buddies.outdated', {url: '/game/index.php?page=ingame&component=buddies'}));
            }
        } else {
            warning = ptreMessageBlock('warning', t('sync.buddies.empty', {url: '/game/index.php?page=ingame&component=buddies'}));
        }
    } else {
        warning = ptreMessageBlock('warning', '<span class="ptreWarning">' + t('sync.buddies.disabled') + '</span>');
    }

    ptreRequest(urlPTREGetPhalanxInfos, {params: {team_key: teamKey, galaxy: galaxy, system: system}, body: dataJSON})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[F&PHA] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', warning + message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', warning + ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs Galaxy Event Explorer infos
function getGEEInfosFromGala() {
    const splitted = currentPlanetCoords.split(':');
    var galaxy = splitted[0];
    var system = splitted[1];
    var position = splitted[2];
    ptreCurrentView = getGEEInfosFromGala;
    setupMainBox(t('nav.galaxyEvents'), 'GalaxyEvents');
    document.getElementById('ptreMainContent').innerHTML = ptreLoading(t('sync.loadingCoords', {coords: galaxy + ':' + system + ':' + position}));
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }
    ptreRequest(urlPTREGetGEEInfos, {params: {team_key: teamKey, galaxy: galaxy, system: system, position: position}})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[GEE] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs last multi-player Fight Events for the current universe (proxied via PTRE to XPD)
function getFightEventsFromXPD() {
    ptreCurrentView = getFightEventsFromXPD;
    setupMainBox(t('nav.fightEvents'), 'FightEvents');
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        document.getElementById('ptreMainContent').innerHTML = ptreMessageBlock('error', ptreMissingTKMessage);
        return -1;
    }
    ptreRequest(urlPTREGetXpdEvents, {params: {team_key: teamKey}})
        .then(function(reponseDecode) {
            var message = decodeBase64UTF8(reponseDecode.message);
            if (reponseDecode.code != 1) {
                addToLogs('[EVENTS] ' + reponseDecode.message_debug);
            }
            updateHtmlById('ptreMainContent', message);
        })
        .catch(function(error) {
            updateHtmlById('ptreMainContent', ptreMessageBlock('error', getPTRERequestErrorLabel(error)));
        });
}

// This function fetchs Orion anomalies context infos (Team Key is optional)
// onDone always receives an object {"g:s:p": {html, summary}} (empty on failure)
// summary (danger badge) is null with PTRE versions not sending it: {level, owner_top, system_top, range_top, closest, best_rank, top}
// (the badge level is computed from owner_top / system_top / range_top)
function getOrionInfos(coordsList, onDone) {
    const teamKey = getConfig('teamKey');
    const params = {
        top: getConfig('orionMilitaryTop'),
        range: getConfig('orionSystemRange')
    };
    if (teamKey != '') {
        params.team_key = teamKey;
    }
    const coordsLabel = coordsList.map(c => c.galaxy + ':' + c.system + ':' + c.position).join(', ');
    consoleDebug('[ORION] [TO PTRE] Sending ' + coordsList.length + ' coords (Team Key: ' + (teamKey != '' ? 'yes' : 'no') + '): ' + coordsLabel);
    ptreRequest(urlPTREGetOrionInfos, {params: params, body: coordsList})
        .then(function(reponseDecode) {
            if (reponseDecode.code != 1) {
                consoleDebug('[ORION] [FROM PTRE] Code ' + reponseDecode.code + ': ' + reponseDecode.message + ' | ' + reponseDecode.message_debug);
                addToLogs('[ORION] ' + reponseDecode.message_debug);
                return {};
            }
            consoleDebug('[ORION] [FROM PTRE] Code ' + reponseDecode.code + ': ' + reponseDecode.message);
            const anomalies = {};
            const summaries = reponseDecode.summaries || {};
            for (const [coords, html64] of Object.entries(reponseDecode.anomalies || {})) {
                const summary = summaries[coords] ? Object.assign({top: reponseDecode.top}, summaries[coords]) : null;
                anomalies[coords] = {html: decodeBase64UTF8(html64), summary: summary};
            }
            const missing = coordsList.map(c => c.galaxy + ':' + c.system + ':' + c.position).filter(c => !anomalies[c]);
            consoleDebug('[ORION] [FROM PTRE] Received infos for ' + Object.keys(anomalies).length + '/' + coordsList.length + ' coords: ' + Object.keys(anomalies).join(', ') + (missing.length > 0 ? ' | Missing: ' + missing.join(', ') : ''));
            return anomalies;
        })
        .catch(function() {
            // Already logged by ptreRequest
            return {};
        })
        .then(onDone);
}

// ----------------------------------------
// Sync API v2 (api_sync_data_v2.php): one endpoint for every data sync
//   push: data sent to PTRE ('phalanx', 'targets')
//   pull: data asked to PTRE ('dnp', 'hot', 'galaxy_events', 'targets', 'live', 'universe')
//   mode: 'manual' displays the result in a toast ('auto': errors in logs only)
// Callers (profiles displayed in PTRE adminzone/sync_v2.php, keep in sync):
//   - Global sync:    push phalanx + targets, pull ptreSyncPullTeamData + targets
//   - Team data:      pull ptreSyncPullTeamData (galaxy page, Live Update when a DNP was added, new Team Key saved)
//   - Targets sync:   push targets, pull targets
//   - Phalanx update: push phalanx
// ----------------------------------------
function syncWithPTRE({push = [], pull = [], mode = 'auto'} = {}) {
    const currentTime = getIGCurrentTS();
    const teamKey = getConfig('teamKey');
    if (teamKey == '') {
        if (mode == 'manual') {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
        return Promise.resolve(null);
    }
    console.log("[EasyPTRE] [SYNC] Push: [" + push.join(', ') + "] Pull: [" + pull.join(', ') + "]. IG TS: " + currentTime);

    const body = {push: {}, pull: pull};
    var privateTargetsCount = 0;
    if (push.includes('phalanx')) {
        body.push.phalanx = getPhalanxToSync();
    }
    if (push.includes('targets')) {
        const publicTargets = getPublicTargetsToSync();
        body.push.targets = publicTargets.targets;
        privateTargetsCount = publicTargets.privateCount;
    }
    const params = {team_key: teamKey};
    if (getConfig('enableBetaMode')) {
        params.beta = 1;
    }

    // Team data are up to date when every Team data type is pulled (galaxy page, Live Update or Global sync)
    const syncsTeamData = ptreSyncPullTeamData.every(type => pull.includes(type));

    return ptreRequest(urlPTRESyncDataV2, {params: params, body: body})
        .then(function(reponseDecode) {
            if (reponseDecode.code == 1) {
                consoleDebug("[SYNC] " + reponseDecode.message_debug + " (" + reponseDecode.calculation_time_ms + " ms)");
                setLastError('');
                applySyncedData(reponseDecode, currentTime);
                if (syncsTeamData) {
                    setConfig('lastTeamDataSync', currentTime);
                    updateHtmlById("ptreLastTeamDataSyncField", getLastUpdateLabel(currentTime));
                }
                if (mode == 'manual') {
                    displayPTREPopUpMessage(reponseDecode.message_debug + (privateTargetsCount > 0 ? ' ' + t('sync.targets.privateNotSent', {count: privateTargetsCount}) : ''), 'success');
                }
            } else {
                addToLogs('[SYNC] ' + reponseDecode.message_debug);
                if (mode == 'manual') {
                    displayPTREPopUpMessage(reponseDecode.message_debug, 'error');
                }
            }
            return reponseDecode;
        })
        .catch(function(error) {
            // Already logged by ptreRequest
            if (mode == 'manual') {
                displayPTREPopUpMessage(getPTRERequestErrorLabel(error), 'error');
            }
            return null;
        });
}

// Phalanx levels of the player, as sent to PTRE: [{id, coords, val}]
function getPhalanxToSync() {
    const dataJSON = GM_getValue(ptreDataToSync, '');
    const dataList = dataJSON != '' ? JSON.parse(dataJSON) : [];
    return dataList
        .filter(elem => elem.type == "phalanx")
        .map(elem => ({id: elem.id, coords: elem.coords, val: elem.val}));
}

// AGR + PTRE targets, without private targets: {targets: [{id, pseudo}], privateCount}
function getPublicTargetsToSync() {
    const AGRJSON = GM_getValue(ptreAGRPlayerListJSON, '');
    const PTREJSON = GM_getValue(ptrePTREPlayerListJSON, '');
    const allTargets = (AGRJSON != '' ? JSON.parse(AGRJSON) : []).concat(PTREJSON != '' ? JSON.parse(PTREJSON) : []);
    const privateTargetIds = getPrivateTargetIds();
    const targets = [];
    var privateCount = 0;
    allTargets.forEach(function(item) {
        if (privateTargetIds.has(String(item.id))) {
            privateCount++;
        } else {
            targets.push({id: item.id, pseudo: item.pseudo});
        }
    });
    return {targets: targets, privateCount: privateCount};
}

// Stores data received from PTRE (only pulled types are present in reponseDecode.data)
function applySyncedData(reponseDecode, currentTime) {
    const data = reponseDecode.data || {};
    if (reponseDecode.team_name) {
        setConfig('teamName', reponseDecode.team_name);
        updateHtmlById('ptreTeamNameField', escapeHTML(reponseDecode.team_name));
    }

    // Highlighted players: Hot and DNP (DNP has priority). A type not pulled keeps its local entries
    if (data.dnp || data.hot) {
        const previous = GM_getValue(ptreHighlightedPlayers, {});
        const keepPrevious = status => Object.keys(previous).filter(id => previous[id].status == status);
        const highlighted = {};
        if (data.hot) {
            Object.keys(data.hot).forEach(id => {
                highlighted[id] = {name: data.hot[id].name, status: "hot", ts: 0};
            });
        } else {
            keepPrevious("hot").forEach(id => { highlighted[id] = previous[id]; });
        }
        if (data.dnp) {
            // ends_in is a duration: converted to an IG timestamp
            Object.keys(data.dnp).forEach(id => {
                highlighted[id] = {name: data.dnp[id].name, status: "dnp", ts: currentTime + Number(data.dnp[id].ends_in)};
            });
        } else {
            keepPrevious("dnp").forEach(id => { highlighted[id] = previous[id]; });
        }
        GM_setValue(ptreHighlightedPlayers, highlighted);
    }

    if (data.galaxy_events) {
        GM_setValue(ptreGalaxyEventsPos, data.galaxy_events);
    }

    if (data.targets) {
        // Rebuild entire local PTRE list (players already in AGR list are skipped)
        const agrJSON = GM_getValue(ptreAGRPlayerListJSON, '');
        const agrIds = new Set(agrJSON != '' ? JSON.parse(agrJSON).map(p => String(p.id)) : []);
        const addedIds = new Set();
        const newPTREList = [];
        data.targets.forEach(function(target) {
            const id = String(target.id);
            if (!agrIds.has(id) && !addedIds.has(id) && newPTREList.length < ptreTargetListMaxSize) {
                addedIds.add(id);
                newPTREList.push({id: target.id, pseudo: target.pseudo});
            }
        });
        GM_setValue(ptrePTREPlayerListJSON, JSON.stringify(newPTREList));
    }

    if (data.live) {
        updateLiveCheckConfig(data.live.cooldown, data.live.last_update_ts);
        setConfig('lastUpdateCheck', currentTime);
    }

    if (data.universe && Number(data.universe.galaxy_api_update_ts) > 0) {
        setConfig('galaxyAPIUpdateIGTS', convertUnixTSToIGTS(Number(data.universe.galaxy_api_update_ts)));
    }

    // Refresh displayed data
    if ((data.dnp || data.hot || data.galaxy_events) && /component=galaxy/.test(location.href)) {
        refreshGalaxyHighlights();
    }
    if ((data.targets || data.hot) && document.getElementById('targetsListDiv')) {
        displayPTRETargetsList();
    }
}

// Action: Sync targets (send local targets, get Team targets back)
function syncTargets(mode = 'auto') {
    return syncWithPTRE({push: ['targets'], pull: ['targets'], mode: mode});
}

// Get Account Info as JSON
// Update Phalanx
// mode: 'manual' displays the result in a toast
// Returns a Promise of {ok, type, message}
function updateDataFromEmpireMoonPage(mode = 'auto') {
    consoleDebug("[EMPIRE] Fetching Account Info (moons)");
    const currentTime = getIGCurrentTS();
    // type: toast type ('success' | 'warning' | 'error')
    const done = function(type, message) {
        if (mode == 'manual') {
            displayPTREPopUpMessage(message, type);
        }
        return {ok: type == 'success', type: type, message: message};
    };
    return fetch('https://' + window.location.host + '/game/index.php?page=componentOnly&component=externaldataexport&action=accountInfo&asJson=1', {
        headers: { 'X-Requested-With': 'XMLHttpRequest' }
    })
    .then(function(response) { return response.json(); })
    .then(function(data) {
        var moons = data.moons;
        if (!moons || Object.keys(moons).length === 0) {
            addToLogs('[EMPIRE] No moons found in Account Info');
            updateHtmlById("ptreEmpireMoonLastRefreshField", t('sync.phalanx.notFound'));
            return done('warning', t('sync.phalanx.notFound'));
        }

        var newPhalanxList = [];
        Object.keys(moons).forEach(function(moonID) {
            var moon = moons[moonID];
            var coords = moon.galaxy + ':' + moon.system + ':' + moon.position;
            var buildings = moon.buildings || {};
            var phalanxLevel = parseInt(buildings['42'], 10);
            if (isNaN(phalanxLevel)) {
                consoleDebug('[EMPIRE] No phalanx (42) for moon ' + moonID);
                return;
            }
            consoleDebug('[EMPIRE] ' + coords + ' (' + moonID + ') → phalanx: ' + phalanxLevel);
            newPhalanxList.push({type: "phalanx", id: moonID, coords: coords, val: phalanxLevel});
        });

        if (newPhalanxList.length > 0) {
            var dataJSON = GM_getValue(ptreDataToSync, '');
            var dataList = [];
            if (dataJSON != '') {
                dataList = JSON.parse(dataJSON);
            }
            var dataListNew = dataList.filter(function(elem) { return elem.type !== "phalanx"; });
            newPhalanxList.forEach(function(entry) { dataListNew.push(entry); });
            GM_setValue(ptreDataToSync, JSON.stringify(dataListNew));

            var levels = newPhalanxList.map(function(e) { return e.val; });
            var levelMin = Math.min.apply(null, levels);
            var levelMax = Math.max.apply(null, levels);

            setConfig('empireMoonLastRefresh', currentTime);
            updateHtmlById("ptreEmpireMoonLastRefreshField", getLastUpdateLabel(currentTime));

            addToLogs('[EMPIRE] Updated ' + newPhalanxList.length + ' phalanx (min: ' + levelMin + ' | max: ' + levelMax + ')');
            return done('success', t('sync.phalanx.updated', {count: newPhalanxList.length, min: levelMin, max: levelMax}));
        } else {
            addToLogs('[EMPIRE] No phalanx found in Account Info response');
            updateHtmlById("ptreEmpireMoonLastRefreshField", t('sync.phalanx.notFound'));
            return done('warning', t('sync.phalanx.notFound'));
        }
    })
    .catch(function(error) {
        console.error("[EasyPTRE] Can't fetch account info ", error);
        updateHtmlById("ptreEmpireMoonLastRefreshField", t('sync.phalanx.fetchFailed'));
        return done('error', t('sync.phalanx.fetchFailed'));
    });
}
// ****************************************
// CORE FUNCTIONS
// ****************************************

/*
    Watches the loading element on the galaxy page
    Once gone, we can start improving galaxy table

    Ordre :
    1. Galaxy page détectée => run de improvePageGalaxy() qui ajoute les éléments comme le footer de galaxie
    2. improvePageGalaxy() lance waitForGalaxyToBeLoaded()
    3. waitForGalaxyToBeLoaded() attend qu'il n'y ait plus le chargement et lance improveGalaxyTable()
    4. improveGalaxyTable() parse la galaxie et ajoute les éléments + push les actis et gala events
       + attend le prochain changement de galaxie via waitForNextGalaxyChangeTrigger()
    5. waitForNextGalaxyChangeTrigger() attend le prochain changement et appel waitForGalaxyToBeLoaded()
    Et la boucle est bouclée ! :)
*/
// TODO: check galaxyLoading?
function waitForGalaxyToBeLoaded() {
    consoleDebug("[GALAXY] Waiting for Galaxy content");
    ptreGalaxyInitMiliTS = Date.now();
    const galaxyLoading = document.getElementById('galaxyLoading');
    if (!galaxyLoading) {
        consoleDebug("[GALAXY] #galaxyLoading not found (vacation mode? V13 change?). Skipping galaxy improvement.");
        return;
    }
    if (window.getComputedStyle(galaxyLoading).display === 'none') {
        consoleDebug("[GALAXY] Galaxy is already ready!");
        improveGalaxyTable();
    } else {
        const observer = new MutationObserver((mutations, obs) => {
            if (window.getComputedStyle(galaxyLoading).display === 'none') {
                let tempDuration = Date.now() - ptreGalaxyInitMiliTS;
                consoleDebug("[GALAXY] Galaxy is ready after " + tempDuration + " miliseconds");
                obs.disconnect();
                improveGalaxyTable();
            } else {
                consoleDebug("[GALAXY] Galaxy is still NOT ready. Waiting...");
            }
        });
        observer.observe(galaxyLoading, {
            childList: true,
            attributes: true
        });
    }
}

// Wait for loading image
function waitForNextGalaxyChangeTrigger() {
    const galaxyLoading = document.getElementById('galaxyLoading');
    if (!galaxyLoading) {
        consoleDebug("[GALAXY] #galaxyLoading not found (vacation mode? V13 change?). Not watching for galaxy changes.");
        return;
    }
    const observer = new MutationObserver((mutations, obs) => {
        if (window.getComputedStyle(galaxyLoading).display !== 'none') {
            consoleDebug("[GALAXY] Galaxy change triggered");
            obs.disconnect();
            waitForGalaxyToBeLoaded();
        }
    });
    observer.observe(galaxyLoading, {
        childList: true,
        attributes: true
    });
}

// Border of a galaxy PTRE action button, most important status first: DNP > Galaxy Event > Hot
function getGalaxyPosBorderStyle(playerId, galaEventDetected, highlightedPlayersList, currentTime) {
    const highlight = highlightedPlayersList[playerId];
    if (highlight && highlight.status == "dnp" && highlight.ts >= currentTime) {
        return ptreBorderStyleDnpList;
    }
    if (galaEventDetected === true) {
        return ptreBorderStyleGalaxyEvent;
    }
    if (highlight && highlight.status == "hot") {
        return ptreBorderStyleHotList;
    }
    return '';
}

// Re-apply PTRE action buttons colors on the displayed system (after highlighted players / galaxy events update)
function refreshGalaxyHighlights() {
    const buttons = document.querySelectorAll('.ptreGalaxyActionBtn');
    if (buttons.length === 0) {
        return;
    }
    const currentTime = getIGCurrentTS();
    const highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    const galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    buttons.forEach(function(btn) {
        const coords = btn.dataset.galaxy + ":" + btn.dataset.system + ":" + btn.dataset.pos;
        btn.style.border = getGalaxyPosBorderStyle(Number(btn.dataset.playerId), galaEventsList.includes(coords), highlightedPlayersList, currentTime);
    });
    const ptreTrackedPlayerCount = document.getElementById("ptreTrackedPlayerCount");
    if (ptreTrackedPlayerCount) {
        ptreTrackedPlayerCount.innerHTML = getMergedTargetsList().length + Object.keys(highlightedPlayersList).length;
    }
    consoleDebug("[GALAXY] Highlights refreshed on " + buttons.length + " positions");
}

/*
    Function called on each new system displayed in order to:
    - parse galaxy table
    - add PTRE elements to galaxy table
    - prepare galaxy data (and call send function)
    - prepare activities data (and call send function)

    (This function is NOT called when the galaxy page is displayed, only when the galaxy TABLE is)
*/
function improveGalaxyTable() {
    var galaxy = document.getElementById('galaxy_input').value;
    var system = document.getElementById('system_input').value;
    var newSystemToStore = {};
    var additionnalSSInfos = {};
    var activitiesInfos = {};
    var activitiesToSend = 0;
    const anomaliesInSystem = [];
    let allRowsFound = true;
    const imgSize = 16;

    const start = performance.now();
    const currentMiliTime = getIGCurrentMiliTS();
    const currentTime = getIGCurrentTS();

    consoleDebug("[GALAXY] Improving Galaxy Table " + galaxy + ":" + system);
    cleanGalaxyMiniMessage();

    // Checked on each system (not once on galaxy page load) as OGI may finish loading after EasyPTRE
    // AGR, OGL and OGI can't be used together: with AGR, EasyPTRE always manages the pushes
    if (ptreCheckOGLorOGI === true) {
        if (isAGREnabled()) {
            ptreCheckOGLorOGI = false;
        } else if (isOGLorOGIEnabled()) {
            ptreCheckOGLorOGI = false;
            leaveGalaxyPushesToOGLorOGI();
        }
    }

    var ptreStoredTK = getConfig('teamKey');
    // Get players to highlight
    var highlightedPlayersList = GM_getValue(ptreHighlightedPlayers, {});
    // Get positions to highlight
    var galaEventsList = GM_getValue(ptreGalaxyEventsPos, []);
    // Get merged Targets
    var mergedTargetsList = getMergedTargetsList();
    const ptreTrackedPlayerCount = document.getElementById("ptreTrackedPlayerCount");
    if (ptreTrackedPlayerCount) {
        ptreTrackedPlayerCount.innerHTML = mergedTargetsList.length + Object.keys(highlightedPlayersList).length;
    }

    // Go throught galaxy tab
    for(let pos = 1; pos <= 15 ; pos++) {
        // Init structures
        newSystemToStore[pos] = {playerId: -1, planetId: -1, moonId: -1, ts: currentTime};
        additionnalSSInfos[pos] = {playerName: '', playerStatus: '', playerRank: -1, moonSize: -1, timestamp_ig: currentMiliTime};
        //activitiesInfos[pos] = {planetActi: '60', moonActi: '60', debris: 0};

        // Browse every rows
        const row = document.getElementById('galaxyRow' + pos);
        if (row) {
            // Orion anomaly
            const anomaly = parseGalaxyAnomaly(row, pos);
            if (anomaly) {
                anomaliesInSystem.push(anomaly);
            }
            // Planet ID
            const planetDiv = row.querySelector('.cellPlanet .microplanet');
            if (planetDiv) {
                newSystemToStore[pos].planetId = Number(planetDiv.dataset.planetId);
            }
            // Moon ID
            const moonDiv = row.querySelector('.cellMoon .micromoon');
            if (moonDiv) {
                newSystemToStore[pos].moonId = Number(moonDiv.dataset.moonId);
            }
            const cellPlayerName = row.querySelector('.cellPlayerName');
            if (cellPlayerName && cellPlayerName.children.length > 0) {
                // Get Player
                const playerSpan = cellPlayerName.querySelector('span[rel^="player"]');
                if (playerSpan) {
                    // Player status
                    const preElem = cellPlayerName.querySelector('pre');
                    if (preElem) {
                        var statusTemp = '';
                        preElem.querySelectorAll('span').forEach(function(span) {
                            const statusMatch = span.className.match(/status_abbr_(\w+)/);
                            if (statusMatch) {
                                const status = statusMatch[1];
                                //console.log('[EasyPTRE] [GALAXY] [' + galaxy + ':' + system + ':' + pos + '] status: "' + status + '"');
                                if (status === 'inactive') {
                                    statusTemp += 'i';
                                }
                                if (status === 'longinactive') {
                                    statusTemp += 'I';
                                }
                                if (status === 'vacation') {
                                    statusTemp += 'v';
                                }
                                if (status === 'admin') {
                                    statusTemp += 'a';
                                }
                            }
                        });
                        if (statusTemp !== '') {
                            //console.log('[EasyPTRE] [GALAXY] [' + galaxy + ':' + system + ':' + pos + '] Status: ' + statusTemp);
                            additionnalSSInfos[pos].playerStatus = statusTemp;
                        }
                    }
                    // Player ID
                    const rel = playerSpan.getAttribute('rel');
                    newSystemToStore[pos].playerId = Number(rel.replace(/\D/g, ''));
                    // Player rank: -1 if unknown (no rank link: admin, banned...): PTRE then uses the last ranks snapshot
                    const playerRank = Number(document.getElementById(playerSpan.getAttribute('rel'))?.querySelector('li.rank a')?.textContent);
                    additionnalSSInfos[pos].playerRank = playerRank > 0 ? playerRank : -1;
                    // Player name
                    const playerSpanName = row.querySelector('.galaxyCell .playerName.tooltipRel');
                    if (playerSpanName) {
                        additionnalSSInfos[pos].playerName = playerSpanName.childNodes[0].textContent.trim();
                    }
                } else if (cellPlayerName.querySelector('.ownPlayerRow')) {
                    // This is OUR row. No playerID is provided, we replace it.
                    newSystemToStore[pos].playerId = Number(currentPlayerID);
                    additionnalSSInfos[pos].playerName = currentPlayerName;
                    // TODO: add own rank
                }
            }

            // Check if an event already exists for this position
            // We are comparing to already saved events from PTRE DB (saved in local)
            const galaEventDetected = galaEventsList.includes(galaxy+":"+system+":"+pos);

            // Display button only if settings allow it
            if (ptreDisplayGalaPopup === true) {
                // We add the button for every player OR for empty position with an event
                if (newSystemToStore[pos].playerId > -1 || galaEventDetected === true) {
                    var btn = document.createElement("span");
                    btn.dataset.galaxy = galaxy;
                    btn.dataset.system = system;
                    btn.dataset.pos = pos;
                    btn.dataset.playerId = newSystemToStore[pos].playerId;
                    btn.dataset.playerName = additionnalSSInfos[pos].playerName;
                    btn.className = 'ptreGalaxyActionBtn';
                    btn.style.border = getGalaxyPosBorderStyle(newSystemToStore[pos].playerId, galaEventDetected, highlightedPlayersList, currentTime);
                    // Display button
                    btn.innerHTML = '<a class="tooltip" title="' + t('core.galaxy.actionsTitle') + '"><img id="ptreActionPos-' + galaxy + ":" + system + ":" + pos + '" style="cursor:pointer;" class="mouseSwitch" src="' + imgPTREOK + '" height="' + imgSize + 'px" width="' + imgSize + 'px"></a>';
                    cellPlayerName.appendChild(btn);
                    // Add action
                    btn.addEventListener('click', function (event) {
                        event.stopPropagation();
                        openPTREGalaxyActions(this.dataset.galaxy, this.dataset.system, this.dataset.pos, this.dataset.playerId, this.dataset.playerName);
                    });
                }
            }

            // Get activities infos
            if (ptrePushActivities === true && ptreStoredTK != '') {
                if (newSystemToStore[pos].playerId > 0) {
                    if ( (highlightedPlayersList[newSystemToStore[pos].playerId] && highlightedPlayersList[newSystemToStore[pos].playerId]["status"] == "hot") || mergedTargetsList.includes(newSystemToStore[pos].playerId) ) {
                        activitiesToSend++;
                        // Init structure
                        const coord = galaxy+":"+system+":"+pos;
                        activitiesInfos[coord] = {teamkey : ptreStoredTK,
                                                galaxy: Number(galaxy),
                                                system: Number(system),
                                                position: pos,
                                                player_id: newSystemToStore[pos].playerId,
                                                activity: '60',
                                                cdr_total_size: -1,
                                                main: false,//TODO: useless
                                                moon: {activity: "60"}};
                        // Get planet activity
                        const actiElemPlanet = row.querySelector('[data-planet-id] .activity');
                        if (actiElemPlanet) {
                            if (actiElemPlanet.classList.contains('minute15')) {
                                activitiesInfos[coord].activity = '*';
                            } else if (actiElemPlanet.classList.contains('showMinutes')) {
                                const actiTimerPlanet = actiElemPlanet.textContent.trim();
                                activitiesInfos[coord].activity = actiTimerPlanet;
                            }
                        }
                        // Get moon activity
                        const actiElemMoon = row.querySelector('[data-moon-id] .activity');
                        if (actiElemMoon) {
                            if (actiElemMoon.classList.contains('minute15')) {
                                activitiesInfos[coord].moon.activity = '*';
                            } else if (actiElemMoon.classList.contains('showMinutes')) {
                                const actiTimerMoon = actiElemMoon.textContent.trim();
                                activitiesInfos[coord].moon.activity = actiTimerMoon;
                            }
                        }
                        // Get debris
                        let debris = 0;
                        const debrisElements = row.querySelectorAll('#debris' + pos + ' .ListLinks .debris-content');
                        debrisElements.forEach((element, index) => {
                            let splitted = element.textContent.split(':');
                            let cdr = splitted[1].trim();
                            cdr = Number(cdr.replace(/[.,]/g, ''));
                            debris = debris + cdr;
                            //consoleDebug("Elem "+ index + ": " + cdr + " => " + debris);
                        });
                        activitiesInfos[coord].cdr_total_size = debris;
                        //console.log(activitiesInfos[pos]);
                    }
                }
            }
        } else {
            allRowsFound = false;
            consoleDebug("[GALAXY] No galaxy row " + pos);
        }
    }

    // Wait for new SS change
    waitForNextGalaxyChangeTrigger();

    // Manage activities only if configured
    if (ptrePushActivities === true && activitiesToSend > 0) {
        processPlayerActivities(galaxy, system, activitiesInfos);
    }

    // Manage Galaxy updates only if configured
    if (ptreSendGalaEvents === true) {
        processGalaxyUpdates(galaxy, system, newSystemToStore, additionnalSSInfos);
    }

    // Orion anomalies: also sent with OGL / OGI (they do not send them)
    // Incomplete table: anomalies missing from it would be seen as gone
    if (allRowsFound) {
        processGalaxyAnomalies(galaxy, system, anomaliesInSystem);
    }

    const end = performance.now();
    const duration = end - start;
    consoleDebug("[GALAXY] Galaxy improvement duration: " + duration.toFixed(1) + " ms");
}

// Check if EasyPTRE needs to be updated
function updateLastAvailableVersion(force = false) {
    // Only check once a while

    var lastCheckTime = GM_getValue(ptreLastAvailableVersionRefresh, 0);
    const currentUnixTS = getCurrentUnixTS();

    if (force === true || currentUnixTS > lastCheckTime + ptreVersionCheckTimeout) {
        consoleDebug("[OPENJS] Checking last version available");
        GM_xmlhttpRequest({
            method:'GET',
            url:urlToScriptMetaInfos,
            nocache:true,
            onload:result => {
                //consoleDebug(result.responseText);
                if (result.status == 200) {
                    const versionMatch = result.responseText.match(/@version\s+(\S+)/);
                    if (!versionMatch) {
                        displayUpdateVersionMessage('<span class="ptreError">' + t('core.update.cantReadVersion') + '</span>');
                        consoleDebug('[OPENJS] Cant find @version in meta file');
                        return;
                    }
                    const availableVersion = versionMatch[1];
                    consoleDebug("[OPENJS] Current version: " + GM_info.script.version);
                    consoleDebug("[OPENJS] Last version: " + availableVersion);
                    GM_setValue(ptreLastAvailableVersion, availableVersion);
                    GM_setValue(ptreLastAvailableVersionRefresh, currentUnixTS);
                    refreshMenuButton();
                    if (isNewerVersion(availableVersion, GM_info.script.version)) {
                        displayUpdateVersionMessage('<span class="ptreError">' + t('core.update.newVersion', {version: escapeHTML(availableVersion), url: ptreUpdateUrl}) + '</span>');
                        displayPTREPopUpMessage(t('core.update.newVersionToast'), 'warning');
                        consoleDebug('[OPENJS] Version ' + availableVersion + ' is available');
                    } else {
                        displayUpdateVersionMessage('<span class="ptreSuccess">' + t('core.update.upToDate') + '</span>');
                    }
                } else {
                    displayUpdateVersionMessage('<span class="ptreError">' + t('core.update.httpError', {status: result.status, statusText: escapeHTML(result.statusText)}) + '</span>');
                    consoleDebug('[OPENJS] Error while checking script version: ' + result.status + ' (' + result.statusText + ')');
                }
            }
        });
    } else {
        var temp = lastCheckTime + ptreVersionCheckTimeout - currentUnixTS;
        //consoleDebug("[OPENJS] Skipping automatic EasyPTRE version check. Next check in " + round(temp, 0) + " seconds (at least)");
    }
}

// Get the content of a system
function fetchSystemV2(galaxy, system) {
    if (!ptreGalaxyCache[galaxy]) {
        ptreGalaxyCache[galaxy] = GM_getValue(ptreGalaxyData+galaxy, {});
    }
    return ptreGalaxyCache[galaxy][String(system)] || null;
}

// Update the content of an entire system
function updateSystemV2(galaxy, system, newSystemData) {
    if (!ptreGalaxyCache[galaxy]) {
        ptreGalaxyCache[galaxy] = GM_getValue(ptreGalaxyData+galaxy, {});
    }
    ptreGalaxyCache[galaxy][String(system)] = newSystemData;
    consoleDebug(`[GALAXY] Updated cache for ${galaxy}:${system}`);
    scheduleGalaxyStorageFlush(galaxy);
}

// Writing an entire galaxy to storage is heavy (up to ~550 KB)
// so writes are grouped: after an idle delay, and when leaving the page
function scheduleGalaxyStorageFlush(galaxy) {
    ptreGalaxyPendingWrites.add(String(galaxy));
    clearTimeout(ptreGalaxyFlushTimer);
    ptreGalaxyFlushTimer = setTimeout(flushGalaxyStorage, ptreGalaxyFlushDelayMiliSec);
}

function flushGalaxyStorage() {
    clearTimeout(ptreGalaxyFlushTimer);
    ptreGalaxyFlushTimer = null;
    if (ptreGalaxyPendingWrites.size === 0) {
        return;
    }
    ptreGalaxyPendingWrites.forEach(function(galaxy) {
        if (ptreGalaxyCache[galaxy]) {
            GM_setValue(ptreGalaxyData+galaxy, ptreGalaxyCache[galaxy]);
        }
    });
    consoleDebug('[GALAXY] Storage written for galaxies: ' + Array.from(ptreGalaxyPendingWrites).join(', '));
    ptreGalaxyPendingWrites.clear();
}

// Generate an empty system structure (all 15 positions with no player)
function generateEmptySystem() {
    const system = {};
    for (let pos = 1; pos <= 15; pos++) {
        system[pos] = { playerId: -1, planetId: -1, moonId: -1, ts: -1 };
    }
    return system;
}

/*
Cooldown:
    - 0 => DISABLE
    - >= ptreMinSyncCooldown => ENABLE
Last Update:
    - -1 to not update value (and keep the current one)
    - >=0 to update
*/
function updateLiveCheckConfig(coolddown, last_update = -1) {
    // 0 to disable
    if (Number(coolddown) == 0 || Number(coolddown) >= ptreMinSyncCooldown) {
        setConfig('checkForUpdateCooldown', Number(coolddown));
        consoleDebug('[LIVE] Updated Check Cooldown to ' + coolddown);
    }
    if (Number(last_update) >= 0) {
        setConfig('currentBackendUpdateTS', Number(last_update));
        consoleDebug('[LIVE] Updated Backend TS to ' + last_update);
    }
}

// Ask PTRE if new data are available
function checkForPTREUpdate() {
    const TKey = getConfig('teamKey');
    if (TKey != '') {
        const currentTime = getIGCurrentTS();
        if (currentTime > getConfig('lastUpdateCheck') + ptreMinSyncCooldown) {// Safety to avoid spamming
            consoleDebug("[LIVE] Checking for Updates...");
            ptreRequest(urlcheckForPTREUpdate, {params: {
                team_key: TKey,
                current_ts: getConfig('currentBackendUpdateTS'),
                cooldown: getConfig('checkForUpdateCooldown'),
                galaxy_api_update_timestamp: getConfig('galaxyAPIUpdateIGTS')
            }})
                .then(function(reponseDecode) {
                    if (reponseDecode.code == 1) {
                        // Update config (we dont change our current TS)
                        updateLiveCheckConfig(reponseDecode.check_for_update_cooldown, -1);
                        // Is update needed?
                        if (reponseDecode.update == 1) {
                            consoleDebug("[LIVE] Update needed!");
                            displayPTREPopUpMessage(t('core.liveUpdate.available'));
                            addToLogs("[LIVE] New update available");
                            setTimeout(() => syncWithPTRE({pull: ptreSyncPullTeamData}), 100);
                        } else {
                            consoleDebug("[LIVE] NO Update needed");
                        }
                    }
                })
                .catch(function() {
                    // Already logged by ptreRequest, next check will retry
                });
            setConfig('lastUpdateCheck', currentTime);
        }
    }
}

// Enable auto-check to PTRE
// This is disabled by default cooldown <= 0
// Use _autoCheckScheduled as Guard flag to avoid multiple concurrent timers
var _autoCheckScheduled = false;

function runAutoCheckForPTREUpdate() {
    _autoCheckScheduled = false;
    const currentTime = getIGCurrentTS();
    const cooldown = Number(getConfig('checkForUpdateCooldown'));
    // If Auto-Check is enabled
    if (cooldown > 0) {
        // Should we check?
        // No check while tab is hidden (next check within 10 sec when tab is displayed again)
        if (!document.hidden && currentTime > (Math.floor(Number(getConfig('lastUpdateCheck')) + cooldown))) {
            consoleDebug("[LIVE] Need to Check For Updates");
            checkForPTREUpdate();
        }
        if (!_autoCheckScheduled) {
            _autoCheckScheduled = true;
            setTimeout(runAutoCheckForPTREUpdate, 10*1000);
        }
    } else {
        consoleDebug("[LIVE] Auto-Check For Updates is DISABLED: nothing to do.");
    }
}

// Should an automatic Global sync start? maxAge: max delay since the last successful Global sync
// A failed Global sync is retried after ptreGlobalSyncRetryDelay (it also fetches Account Info from the game)
function isGlobalSyncDue(maxAge) {
    const currentTime = getIGCurrentTS();
    return getConfig('teamKey') != ''
        && currentTime > getConfig('lastGlobalSync') + maxAge
        && currentTime > getConfig('lastGlobalSyncAttempt') + ptreGlobalSyncRetryDelay;
}

// Sync all data with PTRE, both ways (phalanx, targets, Team data)
async function globalPTRESync(mode = "auto") {
    const startMiliTS = Date.now();
    const currentTime = getIGCurrentTS();

    if (getConfig('teamKey') == '') {
        if (mode == 'manual') {
            displayPTREPopUpMessage(ptreMissingTKMessage, 'error');
        }
        return;
    }
    if (currentTime < getConfig('lastGlobalSyncAttempt') + ptreMinSyncCooldown) {
        consoleDebug("[SYNC] Global sync skipped (" + ptreMinSyncCooldown + "-sec cooldown)");
        if (mode == 'manual') {
            displayPTREPopUpMessage(t('core.sync.skipped', {seconds: ptreMinSyncCooldown}), 'warning');
        }
        return;
    }
    setConfig('lastGlobalSyncAttempt', currentTime);

    // Phalanx result is only displayed if it failed (the sync toast displays the global result)
    const phalanxResult = await updateDataFromEmpireMoonPage();
    if (mode == 'manual' && !phalanxResult.ok) {
        displayPTREPopUpMessage(phalanxResult.message, phalanxResult.type);
    }

    const reponseDecode = await syncWithPTRE({push: ['phalanx', 'targets'], pull: ptreSyncPullTeamData.concat(['targets']), mode: mode});
    const success = (reponseDecode && reponseDecode.code == 1);
    if (success) {
        setConfig('lastGlobalSync', currentTime);
        updateHtmlById("ptreLastGlobalSyncField", getLastUpdateLabel(currentTime));
    }
    var tempDuration = Date.now() - startMiliTS;
    addToLogs("[SYNC] Global Sync " + (success ? "done" : "failed") + " (Mode: " + mode + ". Duration: " + round(tempDuration) + " ms)");
}

// ****************************************
// MINI FUNCTIONS
// ****************************************

// Check TeamKey format
function isValidTeamKey(tk) {
    return tk.replace(/-/g, "").length == 18 && tk.substr(0, 2) == "TM";
}

// Detects if AGR is enabled
function isAGREnabled() {
    if (document.getElementById('ago_panel_Player')) {
        return true;
    }
    return false;
}

function isOGLEnabled() {
    if (document.querySelector('body.oglight')) {
        return true;
    }
    return false;
}

function isOGIEnabled() {
    // data-ogi-callback-event-token is set on <html> as soon as OGI starts (.ogl-harvestOptions comes much later)
    if (document.documentElement.dataset.ogiCallbackEventToken || document.getElementsByClassName('ogl-harvestOptions').length != 0) {
        return true;
    }
    return false;
}

function getDetectedTools() {
    const detectedTools = [];
    if (isAGREnabled()) {
        detectedTools.push("AGR");
    }
    if (isOGLEnabled()) {
        detectedTools.push("OGL");
    }
    if (isOGIEnabled()) {
        detectedTools.push("OGI");
    }
    return detectedTools;
}

// Detects if OGL is enabled
function isOGLorOGIEnabled() {
    if (isOGLEnabled() || isOGIEnabled()) {
        return true;
    }
    return false;
}

// Convert planets activities to OGL - PTRE format
function convertActivityToOGLFormat(showActivity, idleTime) {
    if (showActivity == '15') {
        return '*';
    } else if (showActivity == '60') {
        return idleTime;
    } else if (!showActivity) {
        return '60';
    }
    return '60';
}

function buildPTRELinkToPlayer(playerID) {
    return 'https://ptre.chez.gg/?country=' + country + '&univers=' + universe + '&player_id=' + playerID;
}

function buildPTRELinkToAdvancedActivityTable(playerID) {
    return 'https://ptre.chez.gg/advanced_activity_table.php?country=' + country + '&univers=' + universe + '&player_id=' + playerID;
}

function buildLinkToGalaxy(galaxy, system, position) {
    return '<a href="https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=galaxy&galaxy='+galaxy+'&system='+system+'&position='+position+'">['+galaxy+':'+system+':'+position+']</a>';
}

function buildLinkToMoonBuilding(moonID) {
    return '<a href="https://s'+universe+'-'+country+'.ogame.gameforge.com/game/index.php?page=ingame&component=facilities&cp='+moonID+'">' + t('tools.link.otherMoonFacilities') + '</a>';
}

function consoleDebug(message) {
    if (ptreEnableConsoleDebugValue === true) {
        console.log('[EasyPTRE] ' + message);
    }
}

function round(x, y) {
    return Number.parseFloat(x).toFixed(y);
}

function setNumber(x) {
    return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Elapsed time label (IG or Unix: both timestamps of the same type), colored by age
function getElapsedTimeLabel(currentTS, ts) {
    const nbMin = (currentTS - ts) / 60;
    if (nbMin <= 1) {
        return '<span class="ptreSuccess">' + t('tools.time.now') + '</span>';
    } else if (nbMin < 60) {
        const minutes = Number(round(nbMin, 0));
        return '<span class="ptreSuccess">' + t('tools.time.minAgo', {count: minutes}) + '</span>';
    } else if (nbMin < 24*60) {
        const hours = Number(round((currentTS - ts) / 3600, 0));
        return '<span class="ptreWarning">' + t('tools.time.hoursAgo', {count: hours}) + '</span>';
    }
    const days = Number(round(nbMin/(24*60), 1));
    return '<span class="ptreError">' + t('tools.time.daysAgo', {days: days.toLocaleString(ptreLang)}) + '</span>';
}

function getLastUpdateLabel(ts) {
    const currentTime = getIGCurrentTS();

    if (ts == 0) {
        return '<span class="ptreError">' + t('common.never') + '</span>';
    } else if (currentTime >= ts) {
        return getElapsedTimeLabel(currentTime, ts);
    }
    return t('tools.time.inSec', {count: ts - currentTime});
}

function getUnixTSLabel(ts) {
    const currentUnixTS = getCurrentUnixTS();

    if (ts == 0) {
        return '<span class="ptreError">???</span>';
    } else if (currentUnixTS >= ts) {
        return getElapsedTimeLabel(currentUnixTS, ts);
    }
    return t('tools.time.inSec', {count: ts - currentUnixTS});
}

// Decode a base64 string containing UTF-8 bytes (atob alone breaks non-ASCII chars)
function decodeBase64UTF8(base64) {
    return new TextDecoder().decode(Uint8Array.from(atob(base64), c => c.charCodeAt(0)));
}

// Returns true if version "candidate" is strictly newer than "current" (format: X.Y.Z)
function isNewerVersion(candidate, current) {
    const a = String(candidate).split('.').map(n => parseInt(n, 10) || 0);
    const b = String(current).split('.').map(n => parseInt(n, 10) || 0);
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        const diff = (a[i] || 0) - (b[i] || 0);
        if (diff !== 0) {
            return diff > 0;
        }
    }
    return false;
}

function updateHtmlById(id, html) {
    const element = document.getElementById(id);
    if (element) {
        element.innerHTML = html;
    }
}

// Calling serverTime.getTime() multtiple times is buggy.
// We call it one time at script start
// Then we manage current time via client time increase
function getIGCurrentTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return Math.floor((ptrePageLoadServerMiliTS + elapsed) / 1000);
}

function getIGCurrentMiliTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return ptrePageLoadServerMiliTS + elapsed;
}

function generateEPID() {
    const chars = '0123456789abcdefghijklmnopqrstuv';
    let id = '';
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
        crypto.getRandomValues(new Uint8Array(26)).forEach(b => { id += chars[b & 31]; });
    } else {
        for (let i = 0; i < 26; i++) {
            id += chars[Math.floor(Math.random() * 32)];
        }
    }
    return 'ep-' + id;
}

function getCurrentUnixTS() {
    const elapsed = Date.now() - ptrePageLoadClientMiliTS;
    return Math.floor(ptrePageLoadUnixTS + elapsed / 1000);
}

function convertUnixTSToIGTS(unixTS) {
    return unixTS - ptreTimezoneDiffSec;
}

function convertIGTSToUnixTS(igTS) {
    return igTS + ptreTimezoneDiffSec;
}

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
        + '<div class="ptreToastBody"><span class="ptreNotificationTitle">' + t('notif.toast.title') + ' </span>' + message + '</div>'
        + '<span class="ptreToastClose" title="' + t('notif.toast.close') + '">&#10005;</span>';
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
        document.getElementById("fleetstatusrow").innerHTML = '<div class="success">' + t('notif.galaxy.message', {message: message}) + '</div>';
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
        return t('notif.error.invalidTeamKey');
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
        ? t('notif.menu.errorTooltip', {error: escapeHTML(error)})
        : (state == 'update' ? t('notif.menu.updateTooltip', {version: escapeHTML(GM_getValue(ptreLastAvailableVersion, ''))}) : '');
    tab.dataset.state = state;
    const menuName = document.getElementById('ptreMenuName');
    menuName.textContent = (state == 'error') ? t('notif.menu.error') : (state == 'update' ? t('notif.menu.update') : ptreToolName);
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

// ****************************************
// MAINTENANCE
// ****************************************

// ----------------------------------------
// Per-universe configuration (see ptreConfigSchema in 01-init.js)
// ----------------------------------------

function getConfigField(name) {
    const field = ptreConfigFields[name];
    if (!field) {
        throw new Error('[EasyPTRE] Unknown config field: ' + name);
    }
    return field;
}

// Returns the value converted to the field type (numbers are clamped), or undefined if it is not valid
// Also converts values stored before Config v2 (booleans were stored as 'true' / 'false' strings)
function sanitizeConfigValue(field, value) {
    if (value === undefined || value === null) {
        return undefined;
    }
    if (field.type === 'bool') {
        if (typeof value === 'boolean') {
            return value;
        }
        if (value === 'true' || value === 'false') {
            return value === 'true';
        }
        return undefined;
    }
    if (field.type === 'number') {
        if (typeof value !== 'number' && (typeof value !== 'string' || value.trim() === '')) {
            return undefined;
        }
        let num = Number(value);
        if (!Number.isFinite(num)) {
            return undefined;
        }
        if (field.min !== undefined) {
            num = Math.max(field.min, num);
        }
        if (field.max !== undefined) {
            num = Math.min(field.max, num);
        }
        return num;
    }
    if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
    }
    return undefined;
}

// Keeps only known fields with a valid value
function sanitizeConfig(config) {
    const out = {};
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
        return out;
    }
    ptreConfigSchema.forEach(function(field) {
        if (Object.prototype.hasOwnProperty.call(config, field.name)) {
            const value = sanitizeConfigValue(field, config[field.name]);
            if (value !== undefined) {
                out[field.name] = value;
            }
        }
    });
    return out;
}

function readStoredConfig(configKey = ptreConfig) {
    const config = GM_getValue(configKey, {});
    return (config && typeof config === 'object' && !Array.isArray(config)) ? config : {};
}

// Current universe value, or the field default value if it is not stored
function getConfig(name) {
    const field = getConfigField(name);
    const config = readStoredConfig();
    return Object.prototype.hasOwnProperty.call(config, name) ? config[name] : field.default;
}

function setConfig(name, value) {
    setConfigs({[name]: value});
}

// Writes several values in a single storage write (nothing is written if no value changed)
// Stored config is read just before writing, to keep values written by other tabs
// Fields removed from ptreConfigSchema are deleted at the same time
function setConfigs(values) {
    const config = readStoredConfig();
    const teamKeyBefore = config.teamKey;
    let changed = false;
    Object.keys(config).forEach(function(name) {
        if (!ptreConfigFields[name]) {
            delete config[name];
            changed = true;
        }
    });
    Object.keys(values).forEach(function(name) {
        const value = sanitizeConfigValue(getConfigField(name), values[name]);
        if (value === undefined) {
            console.log('[EasyPTRE] [CONFIG] Invalid value ignored for ' + name + ': ' + values[name]);
            return;
        }
        if (config[name] !== value) {
            config[name] = value;
            changed = true;
        }
    });
    // Error sent by PTRE may come from the previous Team Key
    const teamKeyChanged = (config.teamKey !== teamKeyBefore);
    if (teamKeyChanged && config.lastError) {
        config.lastError = '';
        changed = true;
    }
    if (changed) {
        GM_setValue(ptreConfig, config);
    }
    // Orion cache depends on the Team Key (team galaxy data), anomalies already sent too
    if (teamKeyChanged) {
        GM_deleteValue(ptreOrionCache);
        GM_deleteValue(ptreAnomaliesSeen);
    }
}

// ----------------------------------------
// Per-universe account data (see ptreAccountDataDefaults in 01-init.js)
// ----------------------------------------

function getAccountData(name) {
    const data = GM_getValue(ptreAccountData, {});
    return name in data ? data[name] : ptreAccountDataDefaults[name];
}

// Stored data is read just before writing, to keep values written by other tabs
function setAccountData(values) {
    GM_setValue(ptreAccountData, Object.assign(GM_getValue(ptreAccountData, {}), values));
}

// Keys used before Config v2 (and keys of removed features) that exist for a universe
function getLegacyConfigKeys(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    return ptreConfigSchema.map(field => field.legacy).filter(Boolean).concat(ptreObsoletePerUniKeySuffixes)
        .map(suffix => prefix + suffix)
        .filter(key => existingKeys.has(key));
}

// Builds a Config v2 object from the keys used before Config v2 (nothing is written)
function readLegacyConfig(prefix, allKeys) {
    const existingKeys = new Set(allKeys);
    const config = {};
    ptreConfigSchema.forEach(function(field) {
        // Field added after Config v2: nothing to migrate
        if (!field.legacy) {
            return;
        }
        const key = prefix + field.legacy;
        if (existingKeys.has(key)) {
            const value = sanitizeConfigValue(field, GM_getValue(key));
            if (value !== undefined) {
                config[field.name] = value;
            }
        }
    });
    return config;
}

// Config of any universe (prefix: "ptre-<country>-<universe>-"), even if it is not migrated yet
function getUniverseConfig(prefix, allKeys) {
    const storedConfig = sanitizeConfig(readStoredConfig(prefix + ptreConfigKeySuffix));
    if (Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 0)) >= ptreConfigVersionCurrent) {
        return storedConfig;
    }
    return Object.assign(readLegacyConfig(prefix, allKeys), storedConfig);
}

// Team Key of any universe, even if it is not migrated yet
function getUniverseTeamKey(prefix, allKeys) {
    return getUniverseConfig(prefix, allKeys).teamKey || '';
}

// Migrates the current universe config (one key per value) to a single Config object
// Runs once per universe (ConfigVersion), each universe is migrated when it is played
function migrateConfigToV2() {
    if (!/^[a-z]+$/.test(country) || !(Number(universe) > 0)) {
        return;
    }
    if (Number(GM_getValue(ptreConfigVersion, 0)) >= ptreConfigVersionCurrent) {
        return;
    }
    const allKeys = GM_listValues();
    const legacyKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, allKeys);
    // Config may already exist (written by another tab): its values are kept
    const config = Object.assign(readLegacyConfig(ptrePerUniKeysPrefix, allKeys), sanitizeConfig(readStoredConfig()));
    GM_setValue(ptreConfig, config);
    GM_setValue(ptreConfigVersion, ptreConfigVersionCurrent);
    legacyKeys.forEach(key => GM_deleteValue(key));
    ptreObsoleteGlobalKeys.forEach(key => GM_deleteValue(key));
    if (legacyKeys.length > 0) {
        const message = '[CONFIG] Migrated ' + legacyKeys.length + ' keys to Config v' + ptreConfigVersionCurrent;
        if (modeEasyPTRE == "ingame") {
            addToLogs(message);
        } else {
            console.log('[EasyPTRE] ' + message);
        }
    }
}

// Removes every field of a universe Config, except the Team Key
// Returns true if the Config was changed
function stripConfigToTeamKey(configKey) {
    const config = readStoredConfig(configKey);
    if (Object.keys(config).every(name => name === 'teamKey')) {
        return false;
    }
    if (config.teamKey) {
        GM_setValue(configKey, {teamKey: config.teamKey});
    } else {
        GM_deleteValue(configKey);
    }
    return true;
}

// ----------------------------------------
// Configuration backup (export / import)
// ----------------------------------------

// uniKeys: array of "<country>-<universe>"
function buildConfigExport(uniKeys) {
    const allKeys = GM_listValues();
    const universes = {};
    uniKeys.forEach(function(uniKey) {
        universes[uniKey] = {configVersion: ptreConfigVersionCurrent, config: getUniverseConfig('ptre-' + uniKey + '-', allKeys)};
    });
    const exportData = {tool: ptreToolName, type: 'config', version: GM_info.script.version, exportDate: new Date().toISOString(), global: {}, universes: universes};
    const panelPosition = GM_getValue(ptreMainPanelPosition, null);
    if (panelPosition) {
        exportData.global.mainPanelPosition = panelPosition;
    }
    return exportData;
}

function downloadJSONFile(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportConfig(uniKeys, fileLabel) {
    downloadJSONFile('easyptre-config-' + fileLabel + '-' + new Date().toISOString().slice(0, 10) + '.json', buildConfigExport(uniKeys));
    addToLogs('[CONFIG] Exported config (' + uniKeys.join(', ') + ')');
}

// Parses an export file content: returns {version, exportDate, universes: {uniKey: config}, global}
// Throws an Error with a user message if the file is not valid
function parseConfigImport(text) {
    let data;
    try {
        data = JSON.parse(text);
    } catch (e) {
        throw new Error(t('maint.import.notJson'));
    }
    if (!data || data.tool !== ptreToolName || data.type !== 'config' || !data.universes || typeof data.universes !== 'object') {
        throw new Error(t('maint.import.notConfigExport'));
    }
    const universes = {};
    Object.keys(data.universes).forEach(function(uniKey) {
        const entry = data.universes[uniKey];
        if (/^[a-z]+-\d+$/.test(uniKey) && entry && typeof entry === 'object') {
            universes[uniKey] = sanitizeConfig(entry.config);
        }
    });
    if (Object.keys(universes).length === 0) {
        throw new Error(t('maint.import.noUniverse'));
    }
    const global = {};
    const panelPosition = data.global ? data.global.mainPanelPosition : null;
    if (panelPosition && Number.isFinite(panelPosition.left) && Number.isFinite(panelPosition.top)) {
        global.mainPanelPosition = {left: panelPosition.left, top: panelPosition.top};
    }
    return {version: String(data.version || '?'), exportDate: String(data.exportDate || '?'), universes: universes, global: global};
}

// Replaces a universe Config (fields missing from the imported config get their default value)
function importUniverseConfig(uniKey, config) {
    const prefix = 'ptre-' + uniKey + '-';
    GM_setValue(prefix + ptreConfigKeySuffix, sanitizeConfig(config));
    GM_setValue(prefix + ptreConfigVersionKeySuffix, ptreConfigVersionCurrent);
    // Team Key may have changed
    GM_deleteValue(prefix + ptreOrionCacheKeySuffix);
    GM_deleteValue(prefix + ptreAnomaliesSeenKeySuffix);
    // Universe not migrated yet: its old keys would never be migrated
    getLegacyConfigKeys(prefix, GM_listValues()).forEach(key => GM_deleteValue(key));
    if (prefix === ptrePerUniKeysPrefix) {
        ptreEnableConsoleDebugValue = getConfig('enableConsoleDebug');
    }
}

function addToLogs(message) {
    const currentUnixTS = getCurrentUnixTS();
    console.log('[EasyPTRE] ' + message);
    var logsJSON = GM_getValue(ptreLogsList, '');
    var logsList = [];
    if (logsJSON != '') {
        logsList = JSON.parse(logsJSON);
    }
    var newLog = {ts: currentUnixTS, uni: country + "-" + universe, log: message};
    logsList.push(newLog);
    // Keep only the most recent logs
    if (logsList.length > ptreLogsMaxEntries) {
        logsList.splice(0, logsList.length - ptreLogsMaxEntries);
    }

    logsJSON = JSON.stringify(logsList);
    GM_setValue(ptreLogsList, logsJSON);
}

// Clean universe logs
function cleanCurrentUniverseLogs() {
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var logsList = JSON.parse(logsJSON);
        logsList = logsList.filter(function(item) { return item.uni !== country + "-" + universe; });
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
        addToLogs('[PURGE] Cleaned logs for ' + country + '-' + universe);
    }
}

// Exports the logs of every universes, with each universe GC state (no config value, no Team Key)
function exportLogs() {
    const logsJSON = GM_getValue(ptreLogsList, '');
    const logsList = logsJSON != '' ? JSON.parse(logsJSON) : [];
    logsList.sort((a, b) => b.ts - a.ts);
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+-\d+)-(.+)$/);
        if (match) {
            if (!universes[match[1]]) {
                const prefix = 'ptre-' + match[1] + '-';
                universes[match[1]] = {
                    keys: 0,
                    lastGarbageCollection: Number(GM_getValue(prefix + ptreLastGarbageCollectionKeySuffix, 0)),
                    inactivitySince: Number(GM_getValue(prefix + ptreInactivitySinceKeySuffix, 0)),
                    configVersion: Number(GM_getValue(prefix + ptreConfigVersionKeySuffix, 1)),
                };
            }
            universes[match[1]].keys++;
        }
    });
    const exportData = {tool: ptreToolName, type: 'logs', version: GM_info.script.version, exportDate: new Date().toISOString(),
        currentUniverse: country + '-' + universe, currentUnixTS: getCurrentUnixTS(), universes: universes, logs: logsList};
    downloadJSONFile('easyptre-logs-' + new Date().toISOString().slice(0, 10) + '.json', exportData);
}

// Garbage collection function
// Runs at most once a day per played universe (see ptreGarbageCollectionTimeout)
// In order to avoid storage being too large for nothing
function runGarbageCollection() {
    console.log("[EasyPTRE] [GC] Running Garbage Collector...");
    // GC reads galaxy storage: write pending changes first
    flushGalaxyStorage();
    const currentTime = getIGCurrentTS();
    const currentUnixTS = getCurrentUnixTS();

    // ----------------------------------------
    // Logs (all universes): remove logs older than retention
    // ----------------------------------------
    var logsJSON = GM_getValue(ptreLogsList, '');
    if (logsJSON != '') {
        var minTs = currentUnixTS - ptreLogsRetentionDuration;
        var logsList = [];
        logsList = JSON.parse(logsJSON);
        logsList.splice(0, logsList.length, ...logsList.filter(item => item.ts >= minTs));
        logsJSON = JSON.stringify(logsList);
        GM_setValue(ptreLogsList, logsJSON);
    }

    // ----------------------------------------
    // Config (current universe): old keys written after the Config v2 migration
    // (by a tab still running an older EasyPTRE version) are useless
    // ----------------------------------------
    const leftoverConfigKeys = getLegacyConfigKeys(ptrePerUniKeysPrefix, GM_listValues());
    if (leftoverConfigKeys.length > 0) {
        leftoverConfigKeys.forEach(key => GM_deleteValue(key));
        addToLogs("[GC] Removed " + leftoverConfigKeys.length + " old config keys");
    }

    // ----------------------------------------
    // Galaxy storage (current universe): delete positions older than retention
    // Will make more requests to PTRE when going to newly empty systems, but it's fine
    // ----------------------------------------
    const limitTS = currentTime - ptreGalaxyStorageRetention*24*60*60;
    var removedCount = 0;
    for(var gala = 1; gala <= 15 ; gala++) {
        const galaxyData = GM_getValue(ptreGalaxyData+gala, '');
        if (galaxyData != '') {
            for (const systemKey of Object.keys(galaxyData)) {
                const system = galaxyData[systemKey];
                for (const posKey of Object.keys(system)) {
                    const pos = system[posKey];
                    if (pos.ts < limitTS) {
                        delete system[posKey];
                        removedCount++;
                    }
                }
                if (Object.keys(system).length === 0) {
                    delete galaxyData[systemKey];
                }
            }
            GM_setValue(ptreGalaxyData+gala, galaxyData);
            ptreGalaxyCache[gala] = galaxyData; // Keep in-memory cache in sync after GC
        }
    }
    if (removedCount > 0) {
        addToLogs("[GC] Cleaned " + removedCount + " old positions");
    }

    // ----------------------------------------
    // Other universes: EasyPTRE never runs on a universe that is not played anymore, so it is cleaned from here
    // Reference date = its LastGarbageCollection (real activity), or else its InactivitySince (activity unknown)
    // - no reference date: InactivitySince is created now, nothing is deleted
    // - inactive >= ptreGalaxyStorageRetention days: galaxy data is deleted (all positions are expired anyway)
    // - inactive >= ptreInactiveUniverseFullPurgeDays days: every key is deleted, except the Team Key and both dates
    //   (Team Key is in Config, or in the old TK key if the universe is not migrated yet)
    // Only Unix TS are compared here (IG TS of another universe are not usable)
    // ----------------------------------------
    const universes = {};
    GM_listValues().forEach(function(key) {
        const match = key.match(/^ptre-([a-z]+)-(\d+)-(.+)$/);
        if (!match || (match[1] === country && match[2] === String(universe))) {
            return;
        }
        const uniKey = match[1] + '-' + match[2];
        if (!universes[uniKey]) {
            universes[uniKey] = {prefix: 'ptre-' + uniKey + '-', keys: []};
        }
        universes[uniKey].keys.push(key);
    });
    Object.keys(universes).forEach(function(uniKey) {
        const uni = universes[uniKey];
        const lastGCKey = uni.prefix + ptreLastGarbageCollectionKeySuffix;
        const inactivitySinceKey = uni.prefix + ptreInactivitySinceKeySuffix;
        const referenceTS = Number(GM_getValue(lastGCKey, 0)) || Number(GM_getValue(inactivitySinceKey, 0));
        if (referenceTS <= 0) {
            GM_setValue(inactivitySinceKey, currentUnixTS);
            consoleDebug('[GC] ' + uniKey + ': activity unknown, tracked from now');
            return;
        }
        const inactiveDays = Math.floor((currentUnixTS - referenceTS) / (24*60*60));
        let keysToDelete = [];
        let label = '';
        let configStripped = false;
        if (inactiveDays >= ptreInactiveUniverseFullPurgeDays) {
            const keptKeys = [uni.prefix + 'TK', lastGCKey, inactivitySinceKey, uni.prefix + ptreConfigKeySuffix, uni.prefix + ptreConfigVersionKeySuffix];
            keysToDelete = uni.keys.filter(k => !keptKeys.includes(k));
            configStripped = stripConfigToTeamKey(uni.prefix + ptreConfigKeySuffix);
            label = 'keys (all except TK)';
        } else if (inactiveDays >= ptreGalaxyStorageRetention) {
            keysToDelete = uni.keys.filter(k => k.startsWith(uni.prefix + 'GalaxyDataG'));
            label = 'galaxy keys';
        }
        if (keysToDelete.length > 0 || configStripped) {
            keysToDelete.forEach(k => GM_deleteValue(k));
            addToLogs('[GC] ' + uniKey + ' inactive for ' + inactiveDays + ' days: removed ' + keysToDelete.length + ' ' + label + (configStripped ? ', config reset' : ''));
        }
    });

    // ----------------------------------------
    // Orion cache of the current universe: removed when every entry is expired
    // ----------------------------------------
    if (GM_getValue(ptreOrionCache, null) !== null && Object.keys(readOrionCache()).length === 0) {
        GM_deleteValue(ptreOrionCache);
        consoleDebug("[GC] Orion cache expired: removed");
    }
    if (modeEasyPTRE == "ingame" && GM_getValue(ptreAnomaliesSeen, null) !== null && Object.keys(readAnomaliesSeen(getIGCurrentTS())).length === 0) {
        GM_deleteValue(ptreAnomaliesSeen);
        consoleDebug("[GC] Anomalies seen cache expired: removed");
    }

    // ----------------------------------------
    // Current universe activity: real activity date is now known
    // ----------------------------------------
    GM_deleteValue(ptreInactivitySince);
    GM_setValue(ptreLastGarbageCollection, currentUnixTS);
}

function validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys) {
    ptreCurrentView = () => validatePurgeTamperMonkeyKeys(targetCountry, targetUniverse, keys);
    setupMainBox(t('tmkeys.purge.title', {universe: targetCountry + '-' + targetUniverse}), 'TMKeys');
    const prefix = 'ptre-' + targetCountry + '-' + targetUniverse + '-';
    const tkKey = prefix + 'TK'; // Universe not migrated to Config v2 yet
    const configKey = prefix + ptreConfigKeySuffix;
    // Team Key stored in Config: the Config is reset, only the Team Key is kept
    const keepConfigTK = keys.includes(configKey) && (readStoredConfig(configKey).teamKey || '') !== '';
    const isTKPreserved = function() {
        return !document.getElementById('purgeUniKeysWithTK').checked;
    };
    // By default the Team Key is preserved, the checkbox allows to delete everything
    const getKeysToDelete = function() {
        if (!isTKPreserved()) {
            return keys.slice();
        }
        return keys.filter(function(k) { return k !== tkKey && !(keepConfigTK && k === configKey); });
    };

    var content = ptreMessageBlock('error', '<span id="purgeUniKeysSummary"></span>');
    content += '<label><input type="checkbox" id="purgeUniKeysWithTK"> ' + t('tmkeys.purge.withTK') + '</label><br><br>';
    content += '<div class="ptreSectionActions">' + ptreButton('confirmPurgeUniKeys', t('tmkeys.purge.confirm')) + ptreButton('cancelPurgeUniKeys', t('tmkeys.btn.cancel')) + '</div>';
    content += ptreSection(t('tmkeys.purge.keysTitle'), '<ul id="purgeUniKeysList" class="ptreList"></ul>');

    document.getElementById('ptreMainContent').innerHTML = content;

    const refreshPurgeDetails = function() {
        const keysToDelete = getKeysToDelete();
        var summary = t('tmkeys.purge.summary', {count: keysToDelete.length, universe: targetCountry + '-' + targetUniverse});
        summary += isTKPreserved() ? t('tmkeys.purge.tkKept') : t('tmkeys.purge.tkDeleted');
        document.getElementById('purgeUniKeysSummary').textContent = summary;
        var listHtml = keysToDelete.map(k => '<li>' + escapeHTML(k) + '</li>').join('');
        if (isTKPreserved() && keepConfigTK) {
            listHtml += '<li>' + escapeHTML(configKey) + t('tmkeys.purge.configReset') + '</li>';
        }
        document.getElementById('purgeUniKeysList').innerHTML = listHtml;
    };
    refreshPurgeDetails();
    document.getElementById('purgeUniKeysWithTK').addEventListener('change', refreshPurgeDetails);

    document.getElementById('confirmPurgeUniKeys').addEventListener('click', function() {
        const keysToDelete = getKeysToDelete();
        const isCurrentUniverse = (targetCountry === country && targetUniverse === universe);
        if (isCurrentUniverse) {
            // Write pending changes first, so nothing is written after the purge
            flushGalaxyStorage();
        }
        keysToDelete.forEach(function(k) {
            GM_deleteValue(k);
        });
        if (isTKPreserved() && keepConfigTK) {
            stripConfigToTeamKey(configKey);
        }
        if (isCurrentUniverse) {
            ptreGalaxyCache = {}; // Clear in-memory cache after purge
        }
        // Purge logs for this universe
        var logsJSON = GM_getValue(ptreLogsList, '');
        if (logsJSON != '') {
            var logsList = JSON.parse(logsJSON);
            var targetUni = targetCountry + '-' + targetUniverse;
            logsList = logsList.filter(function(item) { return item.uni !== targetUni; });
            GM_setValue(ptreLogsList, JSON.stringify(logsList));
        }
        addToLogs('[PURGE] Purged ' + keysToDelete.length + ' keys for ' + targetCountry + '-' + targetUniverse);
        displayTamperMonkeyKeys();
    });

    document.getElementById('cancelPurgeUniKeys').addEventListener('click', function() {
        displayTamperMonkeyKeys();
    });
}

// ****************************************
// HTTP CLIENT (calls to PTRE)
// ****************************************

/*
    Single entry point for every call to PTRE backend.
    Uses GM_xmlhttpRequest (runs in extension context: no CORS, not visible to OGame page scripts).
    Calls to OGame itself (same origin) must keep using fetch().

    url: one of the urlPTRE* endpoints (may already contain query params)
    options:
        method: 'POST' (default) or 'GET'
        params: object of query params to add (values are URL-encoded)
        body:   string (sent as-is) or object (sent as JSON)
        form:   object sent as application/x-www-form-urlencoded (for endpoints reading $_POST)
        timeout: ms (default: ptreHttpTimeoutMiliSec)

    Returns a Promise resolved with the decoded JSON response.
    Rejected with an Error on network error, timeout, HTTP error or invalid JSON.
*/
function ptreRequest(url, options = {}) {
    const method = options.method || 'POST';
    const fullUrl = new URL(url);
    Object.entries(options.params || {}).forEach(([key, value]) => {
        fullUrl.searchParams.set(key, value);
    });

    const headers = {};
    let data;
    if (options.form) {
        headers['Content-Type'] = 'application/x-www-form-urlencoded; charset=UTF-8';
        data = new URLSearchParams(options.form).toString();
    } else if (options.body !== undefined && options.body !== null) {
        if (typeof options.body === 'string') {
            headers['Content-Type'] = 'text/plain; charset=UTF-8';
            data = options.body;
        } else {
            headers['Content-Type'] = 'application/json; charset=UTF-8';
            data = JSON.stringify(options.body);
        }
    }

    const endpoint = fullUrl.pathname.split('/').pop();
    const startMiliTS = performance.now();

    return new Promise(function(resolve, reject) {
        // reason: English (logs), playerMessage: translated text displayed by getPTRERequestErrorLabel (reason if not given)
        const fail = function(reason, playerMessage) {
            const duration = Math.round(performance.now() - startMiliTS);
            consoleDebug('[HTTP] ' + method + ' ' + endpoint + ' failed after ' + duration + ' ms: ' + reason);
            addToLogs('[HTTP] ' + endpoint + ': ' + reason);
            const error = new Error(reason);
            if (playerMessage) {
                error.playerMessage = playerMessage;
            }
            reject(error);
        };

        GM_xmlhttpRequest({
            method: method,
            url: fullUrl.toString(),
            headers: headers,
            data: data,
            timeout: options.timeout || ptreHttpTimeoutMiliSec,
            nocache: true,
            anonymous: true,
            onload: function(response) {
                const duration = Math.round(performance.now() - startMiliTS);
                if (response.status < 200 || response.status >= 300) {
                    fail('HTTP ' + response.status + (response.statusText ? ' (' + response.statusText + ')' : ''));
                    return;
                }
                let json;
                try {
                    json = JSON.parse(response.responseText);
                } catch (e) {
                    consoleDebug('[HTTP] ' + endpoint + ' invalid JSON sample: ' + response.responseText.slice(0, 300));
                    fail('Invalid JSON response (HTTP ' + response.status + ')', t('http.error.invalidResponse', {status: response.status}));
                    return;
                }
                consoleDebug('[HTTP] ' + method + ' ' + endpoint + ' -> ' + response.status + ' in ' + duration + ' ms');
                handlePTREAlert(json);
                resolve(json);
            },
            onerror: function() {
                fail('Unable to reach PTRE', t('http.error.unreachable'));
            },
            ontimeout: function() {
                fail('Timeout', t('http.error.timeout'));
            }
        });
    });
}

// HTML label to display when a PTRE request failed
function getPTRERequestErrorLabel(error) {
    return '<span class="ptreError">' + t('http.error.requestFailed', {reason: error.playerMessage || error.message}) + '</span>';
}
// ****************************************
// UI HELPERS
// Small HTML builders for EasyPTRE views (styles in 02-styles.js)
// Every content given to these helpers is HTML: escape untrusted text before
// ****************************************

// Cell: HTML string or {html, align: 'left'|'center'|'right', colspan, id, className}
function ptreCell(cell, tag = 'td') {
    if (cell === null || typeof cell !== 'object') {
        cell = {html: cell};
    }
    const classes = [];
    if (cell.align) {
        classes.push('ptreAlign-' + cell.align);
    }
    if (cell.className) {
        classes.push(cell.className);
    }
    let attrs = '';
    if (classes.length > 0) {
        attrs += ' class="' + classes.join(' ') + '"';
    }
    if (cell.colspan) {
        attrs += ' colspan="' + cell.colspan + '"';
    }
    if (cell.id) {
        attrs += ' id="' + cell.id + '"';
    }
    return '<' + tag + attrs + '>' + (cell.html === undefined || cell.html === null ? '' : cell.html) + '</' + tag + '>';
}

/*
    Data table with zebra rows
    rows: array of rows, a row is an array of cells or {cells: [...], id, className}
    options: {header: [cells], id, className, empty: HTML displayed when there is no row}
*/
function ptreTable(rows, options = {}) {
    let html = '<table' + (options.id ? ' id="' + options.id + '"' : '') + ' class="ptreTable' + (options.className ? ' ' + options.className : '') + '">';
    if (options.header) {
        html += '<thead><tr>' + options.header.map(c => ptreCell(c, 'th')).join('') + '</tr></thead>';
    }
    html += '<tbody>';
    if (rows.length === 0 && options.empty) {
        const colspan = options.header ? options.header.length : 1;
        html += '<tr>' + ptreCell({html: options.empty, colspan: colspan, align: 'center'}) + '</tr>';
    }
    rows.forEach(function(row) {
        const cells = Array.isArray(row) ? row : row.cells;
        let attrs = '';
        if (!Array.isArray(row) && row.id) {
            attrs += ' id="' + row.id + '"';
        }
        if (!Array.isArray(row) && row.className) {
            attrs += ' class="' + row.className + '"';
        }
        html += '<tr' + attrs + '>' + cells.map(c => ptreCell(c)).join('') + '</tr>';
    });
    return html + '</tbody></table>';
}

/*
    Label / value table (overview, settings...)
    rows: array of {label, description, value, id} (id is set on the value cell)
*/
function ptreInfoTable(rows) {
    return ptreTable(rows.map(function(row) {
        const label = row.label + (row.description ? '<div class="ptreSmall">' + row.description + '</div>' : '');
        return [label, {html: row.value, align: 'center', id: row.id}];
    }), {className: 'ptreInfoTable'});
}

// Titled block, with optional actions (buttons) on the right of the title
function ptreSection(title, contentHtml, actionsHtml = '') {
    return '<div class="ptreSection"><div class="ptreSectionHeader"><span class="ptreCategoryTitle">' + title + '</span>'
        + (actionsHtml ? '<span class="ptreSectionActions">' + actionsHtml + '</span>' : '') + '</div>'
        + contentHtml + '</div>';
}

// OGame style button (click handler has to be added after rendering)
function ptreButton(id, label, className = '') {
    return '<div id="' + id + '" class="button btn_blue ptreButton' + (className ? ' ' + className : '') + '">' + label + '</div>';
}

function ptreLoading(text = t('common.loading')) {
    return '<div class="ptreLoading"><span class="ptreSpinner"></span>' + text + '</div>';
}

// Message block: type is 'success' | 'error' | 'warning' | 'info'
function ptreMessageBlock(type, html) {
    return '<div class="ptreMessageBlock ptreMessageBlock-' + type + '">' + html + '</div>';
}

// Escapes untrusted text before inserting it in HTML
function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
}

// OGame tooltips of elements added after the page load: class 'tooltip' (or tooltipLeft / Right / Bottom)
// and content (HTML allowed) in the title attribute, then call this once they are in the page
// container: selector of an element containing them (OGLight also handles them through initTooltips)
function initPTRETooltips(container) {
    if (typeof unsafeWindow.initTooltips === 'function' && typeof unsafeWindow.getTooltipSelector === 'function') {
        unsafeWindow.initTooltips(unsafeWindow.getTooltipSelector(container));
    }
}

// Sets the OGame tooltip (HTML) of an element, or removes it (html = '')
// className: 'tooltip' | 'tooltipLeft' | 'tooltipRight' | 'tooltipBottom', container: selector of a parent of the element
function setPTRETooltip(element, html, className, container) {
    if (!element) {
        return;
    }
    if (html == '') {
        element.classList.remove(className);
        element.removeAttribute('title');
        element.removeAttribute('data-tooltip-title');
        return;
    }
    element.classList.add(className);
    // OGame moves the title to data-tooltip-title when the tooltip is initialized
    element.title = html;
    element.setAttribute('data-tooltip-title', html);
    initPTRETooltips(container);
}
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
function sortOrionScannerResults() {
    const holder = document.getElementById('scannerResultHolder');
    if (!holder) {
        return;
    }
    const cards = Array.from(holder.querySelectorAll(':scope > .scannerResultCard'));
    let nextIndex = cards.reduce((max, card) => card.dataset.ptreOrionIndex !== undefined ? Math.max(max, Number(card.dataset.ptreOrionIndex) + 1) : max, 0);
    cards.forEach(card => {
        if (card.dataset.ptreOrionIndex === undefined) {
            card.dataset.ptreOrionIndex = nextIndex++;
        }
    });
    const helper = getConfig('enableOrionHelper');
    const byRatio = helper && getConfig('orionSortMsuLi');
    const byMsu = helper && getConfig('orionSortMsu');
    const deliveryFirst = helper && getConfig('orionDeliveryFirst');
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
// ****************************************
// COMBAT SIMULATOR (page=standalone&component=combatsim, standalone mode: no game time)
// Opened in a new tab by the sim button of an anomaly wave (Orion missions tab):
// the wave is the defender, our fleet is the attacker participant 0
// Nothing is sent and nothing is clicked for the player: Save and Simulate stay the game buttons
// ****************************************

// Ship types that can be kept alone (icon: technology-icon attribute of the game)
const ptreCombatSimShipTypes = [
    {id: 207, icon: 'battleship'},
    {id: 215, icon: 'interceptor'}, // Battlecruiser
    {id: 213, icon: 'destroyer'},
    {id: 218, icon: 'reaper'},
];
// Amounts proposed for each ship type: part of the loaded fleet, or fixed amount (only if available)
const ptreCombatSimAmounts = [
    {label: '100%', ratio: 1},
    {label: '50%', ratio: 0.5},
    {label: '25%', ratio: 0.25},
    {label: '100k', fixed: 100000},
    {label: '50k', fixed: 50000},
    {label: '20k', fixed: 20000},
    {label: '10k', fixed: 10000},
    {label: '5k', fixed: 5000},
];
// Fleet of the last loaded planet, kept in this tab only: {shipId: amount}
let ptreCombatSimFleet = null;
// Our fleet section (attacker participant 0), set when its load button is clicked
let ptreCombatSimFleetContent = null;
// Selected table cell ({shipId, amount}) and box state, kept in this tab only
let ptreCombatSimSelection = null;
let ptreCombatSimBoxMinimized = false;

// Functions given to the page (jQuery handlers): Firefox sandboxes need exportFunction
function ptrePageFunction(fn) {
    return typeof exportFunction === 'function' ? exportFunction(fn, unsafeWindow) : fn;
}

function improvePageCombatSim() {
    if (!getConfig('enableSimulatorHelper')) {
        consoleDebug("[COMBATSIM] Simulator Helper disabled in settings");
        return;
    }
    console.log("[EasyPTRE] [COMBATSIM] Improving Combat Simulator Page");
    if (typeof unsafeWindow.$ !== 'function') {
        consoleDebug("[COMBATSIM] jQuery not found");
        return;
    }
    displayCombatSimBox();

    // The load button only sends a request: its fields are filled when the game receives the response
    let loadingFleetContent = null;
    document.addEventListener('click', function (event) {
        const btn = event.target.closest('.loadPlanetInfo[data-attack-type="1"][data-participant-id="0"]');
        if (btn) {
            loadingFleetContent = btn.closest('fleet-content');
        }
    }, true);
    // jQuery global event: triggered after the game response callback (fields already filled)
    unsafeWindow.$(unsafeWindow.document).on('ajaxSuccess', ptrePageFunction(function (event, xhr, settings) {
        if (!loadingFleetContent || !/[?&]action=loadPlanet(&|$)/.test(settings.url)) {
            return;
        }
        ptreCombatSimFleetContent = loadingFleetContent;
        loadingFleetContent = null;
        ptreCombatSimSelection = null;
        ptreCombatSimFleet = {};
        getCombatSimShipInputs().forEach(input => {
            ptreCombatSimFleet[input.dataset.technologyId] = parseInt(input.value) || 0;
        });
        consoleDebug("[COMBATSIM] Fleet loaded: " + JSON.stringify(ptreCombatSimFleet));
        displayCombatSimBox();
    }));
}

function getCombatSimShipInputs() {
    return ptreCombatSimFleetContent.querySelectorAll('ship-section input[name^="amount["]');
}

// Keeps only one ship type with the given amount, every other ship is set to 0
// change event: the game handles it like a manual input (unsaved warning, flight data)
function keepOnlyCombatSimShip(shipId, amount) {
    getCombatSimShipInputs().forEach(input => {
        const value = String(input.dataset.technologyId === String(shipId) ? amount : 0);
        if (input.value !== value) {
            input.value = value;
            input.dispatchEvent(new Event('change'));
        }
    });
    consoleDebug("[COMBATSIM] Only " + amount + " " + ptreShipNames[shipId] + " kept");
}

// Instructions box (top right corner)
function displayCombatSimBox() {
    let box = document.getElementById('ptreCombatSimBox');
    if (!box) {
        box = document.createElement('div');
        box.id = 'ptreCombatSimBox';
        box.className = 'ptrePopup';
        document.body.appendChild(box);
    }
    box.classList.toggle('ptreMinimized', ptreCombatSimBoxMinimized);
    if (ptreCombatSimBoxMinimized) {
        box.innerHTML = '<img class="ptreButton ptreCombatSimToggle" src="' + imgPTRE + '" width="26" height="26" title="' + t('simulator.box.show') + '">';
        box.querySelector('.ptreCombatSimToggle').addEventListener('click', toggleCombatSimBox);
        return;
    }
    const fleet = ptreCombatSimFleet;
    let loadStep = t('simulator.step.load');
    let shipTable = '';
    if (fleet) {
        const total = Object.values(fleet).reduce((sum, amount) => sum + amount, 0);
        loadStep += ' <span class="ptreSuccess">&#10004; ' + t('simulator.step.loadedShips', {amount: total.toLocaleString()}) + '</span>';
        const types = ptreCombatSimShipTypes.filter(type => fleet[type.id] > 0);
        if (types.length === 0) {
            shipTable = '<div class="ptreWarning">' + t('simulator.noShipType') + '</div>';
        } else {
            // Columns: ship types (icon and available amount), rows: amounts
            shipTable = '<table class="ptreCombatSimTable"><tr><th></th>'
                + types.map(type => '<th title="' + getShipName(type.id) + '"><technology-icon regular ' + type.icon + ' sq28 bordered></technology-icon>'
                    + '<div class="ptreSmall">' + fleet[type.id].toLocaleString() + '</div></th>').join('')
                + '</tr>'
                + ptreCombatSimAmounts.map(row => '<tr><th>' + row.label + '</th>' + types.map(type => {
                    const amount = row.ratio ? Math.floor(fleet[type.id] * row.ratio) : row.fixed;
                    if (amount <= 0 || amount > fleet[type.id]) {
                        return '<td>-</td>';
                    }
                    const selected = ptreCombatSimSelection && ptreCombatSimSelection.shipId == type.id && ptreCombatSimSelection.amount === amount;
                    return '<td><div class="button btn_blue ptreButton ptreCombatSimShip' + (selected ? ' ptreSelected' : '') + '" data-ship-id="' + type.id + '" data-amount="' + amount + '">'
                        + amount.toLocaleString() + '</div></td>';
                }).join('') + '</tr>').join('')
                + '</table>';
        }
    }
    box.innerHTML = '<div class="ptrePopupHeader"><span class="ptrePopupTitle">EasyPTRE Simulator Helper</span>'
        + '<div class="button btn_blue ptreHeaderBtn ptreCombatSimToggle" title="' + t('simulator.box.minimize') + '">&#8211;</div></div>'
        + '<div class="ptrePopupBody"><ol class="ptreList">'
        + '<li>' + loadStep + '</li>'
        + '<li>' + t('simulator.step.select') + shipTable + '</li>'
        + '<li>' + t('simulator.step.save') + '</li>'
        + '<li>' + t('simulator.step.simulate') + '</li>'
        + '</ol></div>';
    box.querySelector('.ptreCombatSimToggle').addEventListener('click', toggleCombatSimBox);
    box.querySelectorAll('.ptreCombatSimShip').forEach(btn => {
        btn.addEventListener('click', () => {
            ptreCombatSimSelection = {shipId: btn.dataset.shipId, amount: Number(btn.dataset.amount)};
            keepOnlyCombatSimShip(ptreCombatSimSelection.shipId, ptreCombatSimSelection.amount);
            box.querySelectorAll('.ptreCombatSimShip.ptreSelected').forEach(selected => selected.classList.remove('ptreSelected'));
            btn.classList.add('ptreSelected');
        });
    });
}

// Minimized box: only the PTRE icon, click to show it again
function toggleCombatSimBox() {
    ptreCombatSimBoxMinimized = !ptreCombatSimBoxMinimized;
    displayCombatSimBox();
}
