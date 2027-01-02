let sec="all",cat="all",topOnly=false;const TOP_IDS={1:1,2:1,3:1,5:1,6:1,7:1,8:1,10:1,11:1,12:1,13:1,14:1,15:1,20:1,21:1,22:1,23:1,24:1,25:1,26:1,27:1,28:1,30:1,31:1,35:1,36:1,37:1,41:1,42:1,43:1,44:1,52:1,62:1,63:1,64:1,65:1,66:1,67:1,78:1,80:1,86:1,87:1,88:1,89:1,90:1,91:1,92:1,93:1,94:1,95:1,97:1,98:1,99:1,100:1,104:1,111:1,121:1,122:1,124:1,125:1,126:1,127:1,128:1,129:1,130:1,145:1,148:1,152:1,157:1,159:1,160:1,163:1,164:1,167:1,169:1,179:1,184:1,187:1,188:1,189:1,190:1,191:1,192:1,196:1,197:1,200:1,201:1,202:1,203:1,204:1,207:1,208:1,211:1,212:1,213:1,214:1,215:1,216:1,217:1,225:1,227:1,232:1,239:1,240:1,245:1,1001:1,1002:1,1003:1,1004:1,1005:1,1006:1,1007:1,1008:1,1009:1,1010:1,1011:1,1012:1,1013:1,1014:1};const pr="ht"+"tps://";
let LANG="ru",staticTexts=[],staticAttrs=[],curGuideId=null;
const LOCS={ru:"ru-RU",en:"en-US"};
function tr(s){if(LANG==="ru")return s;const d=window.I18N_DATA&&window.I18N_DATA[LANG];const v=d?d[s]:undefined;return v!==undefined?v:s;}
function progDesc(x){if(LANG==="ru")return x.short;if(x.enS)return x.enS;const d=window.DESC_I18N&&window.DESC_I18N[LANG];const v=d?d[x.id]:undefined;return v||x.short;}
function progFull(x){if(LANG==="ru")return x.full||x.short;return x.enF||x.enS||x.short;}
function progGuide(x){if(LANG==="ru")return x.guide||"";return x.enG||x.guide||"";}
function loadOnce(src,cb){const L=window.__once=window.__once||{};const o=L[src]=L[src]||{s:0,q:[]};if(o.s===2){cb();return;}o.q.push(cb);if(o.s===1)return;o.s=1;const e=document.createElement("script");e.src=src;e.onload=function(){o.s=2;const q=o.q;o.q=[];q.forEach(f=>{try{f();}catch(x){}});};e.onerror=function(){o.s=0;o.q=[];e.remove();};document.head.appendChild(e);}
function loadFuses(){if(typeof FUSES_SEARCH!=="undefined")return;loadOnce("fuses-index.js",function(){const q=document.getElementById("q");if(q&&q.value.trim())renderCrossResults(q.value);});}
const DETQ={};
function loadDetails(x){if(x._d)return Promise.resolve();const k=Math.floor(x.id/50);if(!DETQ[k])DETQ[k]=fetch("details/"+k+".json").then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).catch(e=>{delete DETQ[k];throw e;});return DETQ[k].then(m=>{const d=m[x.id];if(d){x.full=d[0];x.guide=d[1];x.enF=d[2];x.enG=d[3];}x._d=1;});}
function locSize(s){if(LANG==="ru")return s;return String(s).replace(/МБ/g,"MB").replace(/ГБ/g,"GB").replace(/КБ/g,"KB");}
function gTxt(g,f){if(LANG==="ru")return g[f];return g[f+"En"]||g[f];}
function loadDesc(l,cb){
  if(l==="ru"||(window.DESC_I18N&&window.DESC_I18N[l])){if(cb)cb();return;}
  window.__descQ=window.__descQ||{};
  if(window.__descQ[l]){if(cb)window.__descQ[l].push(cb);return;}
  window.__descQ[l]=cb?[cb]:[];
  const s=document.createElement("script");
  s.src="desc-"+l+".js";
  s.onload=function(){const q=window.__descQ[l]||[];window.__descQ[l]=null;q.forEach(f=>{try{f();}catch(e){}});};
  s.onerror=function(){window.__descQ[l]=null;};
  document.head.appendChild(s);
}
function buildStaticRegistry(){
  staticTexts=[];staticAttrs=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
  let n;while((n=w.nextNode())){const p=n.parentNode;if(!p||p.nodeName==="SCRIPT"||p.nodeName==="STYLE")continue;const v=n.nodeValue;if(!v||!v.trim())continue;if(!/[A-Za-zА-Яа-яЁё]/.test(v))continue;staticTexts.push([n,v]);}
  document.body.querySelectorAll("[placeholder],[aria-label],[title]").forEach(e=>{["placeholder","aria-label","title"].forEach(a=>{if(e.hasAttribute(a))staticAttrs.push([e,a,e.getAttribute(a)]);});});
}
function applyStatic(){
  const d=(LANG==="ru")?null:((window.I18N_DATA&&window.I18N_DATA[LANG])||null);
  staticTexts.forEach(it=>{const n=it[0],ru=it[1],k=ru.trim();const v=(d&&d[k]!==undefined)?d[k]:null;if(v===null){n.nodeValue=ru;return;}n.nodeValue=ru.match(/^\s*/)[0]+v+ru.match(/\s*$/)[0];});
  staticAttrs.forEach(it=>{const e=it[0],a=it[1],ru=it[2],k=ru.trim();const v=(d&&d[k]!==undefined)?d[k]:null;e.setAttribute(a,v===null?ru:v);});
}
function syncClearBtn(){var q=document.getElementById("q"),c=document.getElementById("qClear");if(q&&c)c.classList.toggle("on",q.value.length>0);}
function clearSearch(){var q=document.getElementById("q");if(!q)return;q.value="";syncClearBtn();onSearch();q.focus();}
function setSearchPh(){
  const q=document.getElementById("q");if(!q)return;
  const ev=document.getElementById("ecuView"),emv=document.getElementById("ecuModView"),esv=document.getElementById("ecuDetailView");if((ev&&ev.style.display!=="none")||(emv&&emv.style.display!=="none")||(esv&&esv.style.display!=="none")){q.placeholder=tr("Поиск по схемам: EDC17C46, MED17.0, SH7058...");return;}
  if(LANG==="ru"){q.placeholder="Поиск по "+DB.length+" "+(DB.length%10===1&&DB.length%100!==11?"программе":"программам")+"...";return;}
  q.placeholder=tr("Поиск по {n} программам...").replace("{n}",String(DB.length));
}
function updateGuidesTab(){const gt=document.getElementById("guidesTab");if(gt)gt.textContent="📘 "+tr("Инструкции")+" ("+GUIDE_LINKS.length+")";}
function updateHeading(){
  const h=document.getElementById("heading");if(!h)return;
  if(sec==="all"&&cat==="all"){h.textContent=tr("Весь каталог программ");return;}
  const ab=(cat!=="all")?document.querySelector(".cat.active span"):document.querySelector(".tabs .tab.active:not(.gtab)");
  if(ab)h.textContent=ab.textContent;
}
function refreshViewForLang(){
  updateHeading();updateGuidesTab();updateEcuTab();updateFusesTab();setSearchPh();updateAuthUI();
  if(ecuRedrawCurrent())return;
  const _hv=document.getElementById("homeView");if(_hv&&_hv.style.display!=="none"){renderHome();buildRail();setSearchPh();document.title=tr("SOFTBASE — Каталог автодиагностики и софта для ПК");return;}
  const gv=document.getElementById("guideView");if(gv&&gv.style.display!=="none"){if(curGuideId)openGuide(curGuideId,guideFrom);return;}
  const sv=document.getElementById("guidesView");if(sv&&sv.style.display!=="none"){drawGuides();document.title=tr("Инструкции — SOFTBASE");return;}
  const lv=document.getElementById("listView");if(curId!=null&&lv&&lv.style.display==="none"){openItem(curId,fromHome);return;}
  draw();document.title=tr("SOFTBASE — Каталог автодиагностики и софта для ПК");
}
function setLang(l){
  LANG=((window.I18N_LANGS||[]).some(x=>x.code===l))?l:"ru";
  try{localStorage.setItem("sblang",LANG);}catch(e){}
  document.documentElement.lang=(LOCS[LANG]||LANG);
  const sel=document.getElementById("langSel");if(sel)sel.value=LANG;
  applyStatic();
  loadDesc(LANG,function(){refreshViewForLang();});
  refreshViewForLang();
}
function initLang(){
  let l=null;{const ul=new URLSearchParams(location.search).get("lang");if(ul&&["ru","en"].indexOf(ul)>=0){l=ul;try{localStorage.setItem("sblang",ul);}catch(e){}}}if(!l){try{l=localStorage.getItem("sblang");}catch(e){}}
  if(!l){const nl=((navigator.languages&&navigator.languages[0])||navigator.language||"ru").toLowerCase().split("-")[0];if(["en"].indexOf(nl)>=0)l=nl;}
  LANG=(l&&(window.I18N_LANGS||[]).some(x=>x.code===l))?l:"ru";
  const sel=document.getElementById("langSel");if(sel&&window.I18N_LANGS){sel.innerHTML="";window.I18N_LANGS.forEach(o=>{const op=document.createElement("option");op.value=o.code;op.textContent=o.label;sel.appendChild(op);});sel.value=LANG;}
  document.documentElement.lang=(LOCS[LANG]||LANG);
  buildStaticRegistry();
  applyStatic();
  if(LANG!=="ru"){loadDesc(LANG,function(){refreshViewForLang();});document.title=tr("SOFTBASE — Каталог автодиагностики и софта для ПК");}
}

/* === v2: счётчики просмотров и скачиваний, пагинация, сортировка, SEO === */
const SITE="https://s0ftbase.github.io";
const PGLINK={"1":"1-bmw-e-sys-3-30-1-launcher-pro.html","2":"2-bmw-ista-rheingold.html","3":"3-bmw-standard-tools-2-12-inpa-ncs.html","5":"5-odis-service-postsetup.html","6":"6-odis-engineering.html","7":"7-vcds-vasya-diagnost.html","8":"8-mercedes-xentry-passthru.html","10":"10-forscan-extended-license.html","11":"11-toyota-techstream.html","12":"12-renault-can-clip-pyren.html","13":"13-pcmflash-zagruzchik-ebu.html","14":"14-bitbox-chip-tyuning.html","16":"16-skanmatik-2-pro-j2534.html","17":"17-ftdi-cdm-drivers-k-dcan.html","18":"18-ch340-ch341-usb-driver.html","19":"19-tactrix-openport-2-0-ecuflash.html","20":"20-7-zip-archiver-x64.html","21":"21-winrar-7-01-x64.html","22":"22-notepad.html","23":"23-hxd-hex-editor.html","24":"24-qbittorrent.html","25":"25-rustdesk-udalennyy-dostup.html","26":"26-ksuite-2-80-kess-v2-ktag.html","27":"27-winols-4-7-redaktor-kalibrovok.html","28":"28-davinci-ecu-solution-dpf-egr-adblue.html","29":"29-ecm-titanium-1-61-26000-drayverov.html","30":"30-combiloader-zagruzchik-ebu.html","31":"31-chiploader-ng-2-35.html","35":"35-diagbox-9-150-peugeot-citroen.html","37":"37-etka-8-5-katalog-zapchastey-vag.html","39":"39-renolink-2-11-renault-dacia.html","40":"40-passthru-j2534-driver-pack-all-in-one.html","41":"41-winaero-tweaker-nastroyka-windows.html","42":"42-snappy-driver-installer-sdi.html","43":"43-ultraiso-premium-edition.html","44":"44-total-commander-11-50-x64.html","45":"45-visual-c-net-all-in-one.html","47":"47-bimmercode-bimmerlink-emulyator-pk.html","52":"52-autodata-3-45-baza-po-remontu-i-shemam.html","53":"53-haynespro-workshopdata-vivid-workshop.html","54":"54-tolerance-data-avtospravochnik.html","60":"60-chipsoft-j2534-mid-pro-lite-drivers.html","61":"61-vag-kkl-409-1-vas5054a-vnci-drivers.html","62":"62-rufus-4-6-zapis-zagruzochnyh-fleshek.html","63":"63-crystaldiskinfo-proverka-ssd-i-diskov.html","64":"64-hwmonitor-aida64-extreme.html","65":"65-veracrypt-shifrovanie-diskov-i-fleshek.html","82":"82-bmw-hutool-fsc-generator-kody-navigacii.html","84":"84-prolific-pl2303-usb-to-serial-driver.html","85":"85-silicon-labs-cp210x-usb-to-uart-driver.html","86":"86-everything-mgnovennyy-poisk-faylov-po-pk.html","87":"87-revo-uninstaller-free-pro.html","88":"88-vlc-media-player-x64.html","89":"89-foxit-pdf-reader.html","90":"90-libreoffice-ofisnyy-paket.html","91":"91-google-chrome-x64-offline-installer.html","92":"92-mozilla-firefox-x64.html","93":"93-telegram-desktop-x64.html","94":"94-sharex-skrinshoty-i-zapis-ekrana.html","95":"95-obs-studio.html","96":"96-windirstat-analiz-mesta-na-diske.html","97":"97-cpu-z-harakteristiki-processora-i-pamyati.html","98":"98-keepassxc-menedzher-paroley-i-klyuchey.html","99":"99-imgburn-zapis-obrazov-na-diski.html","100":"100-wiztree-sverhbystryy-ochistitel-mesta.html","103":"103-alex-flasher-ecu-flasher.html","104":"104-kess-v3-alientech-suite.html","105":"105-flex-magicmotorsport-software.html","106":"106-autotuner-tool-software.html","110":"110-mazda-ids-vcm-ii-j2534.html","111":"111-ford-ids-fjds-j2534.html","115":"115-bmw-coding-database-baza-kodirovok-f-g.html","119":"119-mongoose-pro-j2534-drivers-toyota-jlr-gm.html","120":"120-d-pdu-api-ediabas-7-3-0-7-6-0.html","121":"121-virtualbox-7-1-virtualnye-mashiny.html","122":"122-vmware-workstation-pro-26h1u1.html","123":"123-aomei-backupper-macrium-reflect.html","124":"124-teamviewer-quicksupport-full.html","125":"125-putty-ssh-i-com-port-terminal.html","126":"126-filezilla-client-ftp-menedzher.html","127":"127-winscp-sftp-i-ftp-klient.html","128":"128-irfanview-bystryy-prosmotr-foto-i-shem.html","129":"129-sumatrapdf-sverhlegkiy-pdf-rider.html","130":"130-bleachbit-glubokaya-ochistka-windows.html","131":"131-radmin-vpn-lokalnaya-set-cherez-internet.html","132":"132-usb-redirector-technician-edition.html","133":"133-veracrypt-portable-shifrovanie.html","134":"134-process-explorer-dispetcher-processov.html","135":"135-autoruns-upravlenie-avtozagruzkoy.html","148":"148-bosch-esi-tronic-2-0-baza-remonta-i-shem.html","149":"149-mitchell-ondemand5-shopkey-pro.html","150":"150-alldata-repair-baza-po-remontu-ssha-evropa.html","152":"152-bmw-e-sys-24-06-psdzdata-lite.html","155":"155-els27-stn1170-obdlink-firmware-drivers.html","156":"156-vas5054a-vnci-6154a-passthru-drivers.html","157":"157-crystaldiskmark-test-skorosti-ssd.html","158":"158-victoria-ssd-hdd-diagnostika-i-lechenie-diskov.html","159":"159-minitool-partition-wizard-rabota-s-razdelami.html","160":"160-ventoy-multizagruzochnaya-fleshka.html","161":"161-winsetupfromusb-zagruzochnye-fleshki-xp-7-10.html","162":"162-directx-end-user-runtime-veb-ustanovshik.html","163":"163-java-runtime-environment-8-x86-x64.html","164":"164-adobe-acrobat-reader-dc-x64.html","165":"165-winmerge-sravnenie-tekstovyh-faylov-i-konfigov.html","166":"166-greenshot-bystrye-skrinshoty-s-pometkami.html","167":"167-handbrake-szhatie-videoinstrukciy.html","168":"168-viber-whatsapp-desktop.html","169":"169-bitwarden-oblachnyy-menedzher-paroley.html","170":"170-system-informer-prodvinutyy-dispetcher-zadach.html","173":"173-ecu-pinout-wiring-collection-raspinovki-ebu.html","179":"179-bmw-tool32-ediabas-konfigurator.html","182":"182-kess-ktag-galletto-usb-drivers-pack.html","183":"183-dice-volvo-lexia-3-psa-usb-drivers.html","184":"184-utorrent-classic-3-6-0-clean.html","185":"185-k-lite-codec-pack-full-mega.html","186":"186-aimp-legkiy-audiopleer.html","187":"187-paint-net-prostoy-graficheskiy-redaktor.html","188":"188-gimp-besplatnyy-analog-photoshop.html","189":"189-audacity-redaktor-zvuka.html","190":"190-recuva-vosstanovlenie-udalennyh-faylov.html","191":"191-balenaetcher-zapis-obrazov-na-fleshki.html","192":"192-speccy-podrobnaya-svodka-o-zheleze-pk.html","193":"193-usbdeview-upravlenie-usb-ustroystvami.html","194":"194-driverstore-explorer-chistka-staryh-drayverov.html","195":"195-termite-terminal-rs232-com-porta.html","196":"196-free-download-manager-uskoritel-zagruzok.html","197":"197-peazip-arhivator-s-podderzhkoy-200-formatov.html","198":"198-hashtab-openhashtab-proverka-heshey-md5-sha256.html","199":"199-speedfan-fancontrol-upravlenie-kulerami.html","200":"200-powertoys-nabor-utilit-ot-microsoft.html","201":"201-bmw-ista-4-61-40-en-ru.html","202":"202-brave-browser-bystryy-brauzer-bez-reklamy.html","203":"203-vivaldi-browser-brauzer-dlya-opytnyh-polzovatele.html","204":"204-tor-browser-anonimnyy-brauzer.html","205":"205-mpc-hc-media-player-classic-home-cinema.html","206":"206-potplayer-multimediynyy-pleer.html","207":"207-krita-professionalnoe-risovanie-i-grafika.html","208":"208-inkscape-vektornyy-graficheskiy-redaktor.html","209":"209-pdfgear-besplatnyy-redaktor-i-konverter-pdf.html","210":"210-naps2-skanirovanie-dokumentov-v-pdf.html","211":"211-discord-desktop-golosovoy-i-tekstovyy-chat.html","212":"212-skype-desktop-videozvonki-i-soobsheniya.html","213":"213-zoom-workplace-videokonferencii.html","214":"214-gpu-z-diagnostika-videokarty.html","215":"215-hwinfo64-hwinfo32-monitoring-pk.html","216":"216-occt-stress-test-processora-i-pitaniya.html","217":"217-far-manager-konsolnyy-faylovyy-menedzher.html","218":"218-double-commander-faylovyy-menedzher.html","219":"219-copyq-prodvinutyy-menedzher-bufera-obmena.html","220":"220-accesschk-sysinternals.html","221":"221-bulk-crap-uninstaller-udalenie-programm.html","222":"222-accessenum-sysinternals.html","223":"223-adexplorer-sysinternals.html","224":"224-modernflyouts-sovremennye-indikatory-gromkosti.html","225":"225-localsend-peredacha-faylov-po-wi-fi-bez-internet.html","226":"226-kde-connect-svyaz-telefona-s-kompyuterom.html","227":"227-obsidian-baza-znaniy-i-zametki-markdown.html","228":"228-joplin-zametki-i-spiski-zadach.html","229":"229-calibre-menedzher-elektronnyh-knig.html","230":"230-pdfsam-basic-razdelenie-i-obedinenie-pdf.html","231":"231-notepad3-bystryy-redaktor-teksta-i-koda.html","232":"232-wireguard-bystryy-vpn-klient.html","233":"233-angry-ip-scanner-skaner-lokalnoy-seti.html","234":"234-transmission-minimalistichnyy-torrent-klient.html","235":"235-adinsight-sysinternals.html","236":"236-shotcut-besplatnyy-videoredaktor.html","237":"237-kdenlive-professionalnyy-videomontazh.html","238":"238-musicbee-muzykalnyy-pleer-i-organayzer.html","239":"239-explorerpatcher-nastroyka-paneli-zadach-win-11.html","240":"240-open-shell-klassicheskoe-menyu-pusk.html","241":"241-flow-launcher-bystryy-poisk-i-zapusk.html","242":"242-autohotkey-v2-avtomatizaciya-deystviy-v-windows.html","243":"243-adrestore-sysinternals.html","244":"244-autologon-sysinternals.html","245":"245-windows-terminal-sovremennyy-terminal.html","246":"246-bginfo-sysinternals.html","247":"247-bluescreen-sysinternals.html","248":"248-cacheset-sysinternals.html","249":"249-clockres-sysinternals.html","250":"250-contig-sysinternals.html","251":"251-coreinfo-sysinternals.html","252":"252-ctrl2cap-sysinternals.html","253":"253-debugview-sysinternals.html","254":"254-desktops-sysinternals.html","255":"255-disk2vhd-sysinternals.html","256":"256-diskext-sysinternals.html","257":"257-diskmon-sysinternals.html","258":"258-disk-usage-du-sysinternals.html","259":"259-efsdump-sysinternals.html","260":"260-findlinks-sysinternals.html","261":"261-handle-sysinternals.html","262":"262-hex2dec-sysinternals.html","263":"263-junction-sysinternals.html","264":"264-ldmdump-sysinternals.html","265":"265-listdlls-sysinternals.html","266":"266-livekd-sysinternals.html","267":"267-loadorder-sysinternals.html","268":"268-logonsessions-sysinternals.html","269":"269-notmyfault-sysinternals.html","270":"270-ntfsinfo-sysinternals.html","271":"271-pendmoves-sysinternals.html","272":"272-pipelist-sysinternals.html","273":"273-portmon-sysinternals.html","274":"274-procdump-sysinternals.html","275":"275-process-monitor-sysinternals.html","276":"276-psexec-sysinternals.html","277":"277-psfile-sysinternals.html","278":"278-psgetsid-sysinternals.html","279":"279-psinfo-sysinternals.html","280":"280-pskill-sysinternals.html","281":"281-psping-sysinternals.html","282":"282-pslist-sysinternals.html","283":"283-psloggedon-sysinternals.html","284":"284-psloglist-sysinternals.html","285":"285-pspasswd-sysinternals.html","286":"286-psservice-sysinternals.html","287":"287-psshutdown-sysinternals.html","288":"288-pssuspend-sysinternals.html","289":"289-pstools-sysinternals.html","290":"290-rammap-sysinternals.html","291":"291-rdcman-sysinternals.html","292":"292-regdelnull-sysinternals.html","293":"293-registry-usage-ru-sysinternals.html","294":"294-regjump-sysinternals.html","295":"295-sdelete-sysinternals.html","296":"296-shareenum-sysinternals.html","297":"297-shellrunas-sysinternals.html","298":"298-sigcheck-sysinternals.html","299":"299-streams-sysinternals.html","300":"300-strings-sysinternals.html","301":"301-sync-sysinternals.html","302":"302-sysmon-sysinternals.html","303":"303-tcpview-sysinternals.html","304":"304-vmmap-sysinternals.html","305":"305-volumeid-sysinternals.html","306":"306-whois-sysinternals.html","307":"307-winobj-sysinternals.html","308":"308-zoomit-sysinternals.html","309":"309-orca.html","310":"310-clash-verge-rev.html","311":"311-v2rayn.html","312":"312-frp.html","313":"313-rtk.html","314":"314-flclash.html","315":"315-win11debloat.html","316":"316-traefik.html","317":"317-marktext.html","318":"318-pake.html","319":"319-imhex.html","320":"320-chatgpt.html","321":"321-bruno.html","322":"322-nvm.html","323":"323-curl.html","324":"324-sing-box.html","325":"325-argus.html","326":"326-anotherredisdesktopmanager.html","327":"327-yesplaymusic.html","328":"328-meetily.html","329":"329-koodo-reader.html","330":"330-goodbyedpi.html","331":"331-cascadia-code.html","332":"332-misterdownloadmanager.html","333":"333-iterm2-color-schemes.html","334":"334-cmder.html","335":"335-winget-cli.html","336":"336-cli.html","337":"337-pdfcraft.html","338":"338-windows95.html","339":"339-beekeeper-studio.html","340":"340-winboat.html","341":"341-hysteria.html","342":"342-rustyfiles.html","343":"343-tiny11builder.html","344":"344-mimikatz.html","345":"345-translucenttb.html","346":"346-mediamtx.html","347":"347-contextmenumanager.html","348":"348-lively.html","349":"349-moonlight-qt.html","350":"350-grpc-gateway.html","351":"351-phonebox.html","352":"352-xtool.html","353":"353-seelen-ui.html","354":"354-opencodex.html","355":"355-hydra.html","356":"356-mailspring.html","357":"357-netch.html","358":"358-tailremote.html","359":"359-lantern.html","360":"360-openidea.html","361":"361-magpie.html","362":"362-karing.html","363":"363-cryptomator.html","364":"364-jackett.html","365":"365-winrust.html","366":"366-mailhog.html","367":"367-agent-orchestrator.html","368":"368-fileconverter.html","369":"369-v2raya.html","370":"370-genoffice.html","371":"371-electerm.html","372":"372-cc-haha.html","373":"373-transfer-sh.html","374":"374-xournalpp.html","375":"375-komorebi.html","376":"376-imageglass.html","377":"377-subtitleedit.html","378":"378-ppsspp.html","379":"379-hghub.html","380":"380-everythingtoolbar.html","381":"381-kopia.html","382":"382-omniget.html","383":"383-radarr.html","384":"384-optimizerduck.html","385":"385-crossdesk.html","386":"386-proxypin.html","387":"387-rathole.html","388":"388-video-subtitle-remover.html","389":"389-freerdp.html","390":"390-dnscrypt-proxy.html","391":"391-fluidvoice.html","392":"392-tiny-rdm.html","393":"393-glazewm.html","394":"394-keeweb.html","395":"395-heroicgameslauncher.html","396":"396-spotifast.html","397":"397-toxiproxy.html","398":"398-tg-ws-proxy.html","399":"399-pairdrop.html","400":"400-deskbox.html","401":"401-choco.html","402":"402-listen1-desktop.html","403":"403-niubigeo.html","404":"404-fff.html","405":"405-mailpit.html","406":"406-filecentipede.html","407":"407-yunx-desktop.html","408":"408-qrcp.html","409":"409-mac-precision-touchpad.html","410":"410-locally-uncensored.html","411":"411-webtorrent-desktop.html","412":"412-sophia-script-for-windows.html","413":"413-windows-auto-night-mode.html","414":"414-video-subtitle-extractor.html","415":"415-compactgui.html","416":"416-twinkle-tray.html","417":"417-simplewall.html","418":"418-ladder.html","419":"419-snow-shot.html","420":"420-throne.html","421":"421-conemu.html","422":"422-anytype-ts.html","423":"423-winfsp.html","424":"424-windows-defender-remover.html","425":"425-opensky.html","426":"426-binggpt.html","427":"427-wireless-device-battery-monitor.html","428":"428-gitextensions.html","429":"429-wsm.html","430":"430-pikapika.html","431":"431-fluentcleaner.html","432":"432-cow.html","433":"433-vive.html","434":"434-fontforge.html","435":"435-pixi.html","436":"436-mpv-playkit.html","437":"437-twindesk.html","438":"438-hula.html","439":"439-prowlarr.html","440":"440-ditto.html","441":"441-mangodisk.html","442":"442-flyingmouse-format.html","443":"443-hongguo-player.html","444":"444-ofgb.html","445":"445-moekoemusic.html","446":"446-geckodriver.html","447":"447-movie-data-capture.html","448":"448-dbgate.html","449":"449-gopass.html","450":"450-blocky.html","451":"451-documentserver.html","452":"452-sigma-file-manager.html","453":"453-litemonitor.html","454":"454-prism-download-manager.html","455":"455-tubatools.html","456":"456-masscode.html","457":"457-vuetorrent.html","458":"458-gezi-downloader.html","459":"459-agentgateway.html","460":"460-sharpkeys.html","461":"461-openshot-qt.html","462":"462-lorien.html","463":"463-nomeiryoui.html","464":"464-funclip.html","465":"465-aeri.html","466":"466-mydouyin.html","467":"467-gow.html","468":"468-ipfs-desktop.html","469":"469-vipvideo.html","470":"470-pywinauto.html","471":"471-sshfs-win.html","472":"472-vikunja.html","473":"473-hakuneko.html","474":"474-smartsub.html","475":"475-usbipd-win.html","476":"476-smooth.html","477":"477-whynotwin11.html","478":"478-rainmeter.html","479":"479-privacy-sexy.html","480":"480-ardia.html","481":"481-desktopeditors.html","482":"482-youdub-desktop.html","483":"483-miru-app.html","484":"484-jasmine.html","485":"485-windows-classic-samples.html","486":"486-motty.html","487":"487-zero-breach-toolkit.html","488":"488-mpv-net.html","489":"489-reims-go.html","490":"490-windowscleaner.html","491":"491-winmemorycleaner.html","492":"492-deej.html","493":"493-orkas.html","494":"494-picacg-qt.html","495":"495-galaxybudsclient.html","496":"496-gitify.html","497":"497-flyingcarpet.html","498":"498-yogurt.html","499":"499-sophiapp-for-windows.html","500":"500-file-transfer-go.html","501":"501-bili-copilot.html","502":"502-scskiller.html","503":"503-compresso.html","504":"504-text-grab.html","505":"505-windynamicdesktop.html","506":"506-desktopnaotu.html","507":"507-w64devkit.html","508":"508-qttabbar.html","509":"509-video-srt-windows.html","510":"510-mockserver-monorepo.html","511":"511-nanomuse.html","512":"512-cyberduck.html","513":"513-qui.html","514":"514-clashn.html","515":"515-cicada.html","516":"516-llplayer.html","517":"517-screenbox.html","518":"518-monitorian.html","519":"519-syncthingwindowssetup.html","520":"520-kudu.html","521":"521-auto-subs.html","522":"522-killerpdf.html","523":"523-quiet-md.html","524":"524-zen-desktop.html","525":"525-starward.html","526":"526-opentrace.html","527":"527-subscheck-win-gui.html","528":"528-bitmagnet.html","529":"529-mroffice.html","530":"530-dash-to-panel.html","531":"531-imgo.html","532":"532-shaderglass.html","533":"533-dash-to-dock.html","534":"534-openless.html","535":"535-android-dex.html","536":"536-livecaptions-translator.html","537":"537-ztools.html","538":"538-lxrunoffline.html","539":"539-gputaskman.html","540":"540-levyra-deepsound.html","541":"541-jdbuyer.html","542":"542-wslmanager.html","543":"543-p2p.html","544":"544-hatchzip.html","545":"545-claude-devtools.html","546":"546-antigravity-context-viewer.html","547":"547-airpodsdesktop.html","548":"548-remoteapptool.html","549":"549-winappdriver.html","550":"550-psmux.html","551":"551-open-science.html","552":"552-fsql.html","553":"553-githubdesktopzhtool.html","554":"554-contextmenumgr.html","555":"555-abtop.html","556":"556-taskexplorer.html","557":"557-domoticz.html","558":"558-kiota.html","559":"559-termora.html","560":"560-americaslauncher.html","561":"561-msime-windows.html","562":"562-nanui.html","563":"563-deepseek-harness-desktop.html","564":"564-discord-music-presence.html","565":"565-privatezilla.html","566":"566-tubehaus.html","567":"567-oss-browser.html","568":"568-natively-cluely-ai-assistant.html","569":"569-cassowary.html","570":"570-bilibilivideodownload.html","571":"571-ytdlp-interface.html","572":"572-mellow.html","573":"573-any-auto-register.html","574":"574-gql.html","575":"575-ironrdp.html","576":"576-nomacs.html","577":"577-cairoshell.html","578":"578-flyenv.html","579":"579-yue2-studio.html","580":"580-explorerplusplus.html","581":"581-openspot-music-app.html","582":"582-ugrep.html","583":"583-torrserver.html","584":"584-autobrr.html","585":"585-obsidian-fast-note-sync.html","586":"586-luaforwindows.html","587":"587-stream-tube-desktop.html","588":"588-pavise-game.html","589":"589-termscp.html","590":"590-wsltty.html","591":"591-winscript.html","592":"592-wsl-terminal.html","593":"593-supergateway.html","594":"594-explorertabutility.html","595":"595-staxrip.html","596":"596-moviebox-tui.html","597":"597-native-subtitle-quote-image.html","598":"598-apidash.html","599":"599-lal.html","600":"600-papertodo.html","601":"601-contextmenuforwindows11.html","602":"602-padloc.html","603":"603-lenovolegiontoolkit.html","604":"604-fastsh.html","605":"605-flood.html","606":"606-iphonemirror.html","607":"607-juicy-potato.html","608":"608-moect.html","609":"609-authpass.html","610":"610-codync.html","611":"611-arman-vpn-client.html","612":"612-windowsinternals.html","613":"613-crosspaste-desktop.html","614":"614-restfox.html","615":"615-squirreldisk.html","616":"616-yt-dlp-gui.html","617":"617-rmux.html","618":"618-mullvad-browser.html","619":"619-lumedesktop.html","620":"620-voidimageviewer.html","621":"621-elio.html","622":"622-freedomgpt.html","623":"623-captae.html","624":"624-yovoice.html","625":"625-translate-subtitle-file.html","626":"626-winutils.html","627":"627-comtool.html","628":"628-chatterino2.html","629":"629-dsh-blender-plugin.html","630":"630-redisdesktopmanager-windows.html","631":"631-airhand.html","632":"632-whisperjav.html","633":"633-writingtools.html","634":"634-wsa-next.html","635":"635-passenger.html","636":"636-sparrow-app.html","637":"637-jarvis.html","638":"638-smcfancontrol.html","639":"639-winshun.html","640":"640-windows-update-disabler.html","641":"641-sheprd.html","642":"642-wiiudownloader.html","643":"643-rehex.html","644":"644-markflowy.html","645":"645-navop.html","646":"646-tools3000.html","647":"647-ttkmusicplayer.html","648":"648-libwdi.html","649":"649-jsmpeg-vnc.html","650":"650-globalprotect-openconnect.html","651":"651-paho-mqtt-c.html","652":"652-intelligent-terminal.html","653":"653-hyperbox.html","654":"654-address.html","655":"655-oneget.html","656":"656-synctrayzor.html","657":"657-b0pass.html","658":"658-webcam-capture.html","659":"659-energystar.html","660":"660-open-cowork.html","661":"661-frame-rust.html","662":"662-screen-capture-recorder-to-video-windows-free.html","663":"663-ext4fsd.html","664":"664-pixelperch.html","665":"665-dngrep.html","666":"666-skales.html","667":"667-windowjs.html","668":"668-nimbalyst.html","669":"669-audio-share.html","670":"670-powerremotedesktop.html","671":"671-pastebarapp.html","672":"672-defender-control.html","673":"673-sparkle.html","674":"674-kensaku.html","675":"675-weektodo.html","676":"676-usque-app.html","677":"677-scarlet.html","678":"678-hitchhiker.html","679":"679-pi-computer-use.html","680":"680-nvdriver-windows.html","681":"681-runjs.html","682":"682-persistentwindows.html","683":"683-tilingshell.html","684":"684-c-cleaner-plus.html","685":"685-kanri.html","686":"686-hashcheck.html","687":"687-pecofence.html","688":"688-aegisub.html","689":"689-dxwrapper.html","690":"690-iperf3-win-builds.html","691":"691-frpmgr.html","692":"692-sleek.html","693":"693-superputty.html","694":"694-opentodo.html","695":"695-jadeai.html","696":"696-asciidocfx.html","697":"697-dopamine-windows.html","698":"698-quickclipboard.html","699":"699-baidupanfilestransfers.html","700":"700-resterm.html","701":"701-baocut.html","702":"702-aria-ng-gui.html","703":"703-aspia.html","704":"704-aisuperdomain.html","705":"705-transub-player.html","706":"706-lolping.html","707":"707-voiden.html","708":"708-chat-ai-desktop.html","709":"709-static-php-cli.html","710":"710-mpv-config.html","711":"711-myrtille.html","712":"712-clawpdf.html","713":"713-hello-halo.html","714":"714-gtweak.html","715":"715-winpaletter.html","716":"716-varia.html","717":"717-tvbox-desktop.html","718":"718-edrsilencer.html","719":"719-policyplus.html","720":"720-sunnify-spotify-downloader.html","721":"721-hass-agent.html","722":"722-frp-panel.html","723":"723-bloatbox.html","724":"724-darkline.html","725":"725-rawmakase.html","726":"726-sunbird.html","727":"727-googletranslate-ipfinder.html","728":"728-hermes-cn-desktop.html","729":"729-kitty.html","730":"730-damselfly.html","731":"731-lessmsi.html","732":"732-workspacer.html","733":"733-flycut-caption.html","734":"734-atrium-desktop.html","735":"735-quodlibet.html","736":"736-mhabit.html","737":"737-ssllabs-scan.html","738":"738-portal.html","739":"739-muelle.html","740":"740-macs-fan-control.html","741":"741-postbird.html","742":"742-nodist.html","743":"743-loveiwara.html","744":"744-axiom.html","745":"745-rocket-chat-electron.html","746":"746-grit.html","747":"747-subtitle-translator.html","748":"748-quick-redis-blog.html","749":"749-qbit-manage.html","750":"750-serialtest.html","751":"751-pydebloatx.html","752":"752-wax.html","753":"753-stripe-mock.html","754":"754-mixtex-latex-ocr.html","755":"755-lertaro.html","756":"756-audioplaybackconnector.html","757":"757-bowel.html","758":"758-tty7.html","759":"759-wumgr.html","760":"760-sokuji.html","761":"761-open-pdf-studio.html","762":"762-netproxy.html","763":"763-xelfviewer.html","764":"764-helium-windows.html","765":"765-brimdeck.html","766":"766-a7c2-tools.html","767":"767-pdf4qt.html","768":"768-realesrgan-gui.html","769":"769-paddleocr-json.html","770":"770-wsapatch.html","771":"771-redisstudio.html","772":"772-xleak.html","773":"773-keystats.html","774":"774-sakura.html","775":"775-windows11draganddroptotaskbarfix.html","776":"776-neuralscreen.html","777":"777-ntop.html","778":"778-wush.html","779":"779-alass.html","780":"780-vial-gui.html","781":"781-oleafly.html","782":"782-mesa-dist-win.html","783":"783-moonfin-core.html","784":"784-cui.html","785":"785-smarttaskbar.html","786":"786-wtg-assistant.html","787":"787-apt-hunter.html","788":"788-rustcord.html","789":"789-diskspd.html","790":"790-winappcli.html","791":"791-tidal-media-downloader-pro.html","792":"792-cfnat-windows-gui.html","793":"793-fly-island.html","794":"794-docutranslate.html","795":"795-compactor.html","796":"796-rimsort.html","797":"797-teledrive.html","798":"798-openboard.html","799":"799-antigravity-usage-monitor.html","800":"800-roguecleaner.html","801":"801-omnyssh.html","802":"802-rsrc.html","803":"803-coriander-player.html","804":"804-beamer.html","805":"805-terminals.html","806":"806-sist2.html","807":"807-colamd.html","808":"808-socksoverrdp.html","809":"809-vcxsrv.html","810":"810-zed-windows-builds.html","811":"811-subrenamer.html","812":"812-lichtblick.html","813":"813-mslab.html","814":"814-pi-bolt.html","815":"815-markeron.html","816":"816-windows-11-fixer.html","817":"817-bettercleartypetuner.html","818":"818-moai-adk.html","819":"819-claude-code-agent-monitor.html","820":"820-fushi.html","821":"821-hostsfileeditor.html","822":"822-fancywm.html","823":"823-ocarina-recomp.html","824":"824-parquetviewer.html","825":"825-wormhole-william.html","826":"826-wslgit.html","827":"827-appsandbox.html","828":"828-bandcampdownloader.html","829":"829-gearboy.html","830":"830-docker-pull-tar.html","831":"831-sqlite-gui.html","832":"832-cppreference2mshelp.html","833":"833-xpeviewer.html","834":"834-torrra.html","835":"835-autohotkey-v1-0.html","836":"836-af-media-bar.html","837":"837-dstask.html","838":"838-hexoeditor.html","839":"839-agentrq.html","840":"840-repoz.html","841":"841-synchronousaudiorouter.html","842":"842-wakeonlan.html","843":"843-softgpu.html","844":"844-csvtotable.html","845":"845-djv.html","846":"846-mpc-qt.html","847":"847-qtpass.html","848":"848-whale-girl.html","849":"849-transparent-twitch-chat-overlay.html","850":"850-vilauncher.html","851":"851-openhantek6022.html","852":"852-usbpcap.html","853":"853-skykeep.html","854":"854-cultivation.html","855":"855-simpleble.html","856":"856-nota.html","857":"857-portproxygui.html","858":"858-steam-deck-tools.html","859":"859-keypirinha.html","860":"860-distribyted.html","861":"861-boxedwine.html","862":"862-cleanmytv.html","863":"863-rowel.html","864":"864-torrent-file-editor.html","865":"865-flyphotos.html","866":"866-discord-proxy.html","867":"867-eleven.html","868":"868-tequila.html","869":"869-smplayer.html","870":"870-goxlr-utility.html","871":"871-msstyleeditor.html","872":"872-halobattery.html","873":"873-torrentplayer.html","874":"874-livewallpaper.html","875":"875-nanabox.html","876":"876-kaku.html","877":"877-tockler.html","878":"878-skills-manager.html","879":"879-windowtabs.html","880":"880-mifareonetool.html","881":"881-winutil-cn.html","882":"882-bugchecker.html","883":"883-win11disableroundedcorners.html","884":"884-pibot.html","885":"885-mc-w10-version-launcher.html","886":"886-tablecruncher.html","887":"887-magictrackpad2forwindows.html","888":"888-win11hdr-srgb-to-gamma2-2-icm.html","889":"889-win3wm.html","890":"890-jvms.html","891":"891-hexwalk.html","892":"892-pikatorrent.html","893":"893-opengamepadui.html","894":"894-remote-desktop-control.html","895":"895-livetranslate.html","896":"896-amwin-rp.html","897":"897-pocket-sync.html","898":"898-lightgallery-desktop.html","899":"899-zulip-desktop.html","900":"900-stuttometer.html","901":"901-openbci-gui.html","902":"902-windowsvirtualdesktophelper.html","903":"903-discord-customrp.html","904":"904-clapper.html","905":"905-swell.html","906":"906-arroxy.html","907":"907-no-free-vpn.html","908":"908-urbackup-backend.html","909":"909-xmachoviewer.html","910":"910-chromecast-audio-stream.html","911":"911-jellyboxplayer.html","912":"912-winxcorners.html","913":"913-atlas-filemanager.html","914":"914-adbfilemanager.html","915":"915-ggh.html","916":"916-onexray.html","917":"917-pclink.html","918":"918-ipasim.html","919":"919-applewin.html","920":"920-gamescrcpy.html","921":"921-flyleaf.html","922":"922-mousemaster.html","923":"923-wpfhexeditoride.html","924":"924-stremio-enhanced.html","925":"925-aramgg-client.html","926":"926-jev-chat-windows.html","927":"927-voltius.html","928":"928-swiftdl.html","929":"929-thinkwatch-lite.html","930":"930-virtual-display-rs.html","931":"931-smug.html","932":"932-alien-tools.html","933":"933-remote-control.html","934":"934-dawnlauncher.html","935":"935-tap-windows6.html","936":"936-npp-hexeditor.html","937":"937-wechat-windows-versions.html","938":"938-subnetdesk.html","939":"939-aptakube.html","940":"940-peel.html","941":"941-edge-drop.html","942":"942-filemeta.html","943":"943-iap-desktop.html","944":"944-rebound.html","945":"945-betterspice.html","946":"946-sidra.html","947":"947-raweb.html","948":"948-zenlink.html","949":"949-sagethumbs-2k.html","950":"950-musike.html","951":"951-folcolor.html","952":"952-bilidesk.html","953":"953-kcptun-gclient.html","954":"954-consumeresu.html","955":"955-bramble.html","956":"956-3z9wopt.html","957":"957-caption-trans.html","958":"958-linker.html","959":"959-arrowdl.html","960":"960-purplesharp.html","961":"961-opentaskbar.html","962":"962-miosub.html","963":"963-weftcut.html","964":"964-tinycorder.html","965":"965-trguing.html","966":"966-uupmediacreator.html","967":"967-hasswp.html","968":"968-quick-picture-viewer.html","969":"969-moose.html","970":"970-flut-renamer.html","971":"971-palworldsavetools.html","972":"972-gentle-shell-gpui.html","973":"973-native-client.html","974":"974-openglass.html","975":"975-rstgametranslation.html","976":"976-torrentinim.html","977":"977-punes.html","978":"978-mirrorx.html","979":"979-pychess.html","980":"980-hunt-and-peck.html","981":"981-scholar-board.html","982":"982-evomaster.html","983":"983-vbesvga-drv.html","984":"984-windows10-customkernelsigners.html","985":"985-mvolt.html","986":"986-baspark.html","987":"987-internettest.html","988":"988-autoactions.html","989":"989-pytube-downloader.html","990":"990-skystream.html","991":"991-proxylane.html","992":"992-usbdk.html","993":"993-netspeedmonitor.html","994":"994-tglock.html","995":"995-implay.html","996":"996-heronite.html","997":"997-taskr.html","998":"998-se7en-pro.html","999":"999-ctr-nitrofueled-pc.html","1000":"1000-tunic.html","1001":"1001-aida64-extreme.html","1002":"1002-ccleaner.html","1003":"1003-anydesk.html","1004":"1004-bandicam.html","1005":"1005-internet-download-manager.html","1006":"1006-driver-booster.html","1007":"1007-glary-utilities.html","1008":"1008-malwarebytes.html","1009":"1009-adwcleaner.html","1010":"1010-opera.html","1011":"1011-yandex-browser.html","1012":"1012-punto-switcher.html","1013":"1013-microsoft-edge.html","1014":"1014-hex-editor-neo.html","1015":"1015-msi-afterburner.html","1016":"1016-furmark.html","1017":"1017-mem-reduct.html","1018":"1018-display-driver-uninstaller.html","1019":"1019-win-10-tweaker.html","1020":"1020-dism.html","1021":"1021-advanced-systemcare-free.html","1022":"1022-avg-pc-tuneup.html","1023":"1023-process-lasso.html","1024":"1024-easybcd.html","1025":"1025-driverpack-solution.html","1026":"1026-realtek-hd-audio-codec-driver.html","1027":"1027-daemon-tools-lite.html","1028":"1028-alcohol-120.html","1029":"1029-unlocker.html","1030":"1030-hdd-low-level-format-tool.html","1031":"1031-hp-usb-disk-storage-format-tool.html","1032":"1032-aomei-partition-assistant.html","1033":"1033-acronis-disk-director.html","1034":"1034-teracopy.html","1035":"1035-bandizip.html","1036":"1036-media-creation-tool.html","1037":"1037-hamachi.html","1038":"1038-adguard-vpn.html","1039":"1039-protonvpn.html","1040":"1040-1111-warp.html","1041":"1041-download-master.html","1042":"1042-mediaget.html","1043":"1043-bittorrent.html","1044":"1044-ip-tv-player.html","1045":"1045-drweb-cureit.html","1046":"1046-avast-free-antivirus.html","1047":"1047-avg-antivirus-free.html","1048":"1048-kaspersky-virus-removal-tool.html","1049":"1049-eset-online-scanner.html","1050":"1050-adguard.html","1051":"1051-kmplayer.html","1052":"1052-gom-player.html","1053":"1053-winamp.html","1054":"1054-foobar2000.html","1055":"1055-format-factory.html","1056":"1056-capcut.html","1057":"1057-xvid4psp.html","1058":"1058-avidemux.html","1059":"1059-mkvtoolnix.html","1060":"1060-hevc-video-extensions.html","1061":"1061-itunes.html","1062":"1062-djvureader.html","1063":"1063-cool-reader.html","1064":"1064-faststone-image-viewer.html","1065":"1065-quick-cpu.html","1066":"1066-core-temp.html","1067":"1067-nvidia-inspector.html","1068":"1068-fps-monitor.html","1069":"1069-uninstall-tool.html","1070":"1070-driverhub.html","1071":"1071-slimdrivers.html","1072":"1072-windows-update-blocker.html","1073":"1073-tajmer-viklyucheniya.html","1074":"1074-op-auto-clicker.html","1075":"1075-memtest.html","1076":"1076-bluescreenview.html","1077":"1077-resource-hacker.html","1078":"1078-shellexview.html","1079":"1079-free-pc-audit.html","1080":"1080-privazer.html","1081":"1081-hddscan.html","1082":"1082-winhex.html","1083":"1083-sandboxie.html","1084":"1084-ds4windows.html","1085":"1085-classic-shell.html","1086":"1086-startisback.html","1087":"1087-supermium.html","1088":"1088-windows-7-games-for-windows-10.html","1089":"1089-acronis-true-image.html","1090":"1090-r-studio.html","1091":"1091-win32-disk-imager.html","1092":"1092-universal-usb-installer.html","1093":"1093-wintousb.html","1094":"1094-wintoflash.html","1095":"1095-burnaware-free.html","1096":"1096-cdburnerxp.html","1097":"1097-poweriso.html","1098":"1098-daemon-tools-ultra.html","1099":"1099-advanced-ip-scanner.html","1100":"1100-wireshark.html","1101":"1101-nmap.html","1102":"1102-inssider.html","1103":"1103-wireless-network-watcher.html","1104":"1104-mypublicwifi.html","1105":"1105-connectify.html","1106":"1106-netlimiter-pro.html","1107":"1107-bitcomet.html","1108":"1108-utorrent-web.html","1109":"1109-emule.html","1110":"1110-teamspeak.html","1111":"1111-ace-stream.html","1112":"1112-planet-vpn.html","1113":"1113-psiphon-vpn.html","1114":"1114-windscribe.html","1115":"1115-openvpn.html","1116":"1116-dns-jumper.html","1117":"1117-filezilla-server.html","1118":"1118-antivirus-kaspersky-free.html","1119":"1119-eset-nod32-antivirus.html","1120":"1120-avg-internet-security.html","1121":"1121-avz.html","1122":"1122-hitmanpro.html","1123":"1123-usb-disk-security.html","1124":"1124-360-total-security.html","1125":"1125-virtual-dj.html","1126":"1126-fl-studio-fruityloops.html","1127":"1127-nero.html","1128":"1128-bsplayer.html","1129":"1129-any-video-converter-free.html","1130":"1130-total-video-converter.html","1131":"1131-jetaudio.html","1132":"1132-mp3directcut.html","1133":"1133-morphvox-pro.html","1134":"1134-sound-booster.html","1135":"1135-equalizer-apo.html","1136":"1136-goldwave.html","1137":"1137-sony-vegas-pro.html","1138":"1138-fraps.html","1139":"1139-xnview.html","1140":"1140-windjview.html","1141":"1141-stdu-viewer.html","1142":"1142-jpegview.html","1143":"1143-acdsee.html","1144":"1144-blender.html","1145":"1145-faststone-capture.html","1146":"1146-mycam.html","1147":"1147-free-dwg-viewer.html","1148":"1148-abbyy-finereader.html","1149":"1149-winscan2pdf.html","1150":"1150-balabolka.html","1151":"1151-windows-word.html","1152":"1152-windowsexcel.html","1153":"1153-openofficeorg.html","1154":"1154-fbreader.html","1155":"1155-alreader.html","1156":"1156-ice-book-reader-pro.html","1157":"1157-visual-studio-code.html","1158":"1158-pycharm.html","1159":"1159-sublime-text.html","1160":"1160-python.html","1161":"1161-open-server.html","1162":"1162-xampp.html","1163":"1163-apache-http-server.html","1164":"1164-mysql.html"};
let page=1,sortBy="pop";const PER=24;let backState=null;
function hash32(n){n=n>>>0;n=Math.imul(n^61,9);n^=n>>>4;n=Math.imul(n,0x27d4eb2d);n^=n>>>15;return n>>>0;}
function baseStats(x){return {v:0,d:0};}
let INC={};try{INC=JSON.parse(localStorage.getItem("sb_stats")||"{}")||{};}catch(e){INC={};}
let REMOTE=null,PEND={},remoteTried=false;
function statsOf(x){
  const p=PEND[x.id]||{v:0,d:0};
  if(REMOTE){const r=REMOTE[x.id]||{};return {v:(Number(r.v)||0)+(p.v||0),d:(Number(r.d)||0)+(p.d||0)};}
  const b=baseStats(x),i=INC[x.id]||{};return {v:b.v+(i.v||0)+(p.v||0),d:b.d+(i.d||0)+(p.d||0)};
}
function bumpStat(id,k){
  if(id==null)return;
  if(remoteTried&&REMOTE===null){if(!INC[id])INC[id]={};INC[id][k]=(INC[id][k]||0)+1;try{localStorage.setItem("sb_stats",JSON.stringify(INC));}catch(e){}return;}
  if(!PEND[id])PEND[id]={v:0,d:0};PEND[id][k]=(PEND[id][k]||0)+1;
  pushBump(id,k);
}
function flushPendToInc(){
  for(const k in PEND){const p=PEND[k]||{};if(!INC[k])INC[k]={};INC[k].v=(INC[k].v||0)+(p.v||0);INC[k].d=(INC[k].d||0)+(p.d||0);}
  PEND={};try{localStorage.setItem("sb_stats",JSON.stringify(INC));}catch(e){}
}
let BUMPQ=[];
function sendQ(){
  if(!BUMPQ.length)return;
  let _sb=null;try{_sb=getSb();}catch(e){}
  if(!_sb||!_sb.rpc)return;
  const q=BUMPQ;BUMPQ=[];
  for(let i=0;i<q.length;i++){try{const r=_sb.rpc("sb_bump",{p_id:Number(q[i].id),p_kind:q[i].k});if(r&&r.then)r.then(function(){},function(){});}catch(e){}}
}
function bumpRetry(tries){
  if(!BUMPQ.length)return;
  let _sb=null;try{_sb=getSb();}catch(e){}
  if(_sb&&_sb.rpc){sendQ();return;}
  if(tries<60){setTimeout(function(){bumpRetry(tries+1);},500);}
  else if(!remoteTried&&!REMOTE){flushPendToInc();BUMPQ=[];}
}
function pushBump(id,k){BUMPQ.push({id:id,k:k});bumpRetry(0);}
function refreshStatsUI(){
  try{
    const hv=document.getElementById("homeView");
    if(hv&&hv.style.display!=="none"){renderHome();buildRail();}
    else{buildRail();}
    draw();
    if(curId!=null){const dv=document.getElementById("detailView");if(dv&&dv.style.display!=="none"){const _x=DB.find(i=>i.id===curId);if(_x)renderItemStats(_x);}}
  }catch(e){}
}
function loadStats(){
  if(remoteTried||REMOTE)return;
  const _sb=getSb();if(!_sb||!_sb.rpc)return;
  remoteTried=true;
  sendQ();
  let done=false;
  function fail(){if(done)return;done=true;flushPendToInc();}
  try{
    const r=_sb.rpc("sb_stats");
    if(r&&r.then)r.then(function(res){
      if(done)return;
      let obj=res&&res.data;if(typeof obj==="string"){try{obj=JSON.parse(obj);}catch(e){obj=null;}}
      if(obj&&typeof obj==="object"){done=true;REMOTE=obj;refreshStatsUI();}
      else{fail();}
    }).catch(function(){fail();});
  }catch(e){fail();}
}
function statsInit(){
  let n=0;
  (function tick(){
    if(remoteTried||REMOTE)return;
    if(getSb()){sendQ();loadStats();return;}
    if(++n<24)setTimeout(tick,500);
  })();
}
function fmtNum(n){try{return Number(n).toLocaleString(LOCS[LANG]||"ru-RU");}catch(e){return String(n);}}
function fmtK(n){if(n>=1000000)return String((Math.round(n/100000)/10)).replace(".",",")+"M";if(n>=100000)return Math.round(n/1000)+"K";if(n>=1000)return (Math.round(n/100)/10).toString().replace(".",",")+"K";return String(n);}
function statShort(x){const s=statsOf(x);return fmtK(s.v)+" "+tr("просм.")+" · "+fmtK(s.d)+" "+tr("скач.");}
function statTitle(x){const s=statsOf(x);return tr("Просмотры: ")+fmtNum(s.v)+" · "+tr("Скачивания: ")+fmtNum(s.d);}
function itemUrl(x){const f=x.file||PGLINK[x.id];if(!f)return SITE+"/";return SITE+((LANG&&LANG!=="ru")?("/"+LANG):"")+"/prog/"+f;}
function setCanonical(u){try{let l=document.head.querySelector('link[rel="canonical"]');if(!l){l=document.createElement("link");l.rel="canonical";document.head.appendChild(l);}l.href=u;let m=document.head.querySelector('meta[property="og:url"]');if(m)m.content=u;}catch(e){}}
function setMetaDesc(t){try{let m=document.getElementById("metaDesc")||document.head.querySelector('meta[name="description"]');if(m)m.content=t||"SOFTBASE — каталог программ для автодиагностики, драйверов адаптеров и полезного софта для ПК: описания, версии x64 и x86, инструкции и отзывы.";}catch(e){}}
function setItemJsonLd(x){
  try{
    let s=document.getElementById("ldItem");
    if(!x){if(s)s.remove();return;}
    if(!s){s=document.createElement("script");s.type="application/ld+json";s.id="ldItem";document.head.appendChild(s);}
    const st=statsOf(x),sh=shotOf(x);
    const o={"@context":"https://schema.org","@type":"SoftwareApplication","name":x.title,"applicationCategory":(x.sec==="pc"?"UtilitiesApplication":"DiagnosticApplication"),"operatingSystem":"Windows 7 / 8 / 10 / 11","softwareVersion":x.ver,"fileSize":x.size,"description":progDesc(x),"inLanguage":(LOCS[LANG]||"ru-RU"),"url":itemUrl(x),"offers":{"@type":"Offer","price":"0","priceCurrency":"RUB"},"interactionStatistic":[{"@type":"InteractionCounter","interactionType":"https://schema.org/ViewAction","userInteractionCount":st.v},{"@type":"InteractionCounter","interactionType":"https://schema.org/DownloadAction","userInteractionCount":st.d}]};
    if(sh)o.image=SITE+"/"+sh.replace(/^\//,"");
    s.textContent=JSON.stringify(o);
  }catch(e){}
}
function renderItemStats(x){
  const ds=document.getElementById("dStats");if(!ds||!x)return;
  const s=statsOf(x);ds.innerHTML="";
  const mk=(lab,val)=>{const w=el("span","dstat");w.append(el("b","",fmtNum(val)),el("span","",lab));return w;};
  ds.append(mk(tr("просмотров"),s.v),mk(tr("скачиваний"),s.d));
}
function renderRelated(x){
  const box=document.getElementById("dRelated");if(!box)return;box.innerHTML="";
  const out=DB.filter(i=>i.id!==x.id&&i.cat===x.cat).sort((a,b)=>statsOf(b).v-statsOf(a).v).slice(0,4);
  if(out.length<4){DB.filter(i=>i.id!==x.id&&i.sec===x.sec&&out.indexOf(i)<0).sort((a,b)=>statsOf(b).v-statsOf(a).v).forEach(i=>{if(out.length<4)out.push(i);});}
  if(!out.length)return;
  box.appendChild(el("h3","",tr("Похожие программы")));
  const g=el("div","grid relgrid");out.forEach(i=>g.appendChild(makeCard(i)));box.appendChild(g);
}
function el(t,c,tx){const e=document.createElement(t);if(c)e.className=c;if(tx!==undefined)e.textContent=tx;return e;}
function init(){const uq=new URLSearchParams(location.search).get("q");if(uq)document.getElementById("q").value=uq;syncClearBtn();document.querySelectorAll(".cat b").forEach(b=>{const k=b.id.slice(2);b.textContent=k==="all"?DB.length:DB.filter(x=>x.cat===k).length});document.querySelectorAll(".fsec b").forEach(b=>{const k=b.id.slice(3);b.textContent=DB.filter(x=>x.sec===k).length});buildRail();setSearchPh();try{if(!localStorage.getItem("ck")){var _ckb=document.getElementById("ckBar");if(_ckb)_ckb.classList.add("on");}}catch(e){}updateGuidesTab();updateEcuTab();updateFusesTab();draw();{const uc=new URLSearchParams(location.search).get("cat");if(uc){const cb=Array.prototype.find.call(document.querySelectorAll(".cat"),x=>x.getAttribute("onclick")==="setCat('"+uc+"',this)");if(cb)setCat(uc,cb);}}var _sr=sectionHit(location.hash);if(_sr){location.replace(_sr);return;}if(location.hash.indexOf("#item/")===0){const _id=parseInt(location.hash.slice(6),10);if(DB.some(x=>x.id===_id))openItem(_id);}else if(!location.hash&&!new URLSearchParams(location.search).get("cat")&&!uq){const _us=new URLSearchParams(location.search).get("sec");const _tb=(_us==="all")?document.getElementById("tabAll"):(_us==="auto")?document.getElementById("tabAuto"):(_us==="pc")?document.getElementById("tabPc"):(_us==="drv")?document.getElementById("tabDrv"):null;if(_tb)setSec(_us,_tb);else goHome();}else if(uq&&!location.hash&&!new URLSearchParams(location.search).get("cat")){document.getElementById("homeView").style.display="none";document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));const _ta=document.getElementById("tabAll");if(_ta)_ta.classList.add("active");document.getElementById("listView").style.display="block";page=1;draw();}}
function setSec(s,b){sec=s;cat="all";page=1;fromHome=false;const hv=document.getElementById("homeView");if(hv)hv.style.display="none";document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");document.querySelectorAll(".cat").forEach(x=>x.classList.remove("active"));const fc=document.querySelector(".cat");if(fc)fc.classList.add("active");const hd=(s==="all")?tr("Весь каталог программ"):b.textContent;document.getElementById("heading").textContent=hd;syncSecBtns(s);back();draw();pushList();document.title=hd+" — SOFTBASE";setCanonical(SITE+"/");setMetaDesc(null);setItemJsonLd(null);}
function setCat(c,b){sec="all";cat=c;page=1;fromHome=false;const hv=document.getElementById("homeView");if(hv)hv.style.display="none";document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));const ft=document.getElementById("tabAll");if(ft)ft.classList.add("active");document.querySelectorAll(".cat").forEach(x=>x.classList.remove("active"));b.classList.add("active");const hd=b.querySelector("span").textContent;document.getElementById("heading").textContent=hd;syncSecBtns("all");back();draw();pushList();document.title=hd+" — SOFTBASE";setCanonical(SITE+"/");setMetaDesc(null);setItemJsonLd(null);}
function resetAll(){sec="all";cat="all";page=1;sortBy="pop";topOnly=false;fromHome=false;var _tc=document.getElementById("topChip");if(_tc)_tc.classList.remove("on");var _ss=document.getElementById("sortSel");if(_ss)_ss.value="pop";document.getElementById("q").value="";syncClearBtn();syncSecBtns("");goHome();draw();}
function getHost(u){try{return new URL(u).hostname.replace("www.","")}catch(e){return "official"}}
const svgAuto="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%231a68f0'/><text x='32' y='41' font-size='26' font-weight='bold' fill='white' text-anchor='middle' font-family='Arial'>OBD</text></svg>";const svgPc="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%23059669'/><text x='32' y='41' font-size='24' font-weight='bold' fill='white' text-anchor='middle' font-family='Arial'>EXE</text></svg>";const svgDrv="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><rect width='64' height='64' rx='14' fill='%23d97706'/><text x='32' y='41' font-size='24' font-weight='bold' fill='white' text-anchor='middle' font-family='Arial'>USB</text></svg>";function getFallback(x){return x.sec==="drv"?svgDrv:(x.sec==="pc"?svgPc:svgAuto);}function makeIcon(x){
  const c=document.createElement("canvas"); c.width=96; c.height=96;
  const ctx=c.getContext("2d");
  const colors={bmw:"#0066b1",mb:"#1e293b",vag:"#003366",toyota:"#eb0a1e",ford:"#003478",mazda:"#910a2d",renault:"#b45309",psa:"#1a4f8b",tuning:"#7c3aed",prog:"#b45309",bases:"#0f766e",drv:"#d97706",pc:"#4f46e5"};
  ctx.fillStyle=colors[x.cat]||"#1a68f0";
  ctx.beginPath(); ctx.roundRect(0,0,96,96,20); ctx.fill();
  ctx.fillStyle="#ffffff"; ctx.font="bold 26px Arial"; ctx.textAlign="center"; ctx.textBaseline="middle";
  const w=x.title.replace(/[^a-zA-Zа-яА-Я0-9]/g," ").trim().split(/\s+/);
  ctx.fillText(w[0].slice(0,3).toUpperCase(),48,50);
  return c.toDataURL("image/png");
}
function matchDomain(x){
  const t=x.title.toLowerCase();
  const rules=[
    ["bmw","bmw.com"],["bimmer","bimmercode.app"],["mini","mini.com"],
    ["mercedes","mercedes-benz.com"],["xentry","mercedes-benz.com"],["vediamo","mercedes-benz.com"],["monaco","mercedes-benz.com"],
    ["odis","volkswagen.com"],["vcds","ross-tech.com"],["etka","volkswagen.com"],["elsa","volkswagen.com"],["vag","volkswagen.com"],
    ["forscan","forscan.org"],["scanmatik","scanmatik.ru"],["сканматик","scanmatik.ru"],
    ["pcmflash","pcmflash.ru"],["bitbox","bitbox.ru"],["combiloader","almisoft.ru"],["chiploader","chipsoft.com.ua"],["chipsoft","chipsoft.com.ua"],
    ["winols","evc.de"],["ecm titanium","alientech-tools.com"],["kess","alientech-tools.com"],["ksuite","alientech-tools.com"],
    ["flex","magicmotorsport.com"],["autotuner","autotuner-tool.com"],["mdflasher","mdflasher.ru"],
    ["mongoose","drewtech.com"],["toyota","toyota-tech.eu"],["techstream","toyota-tech.eu"],["honda","honda.com"],["nissan","nissan-global.com"],["leafspy","leafspy.com"],
    ["hyundai","hyundai.com"],["kia","kia.com"],["renault","renault.com"],["renolink","renault.com"],["can clip","renault.com"],
    ["vida","volvocars.com"],["dice volvo","volvocars.com"],["volvo","volvotrucks.com"],["peugeot","peugeot.com"],["diagbox","peugeot.com"],["opel","opel.com"],
    ["jlr","jaguarlandrover.com"],["porsche","porsche.com"],["fiat","multiecuscan.net"],["multiecuscan","multiecuscan.net"],
    ["mitsubishi","mitsubishi-motors.com"],["subaru","subaru.com"],["suzuki","suzuki.com"],["mazda","mazda.com"],["ford","ford.com"],
    ["scania","scania.com"],["man cats","man.eu"],["caterpillar","cat.com"],["daf","daf.com"],["cummins","cummins.com"],
    ["wabco","wabco-auto.com"],["allison","allisontransmission.com"],["jaltest","jaltest.com"],["bosch","bosch-diagnostics.com"],
    ["autodata","autodata-group.com"],["haynespro","haynespro.com"],["mitchell","mitchell1.com"],["alldata","alldata.com"],
    ["john deere","deere.com"],["jcb","jcb.com"],["perkins","perkins.com"],["cnh","cnhindustrial.com"],["zf","zf.com"],
    ["tesla","tesla.com"],["stag","ac.com.pl"],["lovato","lovatogas.com"],["brc","brc.it"],["digitronic","digitronicgas.ru"],
    ["launch","x431.com"],["thinkdiag","thinkcar.com"],["autocom","autocom.se"],["delphi","delphiautoparts.com"],
    ["vvdi","xhorsetool.com"],["xgpro","xgecu.com"],["tango","scorpio-lk.com"],
    ["ftdi","ftdichip.com"],["ch340","wch-ic.com"],["openport","tactrix.com"],["prolific","prolific.com.tw"],
    ["silicon labs","silabs.com"],["mongoose","drewtech.com"],["obdlink","obdlink.com"],
    ["7-zip","7-zip.org"],["winrar","win-rar.com"],["notepad++","notepad-plus-plus.org"],["hxd","mh-nexus.de"],
    ["qbittorrent","qbittorrent.org"],["utorrent","utorrent.com"],["rustdesk","rustdesk.com"],["anydesk","anydesk.com"],
    ["teamviewer","teamviewer.com"],["rufus","rufus.ie"],["crystaldisk","crystalmark.info"],["aida64","aida64.com"],
    ["veracrypt","veracrypt.fr"],["everything","voidtools.com"],["revo","revouninstaller.com"],["vlc","videolan.org"],
    ["foxit","foxit.com"],["libreoffice","libreoffice.org"],["chrome","google.com"],["firefox","mozilla.org"],
    ["telegram","telegram.org"],["sharex","getsharex.com"],["obs","obsproject.com"],["windirstat","windirstat.net"],
    ["cpu-z","cpuid.com"],["keepassxc","keepassxc.org"],["imgburn","imgburn.com"],["wiztree","diskanalyzer.com"],
    ["virtualbox","virtualbox.org"],["vmware","vmware.com"],["aomei","aomeitech.com"],["putty","putty.org"],
    ["filezilla","filezilla-project.org"],["winscp","winscp.net"],["irfanview","irfanview.com"],["sumatrapdf","sumatrapdfreader.org"],
    ["bleachbit","bleachbit.org"],["radmin","radmin-vpn.com"],["ventoy","ventoy.net"],["java","java.com"],
    ["adobe","adobe.com"],["winmerge","winmerge.org"],["greenshot","getgreenshot.org"],["handbrake","handbrake.fr"],
    ["whatsapp","whatsapp.com"],["bitwarden","bitwarden.com"],["aimp","aimp.ru"],["paint.net","getpaint.net"],
    ["gimp","gimp.org"],["audacity","audacityteam.org"],["recuva","ccleaner.com"],["speccy","ccleaner.com"],
    ["balenaetcher","balena.io"],["peazip","peazip.github.io"],["fancontrol","getfancontrol.com"],["powertoys","microsoft.com"],
    ["visual c++","microsoft.com"],["directx","microsoft.com"],["process explorer","microsoft.com"],["autoruns","microsoft.com"]
  ];
  for(const [k,d] of rules){ if(t.includes(k)) return d; }
  const h=getHost(x.link);
  if(!h||h==="t.me"||h==="official"||h==="github.com"||h.endsWith("githubusercontent.com")) return null;
  if(h.endsWith("sysinternals.com")) return "learn.microsoft.com/en-us/sysinternals/downloads/";
  return h;
}
function setSmartPic(img,x){
  img.onload=null;
  const src=(typeof ICONS!=="undefined")?ICONS[x.id]:null;
  if(!src){ img.src=makeIcon(x); return; }
  img.onerror=function(){ this.onerror=null; this.src=makeIcon(x); };
  img.src=src;
}
function toggleTop(){topOnly=!topOnly;page=1;var b=document.getElementById("topChip");if(b)b.classList.toggle("on",topOnly);if(!homeVisible())back();draw();if(!homeVisible())pushList();}
function progHref(x){var f=x&&x.file;if(!f)return null;return ((LANG!=="ru")?"en/":"")+"prog/"+f;}
function goProg(x){try{bumpStat(x.id,"v");}catch(e){}var h=progHref(x);if(h){location.href=h;}else{openItem(x.id,homeVisible());}}
function makeCard(x){
  const d=el("div","card"+(TOP_IDS[x.id]?" card-top-item":""));d.tabIndex=0;d.setAttribute("role","button");d.setAttribute("aria-label",tr("Открыть описание: ")+x.title);
  d.onclick=()=>goProg(x);
  d.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();goProg(x);}};
  const w=el("div");const ct=el("div","card-top");const im=el("img","app-pic");im.alt="";im.loading="lazy";im.decoding="async";setSmartPic(im,x);
  const inf=el("div");const _td=el("div","title",x.title);if(TOP_IDS[x.id]){_td.append(el("span","top-badge",tr("★ ТОП")));}
  inf.append(_td,el("div","meta",tr(x.catName)+" • v"+x.ver+" • "+locSize(x.size)));
  ct.append(im,inf);w.append(ct,el("div","desc",progDesc(x)));const _st=el("span","cstat",statShort(x));_st.title=statTitle(x);w.appendChild(_st);
  const cf=el("div","cfoot");cf.append(el("span","",tr("Источник: ")+getHost(x.link)),el("span","",tr("Скачать →")));
  d.append(w,cf);return d;
}
function normQ(s){return (s||"").toLowerCase().replace(/ё/g,"е").replace(/[^a-z0-9а-я]+/g," ").trim();}
function searchCross(q){
  var nq=normQ(q); if(!nq) return {ecu:[],guides:[]};
  var parts=nq.split(/\s+/).filter(Boolean);
  var ecu=[];
  var mods=(typeof ECU_MODULES!=="undefined"&&ECU_MODULES)?ECU_MODULES:[];
  var schemes=(typeof ECU_SCHEMES!=="undefined"&&ECU_SCHEMES)?ECU_SCHEMES:[];
  var modByN={}; for(var i=0;i<mods.length;i++) modByN[mods[i].n]=mods[i];
  for(var i=0;i<schemes.length;i++){
    var s=schemes[i]; var m=modByN[s.n]||null;
    var hay=normQ((s.name||"")+" "+(s.id||"")+" "+(m?((m.en||"")+" "+(m.ru||"")+" "+(m.badge||"")+" "+(m.cars||"")):""));
    var ok=true; for(var k=0;k<parts.length;k++){ if(hay.indexOf(parts[k])===-1){ok=false;break;} }
    if(ok) ecu.push({s:s,m:m});
  }
  var guides=[];
  var gl=(typeof GUIDE_LINKS!=="undefined"&&GUIDE_LINKS)?GUIDE_LINKS:[];
  for(var j=0;j<gl.length;j++){
    var g=gl[j];
    var hay2=normQ((g.title||"")+" "+(g.titleEn||"")+" "+(g.intro||"")+" "+(g.introEn||"")+" "+(g.cat||"")+" "+(g.catEn||"")+" "+(g.id||""));
    var ok2=true; for(var k2=0;k2<parts.length;k2++){ if(hay2.indexOf(parts[k2])===-1){ok2=false;break;} }
    if(ok2) guides.push(g);
  }
  var fuses=[];
  var fs=(typeof FUSES_SEARCH!=="undefined"&&FUSES_SEARCH)?FUSES_SEARCH:[];
  for(var fi=0;fi<fs.length;fi++){
    var fe0=fs[fi];if(fe0[6]&&fe0[6]!==LANG)continue;
    var hayF=fe0.hay||(fe0.hay=normQ((fe0[0]||'')+' '+(fe0[2]||'')+' '+(fe0[4]||'')+' '+(fe0[5]||'')));
    var okF=true;
    for(var fk=0;fk<parts.length;fk++){ if(hayF.indexOf(parts[fk])===-1){ okF=false; break; } }
    if(okF) fuses.push(fe0);
  }
  return {ecu:ecu,guides:guides,fuses:fuses};
}
function renderCrossResults(q){
  if(String(q||"").trim())loadFuses();
  var box=document.getElementById("crossResults"); if(!box) return;
  var r=searchCross(q);
  var has=(r.ecu.length||r.guides.length||(r.fuses&&r.fuses.length));
  if(!q || !String(q).trim() || !has){ box.style.display="none"; box.innerHTML=""; return; }
  var pre=(LANG!=="ru")?"en/":"";
  box.style.display="block"; box.innerHTML="";
  box.appendChild(el("div","xres-h",tr("Найдено в распиновках ЭБУ и инструкциях")));
  if(r.ecu.length){
    var sec=el("div","xres-sec");
    sec.appendChild(el("div","xres-l",tr("Распиновки ЭБУ / BCM")));
    var list=el("div","xres-list");
    var max=Math.min(r.ecu.length,12);
    for(var i=0;i<max;i++){
      var it=r.ecu[i], s=it.s, m=it.m;
      var a=el("a","xres-a"); a.href=pre+"ecu/"+s.id+".html";
      a.appendChild(document.createTextNode(s.name||s.id));
      var sm=document.createElement("small");
      var mname=m?(LANG==="en"?(m.en||m.ru||("Module "+m.n)):(m.ru||m.en||("Модуль "+m.n))):("Module "+s.n);
      sm.textContent=" · "+tr(mname);
      a.appendChild(sm);
      list.appendChild(a);
    }
    if(r.ecu.length>max){ list.appendChild(el("span","xres-more","+"+(r.ecu.length-max)+" "+tr("ещё"))); }
    sec.appendChild(list); box.appendChild(sec);
  }
  if(r.guides.length){
    var sec2=el("div","xres-sec");
    sec2.appendChild(el("div","xres-l",tr("Инструкции")));
    var list2=el("div","xres-list");
    var max2=Math.min(r.guides.length,8);
    for(var j=0;j<max2;j++){
      var gg=r.guides[j];
      var a2=el("a","xres-a"); a2.href=pre+"guides/"+gg.id+".html";
      a2.appendChild(document.createTextNode(gTxt(gg,"title")));
      list2.appendChild(a2);
    }
    if(r.guides.length>max2){ list2.appendChild(el("span","xres-more","+"+(r.guides.length-max2)+" "+tr("ещё"))); }
    sec2.appendChild(list2); box.appendChild(sec2);
  }
  if(r.fuses&&r.fuses.length){
    var sec3=el("div","xres-sec");
    sec3.appendChild(el("div","xres-l",tr("Предохранители")));
    var list3=el("div","xres-list");
    var max3=Math.min(r.fuses.length,10);
    var blab={front:(LANG==="en"?"Cabin":"Салон"),rear:(LANG==="en"?"Luggage":"Багажник"),battery:(LANG==="en"?"Battery":"АКБ"),engine:(LANG==="en"?"Engine bay":"Под капотом")};
    for(var f3=0;f3<max3;f3++){
      var fe=r.fuses[f3];
      var a3=el("a","xres-a"); a3.href=pre+"fuses/"+fe[0]+".html?block="+fe[1];
      var fdesc=(LANG==="en"?(fe[5]||fe[4]):(fe[4]||fe[5]));
      a3.appendChild(document.createTextNode(fe[2]+(fe[3]?" | "+String(fe[3]).replace(".",",")+"A":"")+" — "+fdesc));
      var sm3=document.createElement("small");
      sm3.textContent=" · "+((LANG==="en"?fe[8]:fe[7])||blab[fe[1]]||fe[1])+" · "+String(fe[0]).replace(/-/g," ").toUpperCase();
      a3.appendChild(sm3);
      list3.appendChild(a3);
    }
    if(r.fuses.length>max3){ list3.appendChild(el("span","xres-more","+"+(r.fuses.length-max3)+" "+tr("ещё"))); }
    sec3.appendChild(list3); box.appendChild(sec3);
  }
}
function draw(){
  const q=document.getElementById("q").value.toLowerCase();
  const g=document.getElementById("grid");if(!g)return;g.innerHTML="";
  renderCrossResults(document.getElementById("q").value);
  const items=DB.filter(x=>(sec==="all"||x.sec===sec)&&(cat==="all"||x.cat===cat)&&(!topOnly||TOP_IDS[x.id])&&(!q||x.title.toLowerCase().includes(q)||x.short.toLowerCase().includes(q)||progDesc(x).toLowerCase().includes(q)));
  if(sortBy==="pop")items.sort((a,b)=>statsOf(b).v-statsOf(a).v||((TOP_IDS[b.id]?1:0)-(TOP_IDS[a.id]?1:0))||a.id-b.id);
  else if(sortBy==="new")items.sort((a,b)=>b.id-a.id);
  else if(sortBy==="name")items.sort((a,b)=>a.title.localeCompare(b.title,LANG==="ru"?"ru":LANG));
  else items.sort((a,b)=>((TOP_IDS[b.id]?1:0)-(TOP_IDS[a.id]?1:0))||(a.id-b.id));
  const pages=Math.max(1,Math.ceil(items.length/PER));
  if(page>pages)page=pages;if(page<1)page=1;
  const start=(page-1)*PER;const view=items.slice(start,start+PER);
  view.forEach((x,i)=>{g.appendChild(makeCard(x));});
  if(!items.length){const em=el("div","meta",tr("Ничего не найдено. Попробуйте другой фильтр или выберите другую вкладку."));em.style.gridColumn="1/-1";em.style.padding="18px 4px";g.appendChild(em);}
  const lc=document.getElementById("listCount");
  if(lc)lc.textContent=items.length?(tr("Найдено программ: ")+fmtNum(items.length)+(pages>1?(" · "+tr("страница ")+page+" "+tr("из ")+pages):"")):"";
  renderPager(pages);
}
function renderPager(pages){
  const nav=document.getElementById("pager");if(!nav)return;nav.innerHTML="";
  if(pages<=1)return;
  const mk=(txt,p,cls,dis,aria)=>{const b=el("button",cls||"",txt);b.type="button";if(aria)b.setAttribute("aria-label",aria);if(dis)b.disabled=true;else b.onclick=()=>goPage(p);return b;};
  nav.appendChild(mk("← "+tr("Назад"),page-1,"",page<=1,tr("Предыдущая страница")));
  const nums=[];for(let i=1;i<=pages;i++){if(i===1||i===pages||Math.abs(i-page)<=2)nums.push(i);else if(nums[nums.length-1]!=="…")nums.push("…");}
  nums.forEach(n=>{
    if(n==="…"){nav.appendChild(el("span","pg-dots","…"));return;}
    if(n===page){const c=el("span","on",String(n));c.setAttribute("aria-current","page");nav.appendChild(c);}
    else nav.appendChild(mk(String(n),n,"",false,tr("Страница ")+n));
  });
  nav.appendChild(mk(tr("Вперёд")+" →",page+1,"",page>=pages,tr("Следующая страница")));
  nav.appendChild(el("span","pager-info",tr("Страница ")+page+" "+tr("из ")+pages));
}
function goPage(n){
  if(!Number.isFinite(n))return;
  page=n;draw();pushList();
  scrollTopSmooth(pageScrollTarget());
}
function pageScrollTarget(){
  try{
    var lv=document.getElementById("listView");
    if(lv&&lv.style.display!=="none"){
      var anchor=document.getElementById("grid")||lv;
      var hd=document.querySelector("header");
      var hh=hd?hd.getBoundingClientRect().height:0;
      var y=anchor.getBoundingClientRect().top+(window.pageYOffset||document.documentElement.scrollTop||0)-hh-12;
      return Math.max(0,Math.round(y));
    }
  }catch(e){}
  return 0;
}
function scrollTopSmooth(target){
  target=Math.max(0,Math.round(target||0));
  try{
    const rm=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start=window.pageYOffset||document.documentElement.scrollTop||0;
    const dist=Math.abs(start-target);
    if(rm||dist<=1){window.scrollTo(0,target);return;}
    const t0=performance.now(),dur=Math.min(700,220+dist*0.25);let done=false;
    function step(t){const k=Math.min(1,Math.max(0,(t-t0)/dur));const e=1-Math.pow(1-k,3);window.scrollTo(0,Math.round(start+(target-start)*e));if(k<1)requestAnimationFrame(step);else done=true;}
    requestAnimationFrame(step);
    setTimeout(function(){if(!done&&Math.abs((window.pageYOffset||0)-target)>1)window.scrollTo(0,target);},dur+180);
  }catch(e){window.scrollTo(0,target);}
}
function setSort(v){sortBy=v||"pop";page=1;draw();pushList();}
let gTimer=null,curId=null;
const sbUrl="https://"+"uyycnfhintiohzgbunit"+".supabase.co";
const sbKey="sb_publishable_20oYuzKP7U0W4gBYZCNJWg_U0GlGmCi";
let sb=null;function getSb(){if(sb)return sb;try{if(window.supabase)sb=window.supabase.createClient(sbUrl,sbKey);}catch(e){}return sb;}function loadSbFallback(){if(window.__sbLoad||getSb())return;window.__sbLoad=1;var s=document.createElement("script");s.src="https://unpkg.com/@supabase/supabase-js@2";s.crossOrigin="anonymous";s.onload=function(){getSb();updateAuthUI();statsInit();var dv=document.getElementById("detailView");if(dv&&dv.style.display!=="none"&&curId!=null)renderCmts(curId);};document.head.appendChild(s);}
let curUser=null;

async function syncUser(){
  const _sb=getSb();
  if(!_sb){ updateAuthUI(); return; }
  try{
    const {data}=await _sb.auth.getUser();
    curUser=data&&data.user?data.user:null;
  }catch(e){ curUser=null; }
  updateAuthUI();
}
function getUser(){ return curUser; }
function updateAuthUI(){
  const btn=document.getElementById("authBtn");
  const lo=document.getElementById("logoutBtn");
  const cn=document.getElementById("cName");
  if(curUser){
    const nick=(curUser.user_metadata&&curUser.user_metadata.name)||curUser.email.split("@")[0];
    btn.textContent="👤 "+nick; btn.classList.add("logged");
    if(lo) lo.style.display="block";
    if(cn){ cn.value=nick; cn.readOnly=true; cn.style.background="#f1f5f9"; }
  } else {
    btn.textContent=tr("Войти / Регистрация"); btn.classList.remove("logged");
    if(lo) lo.style.display="none";
    if(cn){ cn.value=""; cn.readOnly=false; cn.style.background="#fff"; }
  }
  const sr=document.getElementById("sendCmtBtn");
  if(sr) sr.textContent=curUser?tr("Отправить комментарий"):tr("Войти и оставить отзыв");
}
let authMode="in";
function switchAuthTab(m){
  authMode=m;
  document.getElementById("tabIn").classList.toggle("active",m==="in");
  document.getElementById("tabReg").classList.toggle("active",m==="reg");
  document.getElementById("uLogin").style.display=(m==="reg")?"block":"none";
  document.getElementById("uPass").autocomplete=(m==="reg")?"new-password":"current-password";
  document.getElementById("authSubmitBtn").textContent=(m==="in")?tr("Войти на сайт"):tr("Зарегистрироваться");
}
function openAuth(){
  const fb=document.getElementById("authFormBox");
  const pb=document.getElementById("profileBox");
  if(curUser){
    fb.style.display="none"; pb.style.display="block";
    document.getElementById("profNick").textContent=tr("Никнейм: ")+((curUser.user_metadata&&curUser.user_metadata.name)||curUser.email.split("@")[0]);
    document.getElementById("profEmail").textContent="Email: "+curUser.email;
  } else {
    fb.style.display="block"; pb.style.display="none";
    switchAuthTab("in");
  }
  openModal("m-auth");
}
async function doAuth(btn){
  const _sb=getSb();
  if(!_sb){ alert(tr("Сервис аккаунтов временно недоступен. Проверьте подключение к интернету и попробуйте позже.")); return; }
  const n=document.getElementById("uLogin").value.trim();
  const em=document.getElementById("uEmail").value.trim();
  const pw=document.getElementById("uPass").value.trim();
  if(!em.includes("@")){ alert(tr("Введите корректный Email")); return; }
  if(pw.length<6){ alert(tr("Пароль должен быть минимум 6 символов")); return; }
  const old=btn.textContent; btn.textContent=tr("Подождите..."); btn.disabled=true;
  let res;
  if(authMode==="in"){
    res=await _sb.auth.signInWithPassword({email:em,password:pw});
  } else {
    if(n.length<2){ alert(tr("Введите никнейм (минимум 2 символа)")); btn.textContent=old; btn.disabled=false; return; }
    res=await _sb.auth.signUp({email:em,password:pw,options:{data:{name:n}}});
  }
  btn.textContent=old; btn.disabled=false;
  if(res.error){ alert(tr("Ошибка: ")+res.error.message); return; }
  await syncUser();
  closeModal("m-auth");
}
async function doLogout(){
  const _sb=getSb(); if(_sb){ try{ await _sb.auth.signOut(); }catch(e){} }
  curUser=null;
  updateAuthUI();
  closeModal("m-auth");
}
function startGate(title,sub,url){
  document.getElementById("detailView").style.display="none";
  document.getElementById("gateView").style.display="block";
  const tg=/^https?:\/\/(t\.me|telegram\.me)\//i.test(url);
  document.getElementById("gTitle").textContent=(tg?tr("Переход: "):tr("Загрузка: "))+title;
  document.getElementById("gSub").textContent=sub;
  document.getElementById("gTimerBox").style.display="block";
  document.getElementById("gReadyBox").style.display="none";
  const fl=document.getElementById("gFinalLink"); fl.href=url;
  fl.onclick=function(){ if(curId!=null){ bumpStat(curId,"d"); const _x=DB.find(i=>i.id===curId); if(_x) renderItemStats(_x); } };
  fl.textContent=tg?tr("✈ ОТКРЫТЬ В TELEGRAM"):tr("⬇ СКАЧАТЬ УСТАНОВЩИК СЕЙЧАС");
  if(tg) fl.removeAttribute("download"); else fl.setAttribute("download","");
  document.getElementById("gHint").textContent=tg?tr("Пожалуйста, подождите 5 секунд — сейчас откроется ссылка на Telegram-канал с программой..."):tr("Пожалуйста, подождите 5 секунд — формируется прямая ссылка на официальный загрузчик...");
  document.getElementById("gHintAfter").textContent=tg?tr("Если переход не начался автоматически, нажмите на зеленую кнопку выше."):tr("Если загрузка не началась автоматически, нажмите на зеленую кнопку выше.");
  let secLeft=5;
  document.getElementById("gSec").textContent=secLeft;
  if(gTimer) clearInterval(gTimer);
  gTimer=setInterval(()=>{
    secLeft--;
    document.getElementById("gSec").textContent=secLeft;
    if(secLeft<=0){
      clearInterval(gTimer);
      document.getElementById("gTimerBox").style.display="none";
      document.getElementById("gReadyBox").style.display="block";
      try{window.dispatchEvent(new Event("resize"));}catch(e){}
    }
  },1000);
  window.scrollTo(0,0);
  try{window.dispatchEvent(new Event("resize"));}catch(e){}
}
function backToItem(){
  if(gTimer) clearInterval(gTimer);
  document.getElementById("gateView").style.display="none";
  document.getElementById("detailView").style.display="block";
}
function addVerRow(box,name,sub,url,cls,gid){
  const r=el("div","ver-row");
  const l=el("div"); l.append(el("div","title",name),el("div","meta",sub));
  const act=el("div","v-act");
  const a=el("button","v-btn "+cls,tr("⬇ Скачать"));
  a.type="button";
  a.style.border="none"; a.style.cursor="pointer";
  a.onclick=()=>startGate(name,sub,url);
  act.append(a);
  if(gid){
    const g=el("button","v-btn g-btn",tr("📘 Инструкция"));
    g.type="button"; g.style.border="none"; g.style.cursor="pointer";
    g.onclick=()=>openGuide(gid,curId);
    act.append(g);
  }
  r.append(l,act); box.appendChild(r);
}
async function renderCmts(id){
  const box=document.getElementById("cmtList");
  if(!box) return;
  box.innerHTML=""; box.appendChild(el("div","meta",tr("Загрузка комментариев...")));
  let list=[];
  const _sb=getSb();
  if(_sb){
    try{
      const {data}=await _sb.from("comments").select("id,author,rate,body,created_at").eq("prog_id",Number(id)).order("id",{ascending:false});
      if(data) list=data;
    }catch(e){}
  }
  document.getElementById("cmtCount").textContent=list.length;
  box.innerHTML="";
  if(!list.length){
    box.appendChild(el("div","meta",tr(_sb?"Пока нет комментариев. Будьте первым, кто оставит отзыв об этой программе!":"Комментарии временно недоступны — нет связи с сервером отзывов.")));
    return;
  }
  list.forEach(c=>{
    const item=el("div","cmt-item");
    item.style.padding="14px 16px";
    const hd=el("div","cmt-head");
    hd.style.marginBottom="8px";
    const left=el("span");
    const au=el("span","cmt-author",c.author);
    au.style.color="#0f172a"; au.style.fontSize="14.5px";
    const st=el("span","","  "+c.rate);
    st.style.color="#f59e0b"; st.style.fontWeight="bold"; st.style.fontSize="16px"; st.style.letterSpacing="1px";
    left.append(au,st);
    let dt="";
    if(c.created_at){
      const dObj=new Date(c.created_at);
      const lc=LOCS[LANG]||"ru-RU";dt=dObj.toLocaleDateString(lc)+tr(" в ")+dObj.toLocaleTimeString(lc,{hour:"2-digit",minute:"2-digit"});
    }
    const timeEl=el("span","",dt);
    timeEl.style.color="#64748b"; timeEl.style.fontSize="12.5px";
    hd.append(left,timeEl);
    const txt=el("div","desc",c.body);
    txt.style.color="#111827"; txt.style.fontSize="14.5px"; txt.style.lineHeight="1.55"; txt.style.marginBottom="0";
    item.append(hd,txt);
    box.appendChild(item);
  });
}
async function sendReview(){
  if(!curUser){ openAuth(); return; }
  const _sb=getSb();
  if(!_sb){ alert(tr("Сервер отзывов временно недоступен. Попробуйте позже.")); return; }
  const txt = document.getElementById("cText").value.trim();
  if(!txt){ alert(tr("Напишите текст отзыва!")); return; }
  const btn = document.getElementById("sendCmtBtn");
  btn.disabled = true; btn.textContent = tr("Сохранение...");
  try {
    const nick = (curUser.user_metadata && curUser.user_metadata.name) || "Пользователь";
    const rate = document.getElementById("cRate").value || "★★★★★";
    const res = await _sb.from("comments").insert([{ prog_id: Number(curId), author: nick, rate: rate, body: txt }]);
    if(res.error){
      alert(tr("ОШИБКА SUPABASE: ") + res.error.message + "\n" + tr("Код: ") + res.error.code);
    } else {
      document.getElementById("cText").value = "";
      await renderCmts(curId);
    }
  } catch(e) {
    alert(tr("ОШИБКА СКРИПТА: ") + e.message);
  }
  btn.disabled = false; btn.textContent = tr("Отправить комментарий");
}
function escH(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
let fromHome=false,heroIdx=0,heroTimer=null,heroItems=[],heroHold=false;
function homeVisible(){var hv=document.getElementById("homeView");return !!(hv&&hv.style.display!=="none");}
function shotOf(x){var s=(typeof SHOTS!=="undefined")?SHOTS[x.id]:null;return s?((typeof s==="string")?s:s.src):null;}
function syncSecBtns(s){document.querySelectorAll(".fsec").forEach(b=>b.classList.toggle("active",b.getAttribute("data-fsec")===s));}
function setSecSide(s){var tb=document.querySelector('.tabs .tab[data-sec="'+s+'"]');if(tb)setSec(s,tb);}
function topWeekList(){
  var sorted=DB.slice().sort((a,b)=>statsOf(b).v-statsOf(a).v||((TOP_IDS[b.id]?1:0)-(TOP_IDS[a.id]?1:0))||a.id-b.id);var out=[],cnt={};
  sorted.forEach(x=>{if(out.length>=5)return;if((cnt[x.cat]||0)>=3)return;cnt[x.cat]=(cnt[x.cat]||0)+1;out.push(x);});
  if(out.length<5)sorted.forEach(x=>{if(out.length<5&&out.indexOf(x)<0)out.push(x);});
  return out.slice(0,5);
}
function buildRail(){
  var ol=document.getElementById("railTop");if(!ol)return;ol.innerHTML="";
  topWeekList().forEach((x,i)=>{
    var li=el("li","tw-item");li.tabIndex=0;li.setAttribute("role","button");li.setAttribute("aria-label",tr("Открыть описание: ")+x.title);
    li.onclick=()=>goProg(x);
    li.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();goProg(x);}};
    li.append(el("span","tw-n"+(i<3?" tw-hot":""),String(i+1)));
    var im=el("img","tw-ic");im.alt="";im.loading="lazy";setSmartPic(im,x);
    var inf=el("div","tw-inf");
    inf.append(el("div","tw-name",x.title));
    var sub=el("div","tw-sub");sub.append(el("span","",tr(x.catName)+" · "+fmtK(statsOf(x).v)+" "+tr("просм.")),el("span","tw-free",tr("Бесплатно")));
    inf.append(sub);li.append(im,inf);ol.appendChild(li);
  });
}
function heroList(){
  var out=[];
  ["bmw","vag","mb","toyota","tuning","pc"].forEach(c=>{var f=DB.find(x=>x.cat===c&&TOP_IDS[x.id]&&shotOf(x));if(f&&out.indexOf(f)<0)out.push(f);});
  DB.forEach(x=>{if(out.length<6&&TOP_IDS[x.id]&&shotOf(x)&&x.sec==="auto"&&out.indexOf(x)<0)out.push(x);});
  return out.slice(0,6);
}
function updateHero(){
  var sl=document.getElementById("heroSlides");if(!sl)return;
  Array.prototype.forEach.call(sl.children,(c,i)=>c.classList.toggle("on",i===heroIdx));
  var dots=document.getElementById("heroDots");if(dots){Array.prototype.forEach.call(dots.children,(d,i)=>d.classList.toggle("on",i===heroIdx));}
}
function heroGo(i){if(!heroItems.length)return;heroIdx=(i+heroItems.length)%heroItems.length;updateHero();}
function heroNav(d){heroGo(heroIdx+d);}
function heroPause(p){heroHold=!!p;}
function startHero(){
  if(heroTimer)clearInterval(heroTimer);
  heroTimer=setInterval(()=>{if(homeVisible()&&!heroHold)heroGo(heroIdx+1);},6000);
}
function fillHomeGrid(id,items,n){
  var g=document.getElementById(id);if(!g)return;g.innerHTML="";
  items.sort((a,b)=>statsOf(b).v-statsOf(a).v||((TOP_IDS[b.id]?1:0)-(TOP_IDS[a.id]?1:0))||a.id-b.id);
  items.slice(0,n).forEach((x,i)=>{g.appendChild(makeCard(x));});
}
function homeCatClick(c){
  var b=Array.prototype.find.call(document.querySelectorAll(".cat"),x=>(x.getAttribute("onclick")||"").indexOf("setCat('"+c+"'")>=0);
  if(b)setCat(c,b);
}
function renderHome(){
  var sl=document.getElementById("heroSlides");if(!sl)return;
  sl.innerHTML="";var dots=document.getElementById("heroDots");if(dots)dots.innerHTML="";
  heroItems=heroList();
  heroItems.forEach((x,i)=>{
    var s=el("div","slide"+(i===0?" on":""));
    var im=el("img","sl-img");im.src=shotOf(x);im.alt=x.title;im.loading=(i===0?"eager":"lazy");im.decoding="async";if(i===0)im.setAttribute("fetchpriority","high");
    var ov=el("div","sl-ov");
    ov.append(el("span","sl-tag",(x.sec==="auto"?tr("Автодиагностика"):tr("Софт для ПК"))+" · "+tr(x.catName)));
    ov.append(el("h2","sl-title",x.title));
    ov.append(el("p","sl-desc",progDesc(x)));
    var m=el("div","sl-meta");m.textContent="v"+x.ver+" • "+locSize(x.size)+" • "+fmtK(statsOf(x).v)+" "+tr("просм.")+" • "+tr("Бесплатно");ov.append(m);
    var b=el("button","sl-btn",tr("Смотреть →"));b.type="button";b.onclick=()=>goProg(x);ov.append(b);
    s.append(im,ov);sl.appendChild(s);
    if(dots){var dt=el("button","sl-dot"+(i===0?" on":""));dt.type="button";dt.setAttribute("aria-label",tr("Слайд")+" "+(i+1));dt.onclick=()=>{heroIdx=i;updateHero();};dots.appendChild(dt);}
  });
  heroIdx=0;updateHero();
  fillHomeGrid("homeAuto",DB.filter(x=>x.sec==="auto"),8);
  fillHomeGrid("homePc",DB.filter(x=>x.sec==="pc"),8);
  fillHomeGrid("homeDrv",DB.filter(x=>x.sec==="drv"),4);
  var cc=document.getElementById("homeCats");
  if(cc){cc.innerHTML="";["bmw","mb","vag","toyota","ford","renault","psa","tuning","bases"].forEach(c=>{
    var src=Array.prototype.find.call(document.querySelectorAll(".cat"),x=>(x.getAttribute("onclick")||"").indexOf("setCat('"+c+"'")>=0);if(!src)return;
    var sp=src.querySelector("span");var lbl=sp?sp.textContent:c;
    var cnt=DB.filter(x=>x.cat===c).length;
    var chip=el("button","hcat-chip",lbl+" ("+cnt+")");chip.type="button";chip.onclick=()=>homeCatClick(c);cc.appendChild(chip);
  });}
  var hg=document.getElementById("homeGuides");
  if(hg&&window.GUIDES){hg.innerHTML="";
    var pick=["bmw-carplay","odis-service-install","xentry-install","forscan"].map(id=>GUIDES.find(x=>x.id===id)).filter(Boolean);
    (pick.length?pick:GUIDES.slice(0,4)).slice(0,4).forEach(x=>{
      var c=el("div","gcard");c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("aria-label",tr("Открыть инструкцию: ")+gTxt(x,"title"));
      c.onclick=()=>openGuide(x.id);c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openGuide(x.id);}};
      c.append(el("span","gbadge",tr(x.cat)),el("div","gtitle",gTxt(x,"title")),el("div","gdesc",gTxt(x,"intro")));
      hg.appendChild(c);
    });
  }
}
function goHome(){
  if(gTimer)clearInterval(gTimer);
  fromHome=false;
  sec="all";cat="all";topOnly=false;page=1;
  var _tc=document.getElementById("topChip");if(_tc)_tc.classList.remove("on");
  ["detailView","gateView","guidesView","guideView","ecuView","ecuModView","ecuDetailView"].forEach(v=>{var e=document.getElementById(v);if(e)e.style.display="none";});
  var hv=document.getElementById("homeView");if(hv)hv.style.display="block";
  var lv=document.getElementById("listView");if(lv)lv.style.display="block";
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  var th=document.getElementById("tabHome");if(th)th.classList.add("active");
  document.querySelectorAll(".cat").forEach(x=>x.classList.remove("active"));
  var fc=document.querySelector(".cat");if(fc)fc.classList.add("active");
  var hd=document.getElementById("heading");if(hd)hd.textContent=tr("Весь каталог программ");
  syncSecBtns("");
  renderHome();buildRail();setSearchPh();draw();
  document.title=tr("SOFTBASE — Каталог автодиагностики и софта для ПК");
  page=1;setCanonical(SITE+"/");setMetaDesc(null);setItemJsonLd(null);
  setHash("");pushHome();
  window.scrollTo(0,0);
  startHero();
}
function openZoom(src,alt){var z=document.getElementById("imgZoom");if(!z)return;var zi=z.querySelector("img");zi.src=src;zi.alt=alt||"";z.classList.add("on");}
function renderShot(x){
  var box=document.getElementById("dShot");if(!box)return;box.innerHTML="";
  var wrapEl=box.closest?box.closest(".d-shot-wrap"):box.parentNode;
  var shots=(typeof SHOTS!=="undefined")?SHOTS:null;var s=shots?shots[x.id]:null;
  if(!s){ if(wrapEl)wrapEl.style.display="none"; return; }
  if(wrapEl)wrapEl.style.display="";
  var wrap=el("div","d-shot");
  var im=el("img","d-shot-img");im.alt=tr("Скриншот программы")+" — "+x.title;im.loading="eager";im.decoding="async";im.src=(typeof s==="string")?s:s.src;
  im.onerror=function(){ if(wrapEl)wrapEl.style.display="none"; };
  im.onclick=function(){openZoom(im.currentSrc||im.src,im.alt);};
  var cap=el("div","shot-cap",tr("Скриншот программы")+((typeof s==="object"&&s.credit)?" · "+s.credit:""));
  wrap.append(im,cap);
  box.append(wrap);
}

function fillSpecs(x){
  var _sp=specOf(x);
  document.getElementById("dMeta").textContent=tr(x.catName)+" • "+tr("Версия")+" "+x.ver+" • "+tr("Размер:")+" "+locSize(x.size)+" • "+(LANG==="ru"?"ОС:":"OS:")+" "+_sp.os+" ("+fmtBit(_sp.bit)+")";
  var _ds=document.getElementById("dSpecs");
  if(_ds){var _lb=(LANG==="ru")?{v:"Версия:",s:"Размер:",b:"Разрядность:",o:"ОС:"}:{v:"Version:",s:"Size:",b:"Architecture:",o:"OS:"};
    _ds.innerHTML="";
    var _c1=el("span");_c1.append(el("b","",_lb.v+" "),document.createTextNode(x.ver));_ds.appendChild(_c1);
    var _c2=el("span");_c2.append(el("b","",_lb.s+" "),document.createTextNode(locSize(x.size)));_ds.appendChild(_c2);
    var _c3=el("span","ds-bit");_c3.append(el("b","",_lb.b+" "),document.createTextNode(fmtBit(_sp.bit)));_ds.appendChild(_c3);
    var _c4=el("span","ds-os");_c4.append(el("b","",_lb.o+" "),document.createTextNode(_sp.os));_ds.appendChild(_c4);}
  var _rq=document.getElementById("dReq");
  if(_rq){_rq.innerHTML="";
    var _rl=(LANG==="ru")?{h:"Системные требования",os:"Операционная система",bit:"Разрядность",cpu:"Процессор",ram:"Оперативная память",disk:"Свободное место на диске",extra:"Дополнительные компоненты и оборудование"}:{h:"System requirements",os:"Operating system",bit:"Architecture",cpu:"Processor",ram:"Memory",disk:"Free disk space",extra:"Additional components and hardware"};
    var _sv=(LANG==="ru")?{cpu:_sp.cpu,ram:_sp.ram,disk:_sp.disk,extra:_sp.extra}:{cpu:_sp.cpuEn,ram:_sp.ramEn,disk:_sp.diskEn,extra:_sp.extraEn};
    _rq.appendChild(el("h3","d-req-h",_rl.h));
    var _tb=el("div","d-req-grid");
    [["os",_sp.os],["bit",fmtBit(_sp.bit)],["cpu",_sv.cpu],["ram",_sv.ram],["disk",_sv.disk],["extra",_sv.extra]].forEach(function(r){
      if(!r[1])return;
      var _row=el("div","d-req-row");_row.appendChild(el("span","d-req-k",_rl[r[0]]));_row.appendChild(el("span","d-req-v",String(r[1])));_tb.appendChild(_row);
    });
    _rq.appendChild(_tb);
  }
}
function fillTexts(x){
  var _df=document.getElementById("dFull");_df.innerHTML="";
  String(progFull(x)).split(/\n\s*\n/).forEach(function(p){if(p.trim())_df.appendChild(el("p","",p.trim()));});
  document.getElementById("dGuide").textContent=progGuide(x);
}
function openItem(id,fromHomeNav){
  curId=id;
  bumpStat(id,"v");
  guideFrom=null;
  fromHome=!!fromHomeNav;
  if(document.getElementById("detailView").style.display==="none")backState={p:page,y:(window.pageYOffset||0)};
  if(ROUTE_APPLY||BOOTING){setHash("#item/"+id);}else{pushUrl((homeVisible()?BASE:BASE+location.search)+"#item/"+id);}
  if(gTimer) clearInterval(gTimer);
  document.getElementById("gateView").style.display="none";
  const x=DB.find(i=>i.id===id);
  document.getElementById("listView").style.display="none";
  const _hv=document.getElementById("homeView"); if(_hv) _hv.style.display="none";
  const _gv=document.getElementById("guideView"); if(_gv) _gv.style.display="none";
  const _gs=document.getElementById("guidesView"); if(_gs) _gs.style.display="none";
  ["ecuView","ecuModView","ecuDetailView"].forEach(function(v){var e=document.getElementById(v);if(e)e.style.display="none";});
  document.getElementById("detailView").style.display="block";
  const di=document.getElementById("dImg"); di.alt=x.title; di.style.opacity=1; setSmartPic(di,x);
  const _dt=document.getElementById("dTitle");_dt.textContent=x.title;if(TOP_IDS[x.id]){_dt.append(el("span","top-badge",tr("★ ТОП")));}
  document.title=x.title+" — SOFTBASE";
  setCanonical(itemUrl(x));setMetaDesc(x.title+" — "+progDesc(x));setItemJsonLd(x);
  fillSpecs(x);fillTexts(x);
  if(!window.SPECS)loadOnce("specs.js",function(){if(curId===id)fillSpecs(x);});
  loadDetails(x).then(function(){if(curId===id)fillTexts(x);}).catch(function(){});
  document.getElementById("dShort").textContent=progDesc(x);
  renderItemStats(x);
  renderShot(x);
  const isTg=/^https?:\/\/(t\.me|telegram\.me)\//i.test(x.link);
  document.getElementById("dSrcText").textContent=(x.sec==="auto"?(isTg?tr("Ссылка в Telegram:"):tr("Прямая ссылка на файл:")):tr("Официальный источник:"))+" "+getHost(x.link);
  const box=document.getElementById("dVers"); box.innerHTML="";
  const gl=guidesFor(id);
  const g0=gl.length?gl[0].id:null;
  if(x.sec==="auto"){
    addVerRow(box,x.title,isTg?tr("Автософт доступен в Telegram-канале"):tr("Прямая загрузка установщика с сервера"),x.link,"",g0);
  } else {
    addVerRow(box,x.title+" — Windows 10 / 11 (64-bit / x64)",tr("Рекомендуемая версия для современных 64-разрядных систем"),x.link,"",g0);
    if(x.link86){
      addVerRow(box,x.title+" — Windows 7 / 8 / 10 (32-bit / x86)",tr("Для 32-разрядных операционных систем и старых ПК"),x.link86,"x86",g0);
    } else {
      let altUrl=null;
      if(getHost(x.link)==="github.com"){
        const mm=x.link.match(/^https?:\/\/github\.com\/([^\/]+)\/([^\/]+)/i);
        if(mm) altUrl=pr+"github.com/"+mm[1]+"/"+mm[2]+"/releases/latest";
      } else {
        const dom=matchDomain(x);
        if(dom) altUrl=pr+dom;
      }
      if(altUrl) addVerRow(box,tr("Все разрядности (x86 32-bit / x64 / Portable) на сайте разработчика"),tr("Выбор дистрибутива под вашу версию Windows"),altUrl,"alt",g0);
    }
  }
  renderItemGuides(id,gl);
  renderRelated(x);
  updateAuthUI();
  renderCmts(id);
  window.scrollTo(0,0);
}
function back(){if(gTimer)clearInterval(gTimer);guideFrom=null;const _dv=document.getElementById("detailView");const _wasDet=!!(_dv&&_dv.style.display!=="none");if(fromHome&&_wasDet){fromHome=false;goHome();if(backState){page=backState.p||1;draw();var _by=backState.y||0;backState=null;window.scrollTo(0,_by);}return;}fromHome=false;const _hv=document.getElementById("homeView");if(_hv)_hv.style.display="none";const _gv=document.getElementById("guideView");if(_gv)_gv.style.display="none";const _gs=document.getElementById("guidesView");if(_gs)_gs.style.display="none";["ecuView","ecuModView","ecuDetailView"].forEach(function(v){var e=document.getElementById(v);if(e)e.style.display="none";});setHash("");document.getElementById("gateView").style.display="none";document.getElementById("detailView").style.display="none";document.getElementById("listView").style.display="block";document.title=tr("SOFTBASE — Каталог автодиагностики и софта для ПК");setCanonical(SITE+"/");setMetaDesc(null);setItemJsonLd(null);if(backState){var _by2=backState.y||0;backState=null;window.scrollTo(0,_by2);}}
function showTab(id,b){document.querySelectorAll(".itab").forEach(x=>x.classList.remove("active"));b.classList.add("active");["t1","t2","t3"].forEach(t=>document.getElementById(t).style.display=(t===id?"block":"none"));}
let modalPrev=null;
function openModal(id){const m=document.getElementById(id);if(!m||m.style.display==="flex")return;modalPrev=document.activeElement;showModalSilent(id);try{history.pushState({sb:1,modal:id},"",location.href);}catch(e){}}
function closeModal(id){const m=document.getElementById(id);if(!m)return;m.style.display="none";if(modalPrev&&modalPrev.focus&&document.contains(modalPrev)){try{modalPrev.focus();}catch(e){}}modalPrev=null;if(history.state&&history.state.modal===id){try{history.back();}catch(e){}}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){document.querySelectorAll(".modal").forEach(m=>{if(m.style.display==="flex")closeModal(m.id);});}});
let guideFrom=null,gcat="all";
var BASE=(location.pathname&&location.pathname.charAt(0)==="/")?location.pathname:"/",ROUTE_APPLY=0,BOOTING=0,VIEW_URL="";
function curUrl(){return location.pathname+location.search+location.hash;}
function listUrl(){
  var p=new URLSearchParams();
  var qEl=document.getElementById("q"),q=qEl?qEl.value.trim():"";
  if(q)p.set("q",q);
  if(cat&&cat!=="all")p.set("cat",cat);else p.set("sec",sec||"all");
  if(topOnly)p.set("top","1");
  if(sortBy&&sortBy!=="pop")p.set("sort",sortBy);
  if(page>1)p.set("page",String(page));
  var s=p.toString();
  return BASE+(s?"?"+s:"");
}
function pushUrl(u){
  if(ROUTE_APPLY||BOOTING)return;
  try{
    if(u!==curUrl()){
      var cs=history.state||{sb:0};
      if(typeof cs.sb!=="number")cs.sb=0;
      cs.y=Math.round(window.pageYOffset||document.documentElement.scrollTop||0);
      history.replaceState(cs,"",location.href);
      history.pushState({sb:1},"",u);
    }
  }catch(e){}
  VIEW_URL=curUrl();
}
function replUrl(u){
  if(ROUTE_APPLY||BOOTING)return;
  try{
    if(u!==curUrl())history.replaceState({sb:(history.state&&typeof history.state.sb==="number")?history.state.sb:0},"",u);
  }catch(e){}
  VIEW_URL=curUrl();
}
function pushList(){pushUrl(listUrl());}
function pushHome(){
  if(ROUTE_APPLY||BOOTING)return;
  try{
    if(curUrl()===BASE){history.replaceState({sb:(history.state&&typeof history.state.sb==="number")?history.state.sb:0},"",BASE);}
    else{history.pushState({sb:1},"",BASE);}
  }catch(e){}
  VIEW_URL=curUrl();
}
function searchUrlReplace(){
  if(ROUTE_APPLY||BOOTING)return;
  if(homeVisible()){var qEl=document.getElementById("q");if(!qEl||!qEl.value.trim())replUrl(BASE);return;}
  replUrl(listUrl());
}
function setHash(h){try{history.replaceState(history.state||null,"",location.pathname+location.search+h);}catch(e){}}
function navBack(){if(history.state&&history.state.sb){history.back();}else{back();}}
function findCatBtn(c){return Array.prototype.find.call(document.querySelectorAll(".cat"),function(x){return (x.getAttribute("onclick")||"").indexOf("setCat('"+c+"'")>=0;});}
function renderListRoute(uc,us,pg){
  if(uc){var cb=findCatBtn(uc);if(cb){setCat(uc,cb);if(pg>1){page=pg;draw();}return;}}
  if(us){var tb=document.querySelector('.tabs .tab[data-sec="'+us+'"]');if(tb){setSec(us,tb);if(pg>1){page=pg;draw();}}}
}
function applyRouteCore(){
  ROUTE_APPLY=1;
  try{
    var sp=new URLSearchParams(location.search);
    var h=location.hash||"";
    var q=sp.get("q")||"";
    var qEl=document.getElementById("q");if(qEl&&qEl.value!==q)qEl.value=q;
    var srt=sp.get("sort")||"pop";if(["pop","top","new","name"].indexOf(srt)<0)srt="pop";sortBy=srt;
    var ss=document.getElementById("sortSel");if(ss)ss.value=sortBy;
    topOnly=sp.get("top")==="1";
    var tc=document.getElementById("topChip");if(tc)tc.classList.toggle("on",topOnly);
    var pg=parseInt(sp.get("page")||"1",10);if(!(pg>0))pg=1;
    var uc=sp.get("cat"),us=sp.get("sec");
    if(h.indexOf("#item/")===0){
      var id=parseInt(h.slice(6),10);
      if(DB.some(function(x){return x.id===id;})){
        if(uc||us)renderListRoute(uc,us,pg);
        openItem(id);
        if(pg>1&&(uc||us)){page=pg;draw();}
      }else{goHome();}
    }else if(sectionHit(h)){var _sh=sectionHit(h);ROUTE_APPLY=0;location.replace(_sh);return;}
    else if(uc&&findCatBtn(uc)){renderListRoute(uc,null,pg);}
    else if(us&&["all","auto","pc","drv"].indexOf(us)>=0){renderListRoute(null,us,pg);}
    else if(q){
      sec="all";cat="all";fromHome=false;
      var _hv=document.getElementById("homeView");if(_hv)_hv.style.display="none";
      document.querySelectorAll(".tab").forEach(function(x){x.classList.remove("active");});
      var _ta=document.getElementById("tabAll");if(_ta)_ta.classList.add("active");
      document.querySelectorAll(".cat").forEach(function(x){x.classList.remove("active");});
      var _fc=document.querySelector(".cat");if(_fc)_fc.classList.add("active");
      ["detailView","gateView","guidesView","guideView","ecuView","ecuModView","ecuDetailView"].forEach(function(v){var e=document.getElementById(v);if(e)e.style.display="none";});
      var _lv=document.getElementById("listView");if(_lv)_lv.style.display="block";
      page=pg;draw();updateHeading();
      setCanonical(SITE+"/");setMetaDesc(null);setItemJsonLd(null);
    }else{goHome();}
  }catch(e){}
  ROUTE_APPLY=0;
  VIEW_URL=curUrl();
}
function showModalSilent(id){var m=document.getElementById(id);if(!m)return;m.style.display="flex";var f=m.querySelector("button");if(f){try{f.focus();}catch(e){}}}
function closeModalsSilent(){document.querySelectorAll(".modal").forEach(function(m){if(m.style.display==="flex")m.style.display="none";});modalPrev=null;}
function onPopState(ev){
  var st=ev.state||{};
  var u=curUrl();
  if(st.modal){if(u!==VIEW_URL)applyRouteCore();showModalSilent(st.modal);return;}
  closeModalsSilent();
  if(u===VIEW_URL)return;
  applyRouteCore();
  if(typeof st.y==="number"){try{window.scrollTo(0,st.y);}catch(e){}}
}
function initRouter(){
  BOOTING=0;
  try{if(!history.state||typeof history.state.sb!=="number")history.replaceState({sb:0},"",location.href);}catch(e){}
  VIEW_URL=curUrl();
  window.addEventListener("popstate",onPopState);
}
const GUIDE_LINKS=[{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-carplay","intro":"Разбираем все поколения мультимедиа BMW: где CarPlay включается кодированием и FSC-кодом, а где без замены железа или MMI-бокса его не получить.","introEn":"We cover all BMW multimedia generations: where CarPlay is enabled via coding and an FSC code, and where it cannot be obtained without replacing hardware or adding an MMI box.","level":"Средний","levelEn":"Intermediate","progIds":[1,82,115,152],"time":"30–90 мин","timeEn":"30–90 min","title":"Как закодировать CarPlay на BMW (CIC, NBT, NBT Evo)","titleEn":"How to code CarPlay on BMW (CIC, NBT, NBT Evo)"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-esys-install","intro":"Пошаговая установка E-Sys на Windows 10/11 x64: Java, Launcher PRO, psdZData, настройка ENET-подключения и разбор частых ошибок.","introEn":"Step-by-step E-Sys installation on Windows 10/11 x64: Java, Launcher PRO, psdZData, setting up an ENET connection and troubleshooting common errors.","level":"Средний","levelEn":"Intermediate","progIds":[1,152],"time":"30–60 мин","timeEn":"30–60 min","title":"Установка BMW E-Sys 3.30.1 + Launcher PRO и E-Sys 24.06 (psdZData)","titleEn":"Installing BMW E-Sys 3.30.1 + Launcher PRO and E-Sys 24.06 (psdZData)"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-ista-install","intro":"Пошаговая офлайн-установка ISTA+ 4.61.x Standalone на Windows 10/11 x64 с картинками: установщик, исключения Защитника, PSdZData, русская база, режим программирования, ENET/K+DCAN и типичные ошибки.","introEn":"Step-by-step offline installation of ISTA+ 4.61.x Standalone on Windows 10/11 x64 with screenshots: installer, Defender exclusions, PSdZData, Russian database, programming mode, ENET/K+DCAN and typical errors.","level":"Средний","levelEn":"Intermediate","progIds":[2,201],"time":"1–2 ч","timeEn":"1–2 h","title":"Как установить BMW ISTA+ (Rheingold) и ISTA-P: требования, установка, ошибки","titleEn":"How to install BMW ISTA+ (Rheingold) and ISTA-P: requirements, installation, errors"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-standard-tools","intro":"Пошаговая установка BMW Standard Tools 2.12 и INPA 5.0.6 с картинками: драйвер K+DCAN, COM-порт и Latency Timer, EDIABAS.INI и obd.ini, проверка INPA (Battery/Ignition ON), NCS Expert и Tool32.","introEn":"Step-by-step installation of BMW Standard Tools 2.12 and INPA 5.0.6 with screenshots: K+DCAN driver, COM port and Latency Timer, EDIABAS.INI and obd.ini, checking INPA (Battery/Ignition ON), NCS Expert and Tool32.","level":"Для начинающих","levelEn":"For beginners","progIds":[3,179],"time":"30–45 мин","timeEn":"30–45 min","title":"BMW Standard Tools 2.12: установка INPA, NCS Expert, WinKFP и Tool32","titleEn":"BMW Standard Tools 2.12: installing INPA, NCS Expert, WinKFP and Tool32 step by step with pictures"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-coding-fdl","intro":"Что такое CAFD/FDL, как безопасно менять скрытые функции в E-Sys (F/G) и NCS Expert (E), примеры доработок и откат изменений.","introEn":"What CAFD/FDL is, how to safely change hidden features in E-Sys (F/G) and NCS Expert (E), examples of tweaks and reverting changes.","level":"Средний","levelEn":"Intermediate","progIds":[1,3,115],"time":"20–60 мин","timeEn":"20–60 min","title":"FDL-кодирование BMW: скрытые функции через E-Sys и NCS Expert","titleEn":"BMW FDL coding: hidden features via E-Sys and NCS Expert"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-fsc","intro":"Как обновить карты навигации и активировать платные опции BMW: FSC по VIN, генератор кодов, загрузка карт с USB и запись FSC через E-Sys.","introEn":"How to update navigation maps and activate paid BMW options: FSC by VIN, code generator, loading maps from USB and writing FSC via E-Sys.","level":"Средний","levelEn":"Intermediate","progIds":[82,115,1],"time":"40–90 мин","timeEn":"40–90 min","title":"FSC-коды BMW: генерация через HuTool FSC Generator и активация навигации","titleEn":"BMW FSC codes: generating with HuTool FSC Generator and activating navigation"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-flashing","intro":"Как безопасно прошить блок BMW: подготовка питания и интерфейса, работа в WinKFP Comfort Mode и ISTA-P, замена блока, восстановление после сбоя.","introEn":"How to safely flash a BMW module: preparing power and the interface, working in WinKFP Comfort Mode and ISTA-P, replacing a module, recovery after a failure.","level":"Продвинутый","levelEn":"Advanced","progIds":[3],"time":"40–120 мин","timeEn":"40–120 min","title":"Прошивка ЭБУ BMW: WinKFP и ISTA-P (E/F-серия) — порядок, питание, риски","titleEn":"BMW ECU flashing: WinKFP and ISTA-P (E/F-series) — procedure, power, risks"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bmw-cables","intro":"Пробное руководство по «железу»: чем отличаются K+DCAN, ENET и ICOM, что нужно для каждого и как настроить подключение, чтобы INPA, E-Sys и ISTA+ увидели машину.","introEn":"An introductory hardware guide: how K+DCAN, ENET and ICOM differ, what each one needs, and how to set up the connection so that INPA, E-Sys and ISTA+ can see the car.","level":"Начальный","levelEn":"Basic","progIds":[1,152,2,201,3,179,47,17,120],"time":"20–40 мин","timeEn":"20–40 min","title":"Кабели для BMW: K+DCAN, ENET и ICOM — что выбрать и как настроить","titleEn":"Cables for BMW: K+DCAN, ENET and ICOM — which to choose and how to set up"},{"cat":"VAG / ODIS","catEn":"VAG / ODIS","fallback":false,"id":"odis-service-install","intro":"Пошаговая установка ODIS Service 24.x на Windows 10/11 x64 с картинками: установщик, PostSetup, замена OffboardDiagLauncher, выбор интерфейса, config.ini и типичные ошибки.","introEn":"Step-by-step installation of ODIS Service 24.x on Windows 10/11 x64 with screenshots: installer, PostSetup, replacing OffboardDiagLauncher, interface selection, config.ini and typical errors.","level":"Средний","levelEn":"Intermediate","progIds":[5],"time":"1–3 ч","timeEn":"1–3 h","title":"Как установить ODIS Service + PostSetup: пошаговая инструкция (офлайн, патч, база марок)","titleEn":"How to install ODIS Service + PostSetup: step-by-step guide with pictures (offline, patch, brand data)"},{"cat":"VAG / ODIS","catEn":"VAG / ODIS","fallback":false,"id":"odis-engineering-install","intro":"Пошаговая установка ODIS Engineering 17.x–18.x с картинками: мастер установки, патч OffboardDiagLauncher, PostSetup и MCD-Projects-E (VWMCD), язык и проверка связи с VAG.","introEn":"Step-by-step installation of ODIS Engineering 17.x–18.x with screenshots: setup wizard, OffboardDiagLauncher patch, PostSetup and MCD-Projects-E (VWMCD), language and checking communication with VAG.","level":"Средний","levelEn":"Intermediate","progIds":[6],"time":"1–2 ч","timeEn":"1–2 h","title":"Как установить ODIS Engineering и подключить адаптер (VAS5054A / J2534 / D-PDU API)","titleEn":"How to install ODIS Engineering and connect an adapter: step-by-step with pictures (VAS5054A / J2534 / D-PDU API)"},{"cat":"VAG / ODIS","catEn":"VAG / ODIS","fallback":false,"id":"odis-coding-flashing","intro":"Что делать в ODIS Service и Engineering: длинное кодирование, адаптации, параметрия, SVM/Flash, требования к питанию, откат и защита SFD.","introEn":"What to do in ODIS Service and Engineering: long coding, adaptations, parameterization, SVM/Flash, power requirements, rollback and SFD protection.","level":"Продвинутый","levelEn":"Advanced","progIds":[5,6],"time":"30–90 мин","timeEn":"30–90 min","title":"ODIS: кодирование, адаптации и прошивка блоков VAG — практическое руководство","titleEn":"ODIS: coding, adaptations and flashing VAG modules — a practical guide"},{"cat":"VAG / ODIS","catEn":"VAG / ODIS","fallback":false,"id":"vcds-install","intro":"Как установить VCDS 24.7 на Windows, подключить кабель, проверить интерфейс, активировать неофициальную сборку и безопасно делать кодировки и адаптации.","introEn":"How to install VCDS 24.7 on Windows, connect the cable, test the interface, activate the unofficial build and safely perform coding and adaptations.","level":"Для начинающих","levelEn":"For beginners","progIds":[7],"time":"20–40 мин","timeEn":"20–40 min","title":"VCDS (Вася Диагност) и VAG CAN Pro: установка, активация, адаптер, кодирование","titleEn":"VCDS (Vasya Diagnost) and VAG CAN Pro: installation, activation, adapter, coding"},{"cat":"VAG / ODIS","catEn":"VAG / ODIS","fallback":false,"id":"etka-elsa","intro":"Пошаговая установка ETKA 8.5 (каталог запчастей) и ELSAWin 6.0 (ремонт и электросхемы) на Windows 10/11: базы данных, обновления, активация и типовые ошибки.","introEn":"Step-by-step installation of ETKA 8.5 (parts catalog) and ELSAWin 6.0 (repair and wiring diagrams) on Windows 10/11: databases, updates, activation and typical errors.","level":"Средний","levelEn":"Intermediate","progIds":[37],"time":"1–2 ч","timeEn":"1–2 h","title":"ETKA 8.5 и ELSAWin 6.0: установка каталога запчастей и ремонтной базы VAG","titleEn":"ETKA 8.5 and ELSAWin 6.0: installing the VAG parts catalog and repair database"},{"cat":"Mercedes-Benz","catEn":"Mercedes-Benz","fallback":false,"id":"xentry-install","intro":"Установка Xentry PassThru 2024.09 и Xentry Diagnostics OpenShell (XDOS) на Windows 10 x64: патч, J2534-адаптер, VXDIAG/Scanmatik, DAS для старых кузовов и решение типовых ошибок.","introEn":"Installing Xentry PassThru 2024.09 and Xentry Diagnostics OpenShell (XDOS) on Windows 10 x64: patch, J2534 adapter, VXDIAG/Scanmatik, DAS for older bodies and fixing typical errors.","level":"Средний","levelEn":"Intermediate","progIds":[8],"time":"1–2 ч","timeEn":"1–2 h","title":"Mercedes Xentry PassThru / OpenShell (XDOS) и DAS: установка, активация, подключение","titleEn":"Mercedes Xentry PassThru / OpenShell (XDOS) and DAS: installation, activation, connection"},{"cat":"Mercedes-Benz","catEn":"Mercedes-Benz","fallback":false,"id":"vediamo-dts","intro":"Инженерные инструменты Mercedes: установка Vediamo и DTS Monaco, подключение через D-PDU API/PassThru, CBF/SMR-D файлы, кодирование и меры предосторожности.","introEn":"Mercedes engineering tools: installing Vediamo and DTS Monaco, connecting via D-PDU API/PassThru, CBF/SMR-D files, coding and precautions.","level":"Продвинутый","levelEn":"Advanced","progIds":[],"time":"1–2 ч","timeEn":"1–2 h","title":"Vediamo 5.01 и DTS Monaco 8.16: установка, активация и кодирование Mercedes","titleEn":"Vediamo 5.01 and DTS Monaco 8.16: installation, activation and Mercedes coding"},{"cat":"Mercedes-Benz","catEn":"Mercedes-Benz","fallback":false,"id":"mb-seedkey","intro":"Как пользоваться калькулятором Seed-Key для Mercedes: получить Seed в Xentry/Vediamo/DTS, подобрать алгоритм ЭБУ, рассчитать Key и разблокировать блок.","introEn":"How to use the Seed-Key calculator for Mercedes: get the Seed in Xentry/Vediamo/DTS, match the ECU algorithm, calculate the Key and unlock the module.","level":"Средний","levelEn":"Intermediate","progIds":[],"time":"10–20 мин","timeEn":"10–20 min","title":"Mercedes Seed Key Calculator: разблокировка ЭБУ и расчёт ключей доступа","titleEn":"Mercedes Seed Key Calculator: unlocking ECUs and calculating access keys"},{"cat":"Диагностика","catEn":"Diagnostics","fallback":false,"id":"forscan","intro":"Как установить FORScan, выбрать адаптер (OBDLink / ELM327 / J2534), получить Extended License и безопасно менять AS-BUILT конфигурацию Ford, Lincoln и Mazda.","introEn":"How to install FORScan, choose an adapter (OBDLink / ELM327 / J2534), get an Extended License and safely change the AS-BUILT configuration of Ford, Lincoln and Mazda.","level":"Для начинающих","levelEn":"For beginners","progIds":[10],"time":"20–40 мин","timeEn":"20–40 min","title":"FORScan + Extended License: установка, активация, адаптер, кодирование Ford и Mazda","titleEn":"FORScan + Extended License: installation, activation, adapter, Ford and Mazda coding"},{"cat":"Диагностика","catEn":"Diagnostics","fallback":false,"id":"techstream","intro":"Установка Toyota Techstream 18.00.008 на Windows 10 x64: драйверы J2534 (Mini VCI, OpenPort, Scanmatik, VXDIAG), патч, настройка VIM и работа с Toyota/Lexus.","introEn":"Installing Toyota Techstream 18.00.008 on Windows 10 x64: J2534 drivers (Mini VCI, OpenPort, Scanmatik, VXDIAG), patch, VIM setup and working with Toyota/Lexus.","level":"Для начинающих","levelEn":"For beginners","progIds":[11],"time":"30–60 мин","timeEn":"30–60 min","title":"Toyota Techstream: установка, активация, подключение J2534 / Mini VCI","titleEn":"Toyota Techstream: installation, activation, J2534 / Mini VCI connection"},{"cat":"Чип-тюнинг","catEn":"Chip tuning","fallback":false,"id":"chip-tuning-install","intro":"Как установить и активировать загрузчики ЭБУ, выбрать J2534-адаптер, читать и записывать прошивки без риска «кирпича»: питание, бэкапы, восстановление.","introEn":"How to install and activate ECU bootloaders, choose a J2534 adapter, and read and write firmware without the risk of a 'brick': power, backups, recovery.","level":"Средний","levelEn":"Intermediate","progIds":[13,30,31],"time":"30–60 мин","timeEn":"30–60 min","title":"PCMflash, ChipLoader и CombiLoader: установка, ключи, адаптеры, модули","titleEn":"PCMflash, ChipLoader and CombiLoader: installation, keys, adapters, modules"},{"cat":"Чип-тюнинг","catEn":"Chip tuning","fallback":false,"id":"winols-kess","intro":"Полный цикл чип-тюнинга: установка и активация WinOLS и KSuite, драйверы KESS v2/KTAG, чтение стока, поиск карт и пересчёт контрольных сумм, запись и проверка.","introEn":"The full chip tuning cycle: installing and activating WinOLS and KSuite, KESS v2/KTAG drivers, reading the stock file, finding maps and recalculating checksums, writing and verification.","level":"Средний","levelEn":"Intermediate","progIds":[27,26,29],"time":"40–90 мин","timeEn":"40–90 min","title":"WinOLS 4.7 и KSuite 2.80 (KESS v2 / KTAG): установка, драйверы, активация, работа с прошивкой","titleEn":"WinOLS 4.7 and KSuite 2.80 (KESS v2 / KTAG): installation, drivers, activation, working with firmware"},{"cat":"Установка ПО","catEn":"Software installation","fallback":true,"id":"cracked-soft-install","intro":"Универсальная памятка: пароль архива, блокировки Защитника Windows и SmartScreen, зависимости Windows и активация сложных сборок автософта.","introEn":"A universal guide: archive password, Windows Defender and SmartScreen blocks, Windows dependencies and activating complex automotive software builds.","level":"Для начинающих","levelEn":"For beginners","progIds":[],"time":"10–30 мин","timeEn":"10–30 min","title":"Как установить программу или автософт с SOFTBASE: архивы, SmartScreen, антивирус, зависимости и «отломы»","titleEn":"How to install a program or automotive software from SOFTBASE: archives, SmartScreen, antivirus, dependencies and 'cracked' builds"},{"cat":"Установка ПО","catEn":"Software installation","fallback":false,"id":"remote-install-help","intro":"Памятка для всей группы BMW: подготовка компьютера, безопасный доступ через AnyDesk, RustDesk или TeamViewer, что происходит во время сеанса и что сделать после него.","introEn":"A guide for the whole BMW group: preparing the computer, secure access via AnyDesk, RustDesk or TeamViewer, what happens during the session and what to do afterwards.","level":"Начальный","levelEn":"Basic","progIds":[1,2,3,47,82,115,152,179,201,17,120],"time":"20–60 мин","timeEn":"20–60 min","title":"Удалённая установка и помощь: как подключить специалиста к ПК и поставить автософт","titleEn":"Remote installation and help: how to connect a specialist to your PC and install automotive software"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"bimmercode-pc","intro":"Официальная настольная версия BimmerCode Desktop (ENET и DCAN-кабель) и запуск мобильных приложений через эмулятор Android: подготовка авто, резервные копии, экспертный режим и BimmerLink.","introEn":"The official BimmerCode Desktop version (ENET and DCAN cable) and running mobile apps through an Android emulator: preparing the car, backups, expert mode and BimmerLink.","level":"Начальный","levelEn":"Basic","progIds":[47,115,1],"time":"25–45 мин","timeEn":"25–45 min","title":"BimmerCode и BimmerLink на ПК: BimmerCode Desktop и эмулятор Android, адаптеры, кодирование","titleEn":"BimmerCode and BimmerLink on PC: BimmerCode Desktop and Android emulator, adapters, coding"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"dr-gini-b022","intro":"Неофициальная утилита для диагностики и кодирования BMW с понятным интерфейсом поверх платформы EDIABAS: как установить, подключить K+DCAN/ENET/ICOM, читать ошибки, проводить тесты и работать с FSC и FRM.","introEn":"An unofficial BMW diagnostics and coding utility with a clear interface on top of the EDIABAS platform: how to install it, connect K+DCAN/ENET/ICOM, read errors, run tests and work with FSC and FRM.","level":"Начальный","levelEn":"Basic","progIds":[3,1,47],"time":"20–40 мин","timeEn":"20–40 min","title":"Dr. Gini B022: установка поверх EDIABAS/INPA, адаптеры и работа с BMW","titleEn":"Dr. Gini B022: installation over EDIABAS/INPA, adapters and working with BMW"},{"cat":"BMW","catEn":"BMW","fallback":false,"id":"ediabas-install","intro":"Пошаговая настройка EDIABAS с картинками: где лежат файлы, какие строки EDIABAS.INI менять для K+DCAN, ENET и REMOTE, как прописать COM-порт в obd.ini, проверить связь через Tool32 и найти лог в TRACE.","introEn":"Step-by-step EDIABAS setup with pictures: where the files are, which EDIABAS.INI lines to change for K+DCAN, ENET and REMOTE, how to set the COM port in obd.ini, test the link with Tool32 and find logs in TRACE.","level":"Для начинающих","levelEn":"For beginners","progIds":[120,179,3],"time":"15–20 мин","timeEn":"15–20 мин","title":"EDIABAS: настройка EDIABAS.INI, obd.ini и Tool32 по шагам","titleEn":"EDIABAS: configuring EDIABAS.INI, obd.ini and Tool32 step by step"}];
function guideHref(g){return (LANG==="ru"?"guides/":"en/guides/")+g.id+".html";}
function specOf(x){const s=(window.SPECS&&window.SPECS[x.id])||null;return {bit:(s&&s.bit)||"x64/x86",os:(s&&s.os)||"Windows 7 / 8 / 10 / 11",cpu:(s&&s.cpu)||"",ram:(s&&s.ram)||"",disk:(s&&s.disk)||"",extra:(s&&s.extra)||"",cpuEn:(s&&s.cpuEn)||"",ramEn:(s&&s.ramEn)||"",diskEn:(s&&s.diskEn)||"",extraEn:(s&&s.extraEn)||""};}
function fmtBit(b){return String(b).replace("/"," / ");}
function guidesFor(id){
  const all=GUIDE_LINKS;
  let r=all.filter(g=>(g.progIds||[]).indexOf(id)>=0);
  if(!r.length){const fb=all.find(g=>g.fallback);if(fb)r=[fb];}
  return r;
}
function renderItemGuides(id,gl){
  const box=document.getElementById("dGuideLinks");if(box)box.innerHTML="";
  const t3=document.getElementById("t3Guides");if(t3)t3.innerHTML="";
  if(!gl.length)return;
  gl.forEach(g=>{
    const gt=gTxt(g,"title"),gi=gTxt(g,"intro");
    if(box){
      const b=el("a","glink");b.href=guideHref(g);b.style.textDecoration="none";
      const sp=el("span");sp.append(el("b","",tr("📘 Инструкция: ")),document.createTextNode(gt));
      const ar=el("span","",tr("Открыть →"));ar.style.whiteSpace="nowrap";
      b.append(sp,ar);
      b.setAttribute("aria-label",tr("Открыть инструкцию: ")+gt);
      box.appendChild(b);
    }
    if(t3){
      const card=el("div","gd-card");
      card.append(el("div","gtitle",gt),el("div","gdesc",gi));
      const gb=el("a","glink",tr("📘 Открыть полную инструкцию →"));gb.href=guideHref(g);
      gb.style.marginTop="12px";gb.style.textDecoration="none";
      card.appendChild(gb);t3.appendChild(card);
    }
  });
}function onSearch(){const _q=document.getElementById("q").value;syncClearBtn();if(homeVisible()){if(!_q.trim())return;fromHome=false;document.getElementById("homeView").style.display="none";document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));const _ta=document.getElementById("tabAll");if(_ta)_ta.classList.add("active");const _lv=document.getElementById("listView");if(_lv)_lv.style.display="block";setHash("");}page=1;draw();const gv=document.getElementById("guidesView");if(gv&&gv.style.display!=="none")drawGuides();const ev=document.getElementById("ecuView");if(ev&&ev.style.display!=="none")drawEcu();const emv=document.getElementById("ecuModView");if(emv&&emv.style.display!=="none")drawEcuMod();searchUrlReplace();}
function sectionHit(h){
  if(!h)return null;
  var en=(LANG!=="ru"),pre=en?"en/":"";
  if(h==="#guides")return pre+"guides/index.html";
  if(h.indexOf("#guide/")===0){var gid=h.slice(7);return GUIDE_LINKS.some(function(x){return x.id===gid;})?(pre+"guides/"+gid+".html"):(pre+"guides/index.html");}
  if(h==="#ecu")return pre+"ecu/index.html";
  if(h.indexOf("#ecu/m/")===0){var mn=h.slice(7).replace(/[^a-z0-9]/gi,"").toLowerCase();return mn?(pre+"ecu/m-"+mn+".html"):(pre+"ecu/index.html");}
  if(h.indexOf("#ecu/p/")===0){var sp=h.slice(7).replace(/[^a-z0-9-]/gi,"").toLowerCase();return sp?(pre+"ecu/"+sp+".html"):(pre+"ecu/index.html");}
  return null;
}
function pluralG(n,a,b,c){const n1=n%10,n2=n%100;if(n1===1&&n2!==11)return a;if(n1>=2&&n1<=4&&(n2<10||n2>=20))return b;return c;}
function updateEcuTab(){const et=document.getElementById("ecuTab");if(et)et.textContent="🔌 "+tr("ЭБУ");}
function updateFusesTab(){const ft=document.getElementById("fusesTab");if(ft)ft.textContent="⚡ "+tr("Предохранители");}
function showFuses(){location.href=(LANG!=="ru")?"en/fuses/index.html":"fuses/index.html";}
function showGuides(){location.href=(LANG!=="ru")?"en/guides/index.html":"guides/index.html";}
function openGuide(gid){location.href=((LANG!=="ru")?"en/guides/":"guides/")+gid+".html";}
function showEcu(){location.href=(LANG!=="ru")?"en/ecu/index.html":"ecu/index.html";}
function openEcuMod(n){location.href=((LANG!=="ru")?"en/ecu/":"ecu/")+"m-"+n+".html";}
function openEcuSch(id){location.href=((LANG!=="ru")?"en/ecu/":"ecu/")+id+".html";}
function ecuRedrawCurrent(){return false;}
function acceptCk(){try{localStorage.setItem("ck","1");}catch(e){}var _ck=document.getElementById("ckBar");if(_ck)_ck.classList.remove("on");}
(function(){var z=document.getElementById("imgZoom");if(!z)return;var zi=z.querySelector("img");function cz(){z.classList.remove("on");zi.removeAttribute("src");}document.addEventListener("click",function(e){var t=e.target;if(!t||t.nodeType!==1)return;if(t.closest&&t.closest("#imgZoom")){cz();return;}if(t.tagName==="IMG"&&t.closest&&t.closest("#gdBody .gfig")){zi.src=t.currentSrc||t.src;zi.alt=t.alt||"";z.classList.add("on");}});document.addEventListener("keydown",function(e){if(e.key==="Escape"&&z.classList.contains("on"))cz();});})();BOOTING=1;initLang();syncUser();init();initRouter();if(!window.supabase)loadSbFallback();statsInit();
;(function(){var btn=document.getElementById("toTop"),hdr=document.querySelector("header");if(!btn&&!hdr)return;var raf=0;function upd(){raf=0;var y=window.pageYOffset||document.documentElement.scrollTop||0;if(btn)btn.classList.toggle("on",y>400);if(hdr){if(y>80)hdr.classList.add("hdr-mini");else if(y<40)hdr.classList.remove("hdr-mini");}}function onScr(){if(!raf)raf=requestAnimationFrame(upd);}window.addEventListener("scroll",onScr,{passive:true});window.addEventListener("resize",onScr);upd();if(btn)btn.addEventListener("click",function(){scrollTopSmooth(0);});})();