window.GUIDES = [
{
 id: "bmw-carplay",
 cat: "BMW",
 title: "Как закодировать CarPlay на BMW (CIC, NBT, NBT Evo)",
 intro: "Разбираем все поколения мультимедиа BMW: где CarPlay включается кодированием и FSC-кодом, а где без замены железа или MMI-бокса его не получить.",
 level: "Средний",
 time: "30–90 мин",
 progIds: [1, 4, 82, 115, 151, 152],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/carplay-nbt-screen.jpg" alt="Apple CarPlay на экране BMW NBT: навигация Google Maps и Spotify"><figcaption><b>Apple CarPlay на штатном экране BMW</b> — навигация Google Maps и Spotify. Так выглядит интерфейс на голове NBT с установленным CarPlay (фото из проекта nbt-android-auto).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/carplay-entrynav2.jpg" alt="CarPlay на экране BMW EntryNav2"><figcaption><b>CarPlay на экране BMW EntryNav2</b> без дополнительной приставки — превью видео из проекта EntryNav2-CarPlay.</figcaption></figure><figure class="gfig"><img src="img/guides/gh/nbt-carplay-app.png" alt="Окно программы NBT CarPlay v1.2.4 для активации CarPlay на BMW NBT"><figcaption><b>Утилита NBT CarPlay v1.2.4</b> для NBT (iDrive 4, 2013–2016) и NBT Evo: установка беспроводного CarPlay / Android Auto (скриншот проекта bmw-headunit-carplay).</figcaption></figure></div>
<h2>Сначала определите поколение мультимедиа</h2>
<p>Возможности CarPlay зависят не от прошивки, а от «головы» автомобиля. Проверьте в ISTA+ или E-Sys (FA/комплектация по VIN):</p>
<table>
<tr><th>Голова</th><th>Кузова / годы</th><th>CarPlay</th></tr>
<tr><td>CIC</td><td>E-серия, ранние F-серии (примерно до 2012–2013)</td><td>Нет — кодированием не включается</td></tr>
<tr><td>NBT (iDrive 4)</td><td>F-серия 2012–2016, в т. ч. F10 LCI</td><td>Нет — только MMI-бокс или замена головы</td></tr>
<tr><td>NBT Evo (ID4–ID6)</td><td>F/G-серия с 2015–2016 г.</td><td>Да: опция 6CP + FSC + кодирование</td></tr>
<tr><td>MGU (ID7 и новее)</td><td>G-серия с 2019 г.</td><td>Да: опция 6CP + FSC/активация + кодирование</td></tr>
</table>
<div class="warn"><b>Важно для F10 2015 с NBT:</b> штатного CarPlay у NBT нет — не тратьте время на FDL-кодирование и WinKFP. Рабочих вариантов два: установка MMI-бокса CarPlay (врезка в LVDS-линию дисплея, переключение долгим удержанием MENU) или замена головы на NBT Evo + ATM + FSC-сертификаты.</div>
<h2>Вариант A. Штатный CarPlay на NBT Evo / MGU</h2>
<ol>
<li><b>Проверьте опцию 6CP в FA.</b> В E-Sys: <code>External Application → FA → Read FA</code> (или ISTA+ → комплектация). Если 6CP отсутствует — добавьте её в FA: <code>Edit FA</code> → добавьте Salapa 6CP → <code>Save FA</code>.</li>
<li><b>Проверьте FSC.</b> Подключитесь к <code>HU_NBT2</code> (на G-серии — <code>HU_MGU</code>) и посмотрите статус FSC для CarPlay. Без валидного сертификата 6CP картинка CarPlay не появится даже после кодирования.</li>
<li><b>Закодируйте FA.</b> Активируйте FA, пересчитайте SVT (VCM) и выполните <code>TAL Processing → Calculate TAL → Process TAL</code> только для блока головы (<code>HU_NBT2</code>/<code>HU_MGU</code>), остальные блоки не трогайте.</li>
<li><b>Включите функцию в CAFD (FDL).</b> Если пункт CarPlay не появился: <code>Read Coding Data</code> для головы → правый клик по CAFD → <code>Edit FDL</code> → группа <code>3000 HMI</code> → параметры CarPlay (названия зависят от I-Step: например, <code>FUNCTION_ENABLE_CARPLAY</code>, <code>CARPLAY_ENABLE</code>) переведите в <code>aktiv</code> → <code>Save</code> → <code>Code NCD</code>. Точные имена параметров ищите в базе кодировок BMW Coding Database.</li>
<li><b>Активируйте FSC на голове.</b> В E-Sys: <code>External Application → FSC Extended</code> → выберите блок <code>HU_NBT2</code>/<code>HU_MGU</code> → Application ID для CarPlay (6CP) → вставьте код/файл FSC → <code>Write FSC</code>.</li>
<li><b>Перезагрузите голову.</b> Выключите зажигание на 5–10 минут или сделайте сброс блока через диагностику. После появления меню «Телефон → Apple CarPlay» подключите iPhone: беспроводной CarPlay требует Wi-Fi-антенны головы (на ID5/ID6 обычно работает «по воздуху», на ID4 может понадобиться кабель).</li>
</ol>
<div class="note"><b>Инструменты:</b> E-Sys 3.30.1 + Launcher PRO (F-серия) или E-Sys 24.06 + psdZData (G-серия), ENET-кабель, зарядное устройство. BimmerUtility и AiCoder удобны для быстрой FDL-правки, но FSC-код они не заменяют.</div>
<h2>Вариант B. CIC и NBT — только через железо</h2>
<ul>
<li><b>NBT:</b> практичный путь — MMI-бокс CarPlay. Он ставится в разрыв LVDS между головой и дисплеем, питается от постоянного и переключаемого плюса, подключает микрофон, WLAN-антенну и USB, а переключается долгим удержанием кнопки MENU. Кодирование не требуется.</li>
<li><b>CIC:</b> аналогично — MMI-бокс под CIC-дисплей (микрофон, USB, кнопка MENU) либо замена головы на NBT Evo. Кодированием CarPlay на CIC включить невозможно.</li>
</ul>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«CarPlay пропал после обновления»</b> — обновился I-Step, сбросился FDL/FA: повторите FA- и FDL-кодирование, при необходимости заново активируйте FSC.</li>
<li><b>«FSC не для этого VIN»</b> — код привязан к VIN и блоку: перепроверьте VIN и голову.</li>
<li><b>«Чёрный экран после Process TAL»</b> — прервалась связь или просел аккумулятор: повторите TAL с зарядным устройством и стабильным ENET.</li>
<li><b>«Нет пункта CarPlay в меню»</b> — проверьте FA (6CP), FSC и FDL: после правки CAFD обязательно нажмите <code>Code NCD</code>, а не только сохранение.</li>
<li><b>«Беспроводной CarPlay не подключается»</b> — на некоторых NBT Evo не активирован Wi-Fi для CarPlay или не хватает антенны: проверьте FDL-параметры Wi-Fi и подключите кабель для проверки.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a href="https://youtu.be/piITFvpaNPk" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#9654;</span><span><span class="gv-t">CarPlay на BMW NBT / NBT Evo — видеоинструкция</span><span class="gv-d">Проект bmw-headunit-carplay: как включить CarPlay на NBT / NBT Evo (YouTube)</span></span></a></li><li><a href="https://youtu.be/QbVBfGoI7BE" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#9654;</span><span><span class="gv-t">CarPlay на BMW EntryNav2 бесплатно, без приставки</span><span class="gv-d">Проект EntryNav2-CarPlay: пошаговое видео (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20F10%20NBT%20CarPlay%20MMI%20box%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: MMI-бокс CarPlay в BMW F10 / NBT</span><span class="gv-d">Подборка роликов по установке MMI-бокса в разрыв LVDS-линии дисплея (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20NBT%20Evo%20CarPlay%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F%206CP%20FSC" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: штатный CarPlay 6CP и FSC на NBT Evo</span><span class="gv-d">Кодирование FA, FDL и запись FSC-сертификата (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-esys-install",
 cat: "BMW",
 title: "Установка BMW E-Sys 3.30.1 + Launcher PRO и E-Sys 24.06 (psdZData)",
 intro: "Пошаговая установка E-Sys на Windows 10/11 x64: Java, Launcher PRO, psdZData, настройка ENET-подключения и разбор частых ошибок.",
 level: "Средний",
 time: "30–60 мин",
 progIds: [1, 152, 4],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/esys-flash.png" alt="E-Sys: окно SVT/TAL прошивки с выбором I-Step"><figcaption><b>E-Sys 25.10: окно SVT–TAL</b> — список ЭБУ, выбор I-Step (ship/target) и расчёт TAL перед программированием (скриншот проекта fake-car).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/esys-fdl-editor.png" alt="E-Sys: редактор FDL блока HU_NBT2"><figcaption><b>E-Sys: редактор FDL (CAFD)</b> — дерево функций блока HU_NBT2 и список параметров (скриншот проекта OpenCAFDMap).</figcaption></figure><figure class="gfig narrow"><img src="img/guides/gh/esys-caf-selection.png" alt="E-Sys: окно выбора CAFD (CAF Selection)"><figcaption><b>E-Sys: окно CAF Selection</b> — выбор файла CAFD для блока (скриншот проекта fake-car).</figcaption></figure></div>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10/11 x64, 8 ГБ ОЗУ, 20–40 ГБ свободного места (полная psdZData занимает до 30 ГБ).</li>
<li>Дистрибутив E-Sys 3.30.1 (F-серия) или E-Sys 24.06 (G-серия) + Launcher PRO (либо BimmerUtility) + psdZData, соответствующие I-Step автомобиля.</li>
<li>ENET-кабель OBD→RJ45 для F/G-серии или ICOM A/B/C для E-серии.</li>
</ul>
<div class="warn">Launcher PRO и патченые файлы E-Sys часто удаляются Защитником Windows. До распаковки добавьте папку с архивом и будущую папку установки в исключения антивируса.</div>
<h2>Порядок установки</h2>
<ol>
<li><b>Java.</b> E-Sys 3.30.1 работает на Java 8 x64 (обычно уже лежит в дистрибутиве в папке <code>jre</code>). Для E-Sys 24.06 ставьте Java 11/17 x64 из комплекта сборки. Несколько разных Java в системе — частая причина «не запускается».</li>
<li><b>Распакуйте дистрибутив</b> в короткий путь без кириллицы и пробелов: <code>C:/E-Sys</code> или <code>C:/Apps/E-Sys_3.30.1</code>. Если в архиве есть установщик — запустите его от имени администратора и укажите тот же путь.</li>
<li><b>Launcher PRO.</b> Запустите <code>LauncherPRO.exe</code> из папки сборки, укажите в нём путь к E-Sys и запускайте программу только через лаунчер. Без него E-Sys попросит токен и заблокирует FDL-редактор.</li>
<li><b>psdZData.</b> Папка <code>psdZData</code> (Lite или Full) должна лежать в каталоге E-Sys рядом с <code>E-Sys.exe</code>. Проверьте пути в <code>Settings → Directories</code>. Если psdZData старее прошивки авто, появится ошибка несоответствия версии — скачайте более свежий пакет.</li>
<li><b>ENET-подключение.</b> Соедините ноутбук и OBD кабелем ENET. В «Сетевых подключениях» для Ethernet оставьте получение IP автоматически: машина выдаст адрес 169.254.x.x. Проверьте связь: <code>ping 169.254.0.1</code> (F-серия).</li>
<li><b>Первый запуск.</b> Включите зажигание (двигатель не заводите), запустите E-Sys через лаунчер → <code>File → Open Connection</code> → <code>Ethernet</code> (или ICOM) → <code>Connect</code>. VIN определится автоматически.</li>
<li><b>Проверка.</b> <code>Expert Mode → VCM → Read FA</code> должна показать комплектацию. Если FA не читается — связи нет, смотрите раздел ниже.</li>
</ol>
<h2>Особенности E-Sys 24.06 для G-серии</h2>
<p>Для G20, G30, G01 и новее E-Sys 3.30.1 не подойдёт: нужен E-Sys 24.06 с psdZData 24.x, Java 11/17 и Launcher PRO свежей версии (либо BimmerUtility 1.12 с поддержкой MGU/BDC). Установка такая же, путь — <code>C:/E-Sys-24.06</code>. При подключении по ENET через OBD VIN читается кнопкой Read VIN.</p>
<h2>Частые ошибки</h2>
<ul>
<li><b>«Token required» / не открывается FDL Editor</b> — программа запущена не через Launcher PRO или в лаунчере неверный путь к E-Sys.</li>
<li><b>«Timed out» / машина не найдена</b> — проверьте зажигание, кабель ENET, <code>ping 169.254.0.1</code>; отключите Wi-Fi, уберите USB-хабы.</li>
<li><b>«PSdZData version mismatch»</b> — psdZData не соответствует текущему I-Step автомобиля.</li>
<li><b>Не запускается</b> — проверьте разрядность Java (нужна x64), запускайте от администратора, путь без кириллицы.</li>
<li><b>«Error parsing CAFD»</b> — повреждён архив psdZData, перераспакуйте без ошибок.</li>
</ul>
<div class="note"><b>Совет:</b> перед любым кодированием сохраните исходные FA и SVT (правый клик → Save) — это позволит вернуться к заводскому состоянию.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20E-Sys%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20psdZData%20Launcher%20PRO" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка E-Sys, psdZData и Launcher PRO</span><span class="gv-d">Пошаговая установка E-Sys для F/G-серии (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=E-Sys%20F-%D1%81%D0%B5%D1%80%D0%B8%D1%8F%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20FDL" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: кодирование FDL в E-Sys</span><span class="gv-d">Как читать FA/SVT, редактировать CAFD и кодировать блоки (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-ista-install",
 cat: "BMW",
 title: "Как установить BMW ISTA+ (Rheingold) и ISTA-P: требования, установка, ошибки",
 intro: "Пошаговая офлайн-установка ISTA+ 4.61.x Standalone на Windows 10/11 x64 с картинками: установщик, исключения Защитника, PSdZData, русская база, режим программирования, ENET/K+DCAN и типичные ошибки.",
 level: "Средний",
 time: "1–2 ч",
 progIds: [2, 201, 46],
 body: `
<h2>Требования</h2>
<ul>
<li>Windows 10 x64 (рекомендуется 22H2) или Windows 11 x64, 8–16 ГБ ОЗУ, 100–150 ГБ свободного места на SSD (плюс место под PSdZData, если нужно программирование).</li>
<li>Дистрибутив ISTA+ Standalone 4.61.x: установщик вида <code>BMW_ISTA+4.61.40_Standalone.exe</code>, папка <code>Windows</code> с компонентами, 7-Zip.</li>
<li>ENET-кабель (F/G), K+DCAN (E) или ICOM; зарядное устройство на время диагностики и программирования.</li>
<li>Если раньше стояла другая ISTA — удалите её и очистите папки <code>C:\\Program Files\\BMW</code>, <code>C:\\ProgramData\\BMW</code>, <code>C:\\ISTA</code> и ветки реестра BMW.</li>
</ul>
<div class="warn">Патчи и активаторы антивирус почти всегда считает угрозой. До распаковки добавьте папку архива и <code>C:\\Program Files\\BMW</code> в исключения Защитника Windows. Установка с распаковкой занимает от 30 минут до 2–3 часов — не прерывайте её.</div>
<div class="note">ISTA+ Standalone не требует установленных BMW Standard Tools или EDIABAS — всё необходимое уже внутри установщика.</div>
<h2>Пошаговая установка с картинками</h2>
<p>Шаги 1–15 — от распаковки архива до первого подключения к автомобилю. Красной рамкой на схемах выделено то, что нужно нажать или выбрать.</p>
<div class="gsteps">
<div class="gstep"><div class="gstep-h"><span class="gstep-n">1</span><b>Распакуйте архив ISTA+</b></div><figure class="gfig"><img src="img/guides/ista-01.svg" alt="Проводник: архив ISTA_4.61.40_Standalone.7z, контекстное меню 7-Zip" width="760" height="420"><figcaption>ПКМ по архиву → 7-Zip → «Извлечь в…». Запускать установщик из архива нельзя.</figcaption></figure><p>Скопируйте архив на локальный диск (например, в <code>C:\\ISTA</code>) и распакуйте 7-Zip. Установка прямо из архива или с флешки часто заканчивается ошибками.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">2</span><b>Установите компоненты из папки Windows</b></div><figure class="gfig"><img src="img/guides/ista-02.svg" alt="Папка Windows дистрибутива: .NET Framework 4.8 и Visual C++" width="760" height="420"><figcaption>Установите все дополнения из папки Windows до запуска основного установщика.</figcaption></figure><p>В распакованной папке откройте <code>Windows</code> и установите все дополнения: .NET Framework 4.8, Visual C++ x86 и x64, обновления Windows из этой папки. Перезагрузите ПК.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">3</span><b>Запустите установщик от имени администратора</b></div><figure class="gfig"><img src="img/guides/ista-03.svg" alt="Проводник: BMW_ISTA+4.61.40_Standalone.exe, меню «Запуск от имени администратора»" width="760" height="420"><figcaption>ПКМ по BMW_ISTA+4.61.40_Standalone.exe → «Запуск от имени администратора».</figcaption></figure><p>Если Windows SmartScreen предупреждает о неизвестном издателе — «Подробнее» → «Выполнить в любом случае». Если установщик просит пароль — он указан в README сборки.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">4</span><b>Дождитесь установки</b></div><figure class="gfig"><img src="img/guides/ista-04.svg" alt="Прогресс установки ISTA+ 64%" width="760" height="420"><figcaption>Распаковка и установка занимают от 30 минут до 2–3 часов.</figcaption></figure><p>Установщик распаковывает базы и файлы в <code>C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA</code>. Не выключайте компьютер и поставьте ноутбук на зарядку.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">5</span><b>Проверьте папку установки</b></div><figure class="gfig"><img src="img/guides/ista-05.svg" alt="Проводник в C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA: TesterGui, PSdZ, SQLiteDBs" width="760" height="420"><figcaption>В каталоге ISTA должны быть TesterGui, PSdZ, SQLiteDBs, Ecu и Tools.</figcaption></figure><p>Откройте <code>C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA</code>. Ярлык «BMW Group ISTA» ссылается на <code>TesterGui\\bin\\Release\\ISTAGUI.exe</code>. Папка <code>Tools</code> содержит переключатель режима адаптера для K+DCAN.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">6</span><b>Включите режим программирования (reg-файл)</b></div><figure class="gfig"><img src="img/guides/ista-06.svg" alt="Двойной клик по full-with-programming.reg и подтверждение в редакторе реестра" width="760" height="420"><figcaption>Для программирования блоков подтвердите импорт full-with-programming.reg.</figcaption></figure><p>Если нужно программировать блоки (не только диагностика), дважды щёлкните <code>full-with-programming.reg</code> из папки дистрибутива и подтвердите «Да». Если программирование не требуется — шаг пропустите.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">7</span><b>Распакуйте PSdZData Full в папку PSdZ</b></div><figure class="gfig"><img src="img/guides/ista-07.svg" alt="Проводник в PSdZ\\data_swi: папка psdzdata" width="760" height="420"><figcaption>PSdZData распаковывается в C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\PSdZ\\data_swi.</figcaption></figure><p>Для программирования распакуйте PSdZData Full так, чтобы в <code>C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\PSdZ\\data_swi</code> появилась папка <code>psdzdata</code>. Архив занимает десятки гигабайт — заранее проверьте место на диске.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">8</span><b>Русский язык: базы RU в SQLiteDBs</b></div><figure class="gfig"><img src="img/guides/ista-08.svg" alt="Проводник в SQLiteDBs: файлы streamdataprimitive_RU.sqlite и xmlvalueprimitive_RU.sqlite" width="760" height="420"><figcaption>RU-базы из архива SQLiteDBs_RU копируются в папку SQLiteDBs.</figcaption></figure><p>Если нужен русский язык, распакуйте <code>SQLiteDBs_RU.7z</code> в <code>C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\SQLiteDBs</code> (появятся <code>streamdataprimitive_RU.sqlite</code> и <code>xmlvalueprimitive_RU.sqlite</code>). Затем язык переключается в настройках ISTA.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">9</span><b>Исключения Защитника Windows</b></div><figure class="gfig"><img src="img/guides/ista-09.svg" alt="Безопасность Windows: исключение папки C:\\Program Files\\BMW" width="760" height="420"><figcaption>Добавьте C:\\Program Files\\BMW в исключения Защитника.</figcaption></figure><p>Безопасность Windows → Защита от вирусов и угроз → Управление параметрами → Исключения → Добавить исключение → Папка → <code>C:\\Program Files\\BMW</code>. При желании добавьте туда же <code>C:\\ISTA</code> с дистрибутивом. Иначе Defender удалит ISTAGUI.exe или базы.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">10</span><b>Запускайте ISTA от имени администратора</b></div><figure class="gfig"><img src="img/guides/desk-ista.svg" alt="Рабочий стол: ярлык BMW Group ISTA, меню «Запуск от имени администратора»" width="760" height="420"><figcaption>Ярлык «BMW Group ISTA» → «Запуск от имени администратора».</figcaption></figure><p>Иначе программа не сможет писать в ProgramData и папку PSdZ. Можно также настроить ярлык: Свойства → Дополнительно → «Запуск от имени администратора».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">11</span><b>K+DCAN: переключите ISTA в режим DCAN</b></div><figure class="gfig"><img src="img/guides/ista-11.svg" alt="Консоль: запуск переключателя Switch ICOM-ENET or DCAN (com3).cmd" width="760" height="420"><figcaption>Переключатель ICOM-ENET / DCAN из папки Tools при закрытой ISTA.</figcaption></figure><p>Для K+DCAN-кабеля (E-серия) в <code>C:\\Program Files\\BMW\\ISPI\\TRIC\\ISTA\\Tools</code> запустите <code>Switch ICOM-ENET or DCAN (com3).cmd</code> от имени администратора при закрытой ISTA. Скрипт подставит настройки EdiabasLib для COM3 (число в имени файла — ваш COM-порт). Повторный запуск возвращает режим ENET/ICOM. Для ENET/ICOM-кабеля этот шаг не нужен.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">12</span><b>Проверьте COM-порт кабеля</b></div><figure class="gfig"><img src="img/guides/ista-12.svg" alt="Диспетчер устройств: USB Serial Port (COM3), пункт «Свойства»" width="760" height="420"><figcaption>Диспетчер устройств → «Порты (COM и LPT)» → USB Serial Port (COMx) → «Свойства».</figcaption></figure><p>Номер порта должен совпадать с тем, что указан в имени переключателя (по умолчанию COM3). Если у кабеля другой номер — переименуйте порт в свойствах или запустите соответствующий файл-переключатель с нужным номером.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">13</span><b>Откройте дополнительные параметры порта</b></div><figure class="gfig"><img src="img/guides/inpa-04.svg" alt="Свойства порта: вкладка «Параметры порта» и кнопка «Дополнительно…»" width="760" height="420"><figcaption>Вкладка «Параметры порта» → кнопка «Дополнительно…».</figcaption></figure><p>В свойствах USB Serial Port откройте вкладку «Параметры порта» и нажмите «Дополнительно…». Остальные параметры (9600, 8, Нет, 1, Нет) оставьте по умолчанию.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">14</span><b>Latency Timer = 1 мс</b></div><figure class="gfig"><img src="img/guides/ista-13.svg" alt="Дополнительные параметры COM3: номер порта COM3 и Latency Timer 1 мс" width="760" height="420"><figcaption>«Номер COM-порта» — COM3 (или COM1–COM4), «Таймер ожидания USB-передатчика» — 1 мс.</figcaption></figure><p>Задайте «Номер COM-порта» в диапазоне COM1–COM4 (чаще COM3) и «Таймер ожидания USB-передатчика» — 1 мс. С большим значением чтение блоков идёт медленно или с обрывами. Нажмите ОК.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">15</span><b>Первый запуск и идентификация автомобиля</b></div><figure class="gfig"><img src="img/guides/ista-10.svg" alt="Главное окно ISTA: Operations → Read out vehicle data, статус ENET — соединение OK" width="760" height="420"><figcaption>Operations → Read out vehicle data → Complete identification.</figcaption></figure><p>Подключите адаптер, включите зажигание (напряжение не ниже 12,5 В, лучше с зарядным). В ISTA выберите <code>Operations → Read out vehicle data → Complete identification</code>. Для ENET-кабеля отключите Wi-Fi и VPN, при необходимости проверьте связь (<code>ping 169.254.0.1</code>) через Connection Manager. Если VIN и список блоков определились — установка завершена.</p></div>
</div>
<h2>ISTA-P 3.72 (программирование E/F-серии)</h2>
<p>ISTA-P — отдельная программа для прошивки и кодирования BMW E/F-серии, ставится своим дистрибутивом (например, ISTA-P 3.72) и не входит в ISTA+. Порядок действий похож: распакуйте архив в <code>C:\\ISTA-P</code>, установите, примените патч/лаунчер из сборки, настройте Ediabas/ICOM или ENET. Для прошивки обязательны зарядное устройство (≥ 50 А) и стабильный интерфейс — подробнее в инструкции по прошивке WinKFP/ISTA-P.</p>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Проблема</th><th>Причина и решение</th></tr>
<tr><td>«Database error / SQLite»</td><td>База не распакована, лежит не по пути или не хватает места на диске.</td></tr>
<tr><td>Ошибка лицензии / FSC при старте</td><td>Патч не применён или удалён антивирусом — восстановите из карантина и добавьте исключение <code>C:\\Program Files\\BMW</code>.</td></tr>
<tr><td>«Vehicle not responding / timeout»</td><td>Неверный режим (DCAN или ENET), не тот COM-порт, не отвечает ENET (<code>ping 169.254.0.1</code>), сел аккумулятор.</td></tr>
<tr><td>Программа не стартует или закрывается</td><td>Запуск не от администратора, не установлен .NET 4.8, путь установки с кириллицей.</td></tr>
<tr><td>Пункт программирования серый / не видит PSdZData</td><td>Нет папки <code>psdzdata</code> в <code>PSdZ\\data_swi</code> или не применён <code>full-with-programming.reg</code>.</td></tr>
<tr><td>Нет русского языка</td><td>RU-базы не скопированы в <code>SQLiteDBs</code> или язык не выбран в настройках ISTA.</td></tr>
<tr><td>ISTA не видит кабель K+DCAN</td><td>Не запущен переключатель DCAN (cmd из папки Tools), COM-порт в скрипте не совпадает с реальным, Latency Timer не 1 мс.</td></tr>
<tr><td>Блоки не читаются, ошибки связи</td><td>Нет питания или зажигания на разъёме OBD, плохой контакт в разъёме, адаптер подключён через USB-хаб.</td></tr>
</table>
<div class="note"><b>Совет:</b> после установки создайте точку восстановления системы и сохраните папку <code>C:\\ISTA</code> с дистрибутивом до следующей переустановки Windows.</div>
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/icom-ista.png" alt="ICOM Next, зарезервированный программой ISTA (ESeries Link)"><figcaption><b>ICOM Next, зарезервированный ISTA</b> — ESeries Link показывает VIN, напряжение АКБ (KL30), зажигание (KL15) и каналы EDIABAS подключённого интерфейса.</figcaption></figure></div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20ISTA%2B%20Rheingold%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка BMW ISTA+ (Rheingold)</span><span class="gv-d">Установка, активация и настройка ISTA+ (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ISTA%2B%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20FDL" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: ISTA+ кодирование и адаптации</span><span class="gv-d">Работа с ISTA+ после установки (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-standard-tools",
 cat: "BMW",
 title: "BMW Standard Tools 2.12: установка INPA, NCS Expert, WinKFP и Tool32",
 intro: "Пошаговая установка BMW Standard Tools 2.12 и INPA 5.0.6 с картинками: драйвер K+DCAN, COM-порт и Latency Timer, EDIABAS.INI и obd.ini, проверка INPA (Battery/Ignition ON), NCS Expert и Tool32.",
 level: "Для начинающих",
 time: "30–45 мин",
 progIds: [3, 179],
 body: `
<h2>Состав комплекта</h2>
<p>BMW Standard Tools 2.12 включает EDIABAS (ядро связи), INPA (диагностика), NCS Expert (кодирование E-серии), WinKFP (прошивка), Tool32 (низкоуровневые задачи) и EDIABAS Konfigurator. Это основной набор для E-серии (E46, E60, E90 и др.) и частично F-серии по K+DCAN/ICOM. Для кодирования F/G-серии используйте E-Sys.</p>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10/11 x64.</li>
<li>Сборка «BMW Inpa» (INPA 5.0.6): папка <code>DRIVER</code> с драйвером FTDI, установщик <code>BMW_Standard_Tools_Setup_2.12.0.exe</code>, папка «Скопировать на диск С», по желанию NCS Dummy и BMW Coding Tool.</li>
<li>Кабель K+DCAN (FTDI или CH340) либо ICOM.</li>
</ul>
<div class="warn">Антивирус часто блокирует установщик и патченые INPA/NCS — добавьте папку с архивом и будущие <code>C:\\EDIABAS</code>, <code>C:\\EC-Apps</code>, <code>C:\\NCSEXPER</code> в исключения. На Windows 10/11 установщик Standard Tools может требовать режим совместимости Windows 7.</div>
<h2>Пошаговая установка с картинками</h2>
<p>Шаги 1–17 — от установки драйвера до проверки INPA, Tool32 и NCS Expert. Красной рамкой на схемах выделено то, что нужно нажать или выбрать.</p>
<div class="gsteps">
<div class="gstep"><div class="gstep-h"><span class="gstep-n">1</span><b>Откройте сборку и запустите DRIVER</b></div><figure class="gfig"><img src="img/guides/inpa-01.svg" alt="Папка сборки BMW Inpa: DRIVER, установщик Standard Tools, папка «Скопировать на диск С»" width="760" height="420"><figcaption>Сначала ставим драйвер USB-кабеля (DRIVER), затем Standard Tools.</figcaption></figure><p>Распакуйте сборку, например в <code>C:\\BMW_Inpa</code>. Сначала установите драйвер кабеля: запустите <code>DRIVER</code>. Кабель K+DCAN при этом подключать не обязательно — можно подключить после установки драйвера.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">2</span><b>Установите драйвер FTDI (USB Serial Port)</b></div><figure class="gfig"><img src="img/guides/inpa-02.svg" alt="Окно установки драйвера: принятие соглашения, кнопка «Далее»" width="760" height="420"><figcaption>Extract → принять соглашение → «Далее» → зелёные галочки → «Готово».</figcaption></figure><p>В окне установки нажмите Extract, примите соглашение («Я принимаю это соглашение») и нажмите «Далее». Установщик поставит два драйвера — USB Serial Converter и USB Serial Port. Дождитесь зелёных галочек и нажмите «Готово».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">3</span><b>Найдите COM-порт кабеля в Диспетчере устройств</b></div><figure class="gfig"><img src="img/guides/inpa-03.svg" alt="Диспетчер устройств: Порты (COM и LPT) → USB Serial Port (COM3) → Свойства" width="760" height="420"><figcaption>ПКМ по USB Serial Port (COMx) → «Свойства».</figcaption></figure><p>Подключите кабель к USB. Откройте Диспетчер устройств (Win+X → Диспетчер устройств) → «Порты (COM и LPT)». Там появится <b>USB Serial Port (COMx)</b> — запомните номер, он понадобится на всех следующих шагах. ПКМ → «Свойства».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">4</span><b>Вкладка «Параметры порта» → «Дополнительно…»</b></div><figure class="gfig"><img src="img/guides/inpa-04.svg" alt="Свойства USB Serial Port: вкладка «Параметры порта», кнопка «Дополнительно…»" width="760" height="420"><figcaption>Открываем вкладку «Параметры порта» и жмём «Дополнительно…».</figcaption></figure><p>В свойствах порта перейдите на вкладку «Параметры порта» и нажмите кнопку «Дополнительно…». Скорость и остальные параметры не меняйте.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">5</span><b>Задайте номер COM-порта и Latency Timer = 1 мс</b></div><figure class="gfig"><img src="img/guides/inpa-05.svg" alt="Дополнительные параметры COM3: номер порта COM3, таймер ожидания USB 1 мс" width="760" height="420"><figcaption>«Номер COM-порта» — COM1–COM4 (чащё COM3), «Таймер ожидания USB-передатчика» — 1 мс.</figcaption></figure><p>В дополнительных параметрах выберите «Номер COM-порта» от COM1 до COM4 (чаще всего COM3 — некоторые сборки INPA плохо работают с портами выше COM4/COM9) и «Таймер ожидания USB-передатчика» — 1 мс. Нажмите ОК в обоих окнах. Запомните номер порта — он же нужен в установщике, в <code>obd.ini</code> и в переключателе DCAN для ISTA.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">6</span><b>Запустите установщик BMW Standard Tools 2.12</b></div><figure class="gfig"><img src="img/guides/inpa-06.svg" alt="BMW Standard Tools 2.12 Setup: выбор языка English" width="760" height="420"><figcaption>Выбор языка установщика: оставляем English → OK.</figcaption></figure><p>Запустите <code>BMW_Standard_Tools_Setup_2.12.0.exe</code> от имени администратора. Если установщик не открывается или падает — ПКМ → Свойства → Совместимость → «Запускать в режиме совместимости с Windows 7». В окне выбора языка оставьте English → OK.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">7</span><b>Примите лицензионное соглашение</b></div><figure class="gfig"><img src="img/guides/inpa-07.svg" alt="Setup: License Agreement, выбран пункт «I accept the agreement»" width="760" height="420"><figcaption>Отмечаем «I accept the agreement» → Next.</figcaption></figure><p>Выберите «I accept the agreement» и нажмите Next.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">8</span><b>Укажите COM-порт и нажмите Install</b></div><figure class="gfig"><img src="img/guides/inpa-08.svg" alt="Setup: Select COM Port, указан COM3" width="760" height="420"><figcaption>На шаге Select COM Port указываем номер порта из шага 5.</figcaption></figure><p>На шаге «Select COM Port» укажите тот же порт, что задали в Диспетчере устройств (например, COM3) → Next → Install. На всплывающие предупреждения Windows о подписи драйверов отвечайте «Skip» / «Пропустить».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">9</span><b>Finish и перезагрузка</b></div><figure class="gfig"><img src="img/guides/inpa-09.svg" alt="Setup: завершение установки, галочка перезагрузки и кнопка Finish" width="760" height="420"><figcaption>Отмечаем «Yes, restart the computer now» → Finish.</figcaption></figure><p>После копирования файлов отметьте «Yes, restart the computer now», нажмите Finish и дождитесь перезагрузки ПК.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">10</span><b>Скопируйте папку «Скопировать на диск С» в корень C:</b></div><figure class="gfig"><img src="img/guides/inpa-copy-c.svg" alt="Корень диска C: папки EDIABAS, EC-Apps, NCSEXPER, INPA" width="760" height="420"><figcaption>В корне C: должны появиться EDIABAS, EC-Apps, NCSEXPER и INPA.</figcaption></figure><p>Если в сборке есть папка «Скопировать на диск С» — скопируйте её содержимое в корень диска <code>C:\\</code> с заменой. В корне должны появиться (или обновиться) папки <code>C:\\EDIABAS</code>, <code>C:\\EC-Apps</code> (INPA), <code>C:\\NCSEXPER</code>, а также NCS Dummy и BMW Coding Tool. Их ярлыки можно вынести на рабочий стол.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">11</span><b>Проверьте Interface = STD:OBD в EDIABAS.INI</b></div><figure class="gfig"><img src="img/guides/inpa-10.svg" alt="Блокнот: EDIABAS.INI, строка Interface = STD:OBD выделена" width="760" height="420"><figcaption>В [Configuration] должно быть Interface = STD:OBD, Simulation = 0.</figcaption></figure><p>Откройте Блокнотом от администратора файл <code>C:\\EDIABAS\\Bin\\EDIABAS.INI</code>. В секции <code>[Configuration]</code> должно быть <code>Interface = STD:OBD</code> — это режим K+DCAN через obd.ini. Строки REMOTE и ENET закомментируйте символом #. <code>Simulation = 0</code> — работа с реальной машиной.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">12</span><b>Пропишите свой COM-порт в obd.ini</b></div><figure class="gfig"><img src="img/guides/inpa-11.svg" alt="Блокнот: obd.ini, строка Port=Com3 выделена" width="760" height="420"><figcaption>В секции [OBD] файла C:\\EDIABAS\\Bin\\obd.ini указываем Port=Com3.</figcaption></figure><p>В файле <code>C:\\EDIABAS\\Bin\\obd.ini</code> в секции <code>[OBD]</code> укажите <code>Port=Com3</code> (ваш номер COM-порта из шага 5; регистр не важен). Строки <code>Hardware=OBD</code> и <code>RETRY=ON</code> оставьте как есть. Сохраните файл.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">13</span><b>Запустите INPA: Battery ON и Ignition ON</b></div><figure class="gfig"><img src="img/guides/inpa-12.svg" alt="INPA: индикаторы Battery : ON и Ignition : ON" width="760" height="420"><figcaption>При включённом зажигании оба индикатора зелёные.</figcaption></figure><p>Подключите кабель к разъёму OBD, включите зажигание (двигатель заводить не нужно). Запустите INPA (<code>C:\\EC-Apps\\INPA\\BIN\\INPALOAD.exe</code> или ярлык) от администратора. При старте должны появиться <b>Battery : ON</b> и <b>Ignition : ON</b>.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">14</span><b>Выберите кузов автомобиля</b></div><figure class="gfig"><img src="img/guides/inpa-13.svg" alt="INPA: список кузовов, выделен E90 / E91 / E92 / E93" width="760" height="420"><figcaption>Выбираем кузов, например E90.</figcaption></figure><p>Выберите серию/кузов — например, E90 / E91 / E92 / E93. Для F-серии по K+DCAN INPA работает ограниченно: используйте ISTA+ или E-Sys.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">15</span><b>Functional Jobs: идентификация и память ошибок</b></div><figure class="gfig"><img src="img/guides/inpa-14.svg" alt="INPA E90: список Functional Jobs, пункт Read identification" width="760" height="420"><figcaption>Functional Jobs → Read identification (список блоков) и Read error memory (ошибки).</figcaption></figure><p>Откройте <b>Functional Jobs</b> → <code>Read identification</code> (список блоков с номерами) и <code>Read error memory</code> (ошибки). Если блоки читаются и выводятся ошибки — связь и EDIABAS настроены правильно.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">16</span><b>Tool32: проверка задач напрямую</b></div><figure class="gfig"><img src="img/guides/ediabas-05.svg" alt="Tool32: выбран SGBD CAS.prg, задача STATUS_LESEN, кнопка Job ausführen" width="760" height="420"><figcaption>Tool32 → Datei → SGBD laden → CAS.prg → STATUS_LESEN → Job ausführen.</figcaption></figure><p>Tool32 (<code>C:\\EDIABAS\\Bin\\Tool32.exe</code>) запускает задачи EDIABAS напрямую: Datei → SGBD laden → выберите <code>.prg</code> блока (CAS.prg, DME.prg…) → в поле задачи введите <code>STATUS_LESEN</code> → Job ausführen. Ответ <code>JOB_STATUS = OKAY</code> означает, что связь с блоком есть. Ошибка в задаче может изменить состояние блока — работайте только с проверенными задачами и с бэкапами.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">17</span><b>NCS Expert: кодирование E-серии</b></div><figure class="gfig"><img src="img/guides/ncs-01.svg" alt="NCS Expert: профиль Expertenmodus, кнопки F1 VIN, F2 FA, Process ECU, список блоков" width="760" height="420"><figcaption>NCS Expert: профиль Expertenmodus, F1 VIN, F2 FA, Process ECU.</figcaption></figure><p>Запустите NCS Expert от администратора: <code>File → Load profile → Expertenmodus</code>. Нажмите <b>F1 (VIN)</b> и <b>F2 (FA)</b> — данные прочитаются из машины. Затем <code>Process ECU</code> → выберите блок (CAS, FRM/NFRM, KOMBI, HU_NBT и т. д.) → <code>Read ECU</code>. В папке <code>C:\\NCSEXPER\\WORK</code> появится <code>FSW_PSW.MAN</code> — сохраните его копию. Отредактируйте значения в Блокноте (например, <code>nicht_aktiv</code> → <code>aktiv</code>; расшифровка параметров — в NCS Dummy), затем <code>Process ECU → Code ECU</code>. После записи выключите и включите зажигание, проверьте ошибки в INPA.</p></div>
</div>
<h2>WinKFP и прошивка</h2>
<p>WinKFP (<code>C:\\EC-APPS\\NFS\\BIN\\winkfpt.exe</code>) — прошивка ЭБУ. Для работы нужны SP-Daten (заливаются через BMW Coding Tool в EDIABAS) и зарядное устройство; порядок прошивки описан в отдельной инструкции по прошивке BMW (WinKFP/ISTA-P).</p>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Проблема</th><th>Причина и решение</th></tr>
<tr><td>INPA: «EDIABAS не найден» или не запускается</td><td>Повреждена установка или путь. Переустановите Standard Tools в <code>C:\\EDIABAS</code> и скопируйте папку «Скопировать на диск С».</td></tr>
<tr><td>INPA: «Ignition off» / «Battery off»</td><td>Неверный COM-порт в <code>obd.ini</code>, нет драйвера FTDI, кабель не видит зажигание, плохой контакт в OBD.</td></tr>
<tr><td>«Cannot find ECU» / таймаут</td><td>В <code>EDIABAS.INI</code> не <code>STD:OBD</code>, COM-порт выше COM4, USB-хаб, дешёвый кабель.</td></tr>
<tr><td>NCS Expert не читает блок</td><td>F-серия по K+DCAN как E-серия не кодируется — нужен E-Sys; либо не загружен профиль Expertenmodus.</td></tr>
<tr><td>Установщик не запускается на Windows 10/11</td><td>Запуск от администратора, режим совместимости Windows 7, отключение проверки подписи драйверов.</td></tr>
<tr><td>После установки нет NcsDummy / BMW Coding Tool</td><td>Содержимое папки «Скопировать на диск С» не скопировано в корень C:.</td></tr>
<tr><td>Номер COM-порта не сохраняется или порт выше COM4</td><td>Переназначьте номер на COM3 в «Дополнительных параметрах» порта — и продублируйте его в obd.ini и переключателе DCAN.</td></tr>
</table>
<div class="note"><b>Совет:</b> всегда сохраняйте исходные <code>FSW_PSW.MAN</code> / <code>.TRC</code> перед кодированием — ими можно вернуть заводские значения тем же способом.</div>
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/ediabas-interfaces.png" alt="ESeries Link: интерфейсы EDIABAS, ICOM Next"><figcaption><b>Интерфейсы EDIABAS (ICOM Next)</b> — мониторинг подключения в ESeries Link: напряжение АКБ 11.82 В, зажигание, переключатель EDIABAS.</figcaption></figure></div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20Standard%20Tools%20INPA%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка BMW Standard Tools (INPA, NCS Expert, WinKFP)</span><span class="gv-d">Установка комплекта и настройка EDIABAS (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=INPA%20EDIABAS%20%D0%B4%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82%D0%B8%D0%BA%D0%B0%20BMW" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: диагностика BMW в INPA</span><span class="gv-d">Чтение ошибок и живых данных через EDIABAS (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-coding-fdl",
 cat: "BMW",
 title: "FDL-кодирование BMW: скрытые функции через E-Sys и NCS Expert",
 intro: "Что такое CAFD/FDL, как безопасно менять скрытые функции в E-Sys (F/G) и NCS Expert (E), примеры доработок и откат изменений.",
 level: "Средний",
 time: "20–60 мин",
 progIds: [1, 3, 115, 151],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/esys-fdl-editor.png" alt="E-Sys: редактор FDL блока HU_NBT2"><figcaption><b>E-Sys: редактор FDL (CAFD)</b> — так выглядит CAFD блока HU_NBT2 в E-Sys (скриншот проекта OpenCAFDMap).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/fdl-editor-names.png" alt="Редактор CAFD с расшифровкой параметров блока HU_NBT_EVO"><figcaption><b>Редактор CAFD с расшифровкой параметров</b> — блок HU_NBT_EVO (iDrive): именованные FDL-параметры и готовые изменения (скриншот E-Sys MAX).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/fa-helper.png" alt="Open CAFD Map: проверка FA и опций"><figcaption><b>Open CAFD Map: проверка FA</b> — список опций, конфликты и отсутствующие CAFD до применения изменений.</figcaption></figure><figure class="gfig"><img src="img/guides/gh/esys-code-ncd.png" alt="E-Sys: кодирование блоков (Code NCD)"><figcaption><b>E-Sys: кодирование блока</b> — после правки CAFD обязательно нажмите Code NCD (скриншот проекта fake-car).</figcaption></figure></div>
<h2>Что такое FDL-кодирование</h2>
<p>FDL (Function Data List) — это настройки блока управления, которые лежат в файле CAFD (F/G-серия) или FSW_PSW (E-серия, NCS Expert). FDL-кодирование включает и выключает функции, которые производитель уже заложил в блок: комфортные опции, свет, зеркала, видео в движении, поведение климата и многое другое. Новые блоки или прошивки FDL не меняет — для этого нужно FA/VO-кодирование и прошивка.</p>
<div class="warn">Перед изменениями: зажигание включено, зарядное устройство подключено, ENET/ICOM стабилен, ноутбук не уходит в сон. Сохраните исходные FA, SVT и CAFD (или файл TRC) — без бэкапа откатить случайную правку сложно.</div>
<h2>E-Sys (F- и G-серия): пошагово</h2>
<ol>
<li>Запустите E-Sys через Launcher PRO, подключитесь к машине (<code>Open Connection → Ethernet/ICOM → Connect</code>).</li>
<li>Перейдите в <code>Expert Mode → Coding</code>. Вверху выберите <code>FA</code> → <code>Read FA</code> (или загрузите сохранённый FA) → <code>Activate FA</code>.</li>
<li>Нажмите <code>Read SVT</code> — появится список блоков автомобиля (SVT).</li>
<li>Разверните нужный блок (например, <code>HU_NBT</code>, <code>HU_NBT2</code>, <code>HU_MGU</code>, <code>FEM_BODY</code>, <code>BDC_BODY</code>, <code>KOMBI</code>, <code>CAS</code>, <code>FRM</code>) → правый клик → <code>Read Coding Data</code>. В дереве появится папка CAFD с файлом.</li>
<li>Правый клик по CAFD → <code>Edit FDL</code>. Найдите нужную функцию через поиск по дереву (группы вида <code>3000 HMI</code>, <code>3020</code> и т. п.).</li>
<li>Измените значение (<code>nicht_aktiv</code> → <code>aktiv</code>, <code>wert_01</code> → <code>wert_02</code>, число и т. д.). Записывайте исходные значения в блокнот.</li>
<li>Нажмите <code>Save</code> (зелёная галочка), затем правый клик по CAFD → <code>Code NCD</code> (или кнопка с зелёной стрелкой). Дождитесь сообщения об успешном кодировании.</li>
<li>Если правок было несколько — повторите для каждого блока. После кодирования выключите зажигание на 10 секунд, включите, проверьте работу функции и считайте ошибки (ISTA+ или E-Sys).</li>
</ol>
<h2>NCS Expert (E-серия)</h2>
<p>Для E-серии аналог FDL — работа с <code>FSW_PSW.MAN</code> через NCS Expert: профиль <code>Expertenmodus</code> → <code>VIN</code>/<code>FA</code> → <code>Process ECU</code> → <code>Read ECU</code> → правка значений в <code>FSW_PSW.MAN</code> (или <code>.TRC</code>) → <code>Code ECU</code>. Для расшифровки файла удобно использовать NCS Dummy.</p>
<h2>Типовые скрытые функции (что искать)</h2>
<table>
<tr><th>Функция</th><th>Блок (F/G)</th><th>Где искать</th></tr>
<tr><td>Видео в движении</td><td>HU_NBT / HU_NBT2 / HU_MGU</td><td>Группа HMI, параметры SPEEDLOCK_* (снять ограничение скорости)</td></tr>
<tr><td>Складывание зеркал с ключа / комфортное закрытие</td><td>FEM_BODY / BDC_BODY / CAS</td><td>Группы зеркал и комфортного доступа (SPIEGEL_*, KOMFORT_*)</td></tr>
<tr><td>Приветствие/логотип, спорт-режимы, подсветка</td><td>HU_*, KOMBI, BDC/FEM</td><td>Группы HMI, Instrument Cluster</td></tr>
<tr><td>Память старт-стоп, климат, DRL</td><td>FEM_BODY / BDC_BODY / IHKA</td><td>Профильные группы параметров</td></tr>
<tr><td>Американские/европейские поворотники, ремни</td><td>FEM_BODY / BDC_BODY / ACSM</td><td>Группы света и безопасности</td></tr>
</table>
<div class="note">Точные имена параметров зависят от кузова и версии I-Step (прошивки). Перед правкой сверяйтесь с BMW Coding Database и сохраняйте исходные CAFD. Для G-серии список блоков и параметров отличается — используйте psdZData 24.x и E-Sys 24.06 / BimmerUtility.</div>
<h2>BimmerUtility и AiCoder</h2>
<p>Эти программы дают готовые списки «шпаргалок» (cheat sheets) для FDL-кодирования и умеют читать/писать CAFD без Launcher PRO. Они удобны для новичков, но требуют тот же psdZData и правильный E-NET/ICOM. После правок в сторонней программе всё равно проверяйте результат через E-Sys/ISTA+.</p>
<h2>Откат и ошибки</h2>
<ul>
<li><b>Функция не заработала</b> — проверьте, что нажали <code>Code NCD</code>, а не только Save; перезагрузите блок (зажигание off/on 10 сек).</li>
<li><b>После кодирования посыпались ошибки</b> — верните исходные значения из бэкапа и закодируйте блок заново.</li>
<li><b>Изменили FA (VO)</b> — без пересчёта SVT/TAL изменения могут не примениться: выполните <code>Calculate TAL → Process TAL</code> для затронутых блоков.</li>
<li><b>E-Sys пишет «FDL not valid»</b> — значение не подходит для этого I-Step или блока: верните исходное значение.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20FDL%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20E-Sys" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: FDL-кодирование в E-Sys</span><span class="gv-d">Edit FDL → правка параметров → Code NCD (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20%D1%81%D0%BA%D1%80%D1%8B%D1%82%D1%8B%D0%B5%20%D1%84%D1%83%D0%BD%D0%BA%D1%86%D0%B8%D0%B8%20E-Sys%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: скрытые функции BMW через E-Sys</span><span class="gv-d">Примеры популярных FDL-доработок (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-fsc",
 cat: "BMW",
 title: "FSC-коды BMW: генерация через HuTool FSC Generator и активация навигации",
 intro: "Как обновить карты навигации и активировать платные опции BMW: FSC по VIN, генератор кодов, загрузка карт с USB и запись FSC через E-Sys.",
 level: "Средний",
 time: "40–90 мин",
 progIds: [82, 115, 1],
 body: `
<h2>Что такое FSC</h2>
<p>FSC (Fahrzeug-Software-Certifikat) — код активации опции, привязанный к VIN автомобиля и конкретному блоку/версии. Для навигации FSC нужен для загрузки новых карт (CIC PREMIUM, NBT NEXT, NBT Evo EVO/ROUTE, MGU WAY и т. д.), для CarPlay — сертификат 6CP, для других опций — свои Application ID.</p>
<div class="warn">Код FSC привязан к VIN, голове и версии карт. Код от другого авто или для другой версии карт не подойдёт и даст «Неверный код». Не вводите код с экрана авто при выключенном зажигании: обновление карт должно идти с заведённым двигателем или с зарядным устройством.</div>
<h2>Что понадобится</h2>
<ul>
<li>VIN автомобиля (17 символов) и знание головы (CIC / NBT / NBT Evo / MGU) — посмотрите в ISTA+ или E-Sys.</li>
<li>Текущая и целевая версия карт (например, Road Map Europe NEXT 2024-1, EVO 2024-1, PREMIUM 2024-1). Версия текущей карты видна в меню навигации или через данные авто.</li>
<li>HuTool / FSC Generator (для расчёта кодов навигации) и E-Sys + ENET (для записи FSC в блок, если опции активируются через E-Sys).</li>
<li>USB-накопитель 32–64 ГБ (FAT32, MBR), лучше хорошего бренда.</li>
</ul>
<h2>Шаг 1. Код навигации</h2>
<ol>
<li>Запустите FSC Generator из комплекта HuTool.</li>
<li>Выберите голову/тип карт: CIC (PREMIUM), NBT (NEXT), NBT Evo (EVO/ROUTE), MGU (WAY) — строго в соответствии с автомобилем.</li>
<li>Укажите точную версию карт (например, <code>NEXT 2024-1</code>) и введите VIN (в некоторых версиях генератора — последние 7 символов VIN).</li>
<li>Нажмите <code>Generate</code> — получите FSC-код (обычно 16 символов) или FSC-файл. Сохраните его.</li>
</ol>
<div class="note">Для CIC/NBT код вводится прямо в меню навигации после вставки USB с картами. Для NBT Evo/MGU обновление карт и FSC удобнее выполнять через USB с кодом из генератора; в некоторых прошивках требуется предварительная активация FSC через E-Sys.</div>
<h2>Шаг 2. Загрузка карт с USB</h2>
<ol>
<li>Отформатируйте USB в FAT32 (схема разделов MBR).</li>
<li>Скопируйте папку с картами <b>в корень</b> флешки (структура должна совпадать с оригинальной: у BMW обычно папки <code>1</code>, <code>2</code>, … или <code>NEXT</code>/<code>EVO</code>).</li>
<li>Двигатель заведён или подключено зарядное устройство. Вставьте USB в порт автомобиля (у F-серии — в бардачке или под подлокотником, смотря по комплектации).</li>
<li>В меню навигации запустите обновление, введите FSC-код. Обновление занимает 20–60 минут — <b>не выключайте зажигание и не вынимайте флешку</b>. Прогресс-бар должен двигаться; при зависании дождитесь паузы и перезапустите обновление.</li>
<li>После завершения проверьте версию карт в меню навигации.</li>
</ol>
<h2>Шаг 3. Активация FSC через E-Sys (CarPlay 6CP и другие опции)</h2>
<ol>
<li>Подключитесь к машине в E-Sys (ENET/ICOM), зажигание включено, питание стабильно.</li>
<li><code>External Application → FSC Extended</code>. Выберите блок (<code>HU_NBT2</code> для NBT Evo, <code>HU_MGU</code> для MGU и т. д.).</li>
<li>Укажите Application ID нужной опции (для CarPlay это 6CP) и вставьте FSC-код или загрузите FSC-файл.</li>
<li>Нажмите <code>Write FSC</code>, дождитесь подтверждения. Затем при необходимости добавьте опцию в FA и выполните TAL-кодирование (см. инструкцию по CarPlay).</li>
<li>Перезагрузите голову (зажигание off/on или сброс блока), проверьте статус FSC и появление функции.</li>
</ol>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«Неверный код» при обновлении карт</b> — не та голова/версия карт/VIN. Для CIC/NBT версия карт в генераторе должна точно совпадать с устанавливаемой.</li>
<li><b>Обновление застряло на 0% или %</b> — плохая флешка, FAT32 не MBR, папка не в корне. Переформатируйте флешку (Rufus, MBR/FAT32) и скопируйте карты заново.</li>
<li><b>«FSC rejected» в E-Sys</b> — код для другого блока/VIN или FSC уже записан.</li>
<li><b>После обновления не работает навигация</b> — карты не совпали с картой региона/головой, скачайте правильный пакет.</li>
<li><b>Голова перезагружается во время обновления</b> — сел аккумулятор; повторите с зарядным устройством.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20FSC%20%D0%BA%D0%BE%D0%B4%20%D0%BD%D0%B0%D0%B2%D0%B8%D0%B3%D0%B0%D1%86%D0%B8%D1%8F%20%D0%B3%D0%B5%D0%BD%D0%B5%D1%80%D0%B0%D1%86%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: генерация и активация FSC-кодов BMW</span><span class="gv-d">FSC для навигации и опций (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20FSC%20Extended%20E-Sys%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: запись FSC через FSC Extended в E-Sys</span><span class="gv-d">Активация FSC на голове HU_NBT2 / HU_MGU (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-flashing",
 cat: "BMW",
 title: "Прошивка ЭБУ BMW: WinKFP и ISTA-P (E/F-серия) — порядок, питание, риски",
 intro: "Как безопасно прошить блок BMW: подготовка питания и интерфейса, работа в WinKFP Comfort Mode и ISTA-P, замена блока, восстановление после сбоя.",
 level: "Продвинутый",
 time: "40–120 мин",
 progIds: [46, 3],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/winkfp-zb.png" alt="BimmerDaten: подбор ZB для WinKFP (ЭБУ DDE71, E90 320d)"><figcaption><b>Подбор ZB для WinKFP</b> — утилита BimmerDaten показывает новейший ZB 8510735 для ЭБУ DDE71 (E90 320d) и готовые параметры для Expert-режима WinKFP (скриншот проекта BimmerDaten).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/esys-flash.png" alt="E-Sys: окно SVT/TAL перед прошивкой блока"><figcaption><b>Прошивка блока через E-Sys (SVT → TAL)</b> — выбор I-Step и расчёт TAL перед программированием; для F/G-серии E-Sys используют наравне с ISTA-P (скриншот проекта fake-car).</figcaption></figure></div>
<h2>Когда это нужно</h2>
<p>Прошивка (обновление ПО ЭБУ) требуется при обновлении I-Level, замене блока управления, ретрофите (дооснащение), лечении ошибок ПО DME/EGS/микросхем. Это самая рискованная процедура в диагностике BMW: ошибка на 90% процесса превращает блок в «кирпич».</p>
<div class="warn"><b>Обязательно:</b> зарядное устройство 50–70 А с напряжением 13,0–14,0 В (не просто аккумулятор!), стабильный интерфейс (ICOM для E-серии/предпочтительно; ENET допустим для ISTA-P на F-серии), кабель без хабов и удлинителей, ноутбук на зарядке, запрет сна USB-портов в электропитании. Не начинайте прошивку при напряжении ниже 12,8 В.</div>
<h2>WinKFP (E-серия, K+DCAN/ICOM)</h2>
<ol>
<li>Установите BMW Standard Tools 2.12 (INPA, WinKFP, EDIABAS) и настройте связь (см. отдельную инструкцию). Установите пакет <b>SP-Daten</b> для вашего кузова: папка <code>daten</code> должна лежать в каталоге <code>C:/EC-Apps</code> (путь проверьте в EDIABAS Konfigurator).</li>
<li>Подключите машину, включите зажигание, подключите зарядное устройство.</li>
<li>Запустите <code>WinKFP.exe</code> от администратора. Нажмите <code>F1 Comfort Mode</code>.</li>
<li>Выберите блок: <code>Choose ECU</code> → в списке найдите свой ЭБУ (DME, EGS, CAS, FRM и т. д.).</li>
<li>Нажмите <code>Enter ZUSB</code> и введите номер ZB (ZB-номер прошивки), подобранный по VIN/I-Level в ISTA-P, каталоге запчастей или базе ZB-номеров. <code>Determine ZUSB</code> → <code>Update ZUSB</code> (выбор актуального ZB) → <code>Done</code>.</li>
<li>Нажмите <code>Start</code> (F8). Процесс идёт 5–25 минут. <b>Не трогайте кабель, не выключайте зажигание, не запускайте другие программы.</b></li>
<li>После сообщения «Done» выключите зажигание на 15 секунд, включите, считайте ошибки INPA/ISTA+. При необходимости перекодируйте блок (FA/FDL) и удалите коды неисправностей.</li>
</ol>
<div class="note"><b>Замена блока:</b> новый/донорский DME или EGS нужно «поженить» с машиной — перенос ISN/запись VIN, кодирование и прошивка под ваш I-Level. Порядок зависит от серии (CAS/DDE/DME); для F-серии используется E-Sys/ISTA-P, для E-серии — Tool32/WinKFP/INPA в связке.</div>
<h2>ISTA-P (F-серия, ENET/ICOM)</h2>
<ol>
<li>Установите ISTA-P 3.72 (см. инструкцию ISTA+ / ISTA-P), подключите машину через ICOM или ENET, зажигание on, зарядное подключено.</li>
<li>Запустите ISTA-P через лаунчер сборки. Выполните идентификацию автомобиля (VIN).</li>
<li>Выберите меры: <b>«Programming/encoding control unit(s)»</b> или обновление I-Level. ISTA-P предложит план мер и оценит время.</li>
<li>Запустите выполнение. Длительность — от 20 минут до 1–2 часов (несколько блоков). Не прерывайте, не отключайте кабель, следите за напряжением.</li>
<li>После завершения выполните «Vehicle test», удалите ошибки, проверьте работу блоков. При обновлении I-Level часть FDL-кодировок может сброситься — восстановите из бэкапа.</li>
</ol>
<div class="warn"><b>ENET и F-серия:</b> прошивка «вслепую» через ENET на F-серии рискованнее, чем через ICOM. Если блок (например, DME/EGS) является критичным — по возможности используйте ICOM A/B или стабильный ICOM Next. При прошивке нескольких блоков подряд без перерыва не допускайте просадки питания.</div>
<h2>Если прошивка прервалась</h2>
<ul>
<li><b>Блок не выходит на связь</b> — не паникуйте и не глушите машину: повторите прошивку тем же инструментом (WinKFP часто может перепрошить блок повторно, в т. ч. в boot-режиме).</li>
<li><b>DME/EGS «прилёг»</b> — требуется восстановление на столе (BDM/boot) или перепрошивка в сервисе через ICOM с рекавери-режимом.</li>
<li><b>После успешной прошивки много ошибок</b> — перекодируйте блок через FA/FDL, проверьте кодировки соседних блоков, выполните полный тест ISTA+.</li>
<li><b>Не удаётся подобрать ZB</b> — сверьте I-Level машины и используйте ZB из ISTA-P для этого кузова/двигателя. Прошивка «не тем» ZB — прямой путь к неработающему блоку.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20WinKFP%20%D0%BF%D1%80%D0%BE%D1%88%D0%B8%D0%B2%D0%BA%D0%B0%20%D0%AD%D0%91%D0%A3" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: прошивка ЭБУ BMW через WinKFP</span><span class="gv-d">E-серия: выбор ZB, обновление блока (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20ISTA-P%20%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%B1%D0%BB%D0%BE%D0%BA%D0%BE%D0%B2" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: программирование блоков BMW в ISTA-P</span><span class="gv-d">Обновление I-Level и прошивка блоков (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bmw-cables",
 cat: "BMW",
 title: "Кабели для BMW: K+DCAN, ENET и ICOM — что выбрать и как настроить",
 intro: "Пробное руководство по «железу»: чем отличаются K+DCAN, ENET и ICOM, что нужно для каждого и как настроить подключение, чтобы INPA, E-Sys и ISTA+ увидели машину.",
 level: "Начальный",
 time: "20–40 мин",
 progIds: [1, 152, 2, 201, 3, 46, 179, 4, 116, 47, 17, 120],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/icom-ista.png" alt="ICOM Next через Ethernet в ESeries Link"><figcaption><b>ICOM Next</b> — дилерский интерфейс BMW; ESeries Link показывает VIN, напряжение АКБ (KL30) и зажигание (KL15).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/eseries-network.png" alt="ESeries Link: поиск ICOM в сети"><figcaption><b>Поиск ICOM в сети</b> — ESeries Link: сетевые адаптеры, автоадресация 169.254.x.x и причины, когда интерфейс не находится.</figcaption></figure><figure class="gfig narrow"><img src="img/guides/gh/enet-adapter.png" alt="ENET-адаптер OBD-II — Ethernet"><figcaption><b>ENET-адаптер</b> — OBD-II → Ethernet для F/G-серии (фото из проекта EDIABASLib).</figcaption></figure><figure class="gfig narrow"><img src="img/guides/gh/bt-adapter.png" alt="Bluetooth-адаптер OBD-II"><figcaption><b>Bluetooth-адаптер OBD-II</b> — беспроводная диагностика со смартфона (фото из проекта EDIABASLib).</figcaption></figure></div>
<h2>Какой кабель под какой кузов</h2>
<p>Все три варианта подключаются в разъём OBD-II, но рассчитаны на разные поколения BMW и разный софт. Ошибиться легко: K+DCAN не откроет E-Sys на F-серии, а ENET не увидит E46.</p>
<table>
<tr><th>Кабель</th><th>Кузова</th><th>Основной софт</th><th>Для чего</th><th>Нюансы</th></tr>
<tr><td>K+DCAN (USB)</td><td>E-серия (E46, E39, E60, E90…), ранние F-серии — только диагностика</td><td>INPA, NCS Expert, WinKFP, Tool32, ISTA+</td><td>Диагностика, кодирование и прошивка E-серии</td><td>Недорогой, медленный; для прошивки F-серии не подходит</td></tr>
<tr><td>ENET (OBD → RJ45)</td><td>F-серия, G-серия, I-серия и новее</td><td>E-Sys, ISTA+, BimmerUtility, BimmerCode (через OTG/Wi-Fi), EDIABAS 7.x</td><td>Кодирование, FDL, прошивка F/G, диагностика</td><td>Недорогой; нужна правильная настройка сети</td></tr>
<tr><td>ICOM (A/B/C, Next)</td><td>Все поколения, включая старые с MOST</td><td>ISTA+, ISTA-P, E-Sys, INPA</td><td>Дилерское программирование, работа с MOST</td><td>Дорогой; много клонов, требует аккуратной настройки</td></tr>
</table>

<h2>Что понадобится в любом случае</h2>
<ul>
<li>Ноутбук с Windows 10/11 x64 (для старых сборок INPA/ISTA — Windows 7 x86), свободный USB-порт или сетевой разъём.</li>
<li>Стабильное питание: для диагностики — заряженный аккумулятор (не ниже 12,5 В), для кодирования с записью и прошивки — внешний блок питания 13,8–14 В. Падение напряжения посреди записи превращает блок в «кирпич».</li>
<li>Драйверы из раздела «Драйверы»: для K+DCAN — «FTDI CDM Drivers (K+DCAN)», для ENET и ICOM — «D-PDU API / EDIABAS 7.x».</li>
<li>Программы из каталога: E-Sys + Launcher PRO (F/G), E-Sys 24.06 (G/I), ISTA+ (диагностика и схемы), Standard Tools 2.12 (INPA/NCS для E-серии), BimmerUtility или AiCoder (кодирование), Tool32 + EDIABAS Konfigurator.</li>
<li>На время работы отключите Wi-Fi и VPN — чтобы Windows не «увела» соединение в другую сеть.</li>
</ul>

<h2>K+DCAN: настройка с нуля</h2>
<p>Это USB-кабель на чипе FTDI FT232RL с переключателем «K» / «D-CAN» (он же «7-8»). Работает с E-серией: INPA, NCS Expert, WinKFP, Tool32.</p>
<ol>
<li><b>Проверьте чип.</b> Подключите кабель к USB и откройте «Диспетчер устройств»: должен появиться «USB Serial Converter» от FTDI. Если устройство определяется как CH340 или «неизвестное» — это клон, работать будет нестабильно.</li>
<li><b>Установите драйвер FTDI CDM</b> (программа «FTDI CDM Drivers (K+DCAN)» в разделе «Драйверы»), затем подключите кабель в USB, а его OBD-разъём — в машину и включите зажигание.</li>
<li><b>Запомните номер COM-порта.</b> «Диспетчер устройств» → «Порты (COM и LPT)» → «USB Serial Port (COMx)». Для INPA/EDIABAS удобно COM1–COM2: в свойствах порта → «Параметры порта» → «Дополнительно» → «Номер COM-порта» выберите COM1 или COM2.</li>
<li><b>Поставьте Latency Timer = 1–2 мс.</b> Там же, во вкладке «Дополнительно»: значение по умолчанию 16 мс замените на 1 или 2 — меньше ошибок и задержек при чтении блоков.</li>
<li><b>Переключатель — по машине.</b> K-линия (примерно до 09/2007: E46, E39, E60 дорестайл) — положение «K» (контакты 7 и 8 замкнуты). D-CAN (E90/E60 после 09/2007, E70 и т. п.) — положение «D-CAN» (контакты 7 и 8 разомкнуты). Если INPA не видит машину — первым делом переключите тумблер.</li>
<li><b>Пропишите порт в OBD.ini.</b> Файл лежит в <code>C:/EDIABAS/Bin/OBD.ini</code> (в некоторых сборках — <code>C:/EC-Apps/EDIABAS/Bin/OBD.ini</code>). В строке <code>Port=</code> укажите свой порт, например <code>Port=COM1</code>; при необходимости скопируйте файл в <code>C:/Windows/OBD.ini</code>. В <code>EDIABAS.ini</code> должно быть <code>Interface=STD:OBD</code> (режим ADS с USB-кабелем не работает).</li>
<li><b>Проверка в INPA.</b> Запустите INPA → выберите шасси (например, E90) → «Functional jobs» → «Read identification» или конкретный блок. Ошибка IFH-0009 («нет ответа от блока») почти всегда означает неверный COM-порт, тумблер или выключенное зажигание.</li>
</ol>
<div class="note"><b>Чего K+DCAN не умеет:</b> F-серию через E-Sys он не открывает — для неё нужен ENET или ICOM. Для F/G-серии кабель годится разве что для простой диагностики через ISTA+ в режиме EDIABAS/DCAN, и то не на всех кузовах.</div>

<h2>ENET: настройка с нуля</h2>
<p>ENET — пассивный кабель OBD → RJ45: внутри только проводка и иногда резистор, без чипов. Работает с F/G/I-серией на 100 Мбит/с; берите кабель Cat5e/Cat6 длиной до 3–5 м.</p>
<ol>
<li><b>Подключите кабель</b> в OBD машины и в Ethernet-порт ноутбука. Зажигание включите — на шине должно быть питание, иначе машина не ответит.</li>
<li><b>Проверьте сетевой адаптер.</b> В Windows появится сеть «Без имени» (Ethernet). «Сетевые подключения» → свойства адаптера → «IP версии 4 (TCP/IPv4)»: либо «Получить IP-адрес автоматически» (машина выдаст адрес из 169.254.x.x), либо вручную: IP <code>169.254.x.x</code>, маска <code>255.255.0.0</code>, шлюз пустой. Ручной вариант надёжнее, если в системе несколько адаптеров.</li>
<li><b>Отключите Wi-Fi и VPN</b> на время работы, чтобы Windows не отправляла трафик в другую сеть.</li>
<li><b>Запустите E-Sys.</b> «Connect» → выберите серию/машину по VIN (Target selector: F001, G001 и т. п.) → «Connection via VIN» или «Direct connection» → ENET. Для G-серии нужны свежий E-Sys (24.06) и актуальный psdZData.</li>
<li><b>Проверка.</b> Нажмите «Read VIN» — должна появиться строка VIN и статус соединения. Дальше можно читать FA, SVT и блоки.</li>
<li><b>ISTA+ с ENET.</b> В настройках подключения VCI выберите ENET / ICOM (в разных сборках пункт называется по-разному, иногда требуется EDIABAS 7.x с <code>Interface=ENET</code>).</li>
</ol>
<div class="note"><b>BimmerCode / BimmerLink по ENET:</b> на Android — кабель ENET + OTG-переходник, на iPhone — Wi-Fi-адаптер ENET (или OBDLink). Схема та же: машина включена, адаптер в её сети, телефон подключён к адаптеру.</div>

<h2>ICOM: настройка</h2>
<p>ICOM — «дилерский» адаптер: A — диагностика (K-линия, D-CAN), B — MOST (оптика), C — Ethernet/DoIP; современные версии — ICOM Next A/B/C. Используется в ISTA+, ISTA-P и E-Sys.</p>
<ol>
<li><b>Подключение.</b> OBD-разъём ICOM — в машину, LAN-кабель — от ICOM к ноутбуку. Питание ICOM — штатное (через OBD или отдельный блок); для программирования обязательно стабильные 13,8 В.</li>
<li><b>Драйверы и утилиты.</b> Установите пакет ICOM (драйверы + IToolRadar) — он входит в большинство сборок ISTA+ и D-PDU API.</li>
<li><b>IP-адрес.</b> На Ethernet-адаптере ноутбука задайте статический адрес из 169.254.x.x, например <code>169.254.0.100</code>, маска <code>255.255.0.0</code>.</li>
<li><b>IToolRadar.</b> Запустите утилиту — она найдёт ICOM в сети. Если адаптер не виден: отключите Wi-Fi/VPN, проверьте LAN-кабель, питание ICOM и брандмауэр Windows.</li>
<li><b>Выбор адаптера в программе.</b> В ISTA+ в настройках подключения VCI выберите ICOM; в E-Sys — соединение через ICOM (через EDIABAS 7.x).</li>
</ol>
<div class="warn"><b>Осторожно с клонами ICOM:</b> дешёвые копии часто имеют урезанную прошивку, не работают с MOST и плохо переносят обновление. Не обновляйте прошивку ICOM через ISTA без необходимости, а при записи блоков используйте внешний блок питания.</div>

<h2>Типичные ошибки и что делать</h2>
<table>
<tr><th>Что видим</th><th>Причина</th><th>Решение</th></tr>
<tr><td>INPA: IFH-0009, «нет ответа от блока»</td><td>Неверный COM-порт, тумблер K/D-CAN, выключено зажигание</td><td>Сверить COM в OBD.ini и диспетчере, переключить тумблер, включить зажигание</td></tr>
<tr><td>E-Sys: «Vehicle does not answer»</td><td>ENET: IP-адрес/сеть, Wi-Fi, не тот Target, устаревший psdZData</td><td>Задать IP 169.254.x.x, выключить Wi-Fi, проверить VIN и серию, обновить psdZData</td></tr>
<tr><td>COM-порт занят или не открывается</td><td>Порт держит другая программа (ISTA, INPA)</td><td>Закрыть все диагностические программы, переподключить кабель, сменить порт на COM2</td></tr>
<tr><td>Блоки читаются с ошибками</td><td>Latency Timer 16 мс, USB-удлинитель или плохой порт</td><td>Latency Timer = 1–2, подключать напрямую в USB ноутбука</td></tr>
<tr><td>ICOM не найден в IToolRadar</td><td>Не та подсеть, Wi-Fi/VPN, кабель или питание</td><td>IP 169.254.x.x, отключить Wi-Fi/VPN, проверить LAN-кабель и питание</td></tr>
</table>

<h2>Коротко: что выбрать</h2>
<ul>
<li><b>E-серия (INPA, NCS Expert, WinKFP)</b> — K+DCAN на FTDI.</li>
<li><b>F/G/I-серия (E-Sys, ISTA+, BimmerUtility)</b> — ENET.</li>
<li><b>Дилерское программирование, MOST, работа с несколькими блоками</b> — ICOM (Next).</li>
<li>Для любой записи в блоки — стабильное питание 13,8–14 В и отключённый Wi-Fi.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20ENET%20%D0%BA%D0%B0%D0%B1%D0%B5%D0%BB%D1%8C%20E-Sys%20%D0%BF%D0%BE%D0%B4%D0%BA%D0%BB%D1%8E%D1%87%D0%B5%D0%BD%D0%B8%D0%B5" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: подключение BMW по ENET-кабелю</span><span class="gv-d">Настройка IP-адреса и связь с E-Sys (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20ICOM%20Next%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B4%D1%80%D0%B0%D0%B9%D0%B2%D0%B5%D1%80%D0%BE%D0%B2" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: настройка ICOM Next</span><span class="gv-d">ICOM A2/Next: драйверы, ITool Radar, ISTA/E-Sys (YouTube)</span></span></a></li></ul>
`
},
{
 id: "odis-service-install",
 cat: "VAG / ODIS",
 title: "Как установить ODIS Service + PostSetup: пошаговая инструкция (офлайн, патч, база марок)",
 intro: "Пошаговая установка ODIS Service 24.x на Windows 10/11 x64 с картинками: установщик, PostSetup, замена OffboardDiagLauncher, выбор интерфейса, config.ini и типичные ошибки.",
 level: "Средний",
 time: "1–3 ч",
 progIds: [5],
 body: `
<h2>Что понадобится</h2>
<ul>
<li>Windows 10 x64 (22H2) или Windows 11 x64, 8–16 ГБ ОЗУ, 100+ ГБ свободного места на диске C: — база марок PostSetup занимает десятки гигабайт.</li>
<li>Архив ODIS Service 24.x: установщик <code>ODIS-S_24.1.2.exe</code>, папка <code>Patch</code> и папка <code>ODIS-S_Postsetup_24.1.2</code>. Для распаковки — 7-Zip или WinRAR, для документации — Adobe Reader.</li>
<li>Адаптер VAS5054A, VAS6154 / VNCI 6154A или J2534 (Scanmatik 2 Pro и др.) и его драйвер.</li>
<li>Зарядное устройство для автомобиля на время диагностики и программирования.</li>
</ul>
<div class="warn">Патч-файлы (<code>OffboardDiagLauncher.exe</code>, <code>license.dat</code>) антивирус часто удаляет. До распаковки добавьте папку с архивом и будущую папку <code>C:\\Program Files\\OS</code> в исключения Защитника Windows. Установка PostSetup занимает от 40 минут до 2–3 часов — прерывать её нельзя.</div>
<h2>Пошаговая установка с картинками</h2>
<p>Шаги 1–18 — от распаковки архива до первого подключения к автомобилю. На фото — реальные экраны установщика и ODIS Service; красной рамкой или стрелкой на части снимков отмечено, что нужно нажать.</p>
<div class="gsteps">
<div class="gstep"><div class="gstep-h"><span class="gstep-n">1</span><b>Распакуйте дистрибутив</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-distro.jpg" alt="Папка дистрибутива ODIS на диске D: (пример 10.0): установщик, OffboardDiagSetup-Service, VCI Driver" width="1000" height="659"><figcaption><b>Папка дистрибутива ODIS (пример — 10.0 на диске D:)</b> — установщик ODIS-Service_update, OffboardDiagSetup-Service_VWMCD, VCI Driver и лицензия. В сборке 24.x внутри будут ODIS-S_24.1.2.exe, Patch и PostSetup.</figcaption></figure><p>Распакуйте архив в короткий путь без кириллицы, например <code>C:\\ODIS\\ODIS-Service-24.1.2</code>. Установите Adobe Reader из комплекта и заранее поставьте драйвер адаптера (для VNCI 6154 — драйвер VNCI, для VAS5054A — драйвер Softing).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">2</span><b>Запустите мастер установки</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-setup-welcome.jpg" alt="Мастер установки ODIS Service (Setup Assistant): окно приветствия, кнопка Next" width="1280" height="800"><figcaption><b>Мастер установки ODIS Service (Setup Assistant)</b> — окно приветствия; справа в Проводнике — OffboardDiagSetup-Service_VWMCD…exe. Нажмите Next.</figcaption></figure><p>Запустите <code>ODIS-S_24.1.2.exe</code> от имени администратора (ПКМ → «Запуск от имени администратора»). В окне приветствия нажмите «Далее». Программа ставится в <code>C:\\Program Files\\OS</code>, данные — в <code>C:\\ProgramData\\OS</code>, D-PDU API — в <code>C:\\Program Files\\VW_PDUAPI_OS</code>.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">3</span><b>Диагностический интерфейс — PassThru</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-setup-passthru.jpg" alt="Мастер установки ODIS Service: шаг «Выбор диагностического интерфейса» — выбран PassThru" width="486" height="383"><figcaption><b>Шаг «Выбор диагностического интерфейса»</b> — в списке выбран PassThru (подходит для VAS5054A, VAS6154 / VNCI 6154A и J2534-адаптеров).</figcaption></figure><p>На шаге «Диагностический интерфейс» (Diagnostic interface) выберите <b>PassThru</b> — этот вариант используется для VAS5054A, VAS6154 / VNCI 6154A и J2534-адаптеров. Нажмите «Далее».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">4</span><b>Укажите файл лицензии из папки Patch</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-setup-license.jpg" alt="Мастер установки ODIS Service: шаг «Выбор файла лицензии», кнопка «Обзор…»" width="486" height="383"><figcaption><b>Шаг «Выбор файла лицензии»</b> — кнопкой «Обзор…» укажите license.dat из папки Patch дистрибутива.</figcaption></figure><p>На шаге «Файл лицензии» нажмите «Обзор…» и укажите <code>license.dat</code> из папки <code>Patch</code> (например, <code>C:\\ODIS\\ODIS-Service-24.1.2\\Patch\\license.dat</code>). Затем «Далее».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">5</span><b>Дождитесь копирования файлов</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-installing.jpg" alt="Установка ODIS Service: мастер Installing… копирует файлы на диск" width="768" height="501"><figcaption><b>Установка ODIS Service</b> — мастер копирует файлы на диск (Installing… Please wait…). Обычно занимает 5–10 минут.</figcaption></figure><p>После завершения установки <b>не запускайте</b> ODIS: сначала нужно заменить исполняемый файл из папки Patch. Если мастер сам предложит запустить программу — снимите галочку.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">6</span><b>Скопируйте OffboardDiagLauncher.exe из Patch</b></div><figure class="gfig"><img src="img/guides/gh/odis-launcher-copy.jpg" alt="OffboardDiagLauncher.exe: контекстное меню, пункт «Копировать» выделен стрелкой" width="518" height="465"><figcaption><b>OffboardDiagLauncher.exe из папки Patch</b> — щёлкните файл правой кнопкой и выберите «Копировать» (стрелка).</figcaption></figure><p>Откройте папку <code>Patch</code>, щёлкните правой кнопкой по <code>OffboardDiagLauncher.exe</code> и выберите «Копировать». Файл <code>license.dat</code> не трогайте.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">7</span><b>Замените файл в C:\\Program Files\\OS</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-progfiles.jpg" alt="Проводник: Program Files, папка установки ODIS Service, выделен OffboardDiagLauncher.exe" width="989" height="719"><figcaption><b>Папка установки в Program Files</b> — замените OffboardDiagLauncher.exe файлом из Patch (на фото — C:\Program Files\Offboard_Diagnostic_Information_System_Service; в сборке 24.x это C:\Program Files\OS).</figcaption></figure><p>Откройте <code>C:\\Program Files\\OS</code>, вызовите контекстное меню → «Вставить» и подтвердите замену кнопкой «Да». Файл должен лежать в этой папке.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">8</span><b>Запуск ярлыка от имени администратора</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-shortcut-admin.jpg" alt="Ярлык Offboard Diagnostic Information System Service: контекстное меню, «Запуск от имени администратора»" width="593" height="634"><figcaption><b>Ярлык на рабочем столе</b> — ПКМ → «Запуск от имени администратора» (Run as administrator): без этого ODIS не работает с D-PDU API.</figcaption></figure><p>На рабочем столе появится ярлык «Offboard Diagnostic Information System Service». Запускайте его через ПКМ → «Запуск от имени администратора», иначе программа не сможет корректно работать с D-PDU API и файлами в ProgramData.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">9</span><b>Мастер PostSetup: выбор локальной папки</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-postsetup-localdir.jpg" alt="PostSetup - Configuration data input: кнопка Select local directory…" width="1000" height="638"><figcaption><b>Окно PostSetup — Configuration data input</b> — нажмите «Select local directory…» (стрелки указывают на поле URL и кнопку) и укажите распакованную папку PostSetup.</figcaption></figure><p>При первом запуске откроется окно установки данных марок. Нажмите «Выбор локальной папки». Данные должны лежать на локальном диске распакованными — не в архиве и не на сетевом диске.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">10</span><b>Укажите папку ODIS-S_Postsetup_24.1.2</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-postsetup-folder.jpg" alt="PostSetup - Ввод данных конфигурации: путь ODIS-S_Postsetup_24.1.2 и кнопка «Выбор локальной папки»" width="786" height="490"><figcaption><b>PostSetup — «Ввод данных конфигурации»</b> — путь к папке ODIS-S_Postsetup_24.1.2 из дистрибутива и кнопка «Выбор локальной папки».</figcaption></figure><p>Укажите папку <code>ODIS-S_Postsetup_24.1.2</code> из дистрибутива и нажмите «Выбор папки». Когда путь проверен, кнопка-стрелка «Далее» станет активной.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">11</span><b>Выберите язык «Русский»</b></div><figure class="gfig"><img src="img/guides/gh/odis-postsetup-lang-ru.jpg" alt="PostSetup - Выбор языка для инсталляции: выделен «Русский (RU)»" width="484" height="525"><figcaption><b>PostSetup — «Выбор языка для инсталляции»</b> — в списке выделен «Русский (RU)» (стрелка); нажмите синюю стрелку «Далее».</figcaption></figure><p>В списке языков найдите «Русский» (список прокручивается колёсиком) и нажмите синюю стрелку «Далее».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">12</span><b>Проверьте выбранные данные</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-postsetup-check.jpg" alt="PostSetup - Результаты проверки обновлений: список марок и размер данных 23 918 МБ" width="773" height="480"><figcaption><b>PostSetup — «Результаты проверки обновлений»</b> — проверьте марки (Bentley, Bugatti, Lamborghini, MAN, VW Nutzfahrzeuge, Seat, VW PKW) и размер данных: 23 918 МБ. Стрелка «Далее» — запуск установки.</figcaption></figure><p>Проверьте список: ODIS Service 24.x, марки (Volkswagen, Audi, Škoda/SEAT) и язык. Если нужны не все марки — оставьте только те, с которыми работаете: это сэкономит десятки гигабайт. Нажмите стрелку, чтобы запустить установку.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">13</span><b>Установка PostSetup — самый долгий этап</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-postsetup-progress.jpg" alt="PostSetup: прогресс-диалог Downloading 558 files и оценка времени загрузки" width="1000" height="1031"><figcaption><b>Установка PostSetup</b> — прогресс-диалог «Downloading 558 files…». Загрузка и установка базы марок длятся от 40 минут до 2–3 часов — не выключайте ПК.</figcaption></figure><p>Не выключайте ПК, не закрывайте окно и поставьте ноутбук на зарядку. Прерывание установки приведёт к неполной базе марок, и PostSetup придётся запускать заново.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">14</span><b>Перезагрузите компьютер</b></div><figure class="gfig"><img src="img/guides/gh/odis-postsetup-restart.jpg" alt="PostSetup: окно «The operating system must be restarted to continue» с кнопками Restart now и Restart later" width="606" height="593"><figcaption><b>После 100% — перезагрузка</b>: окно «The operating system must be restarted to continue». Нажмите «Restart now» («Перезагрузить сейчас»).</figcaption></figure><p>Когда установка дойдёт до 100%, нажмите «Перезагрузить сейчас» (или «Перезагрузить позже», если нужно сохранить документы, но перезагрузка всё равно обязательна).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">15</span><b>Предупреждение при запуске: прокрутите и OK</b></div><p>После перезагрузки снова запустите ODIS Service от имени администратора. В окне предупреждения прокрутите текст до конца и нажмите «ОК».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">16</span><b>Выберите диагностический интерфейс (адаптер)</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-vci-list.jpg" alt="ODIS Service: окно Specify VCI — в списке адаптер 6154A, кнопка Use selected VCI" width="900" height="429"><figcaption><b>Окно Specify VCI</b> — в списке найден адаптер 6154A (VAS 6154 / VNCI 6154A); нажмите «Use selected VCI». Если адаптера нет — проверьте драйвер и подключение.</figcaption></figure><p>Выберите адаптер: VAS 6154 / VNCI 6154A, VAS 5054A или J2534 (Scanmatik 2 Pro). К этому моменту адаптер должен быть подключён и к ПК, и к разъёму OBD автомобиля с включённым зажиганием.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">17</span><b>Проверка подключения к автомобилю</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-connection.jpg" alt="ODIS: экран Welcome to Diagnosis со статусом Connection to the vehicle established" width="894" height="522"><figcaption><b>Экран Welcome to Diagnosis</b> — «Connection to the vehicle established»: связь с автомобилем есть. Система просит проверить зажигание (Ignition status not recognized) — включите зажигание и запускайте диагностику.</figcaption></figure><p>Проверьте статус: интерфейс подключён, напряжение бортовой сети 12,5 В и выше, зажигание ВКЛ. Нажмите «Начать диагностику». Автоопределение VIN по OBD работает не на всех машинах — если VIN не определился, выберите марку, модель и год вручную. Для функций с защитой компонентов (SFD) нужны интернет и учётная запись.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">18</span><b>Если просит вход — поправьте config.ini</b></div><figure class="gfig"><img src="img/guides/gh/odis-s-login.jpg" alt="ODIS Service: запрос входа Group system login — поля User name и Password, кнопка Log in" width="1280" height="800"><figcaption><b>Если ODIS просит вход</b> — блок «Group system login» (User name / Password / Log in). Этот запрос отключает строка skip_login=true в C:\ProgramData\OS\configuration\config.ini.</figcaption></figure><p>Если при старте программа бесконечно просит логин, закройте ODIS и откройте в Блокноте (от администратора) файл <code>C:\\ProgramData\\OS\\configuration\\config.ini</code>. Убедитесь, что строка <code>de.volkswagen.odis.vaudas.business.diag_start.skip_login=true</code> (у нас она на строке 172) не закомментирована — перед ней не должно быть символа #. Сохраните файл и запустите ODIS Service снова.</p></div>
</div>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Проблема</th><th>Причина и решение</th></tr>
<tr><td>«Не удалось запустить D-PDU API»</td><td>Не установлен или повреждён VW PDU API (<code>C:\\Program Files\\VW_PDUAPI_OS</code>), не запущена его служба. Переустановите компонент D-PDU API из дистрибутива и перезагрузитесь.</td></tr>
<tr><td>Зависает на заставке, бесконечно просит вход</td><td>Включён интернет или автообновление, либо патч не сработал. На время установки отключите сеть, проверьте строку skip_login в <code>config.ini</code> и убедитесь, что <code>OffboardDiagLauncher.exe</code> заменён.</td></tr>
<tr><td>Ошибка лицензии или даты</td><td>Неверная системная дата, не указан <code>license.dat</code> или файл патча удалён антивирусом — восстановите из карантина и добавьте исключение.</td></tr>
<tr><td>Мастер PostSetup не видит марок</td><td>Указана не та папка, папка лежит в архиве или на сетевом диске, мало свободного места.</td></tr>
<tr><td>Не видит VAS5054A / VNCI 6154</td><td>Нет драйвера адаптера, адаптер подключён через USB-хаб или не получает питание от разъёма OBD.</td></tr>
<tr><td>После запуска программа обновилась и сломалась</td><td>Заблокируйте доступ к серверам обновлений VW (брандмауэр, hosts) или не подключайте ПК к интернету при работе с патченой сборкой.</td></tr>
<tr><td>VIN не определился автоматически</td><td>Для многих автомобилей это норма: выберите марку, модель и год выпуска вручную.</td></tr>
</table>
<div class="note"><b>Совет:</b> сохраните папку с дистрибутивом и папкой Patch — при переустановке Windows процедуру придётся повторить. После настройки создайте точку восстановления системы.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20Service%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20PostSetup" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка ODIS Service и PostSetup</span><span class="gv-d">Установка, патч и база марок офлайн (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20Service%20%D0%B1%D0%B0%D0%B7%D0%B0%20%D0%BC%D0%B0%D1%80%D0%BE%D0%BA%20PostSetup%20%D0%BE%D1%84%D0%BB%D0%B0%D0%B9%D0%BD" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: офлайн-установка базы марок PostSetup</span><span class="gv-d">Настройка локального update site и импорт марок (YouTube)</span></span></a></li></ul>
`
},
{
 id: "odis-engineering-install",
 cat: "VAG / ODIS",
 title: "Как установить ODIS Engineering и подключить адаптер (VAS5054A / J2534 / D-PDU API)",
 intro: "Пошаговая установка ODIS Engineering 17.x–18.x с картинками: мастер установки, патч OffboardDiagLauncher, PostSetup и MCD-Projects-E (VWMCD), язык и проверка связи с VAG.",
 level: "Средний",
 time: "1–2 ч",
 progIds: [6],
 body: `
<h2>Что такое ODIS Engineering</h2>
<p>ODIS Engineering (ODIS-E) — инженерная версия для VAG: длинное кодирование, параметрия, адаптации и прошивка блоков. Ставится <b>отдельно</b> от ODIS Service: программа в <code>C:\\Program Files\\OE</code>, данные в <code>C:\\ProgramData\\OE</code>, собственный экземпляр D-PDU API в <code>C:\\Program Files\\VW_PDUAPI_OE</code>. Настройки и ошибки Service и Engineering между собой не связаны.</p>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10 x64, 8–16 ГБ ОЗУ, 60+ ГБ свободного места на диске.</li>
<li>Дистрибутив OffboardDiagSetup-Engineering (установщик вида <code>OffboardDiagSetup-Engineering_18.exe</code>, папка <code>patch</code>, архивы PostSetup и <code>MCD-Projects-E</code>) и 7-Zip.</li>
<li>Адаптер VAS5054A, VAS6154 / VNCI 6154A или J2534 (Scanmatik 2 Pro, VXDIAG) с драйвером.</li>
<li>Зарядное устройство для автомобиля.</li>
</ul>
<div class="warn">Добавьте папки дистрибутива и установки в исключения антивируса. Если на ПК уже стоит ODIS Service — это нормально, но не запускайте обе программы с одним адаптером одновременно.</div>
<h2>Пошаговая установка с картинками</h2>
<p>Шаги 1–13 — от распаковки архива до первого запуска после перезагрузки. На фото — реальные экраны установщика и ODIS Engineering; красной рамкой или стрелкой на части снимков отмечено, что нужно нажать.</p>
<div class="gsteps">
<div class="gstep"><div class="gstep-h"><span class="gstep-n">1</span><b>Распакуйте дистрибутив</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-distro.jpg" alt="Диск E: с папкой ODIS_Engineering и установщиком ODIS-Service_update" width="800" height="587"><figcaption><b>Дистрибутив ODIS Engineering</b> — на диске E: папка ODIS_Engineering (например, 17.0.1) и установщик ODIS-Service_update; рядом — Visual C-Runtime.</figcaption></figure><p>Распакуйте архив, например в <code>C:\\ODIS-E\\OffboardDiagSetup-Engineering_18</code>. Внутри — установщик <code>OffboardDiagSetup-Engineering_18.exe</code>, папка <code>patch</code> и архивы с данными (<code>OffboardDiagSetup-Engineering_18.7z</code>, <code>MCD-Projects-E.7z</code>).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">2</span><b>Запустите установщик и выберите язык English (US)</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-setup-welcome.jpg" alt="Setup Assistant ODIS Engineering 12.1.0: окно приветствия, кнопка Next" width="484" height="376"><figcaption><b>Setup Assistant ODIS Engineering 12.1.0</b> — приветствие мастера с английским интерфейсом; нажмите Next.</figcaption></figure><p>Запустите установщик от имени администратора. В окне выбора языка оставьте <b>English (US)</b> и нажмите Next — так проще ориентироваться в мастере.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">3</span><b>Diagnostic interface — PassThru</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-setup-passthru.jpg" alt="Setup - ODIS Engineering: шаг Diagnostic interface — выбран PassThru" width="486" height="379"><figcaption><b>Шаг Diagnostic interface</b> — в списке выбран PassThru (стрелка); подходит для VAS5054A, VAS6154 / VNCI 6154A и J2534-адаптеров.</figcaption></figure><p>На шаге «Diagnostic interface» выберите <b>PassThru</b> (подходит для VAS5054A, VAS6154 / VNCI 6154A и J2534-адаптеров) и нажмите Next.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">4</span><b>License file — license.dat из папки patch</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-setup-license.jpg" alt="Установщик ODIS Engineering 18.1: выбор license.dat из папки Patch" width="834" height="616"><figcaption><b>Шаг выбора файла лицензии</b> — слева открыта папка Patch (ODIS-E 18.1 Patch) с license.dat, в диалоге выбран license.dat; нажмите «Открыть»/Open.</figcaption></figure><p>На шаге «License file» нажмите кнопку поиска файла и укажите <code>license.dat</code> из папки <code>patch</code> дистрибутива (например, <code>C:\\ODIS-E\\OffboardDiagSetup-Engineering_18\\patch\\license.dat</code>). Затем Next.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">5</span><b>Дождитесь установки файлов</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-installing.jpg" alt="Установка ODIS Engineering: копирование и распаковка файлов (Installing… Unpacking files…)" width="768" height="593"><figcaption><b>Установка файлов ODIS Engineering</b> — мастер копирует и распаковывает файлы (Installing… Unpacking files…). Программу пока не запускайте.</figcaption></figure><p>Установщик скопирует программу в <code>C:\\Program Files\\OE</code>. Программу пока <b>не запускайте</b> — сначала заменим исполняемый файл из папки patch.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">6</span><b>Скопируйте OffboardDiagLauncher.exe из patch</b></div><figure class="gfig"><img src="img/guides/gh/odis-launcher-copy.jpg" alt="OffboardDiagLauncher.exe: контекстное меню, пункт «Копировать» выделен стрелкой" width="518" height="465"><figcaption><b>OffboardDiagLauncher.exe из папки patch</b> — щёлкните файл правой кнопкой и выберите «Копировать» (стрелка).</figcaption></figure><p>Откройте папку <code>patch</code>, щёлкните правой кнопкой по <code>OffboardDiagLauncher.exe</code> и выберите «Копировать».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">7</span><b>Вставьте файл в C:\\Program Files\\OE с заменой</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-launcher-replace.jpg" alt="Замена OffboardDiagLauncher.exe: из папки patch в Program Files (x86) Offboard_Diagnostic_Information_System_Engineering" width="1554" height="731"><figcaption><b>Замена OffboardDiagLauncher.exe</b> — скопируйте файл из папки patch (слева) в папку установки Program Files (справа) с заменой (стрелка «Copy to replace»).</figcaption></figure><p>Откройте <code>C:\\Program Files\\OE</code>, вызовите контекстное меню → «Вставить» и подтвердите замену кнопкой «Да».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">8</span><b>Создайте ярлык на рабочем столе</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-shortcut.jpg" alt="OffboardDiagLauncher.exe: меню «Отправить» → «Рабочий стол (создать ярлык)»" width="731" height="465"><figcaption><b>Ярлык на рабочем столе</b> — ПКМ по OffboardDiagLauncher.exe → «Отправить» → «Рабочий стол (создать ярлык)» (стрелки).</figcaption></figure><p>Щёлкните правой кнопкой по <code>OffboardDiagLauncher.exe</code> в <code>C:\\Program Files\\OE</code> → «Отправить» → «Рабочий стол (создать ярлык)». Если вложенное меню не открывается — создайте ярлык вручную (ПКМ → «Создать» → «Ярлык» → укажите путь к файлу).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">9</span><b>Распакуйте PostSetup и укажите папку с данными</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-postsetup-dir.jpg" alt="PostSetup - Configuration data input: кнопка Select local directory, стрелки к папке PostSetup" width="482" height="389"><figcaption><b>PostSetup — Configuration data input</b> — нажмите «Select local directory…» (стрелки 1 и 2) и укажите распакованную папку с данными PostSetup.</figcaption></figure><p>Распакуйте архив PostSetup (7-Zip → «Извлечь в…»); запускать Setup прямо из архива нельзя — мастер будет ругаться на длинные пути. Запустите ярлык с рабочего стола от имени администратора и нажмите «Select local directory» (или «Выбор локальной папки»), укажите распакованную папку. При верном пути строка станет зелёной, а стрелка «Далее» — активной. Красная строка означает, что папка не та или файлы не распакованы.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">10</span><b>Выберите язык «Русский»</b></div><figure class="gfig"><img src="img/guides/gh/odis-postsetup-lang-ru.jpg" alt="PostSetup - Выбор языка для инсталляции: выделен «Русский (RU)»" width="484" height="525"><figcaption><b>PostSetup — «Выбор языка для инсталляции»</b> — в списке выделен «Русский (RU)» (стрелка); нажмите синюю стрелку «Далее».</figcaption></figure><p>В прокручиваемом списке языков выберите «Русский» и нажмите синюю стрелку «Далее».</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">11</span><b>Завершите установку — «Restart later»</b></div><figure class="gfig"><img src="img/guides/gh/odis-postsetup-restart.jpg" alt="PostSetup: окно «The operating system must be restarted to continue» с кнопками Restart now и Restart later" width="606" height="593"><figcaption><b>Окно после установки PostSetup</b> — выберите «Restart later»: перезагрузимся вручную после следующего шага.</figcaption></figure><p>Дождитесь окончания установки данных. В конце выберите «Restart later» (перезагрузимся вручную после следующего шага).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">12</span><b>Скопируйте папку VWMCD в C:\\ProgramData\\OE\\MCD-Projects-E</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-mcd-projects.jpg" alt="Архив MCD-Projects-E: меню «Извлечь в MCD-Projects-E»" width="434" height="428"><figcaption><b>Архив MCD-Projects-E</b> — ПКМ → «Извлечь в «MCD-Projects-E»» (стрелка), затем папку VWMCD скопируйте в C:\ProgramData\OE\MCD-Projects-E.</figcaption></figure><p>Распакуйте архив <code>MCD-Projects-E</code> и скопируйте папку <code>VWMCD</code> в <code>C:\\ProgramData\\OE\\MCD-Projects-E</code>. Папка ProgramData скрытая — вставьте путь в адресную строку Проводника. Без этих данных часть функций VW работать не будет.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">13</span><b>Перезагрузка, Admin → Language → Русский</b></div><figure class="gfig"><img src="img/guides/gh/odis-e-language.jpg" alt="ODIS Engineering 17.0.1: System environment → Language, в списке выбран «русский (RU)»" width="800" height="450"><figcaption><b>Admin → System environment → Language</b> — в выпадающем списке выбран «русский (RU)» (ODIS Engineering 17.0.1).</figcaption></figure><p>Перезагрузите ПК, запустите ярлык OffboardDiagLauncher от имени администратора. В главном окне нажмите <b>Admin</b> и выберите Language → «Русский». После этого подключите адаптер к OBD и USB, включите зажигание и выполните идентификацию.</p></div>
</div>
<h2>Service или Engineering?</h2>
<ul>
<li><b>ODIS Service</b> — диагностика, направляемые функции, базовые настройки, адаптации, часть кодирования. Используйте для повседневной работы.</li>
<li><b>ODIS Engineering</b> — длинное кодирование, параметрия, прошивка (Flash), доступ к инженерным функциям блоков. Всегда сохраняйте исходные кодировки перед изменением.</li>
</ul>
<h2>Подключение адаптера</h2>
<ul>
<li><b>VAS5054A</b> — установите драйвер Softing / VAS-PC из комплекта адаптера, проверьте устройство в Диспетчере устройств.</li>
<li><b>J2534</b> — драйвер производителя (Scanmatik 2 Pro, VXDIAG VCX + VX Manager), DLL адаптера должна быть зарегистрирована в системе.</li>
<li><b>VNCI 6154A / VAS6154</b> — драйвер VNCI/VAS6154, адаптер подключается к ПК и к OBD.</li>
<li>В настройках интерфейса ODIS Engineering выберите PassThru / D-PDU API и нажмите «Проверка связи» — появится имя адаптера и версия. Зажигание включено, напряжение не ниже 12,5 В.</li>
</ul>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Проблема</th><th>Причина и решение</th></tr>
<tr><td>«D-PDU API not found» / не запускается</td><td>Engineering должен использовать свой API из <code>C:\\Program Files\\VW_PDUAPI_OE</code>. Переустановите D-PDU API из комплекта OE, проверьте, что не запущен ODIS Service.</td></tr>
<tr><td>VAS5054A не найден</td><td>Нет драйвера Softing, плохой USB-порт или хаб, адаптер не получает питание от разъёма OBD.</td></tr>
<tr><td>«Нет лицензии» / просит вход</td><td>Патч не применён, <code>OffboardDiagLauncher.exe</code> не заменён или удалён антивирусом.</td></tr>
<tr><td>Мастер ругается на путь, строка красная</td><td>Архив PostSetup не распакован, в пути кириллица, мало свободного места.</td></tr>
<tr><td>Конфликт с ODIS Service</td><td>Закройте Service, перезагрузите ПК и используйте адаптер только в одной программе.</td></tr>
<tr><td>После подключения адаптера пропадает связь</td><td>Отключите энергосбережение USB-портов в Диспетчере устройств, подключайте адаптер напрямую к ноутбуку.</td></tr>
</table>
<div class="note"><b>Совет:</b> перед первым кодированием сохраните исходные значения блоков (скриншоты, логи, экспорт) — так проще вернуть всё назад.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20Engineering%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20VAS5054A" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка ODIS Engineering и подключение VAS5054A</span><span class="gv-d">Установка, лицензия и адаптер (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20Engineering%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20VAG" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: работа в ODIS Engineering</span><span class="gv-d">Длинное кодирование, параметрия, адаптации (YouTube)</span></span></a></li></ul>
`
},
{
 id: "odis-coding-flashing",
 cat: "VAG / ODIS",
 title: "ODIS: кодирование, адаптации и прошивка блоков VAG — практическое руководство",
 intro: "Что делать в ODIS Service и Engineering: длинное кодирование, адаптации, параметрия, SVM/Flash, требования к питанию, откат и защита SFD.",
 level: "Продвинутый",
 time: "30–90 мин",
 progIds: [5, 6],
 body: `
<h2>Service и Engineering: разделение задач</h2>
<ul>
<li><b>ODIS Service</b> — диагностика, тест-планы, адаптации и базовые установки через направляемые функции, часть кодирования.</li>
<li><b>ODIS Engineering</b> — длинное кодирование, параметрия, прошивка (Flash), инженерные функции. Работайте через Engineering только когда в Service функции нет.</li>
</ul>
<div class="warn"><b>Перед любым кодированием/прошивкой:</b> зарядное устройство 50–70 А (напряжение 13,0–14,0 В), зажигание включено, ноутбук на зарядке, сон/USB-энергосбережение отключены. Сохраните исходные данные: скриншоты длинного кодирования, лог Auto-Scan, версии ПО блоков. Прерывание прошивки = риск «кирпича».</div>
<h2>Подготовка</h2>
<ol>
<li>Подключите VAS5054A / VAS6154 (для прошивки — предпочтительно) или J2534 к OBD, включите зажигание.</li>
<li>Запустите ODIS от администратора, выберите марку и режим диагностики, выполните идентификацию автомобиля (VIN, список блоков).</li>
<li>Сначала сохраните текущее состояние: Auto-Scan / список ошибок, а для блока, который будете менять, — скриншоты текущей кодировки/адаптаций.</li>
</ol>
<h2>Кодирование в ODIS Service</h2>
<ol>
<li>Откройте блок (например, 09 — Central Electrics, 5F — Information Electronics, 17 — Instruments, 19 — Gateway).</li>
<li>Выберите функцию «Кодирование» / «Длинное кодирование» (Long Coding) / «Адаптация».</li>
<li>Измените байты/биты (или выберите значение из списка), запишите исходные значения в блокнот.</li>
<li>Нажмите «Применить» и следуйте подсказкам (включить/выключить зажигание). После записи проверьте, что блок не выдаёт ошибок.</li>
</ol>
<p>В Service часть кодировок недоступна — это нормально: используйте ODIS Engineering. Адаптации (каналы) обычно находятся в разделе диагностики блока: «Адаптация» → выбрать канал → прочитать → изменить → применить.</p>
<h2>Кодирование и параметрия в ODIS Engineering</h2>
<ol>
<li>Подключитесь к автомобилю в ODIS Engineering, откройте нужный блок.</li>
<li>Вкладка «Кодирование» (Coding) → «Чтение» → сохраните исходную кодировку (скопируйте строку/скриншот).</li>
<li>Измените параметры (по одному, фиксируя старые значения). Для параметрии используйте соответствующий раздел блока/инженерные функции — состав зависит от ЭБУ.</li>
<li>Запишите изменения (Write/Apply), выключите и включите зажигание, проверьте блок и коды ошибок.</li>
</ol>
<div class="note"><b>Примеры задач:</b> дооснащение (подрулевой переключатель, камера, свет), скрытые функции (видео в движении на MIB, приветствие, поведение света/комфорта), замена блока с переносом кодировки. Точные значения и байты ищите в базе кодировок под конкретный блок и версию ПО; не меняйте байты «наугад».</div>
<h2>Прошивка (Flash) и SVM</h2>
<ol>
<li>Убедитесь, что напряжение в норме и адаптер подключён напрямую (без хабов). Для Flash лучше VAS5054A/VAS6154.</li>
<li>В ODIS Engineering откройте блок → раздел «Программирование/Flash» → выберите flash-контейнер (FRF/SGO/ODX из PostSetup или из пакета обновления SVM).</li>
<li>Запустите программирование, следите за прогрессом. 10–40 минут — не трогайте кабель, не выключайте зажигание.</li>
<li>После завершения при необходимости выполните SVM-действие (обновление/привязка в онлайн-режиме через Service с официальным доступом), удалите ошибки, проверьте блоки и работу автомобиля.</li>
</ol>
<div class="warn"><b>Защита SFD на новых VAG (MQB Evo, MLB Evo, MEB с ~2020 г.):</b> кодирование и адаптация блоков закрыты Protective Vehicle Diagnostics — без онлайн-токена (официальный ODIS Service с логином) блоки не принимают изменения. ODIS Engineering офлайн-токен не выдаёт. Обходные решения существуют, но связаны с риском и лишают гарантии — учитывайте это до начала работ.</div>
<h2>Откат и типичные ошибки</h2>
<ul>
<li><b>«Условия не выполнены»</b> — не выполнено зажигание/напряжение/скорость 0/температура; проверьте подсказки на экране.</li>
<li><b>«Блок не отвечает»</b> — питание, CAN-шина, адаптер, предохранители блока.</li>
<li><b>«Кодирование отклонено»</b> — неверный индекс блока/значение, нет доступа (SFD/Security Access), не та версия параметрии.</li>
<li><b>«Flash failed»</b> — не выключайте зажигание, устраните питание/связь, повторите программирование тем же контейнером. Если блок не выходит на связь — восстановление в сервисе/на столе.</li>
<li><b>После кодирования появились ошибки</b> — верните исходные значения, закодируйте блок заново, при необходимости выполните базовые установки и тест-план.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%B1%D0%BB%D0%BE%D0%BA%D0%B0%20%D1%83%D0%BF%D1%80%D0%B0%D0%B2%D0%BB%D0%B5%D0%BD%D0%B8%D1%8F%20VAG" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: кодирование блоков в ODIS</span><span class="gv-d">Кодирование и адаптации блоков VAG (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ODIS%20Service%20%D0%B0%D0%B4%D0%B0%D0%BF%D1%82%D0%B0%D1%86%D0%B8%D1%8F%20%D0%B1%D0%B0%D0%B7%D0%BE%D0%B2%D0%B0%D1%8F%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: адаптации и базовые установки в ODIS Service</span><span class="gv-d">Направляемые функции и тест-планы (YouTube)</span></span></a></li></ul>
`
},
{
 id: "vcds-install",
 cat: "VAG / ODIS",
 title: "VCDS (Вася Диагност) и VAG CAN Pro: установка, активация, адаптер, кодирование",
 intro: "Как установить VCDS 24.7 на Windows, подключить кабель, проверить интерфейс, активировать неофициальную сборку и безопасно делать кодировки и адаптации.",
 level: "Для начинающих",
 time: "20–40 мин",
 progIds: [7, 51],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/vcds-main.png" alt="VCDS Release 21.9.0: главное окно — Select Control Module, Auto-Scan, OBD-II, Applications, Options"><figcaption><b>VCDS Release 21.9.0: главное окно</b> — Select Control Module, Auto-Scan, OBD-II, Applications, Options; 27601 кодов загружено (скриншот проекта VCDS-VAG-COM-Diagnosis-system-for-Linux, VCDS запущен под Wine).</figcaption></figure></div>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10 x64 (подойдёт и Windows 7), USB 2.0 порт, права администратора.</li>
<li>Дистрибутив VCDS 24.7 (русская сборка «Вася Диагност») или официальный VCDS Ross-Tech + лицензия; адаптер HEX-V2 / HEX-CAN+USB / KKL / неоригинальный USB-адаптер с драйвером.</li>
<li>Дистрибутив VAG CAN Pro (VCP) 5.5.1 + Flasher и USB-адаптер VCP — если нужен VCP.</li>
</ul>
<div class="warn">В неофициальных сборках файл активации/патч антивирус определяет как угрозу. Добавьте папку установки и архив в исключения. Скачивайте сборку только из проверенного источника.</div>
<h2>Установка VCDS</h2>
<ol>
<li><b>Драйвер адаптера.</b> Для оригинальных HEX/KEY-адаптеров драйвер ставится вместе с VCDS (или с сайта Ross-Tech). Для KKL/USB на FTDI — драйвер FTDI VCP (в Диспетчере устройств: Latency Timer = 1–2 мс). Подключайте адаптер в USB-порт напрямую, без хаба. Не подключайте адаптер к OBD до установки драйвера.</li>
<li><b>Установите VCDS.</b> Запустите установщик от администратора, выберите язык (русский/английский), путь по умолчанию (<code>C:/Ross-Tech/VCDS</code> или <code>C:/VAG</code> в русских сборках). Дождитесь окончания.</li>
<li><b>Активация (для неофициальной сборки).</b> Откройте папку Crack/«Лекарство» и следуйте README: обычно нужно заменить исполняемый файл (<code>VCDS.exe</code>/<code>VCDS-RUS.exe</code>) файлом из папки Crack (сохраните оригинал) или запускать VCDS через <code>Loader.exe</code> из Crack. При использовании лоадера запускайте программу только через него. Официальная лицензия активируется через Ross-Tech (нужен интернет) — тогда Crack не нужен.</li>
<li><b>Настройка интерфейса.</b> Подключите адаптер к OBD и USB, включите зажигание. Запустите VCDS → <code>Options / Настройки</code> → выберите <code>USB</code> (или COM-порт) → <code>Test / Тест</code>. Должно появиться сообщение «Interface found: …», «Fast!» или «OK» → <code>Save / Сохранить</code>. Если «Interface not found» — проверьте драйвер, порт, кабель.</li>
<li><b>Первое подключение.</b> <code>Select Control Module / Выбор блока</code> → выберите блок → <code>Fault Codes / Ошибки</code>. Для полного сканирования используйте <code>Auto-Scan</code> и сохраните лог.</li>
</ol>
<h2>Кодирование и адаптации</h2>
<ol>
<li><b>Кодирование (07):</b> откройте блок → <code>Coding</code> → <code>Long Coding</code> / <code>Long Coding Helper</code> (подсказки по байтам для многих блоков) → измените значения → <code>Do It!</code>. Для MQB часто используется <code>Long Coding Helper</code> с базой описаний байтов.</li>
<li><b>Адаптации (10):</b> отройте блок → <code>Adaptation</code> → выберите канал → прочитайте текущее значение → измените → <code>Do It!</code>. Для доступа к адаптациям может понадобиться <b>Security Access (16)</b> — код доступа зависит от блока (например, для блока 09 MQB часто 31347, но всегда проверяйте по базе для своего блока).</li>
<li><b>Логирование:</b> <code>Measuring Blocks (08)</code>, <code>Output Tests (03)</code>, <code>Basic Settings (04)</code> — для диагностики и проверки.</li>
</ol>
<div class="warn">Всегда записывайте исходные значения перед изменением. Если после кодировки появилась ошибка или перестала работать функция — верните исходный код и нажмите <code>Do It!</code>. Делайте Auto-Scan до и после изменений.</div>
<h2>VAG CAN Pro (VCP) + Flasher</h2>
<ol>
<li>Установите драйвер USB-адаптера VCP (идёт в комплекте или FTDI), затем установите VCP от администратора.</li>
<li>Активируйте сборку из папки Crack по README (замена/лоадер).</li>
<li>Подключите адаптер VCP к OBD и USB, включите зажигание, в настройках VCP выберите интерфейс VCP и проверьте связь.</li>
<li>VCP работает с блоками VAG (в т. ч. MQB): кодирование, адаптации, логи. <b>VCP Flasher</b> — отдельный модуль для прошивки: только с зарядным устройством 13+ В, стабильным USB и бэкапом. Прошивка не через штатный ODIS — на ваш риск.</li>
</ol>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«Interface: Not Found»</b> — нет драйвера, неверный порт/USB, кабель не в OBD, адаптер не запитан.</li>
<li><b>«Coding rejected, Error 31»</b> — неверные байты, нужен Security Access или блок не поддерживает изменение.</li>
<li><b>«TooManyCommunicationAttempts»</b> — проверьте адаптер/порт, подождите несколько минут, перезагрузите адаптер.</li>
<li><b>После кодировки ошибки</b> — верните исходные значения, закодируйте заново, сотрите ошибки.</li>
<li><b>VCDS не запускается после обновления</b> — сборка «слетела»: откатите обновление/восстановите файл из бэкапа, снова примените Crack по README.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=VCDS%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%92%D0%B0%D1%81%D0%B8%20%D0%94%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка VCDS / «Вася Диагност»</span><span class="gv-d">Установка, драйверы и активация (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=VCDS%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20%D0%B4%D0%BB%D0%B8%D0%BD%D0%BD%D0%BE%D0%B5%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: кодирование и адаптации в VCDS</span><span class="gv-d">Длинное кодирование, адаптации, логи (YouTube)</span></span></a></li></ul>
`
},
{
 id: "etka-elsa",
 cat: "VAG / ODIS",
 title: "ETKA 8.5 и ELSAWin 6.0: установка каталога запчастей и ремонтной базы VAG",
 intro: "Пошаговая установка ETKA 8.5 (каталог запчастей) и ELSAWin 6.0 (ремонт и электросхемы) на Windows 10/11: базы данных, обновления, активация и типовые ошибки.",
 level: "Средний",
 time: "1–2 ч",
 progIds: [37, 38],
 body: `
<h2>ETKA 8.5 — каталог запчастей VAG</h2>
<h3>Что нужно</h3>
<ul>
<li>Windows 10 x64, 30–40 ГБ свободного места, права администратора.</li>
<li>Дистрибутив ETKA 8.5: основной установщик, обновления/пакеты данных марок (VW, Audi, Seat, Skoda), папка активации (если сборка неофициальная).</li>
<li>Исключения антивируса для папок дистрибутива и установки.</li>
</ul>
<h3>Порядок установки</h3>
<ol>
<li>Распакуйте (или смонтируйте) дистрибутив в короткий путь без кириллицы, например <code>C:/ETKA_Setup</code>.</li>
<li>Запустите основной установщик (<code>setup.exe</code>/<code>install.exe</code>) от администратора. Установите в <code>C:/ETKA</code> или путь по умолчанию.</li>
<li>Установите обновления и пакеты данных в порядке, указанном в README сборки (обычно по возрастанию версий). Пакеты данных марок могут ставиться отдельными установщиками или копированием папок <code>DATA</code>.</li>
<li>Если сборка неофициальная — примените активацию из папки Crack по README (замена файлов или лоадер).</li>
<li>Запустите ETKA с ярлыка → раздел администрирования/настроек: выберите язык (русский), проверьте путь к данным, при необходимости укажите VIN/модель по умолчанию.</li>
<li>В каталоге выберите марку, VIN или модель/год выпуска, найдите деталь по схеме или номеру. Для поиска по VIN используйте <code>VIN → Search</code>.</li>
</ol>
<h3>Типичные ошибки ETKA</h3>
<ul>
<li><b>«Data medium not found» / нет данных</b> — не установлены пакеты данных марок или неверный путь к <code>DATA</code>.</li>
<li><b>Не запускается после патча</b> — файл удалён антивирусом, восстановите и добавьте исключение.</li>
<li><b>Нет русского языка</b> — установите пакет локализации из комплекта.</li>
<li><b>Каталог тормозит</b> — установите ETKA на SSD и закройте лишние программы; большие базы требуют 8+ ГБ ОЗУ.</li>
</ul>
<h2>ELSAWin 6.0 — ремонт, диагностика и электросхемы VAG</h2>
<h3>Что нужно</h3>
<ul>
<li>Windows 10 x64 (иногда удобнее Windows 7 в виртуальной машине), 40+ ГБ на диске, 8 ГБ ОЗУ.</li>
<li>Дистрибутив ELSAWin 6.0 + базы марок + папка <code>SQL</code> с SQL Server Express (если не установлен).</li>
<li>Права администратора, исключения антивируса.</li>
</ul>
<h3>Порядок установки</h3>
<ol>
<li><b>SQL Server.</b> Если SQL Server Express не установлен — установите его из папки <code>SQL</code> дистрибутива (экземпляр по умолчанию, запуск службы автоматически). Без работающего SQL ELSAWin не запустится.</li>
<li><b>Установите ELSAWin.</b> Запустите <code>setup.exe</code> от администратора, установите в путь по умолчанию (<code>C:/Program Files (x86)/ELSAWin</code> или указанный в README).</li>
<li><b>Импортируйте данные.</b> Запустите административный модуль (ELSAWin Administration / Data Setup) и импортируйте базы марок из дистрибутива. Это самый долгий этап — может занять 30–90 минут.</li>
<li><b>Активация.</b> Если сборка неофициальная — примените файлы/лоадер из папки Crack по README.</li>
<li><b>Первый запуск.</b> Запустите ELSAWin от администратора → выберите язык (русский) и марку → модель/год → раздел «Ремонт», «Электросхемы», «Кузов» и т. д.</li>
</ol>
<h3>Типичные ошибки ELSAWin</h3>
<ul>
<li><b>«Cannot connect to database / SQL ошибка»</b> — служба SQL Server (MSSQLSERVER/SQLEXPRESS) не запущена или указан неверный экземпляр: проверьте службы Windows и настройки подключения.</li>
<li><b>«Нет данных по модели»</b> — база марки не импортирована или импортирована не полностью.</li>
<li><b>Вылет при запуске</b> — запускайте от администратора, попробуйте режим совместимости с Windows 7, переустановите .NET 3.5.</li>
<li><b>Медленный поиск</b> — базы большие: SSD и 8+ ГБ ОЗУ обязательны.</li>
</ul>
<div class="note"><b>Совет:</b> после установки ETKA/ELSA сделайте резервную копию папок данных/базы SQL — восстановление после сбоя Windows займёт минуты вместо часов.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ETKA%208.5%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка ETKA 8.5</span><span class="gv-d">Каталог запчастей VAG: установка и базы (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ELSAWin%206.0%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка ELSAWin 6.0</span><span class="gv-d">Ремонтная база VAG: установка и настройка (YouTube)</span></span></a></li></ul>
`
},
{
 id: "xentry-install",
 cat: "Mercedes-Benz",
 title: "Mercedes Xentry PassThru / OpenShell (XDOS) и DAS: установка, активация, подключение",
 intro: "Установка Xentry PassThru 2024.09 и Xentry Diagnostics OpenShell (XDOS) на Windows 10 x64: патч, J2534-адаптер, VXDIAG/Scanmatik, DAS для старых кузовов и решение типовых ошибок.",
 level: "Средний",
 time: "1–2 ч",
 progIds: [8, 118, 154],
 body: `
<h2>Что устанавливаем</h2>
<ul>
<li><b>Xentry PassThru 2024.09</b> — Xentry Diagnostics + DAS, работа через PassThru (J2534) адаптеры.</li>
<li><b>Xentry Diagnostics OpenShell (XDOS) 2024.09</b> — открытая оболочка Xentry, запускается через J2534 PassThru-драйвер, удобна для неофициального использования.</li>
<li><b>Mercedes DAS Standalone</b> — диагностика старых кузовов (W210, W203, W211, W220, W163 и т. п.).</li>
</ul>
<h2>Требования</h2>
<ul>
<li>Windows 10 x64 (рекомендуется 22H2; на Windows 11 сборки Xentry часто не работают).</li>
<li>8–16 ГБ ОЗУ, 100+ ГБ SSD, .NET Framework 3.5/4.x, Visual C++ 2005–2022.</li>
<li>J2534-адаптер с драйвером: VXDIAG VCX Nano (Mercedes), Scanmatik 2 Pro, Tactrix OpenPort 2.0, Mini VCI или оригинальный MB VCI/Connex.</li>
<li>Зарядное устройство для автомобиля, права администратора, исключения антивируса.</li>
</ul>
<div class="warn">Файлы патчей/фиксов Xentry антивирус определяет как угрозу. Добавьте папки дистрибутива и установки в исключения до распаковки. Установка занимает 30–60 минут. Если сборка требует определённую дату — отключите синхронизацию времени Windows и установите дату из README.</div>
<h2>Установка Xentry PassThru / OpenShell</h2>
<ol>
<li><b>Распакуйте дистрибутив</b> в путь без кириллицы (<code>C:/Xentry</code>), смонтируйте ISO или распакуйте 7-Zip.</li>
<li><b>Установите Xentry.</b> Запустите установщик из корня дистрибутива (обычно <code>setup.exe</code>/<code>install.exe</code>) от администратора. Выберите Xentry Diagnostics (PassThru/OpenShell) и при необходимости DAS. Путь установки оставьте по умолчанию. Дождитесь завершения и перезагрузите ПК.</li>
<li><b>Примените фикс/активацию.</b> Откройте папку <code>Crack</code>/<code>Fix</code>/<code>AddOns</code> и следуйте README сборки: обычно это запуск <code>Fix.exe</code>/<code>Xentry Login Fix</code> от администратора или копирование файлов с заменой. Для OpenShell устанавливается отдельный фикс оболочки (OpenShell fix), убирающий проверку онлайн-лицензии и окно входа.</li>
<li><b>DAS Standalone</b> (для старых кузовов): устанавливается из того же дистрибутива или отдельным пакетом; примените тот же фикс/активацию. Запускается с ярлыка DAS с выбором модели.</li>
<li><b>Драйвер адаптера.</b> Установите драйвер J2534:
 <ul>
 <li><b>VXDIAG VCX Nano:</b> VX Manager → установить драйвер J2534 и выбрать Mercedes-Benz. Проверьте, что в системе есть J2534 DLL.</li>
 <li><b>Scanmatik 2 Pro:</b> установите драйвер Scanmatik и включите J2534 (в настройках драйвера).</li>
 <li><b>OpenPort 2.0 / Mini VCI:</b> драйвер Tactrix / Xhorse MVCI.</li>
 </ul>
</li>
<li><b>Проверка J2534 в Xentry.</b> Подключите адаптер к OBD и USB, включите зажигание. В конфигурации Xentry/StartKeyCenter проверьте, что PassThru-устройство (J2534) видно и выбрано. Если адаптер не отображается — переустановите драйвер и перезагрузите ПК.</li>
<li><b>Первый запуск.</b> Запустите <code>Xentry Diagnostics</code> (или XDOS) от администратора → при старте выберите интерфейс <b>PassThru</b> → VIN определится автоматически или введите вручную → полная идентификация → диагностика (DTC, данные, активации, кодирование/вариантное кодирование).</li>
<li><b>Если сборка просит логин:</b> в патченых версиях вход убирается фиксом; в некоторых сборках используются данные из README (обычно <code>admin</code> с пустым паролем). Не подключайте сборку к официальному онлайн-порталу.</li>
</ol>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«No access / license error»</b> — фикс не применён или файлы удалены антивирусом. Восстановите из карантина, добавьте исключения, примените фикс заново.</li>
<li><b>«VCI not found / J2534 device not found»</b> — нет драйвера J2534, адаптер не выбран в конфигурации, плохой USB-порт, не хватает питания от OBD.</li>
<li><b>Xentry не запускается на Windows 11</b> — используйте Windows 10 x64 22H2 (или виртуальную машину).</li>
<li><b>Зависает на проверке обновлений</b> — отключите интернет или заблокируйте программу в брандмауэре; отключите автообновление.</li>
<li><b>Ошибка даты/лицензии</b> — выставите дату из README сборки и отключите синхронизацию времени Windows.</li>
<li><b>«DAS not started»</b> — перезагрузите ПК, проверьте службы Mercedes, запускайте от администратора; для DAS на новых ОС попробуйте режим совместимости Windows 7.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Mercedes%20Xentry%20PassThru%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка Xentry PassThru</span><span class="gv-d">Xentry Diagnostics + DAS через J2534 (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Xentry%20OpenShell%20XDOS%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка и активация Xentry XDOS</span><span class="gv-d">OpenShell: настройка и подключение (YouTube)</span></span></a></li></ul>
`
},
{
 id: "vediamo-dts",
 cat: "Mercedes-Benz",
 title: "Vediamo 5.01 и DTS Monaco 8.16: установка, активация и кодирование Mercedes",
 intro: "Инженерные инструменты Mercedes: установка Vediamo и DTS Monaco, подключение через D-PDU API/PassThru, CBF/SMR-D файлы, кодирование и меры предосторожности.",
 level: "Продвинутый",
 time: "1–2 ч",
 progIds: [9],
 body: `
<h2>Что это и что выбрать</h2>
<ul>
<li><b>Vediamo 5.01</b> — инженерный редактор для Mercedes: работает с CBF-файлами описаний блоков (старые и средние кузова/ЭБУ), вариантное кодирование, чтение/запись параметров, диагностические сервисы.</li>
<li><b>DTS Monaco 8.16</b> — современная платформа: SMR-D/CBF файлы, диагностические сервисы, вариантное кодирование, прошивка (Flash).</li>
</ul>
<p>Оба инструмента работают через VCI: <b>D-PDU API</b> (если установлен Xentry/DAS или отдельный D-PDU API) либо <b>J2534 PassThru</b> (VXDIAG VCX Nano, Scanmatik 2 Pro, OpenPort 2.0).</p>
<div class="warn">Перед кодированием: зарядное устройство, зажигание включено, стабильный адаптер. Обязательно сохраняйте исходное кодирование (скриншоты/экспорт) — откат без бэкапа сложен. Неверная запись в блок может вывести его из строя.</div>
<h2>Установка Vediamo 5.01</h2>
<ol>
<li>Установите .NET Framework 3.5/4.x и Visual C++ (если ещё нет). Добавьте дистрибутив в исключения антивируса.</li>
<li>Запустите установщик Vediamo 5.01 от администратора, путь по умолчанию. Дождитесь окончания.</li>
<li>Примените активацию из папки Crack/«Лекарство» по README сборки (замена <code>Vediamo.exe</code>/лицензионных файлов или лоадер).</li>
<li>Скопируйте набор <b>CBF-файлов</b> для нужных ЭБУ в папку CBF программы (обычно <code>C:/Program Files (x86)/Vediamo/CBF</code> или путь, указанный в настройках). Без CBF блок не открыть.</li>
<li>Настройте интерфейс: <code>Options → Interface/VCI</code> → выберите <b>D-PDU API</b> (если установлен Xentry/DAS или отдельный D-PDU API) либо <b>J2534/PassThru</b> — в зависимости от адаптера. Подключите адаптер к OBD, включите зажигание, проверьте связь (Connect/Test).</li>
<li>Откройте CBF нужного блока (выбор ECU/файла), подключитесь, прочитайте текущее кодирование (<code>Read Coding</code>/вариантное кодирование) и сохраните его (экспорт/скриншоты). Измените параметры, запишите (<code>Write Coding</code>), выключите/включите зажигание, сотрите ошибки в Xentry/DAS.</li>
</ol>
<h2>Установка DTS Monaco 8.16</h2>
<ol>
<li>Запустите установщик <code>DTS Monaco 8.16</code> от администратора (если сборка требует промежуточных версий — соблюдайте порядок из README).</li>
<li>Примените активацию/патч из Crack по README (лицензия DTS Monaco System и плагинов). DTS Monaco состоит из System и приложений (Applications) — убедитесь, что нужные плагины установлены.</li>
<li>Запустите <code>DTS Monaco System</code>: создайте новый проект, добавьте файлы описания блоков — <b>SMR-D</b> (для современных ЭБУ) или <b>CBF</b> (для старых), укажите интерфейс VCI: D-PDU API (Xentry) или PassThru/J2534. Сохраните проект.</li>
<li>Запустите <code>DTS Monaco</code> с этим проектом, подключитесь к автомобилю, выберите блок и нужное приложение: <b>Diagnostic Services</b> (сервисы, DID, активации, рутины), <b>Variant Coding</b> (кодирование), <b>Flash</b> (прошивка).</li>
<li>Перед изменением сохраните текущие значения/кодирование. После записи выключите и включите зажигание, проверьте ошибки и работу блока.</li>
</ol>
<h2>Типичные ошибки и ограничения</h2>
<ul>
<li><b>«VCI not found / нет связи»</b> — не установлен D-PDU API/J2534 драйвер, не выбран интерфейс, адаптер не запитан от OBD. Проверьте в Xentry, что адаптер виден.</li>
<li><b>«CBF not found / SMR-D mismatch»</b> — отсутствует или не подходит файл описания для данного ЭБУ/версии ПО.</li>
<li><b>«Security access denied»</b> — для записи нужен Seed-Key (см. инструкцию по Mercedes Seed Key Calculator) либо блок требует онлайн-доступа.</li>
<li><b>«License error» / краш при запуске</b> — патч не применён, антивирус удалил файл, не хватает .NET, запуск не от администратора.</li>
<li><b>Новые Mercedes (FBS4, DoIP, W206 и др.)</b> — многие операции закрыты онлайн-проверкой; DTS Monaco требует DoIP-совместимый адаптер и токены. Офлайн-инструменты могут не поддерживать такие блоки.</li>
</ul>
<div class="note"><b>Совет:</b> для повседневной диагностики используйте Xentry/DAS, а Vediamo и DTS Monaco — только для задач, которых нет в Xentry. Всегда держите под рукой сохранённые исходные кодировки и файлы CBF/SMR-D.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Vediamo%205.01%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка Vediamo 5.01</span><span class="gv-d">Инженерный редактор Mercedes: установка и CBF (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=DTS%20Monaco%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20Mercedes" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: работа в DTS Monaco</span><span class="gv-d">Кодирование и вариантные кодировки Mercedes (YouTube)</span></span></a></li></ul>
`
},
{
 id: "mb-seedkey",
 cat: "Mercedes-Benz",
 title: "Mercedes Seed Key Calculator: разблокировка ЭБУ и расчёт ключей доступа",
 intro: "Как пользоваться калькулятором Seed-Key для Mercedes: получить Seed в Xentry/Vediamo/DTS, подобрать алгоритм ЭБУ, рассчитать Key и разблокировать блок.",
 level: "Средний",
 time: "10–20 мин",
 progIds: [49],
 body: `
<h2>Зачем нужен Seed Key Calculator</h2>
<p>При кодировании, адаптации или записи вариантного кодирования Mercedes требует <b>Security Access</b>: блок выдаёт случайное число <b>Seed</b>, на которое нужно ответить правильным <b>Key</b>. Онлайн-доступ к серверу Mercedes закрыт, поэтому Key рассчитывается калькулятором по алгоритму конкретного ЭБУ.</p>
<div class="warn">Калькулятор не «прошивает» блок — он только открывает доступ на несколько минут (или до выключения зажигания). После разблокировки изменения делайте в Xentry, Vediamo или DTS Monaco. Неверный Key несколько раз подряд может временно заблокировать Security Access.</div>
<h2>Что понадобится</h2>
<ul>
<li>Xentry PassThru/OpenShell, Vediamo или DTS Monaco с рабочим подключением к автомобилю.</li>
<li>Mercedes Seed Key Calculator (набор поддерживаемых алгоритмов зависит от версии: обычно ME2.8, ME9.7/MED9.7, SIM271, CR3/CRD, Delphi и др. — смотрите список в окне программы).</li>
<li>Точное определение типа ЭБУ (по Xentry/DTS: название блока, например <code>ME9.7</code>, <code>SIM271DE2.0</code>, <code>MED9.7</code>, <code>CRD3</code>) — от него зависит алгоритм.</li>
</ul>
<h2>Порядок работы</h2>
<ol>
<li>Подключите адаптер к OBD, включите зажигание. Запустите Xentry/Vediamo/DTS и откройте нужный ЭБУ.</li>
<li>Запустите функцию, требующую разблокировки (например, «Кодирование», «Адаптация», запись вариантного кодирования).</li>
<li>Блок выдаст <b>Seed</b> — число в шестнадцатеричном виде (обычно 4–16 hex-символов). В Xentry оно показывается в диалоге Security Access, в DTS/Vediamo — в окне запроса. Скопируйте Seed <b>без пробелов</b> и запишите.</li>
<li>Откройте Seed Key Calculator. Выберите алгоритм/тип ЭБУ, который соответствует вашему блоку (например, ME9.7 или SIM271 — строго по названию блока из диагностики).</li>
<li>Вставьте Seed в поле Seed (hex) и нажмите <code>Calculate</code>/<code>Generate Key</code>. Программа выдаст <b>Key</b>.</li>
<li>Вернитесь в диагностическую программу, введите Key в поле «Key» и нажмите «Отправить»/«Unlock». Если ключ принят — доступ открыт, выполняйте кодирование/адаптацию.</li>
<li>После завершения выключите и включите зажигание; проверьте ошибки в Xentry; при необходимости повторите процедуру для другого блока.</li>
</ol>
<h2>Если что-то пошло не так</h2>
<ul>
<li><b>«Неверный Key»</b> — не тот алгоритм/тип ЭБУ, перепутаны байты местами, лишние символы/пробелы в Seed. Проверьте название блока в Xentry/DTS и повторите с новым Seed.</li>
<li><b>Блок больше не выдаёт Seed / «Security Access locked»</b> — подождите (иногда 10–30 минут), выключите зажигание на несколько минут или снимите клемму АКБ, затем повторите.</li>
<li><b>Seed не принимается калькулятором</b> — вероятно, блок нового поколения (MED17, MD1, FBS4, DoIP) или алгоритм отсутствует в вашей версии калькулятора; такие блоки офлайн-калькулятором не разблокировать.</li>
<li><b>Не путайте с ключами зажигания:</b> для EIS/EZS (FBS3), замков, ключей и сброса SBC используются другие калькуляторы — эта программа только для Security Access ЭБУ.</li>
</ul>
<div class="note"><b>Совет:</b> записывайте Seed и Key для каждого блока в журнал — при повторной работе с тем же блоком это поможет проверить, что выбран правильный алгоритм.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Mercedes%20Seed%20Key%20Calculator" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: Mercedes Seed Key Calculator</span><span class="gv-d">Расчёт ключей Security Access (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Mercedes%20seed%20key%20DTS%20Monaco%20security%20access" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: Security Access в DTS Monaco</span><span class="gv-d">Ввод Seed/Key при кодировании блоков (YouTube)</span></span></a></li></ul>
`
},
{
 id: "forscan",
 cat: "Диагностика",
 title: "FORScan + Extended License: установка, активация, адаптер, кодирование Ford и Mazda",
 intro: "Как установить FORScan, выбрать адаптер (OBDLink / ELM327 / J2534), получить Extended License и безопасно менять AS-BUILT конфигурацию Ford, Lincoln и Mazda.",
 level: "Для начинающих",
 time: "20–40 мин",
 progIds: [10],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/forscan-activation.png" alt="Окно активации FORScan v2.3.58"><figcaption><b>Окно FORScan 2.3.58</b> — ввод Activation Code / загрузка license key и Hardware ID для расширенной лицензии.</figcaption></figure><figure class="gfig"><img src="img/guides/gh/forscan-log.png" alt="FORScan: лог подключения и поиск модулей Ford Mustang Mach-E"><figcaption><b>Лог подключения FORScan</b> — адаптер OBDLink EX (ELM327), чтение модулей Ford Mustang Mach-E 2021 и найденные DTC.</figcaption></figure><figure class="gfig"><img src="img/guides/gh/forscan-dtc.png" alt="FORScan: чтение и расшифровка DTC"><figcaption><b>Чтение DTC в FORScan</b> — список модулей и расшифровка кода B115E (Camera Module).</figcaption></figure></div>
<h2>Что такое FORScan</h2>
<p>FORScan for Windows — диагностика и конфигурирование Ford, Lincoln, Mercury и Mazda. Бесплатная версия читает ошибки и данные; для изменения конфигурации (AS-BUILT, PATS, DPF-регенерация, сервисные процедуры) нужна <b>Extended License</b>.</p>
<h2>Установка</h2>
<ol>
<li>Скачайте FORScan for Windows (в каталоге — версия 2.3.64) и запустите установщик от имени администратора. Установите в путь по умолчанию.</li>
<li>Установите драйвер адаптера:
 <ul>
 <li><b>OBDLink EX / MX+ / vLinker FS</b> — драйвер с сайта производителя (или FTDI VCP для USB-версий). Это лучший выбор: адаптеры автоматически переключают HS-CAN и MS-CAN.</li>
 <li><b>ELM327 (клон)</b> — драйвер FTDI/CH340. Важно: обычный ELM327 не умеет MS-CAN — для старых Ford нужен переключатель или адаптер с поддержкой MS-CAN.</li>
 <li><b>J2534</b> (Scanmatik 2 Pro, Tactrix OpenPort 2.0) — установите драйвер J2534 производителя.</li>
 </ul>
</li>
<li>Подключите адаптер к OBD и USB, включите зажигание. В FORScan: <code>Settings → Connection</code> → выберите тип адаптера (например, J2534 → Scanmatik, или COM-порт) → <code>Connect</code>. В главном окне должен определиться VIN и список модулей.</li>
</ol>
<h2>Extended License</h2>
<ul>
<li><b>Официально:</b> откройте <code>Settings → About / Vehicle &amp; Adapter Information</code> — скопируйте <b>Hardware ID</b>. На сайте forscan.org перейдите в раздел Extended License → «Request trial license» (бесплатный пробный ключ на 2 месяца) или купите лицензию (1 год / 3 года / пожизненная). Полученный ключ введите в FORScan в окне лицензии (<code>Settings → License</code>) и перезапустите программу.</li>
<li><b>Неофициальная сборка «+ Extended License»:</b> примените файлы из папки Crack по README (обычно замена <code>FORScan.exe</code> или копирование лицензионного файла). Проверьте в <code>Settings → About</code>, что лицензия отображается как Extended.</li>
</ul>
<h2>Кодирование и конфигурация</h2>
<ol>
<li>Подключитесь к автомобилю, зажигание включено.</li>
<li><b>Сделайте бэкап!</b> Вкладка <code>Configuration and Programming</code> (значок микросхемы) → выберите модуль (BCM, IPC, APIM, ACM, CCM и т. д.) → <code>Module Configuration (AS-BUILT format)</code> → <code>Save all</code> — сохраните файл. Для двигателя/ABS и других модулей повторите.</li>
<li>Откройте нужный модуль → найдите параметр (список AS-BUILT с расшифровкой зависит от модели; для популярных моделей есть базы и калькуляторы). Измените значение (обычно hex-байт или вкл/выкл).</li>
<li>Нажмите <code>Write</code>, подтвердите и следуйте подсказкам (цикл зажигания: выкл 10 сек → вкл).</li>
<li>Для старых моделей вместо AS-BUILT может использоваться <code>Module Configuration</code> (простые параметры) или <code>Central Configuration</code> (Focus 3, Kuga, Mondeo и др.). Для Mazda — соответствующие модули конфигурации.</li>
<li><b>Сервисные процедуры</b> (Extended): PATS, статическая регенерация DPF, прокачка ABS, сброс масла/сервисных интервалов, инициализация датчиков и др. — раздел <code>Service Procedures</code>.</li>
</ol>
<div class="warn">После записи ошибки — зайдите в <code>DTC</code>, считайте коды и при необходимости восстановите AS-BUILT из сохранённого файла (<code>Restore</code>). Не записывайте значения «наугад»: неверный байт в BCM/IPC может отключить часть оборудования.</div>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«Adapter not found / Unable to connect»</b> — нет драйвера, выбран не тот COM/J2534, адаптер не запитан от OBD, зажигание выключено.</li>
<li><b>Не читаются некоторые модули</b> — адаптер не поддерживает MS-CAN (для старых Ford нужен переключаемый/автоматический адаптер).</li>
<li><b>«Service not supported»</b> — не тот модуль/модель, не хватает Extended License или адаптер не поддерживает процедуру.</li>
<li><b>После записи появились ошибки</b> — восстановите сохранённый AS-BUILT, выполните цикл зажигания, сотрите DTC. Для новых моделей (2020+ с CAN FD) используйте совместимый адаптер (OBDLink EX, vLinker FS); часть функций может быть недоступна.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=FORScan%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F%20%D1%80%D0%B0%D1%81%D1%88%D0%B8%D1%80%D0%B5%D0%BD%D0%BD%D0%B0%D1%8F%20%D0%BB%D0%B8%D1%86%D0%B5%D0%BD%D0%B7%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка FORScan и расширенная лицензия</span><span class="gv-d">Активация Extended License (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=FORScan%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20As-Built" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: кодирование As-Built в FORScan</span><span class="gv-d">Изменение конфигурации блоков Ford (YouTube)</span></span></a></li></ul>
`
},
{
 id: "techstream",
 cat: "Диагностика",
 title: "Toyota Techstream: установка, активация, подключение J2534 / Mini VCI",
 intro: "Установка Toyota Techstream 18.00.008 на Windows 10 x64: драйверы J2534 (Mini VCI, OpenPort, Scanmatik, VXDIAG), патч, настройка VIM и работа с Toyota/Lexus.",
 level: "Для начинающих",
 time: "30–60 мин",
 progIds: [11],
 body: `
<div class="gphotos"><figure class="gfig narrow"><img src="img/guides/gh/techstream-corolla.jpg" alt="Ноутбук с Toyota Techstream в салоне Toyota Corolla 2020"><figcaption><b>Techstream в Toyota Corolla 2020</b> — реальное подключение ноутбука к автомобилю через J2534-адаптер (фото из проекта taskmanager-j2534).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/taskmanager-obd-reader.png" alt="Taskmanager OBD2 Reader: живые данные через J2534-адаптер"><figcaption><b>Живые данные через J2534</b> — утилита Taskmanager OBD2 Reader: панель датчиков и коды ошибок (скриншот проекта taskmanager-j2534).</figcaption></figure></div>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10 x64 (для старых сборок возможна Windows 7 x86 в виртуальной машине), .NET Framework 4.x, Visual C++ 2005–2022, права администратора.</li>
<li>Дистрибутив Toyota Techstream 18.00.008 + папка Crack/Patch (для неофициальной сборки) + драйвер адаптера.</li>
<li>J2534-адаптер: Mini VCI (Xhorse MVCI), Tactrix OpenPort 2.0, Scanmatik 2 Pro, VXDIAG VCX Nano Toyota — и его драйвер.</li>
</ul>
<div class="warn">Патченые файлы Techstream антивирус часто удаляет. Добавьте папки дистрибутива и установки в исключения до распаковки. Драйвер Mini VCI на Windows 10 может требовать отключения проверки подписи драйверов или установки в режиме совместимости — используйте драйвер из комплекта адаптера.</div>
<h2>Установка</h2>
<ol>
<li><b>Установите Techstream.</b> Запустите <code>Techstream_Setup.exe</code> (или <code>Techstream 18.00.008.exe</code>) от имени администратора. Следуйте мастеру: путь по умолчанию, полный тип установки, дождитесь копирования файлов, перезагрузите ПК.</li>
<li><b>Установите драйвер адаптера:</b>
 <ul>
 <li><b>Mini VCI (Xhorse MVCI):</b> запустите <code>Xhorse MVCI Driver for TOYOTA</code> из комплекта, установите, подключите адаптер к OBD и USB, дождитесь установки устройства. В Techstream Configuration выберите VIM <b>XHorse MVCI</b> (или J2534).</li>
 <li><b>OpenPort 2.0 / Scanmatik 2 Pro:</b> установите драйвер производителя (Tactrix / Scanmatik) и J2534. В конфигурации выберите <b>J2534</b> и нужное устройство.</li>
 <li><b>VXDIAG VCX Nano (Toyota):</b> установите VX Manager, поставьте драйвер Toyota/J2534, выберите в конфигурации VIM <b>J2534</b>.</li>
 </ul>
</li>
<li><b>Активация.</b> Примените патч из папки Crack по README сборки: обычно нужно скопировать патченый <code>Techstream.exe</code> в папку установки с заменой или запустить патчер/кейген от администратора. Запускайте Techstream через ярлык или лаунчер из Crack, если это указано в README.</li>
<li><b>Настройте VIM.</b> Откройте <code>Techstream Configuration</code> (или в Techstream: <code>Setup → Techstream Configuration</code>) → <code>Setting</code> → <code>VIM Select</code> → выберите ваш адаптер (XHorse MVCI / J2534 / устройство Scanmatik). Для J2534 при необходимости выберите конкретный J2534 DLL. Сохраните.</li>
<li><b>Проверка версии.</b> Запустите Techstream: <code>Help → About</code> — версия должна быть 18.00.008, регистрация не запрашивается.</li>
</ol>
<h2>Первое подключение</h2>
<ol>
<li>Подключите адаптер к OBD, включите зажигание (двигатель можно не заводить).</li>
<li>Запустите Techstream от администратора → <code>Diag/Diagnosis</code> (TIS) → <code>Select Vehicle</code> (или автоматическое определение по VIN) → выберите модель, год, двигатель.</li>
<li>Нажмите <code>Health Check</code> — программа прочитает все системы и коды ошибок. Если связь есть — установка завершена.</li>
</ol>
<h2>Возможности</h2>
<ul>
<li><b>Diagnose:</b> DTC и freeze frame, Data List (потоковые данные), Active Test (управление исполнительными механизмами), Monitor.</li>
<li><b>Utility / Customize:</b> изменение настроек блоков (автозакрытие дверей, освещение, TPMS и т. д.), сервисные функции (сброс обслуживания, калибровки, регенерация DPF у дизелей и др.).</li>
<li><b>ECU Programming:</b> обновление прошивок некоторых блоков — только с зарядным устройством и стабильным адаптером.</li>
</ul>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«Unable to connect to VIM»</b> — драйвер адаптера не установлен, неверный VIM Select, адаптер не в OBD/USB. Проверьте Диспетчер устройств и переустановите драйвер.</li>
<li><b>«Cannot communicate with vehicle»</b> — выключено зажигание, нет питания OBD, неисправна CAN-линия, не тот адаптер/режим.</li>
<li><b>Mini VCI не устанавливается на Windows 10</b> — установите драйвер от имени администратора, отключите проверку подписи драйверов (загрузка с параметром «Отключение обязательной проверки подписи драйверов»), используйте драйвер из комплекта адаптера.</li>
<li><b>Ошибка активации / Techstream просит ключ</b> — патч не применён или удалён антивирусом; повторите установку патча и добавьте исключения.</li>
<li><b>Techstream закрывается при запуске</b> — не хватает .NET/VC++, запуск не от администратора, конфликт версий Java не при чём — проверьте зависимости и совместимость с Windows 7.</li>
<li><b>Не работают некоторые функции на новых Toyota (2020+)</b> — часть процедур требует онлайн-доступа или GTS+; Techstream 18.00.008 поддерживает большинство моделей, но не все новые платформы.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Toyota%20Techstream%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка и активация Toyota Techstream</span><span class="gv-d">Установка, патч и драйверы (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Techstream%20Mini%20VCI%20%D0%BF%D0%BE%D0%B4%D0%BA%D0%BB%D1%8E%D1%87%D0%B5%D0%BD%D0%B8%D0%B5" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: подключение Techstream через Mini VCI / J2534</span><span class="gv-d">Настройка адаптера и связь с автомобилем (YouTube)</span></span></a></li></ul>
`
},
{
 id: "chip-tuning-install",
 cat: "Чип-тюнинг",
 title: "PCMflash, ChipLoader и CombiLoader: установка, ключи, адаптеры, модули",
 intro: "Как установить и активировать загрузчики ЭБУ, выбрать J2534-адаптер, читать и записывать прошивки без риска «кирпича»: питание, бэкапы, восстановление.",
 level: "Средний",
 time: "30–60 мин",
 progIds: [13, 30, 31],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/flash-preflight.jpg" alt="MacTuner: проверка контрольных сумм перед экспортом для KESSv2/KESS3"><figcaption><b>Проверка контрольных сумм</b> — MacTuner показывает блоки checksum, CVN, PROT и экспорт .bin для KESSv2/KESS3 (скриншот проекта MacTuner).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/openremap-tui.png" alt="OpenRemap: главное меню"><figcaption><b>OpenRemap</b> — открытый консольный инструмент: Identify, Cook, Diff, Apply, Maps для прошивок ЭБУ (скриншот проекта openremap-core).</figcaption></figure></div>
<h2>Общие требования</h2>
<ul>
<li>Windows 10 x64 (PCMflash, ChipLoader NG) или Windows 7 для CombiLoader; USB 2.0, права администратора, исключения антивируса (кейгены/таблетки определяются как HackTool).</li>
<li>J2534-адаптер: Scanmatik 2 Pro, Tactrix OpenPort 2.0, ChipTuning USB-адаптер и др. + драйвер производителя и J2534 DLL. Для CombiLoader — также собственный USB-адаптер (COM) для отечественных блоков.</li>
<li><b>Зарядное устройство</b> 13,0–14,5 В на время чтения/записи через OBD. Ноутбук на зарядке, USB без хабов.</li>
</ul>
<div class="warn">Всегда читайте и сохраняйте сток (оригинальную прошивку) как минимум в двух местах, с датой и VIN в имени файла. Не записывайте дамп, в происхождении которого не уверены. Не отключайте питание и адаптер во время записи.</div>
<h2>PCMflash</h2>
<ol>
<li>Установите драйвер J2534-адаптера (например, Scanmatik 2 Pro: драйвер + J2534; проверьте связь в тестовой утилите адаптера).</li>
<li>Запустите установщик PCMflash от администратора, установите в путь по умолчанию или <code>C:/PCMflash</code>.</li>
<li>Активация: примените файлы из папки Crack по README сборки (замена <code>PCMflash.exe</code> или лицензионный файл/лоадер). После запуска проверьте, что модули доступны (окно модулей/Modules — список открытых модулей).</li>
<li>В настройках выберите J2534-устройство и проверьте связь (Test adapter).</li>
<li>Выберите модуль, соответствующий вашему ЭБУ (список поддерживаемых блоков — в описании модулей PCMflash и в окне программы). Подключите машину/блок, зажигание on, зарядное подключено.</li>
<li><code>Read</code> → сохраните сток. <code>Write</code> → укажите подготовленный файл → запустите запись, не прерывайте (обычно 1–5 минут). После записи выполните <code>Verify</code> (если модуль поддерживает), выключите/включите зажигание, сотрите ошибки и проверьте работу авто.</li>
</ol>
<h2>ChipLoader NG / 2.35</h2>
<ol>
<li>Установите программу от администратора и драйвер J2534-адаптера.</li>
<li>Примените активацию из папки Crack по README (замена/кейген/лоадер).</li>
<li>В настройках выберите J2534-адаптер и проверьте связь.</li>
<li>Выберите ЭБУ (Bosch, Marelli, Delphi, Siemens и др. — в зависимости от версии программы), выполните <code>Чтение</code>, сохраните сток, затем <code>Запись</code> подготовленной прошивки. NG-версия поддерживает современные блоки (MED17/EDC17 и др.) через J2534 — следите за стабильностью питания и интерфейса.</li>
</ol>
<h2>CombiLoader 2.16</h2>
<ol>
<li>Установите программу в <code>C:/CombiLoader</code>. На Windows 10 запускайте от администратора (при проблемах — режим совместимости Windows 7).</li>
<li>Подключите адаптер: собственный USB-адаптер CombiLoader или J2534 (Scanmatik 2 Pro), установите драйвер; для отечественных блоков (Январь, Микас и др.) — COM/USB-адаптер и доработки согласно схеме подключения.</li>
<li>Активируйте сборку из папки Crack по README.</li>
<li>Выберите вкладку/семейство ЭБУ, подключитесь, выполните чтение стока и сохраните его. Запись — только проверенного дампа с корректной контрольной суммой (пересчитайте в редакторе, например WinOLS).</li>
</ol>
<h2>После прошивки и восстановление</h2>
<ul>
<li>После записи: выключите зажигание на 10–15 секунд, включите, проверьте ошибки. Иногда требуется адаптация (например, после прошивки ЭБУ/АКПП — обучение, сброс адаптаций).</li>
<li><b>Блок не выходит на связь после неудачной записи</b> — восстановление в boot-режиме тем же загрузчиком/на столе (BDM/boot pinout), либо через программатор. Не пытайтесь записывать другой прошивкой «наугад».</li>
<li><b>«Adapter not found»</b> — нет J2534 DLL/драйвера, запущена 32-битная программа с 64-битной DLL (или наоборот), выбран не тот адаптер.</li>
<li><b>«Key not found / Module not licensed»</b> — активация не применена, антивирус удалил файл, закончилась подписка/лицензия.</li>
<li><b>Таймаут/ошибка связи</b> — севшее питание, дешёвый адаптер, длинный кабель, плохой контакт в OBD.</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=PCMflash%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%BC%D0%BE%D0%B4%D1%83%D0%BB%D1%8C" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка PCMflash и работа с модулями</span><span class="gv-d">Ключи, адаптеры, чтение/запись прошивки (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=ChipLoader%20NG%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка ChipLoader NG</span><span class="gv-d">Настройка ChipLoader и адаптеров (YouTube)</span></span></a></li></ul>
`
},
{
 id: "winols-kess",
 cat: "Чип-тюнинг",
 title: "WinOLS 4.7 и KSuite 2.80 (KESS v2 / KTAG): установка, драйверы, активация, работа с прошивкой",
 intro: "Полный цикл чип-тюнинга: установка и активация WinOLS и KSuite, драйверы KESS v2/KTAG, чтение стока, поиск карт и пересчёт контрольных сумм, запись и проверка.",
 level: "Средний",
 time: "40–90 мин",
 progIds: [27, 26, 29],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/zedsuite-editor.jpg" alt="ZedSuite: редактор карт прошивки Bosch EDC16U34"><figcaption><b>Редактор карт прошивки</b> — ZedSuite (Bosch EDC16U34): 2D/3D-карты, hex-дамп и DTC — интерфейс того же класса, что и WinOLS (скриншот проекта ZedSuite).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/mactuner-memory-map.jpg" alt="MacTuner: карта памяти прошивки Bosch MED17.5"><figcaption><b>Карта памяти прошивки</b> — MacTuner (Bosch MED17.5): разделы flash, область калибровок и изменённые байты (скриншот проекта MacTuner).</figcaption></figure></div>
<h2>WinOLS 4.7 — редактор прошивок</h2>
<h3>Установка и активация</h3>
<ol>
<li>Добавьте дистрибутив и папку установки в исключения антивируса.</li>
<li>Запустите установщик WinOLS 4.7 от администратора, установите в путь по умолчанию (например, <code>C:/WinOLS</code>).</li>
<li>Примените активацию из папки Crack по README сборки: обычно это замена <code>WinOLS.exe</code> или запуск кейгена/патча (на время активации отключите интернет и антивирус). После запуска проверьте, что программа не просит лицензию.</li>
</ol>
<h3>Работа с прошивкой</h3>
<ol>
<li><code>File → New project</code> → выберите файл прошивки (bin), считанный загрузчиком. Укажите размер и, если знаете, тип ЭБУ/проект.</li>
<li>Поиск карт: <code>Maps → Automatic map search</code> (автопоиск по фокус-уровням) или ручной поиск по 2D/3D-таблицам; просмотр hex-дампа и поиск значений.</li>
<li>Найденные карты переименуйте (подпишите), изменяйте значения/оси. Сохраняйте промежуточные версии проекта.</li>
<li><b>Контрольные суммы:</b> перед экспортом выполните <code>Checksum → Check/Correct</code> (или аналогичную функцию для вашего ЭБУ) — без пересчёта ЭБУ не примет прошивку или будет работать с ошибками.</li>
<li>Экспорт: <code>Export → Binary</code> (сохранить как <code>.bin</code>) в отдельную папку с датой и VIN.</li>
</ol>
<h2>KSuite 2.80 — KESS v2 / KTAG</h2>
<h3>Установка и драйверы</h3>
<ol>
<li>Установите <code>KSuite 2.80</code> от администратора. Путь по умолчанию (обычно <code>C:/KSuite</code>).</li>
<li>Установите драйвер USB-интерфейса KESS v2/KTAG из комплекта (FTDI/VCP или драйвер KSuite). Подключите прибор к USB (без хаба) и дождитесь установки устройства; проверьте, что светодиод питания горит.</li>
<li>Активируйте сборку из папки Crack по README (замена файлов/патч/кейген). Для клонов KESS v2 важна совместимость версии KSuite (2.80) с прошивкой прибора — не обновляйте прибор неподходящими утилитами.</li>
<li>В настройках KSuite проверьте, что прибор определяется (COM/драйвер, статус подключения).</li>
</ol>
<h3>Чтение и запись</h3>
<ol>
<li><b>KESS v2 (OBD/разъём):</b> подключите кабель к OBD, зажигание включено, зарядное подсоединено. В KSuite выберите <code>Vehicle → Model → ECU</code> → протокол (OBD/Boot/Bench и т. п.) → <code>Identify</code>. Затем <code>Read</code> — сохраните сток (минимум в двух местах). Изменённый в WinOLS файл запишите через <code>Write</code>, следите за подсказками (цикл зажигания, паузы).</li>
<li><b>KTAG (bench/boot):</b> подключите блок на столе по схеме (пины VCC/GND/CAN/BOOT и т. д.), выберите протокол → <code>Identify</code> → <code>Read</code> → сохраните сток → <code>Write</code> изменённой прошивки. При проблемах связи проверьте питание, массу и правильность распиновки.</li>
<li>После записи выполните <code>Verify</code>, если доступно, выключите/включите зажигание, проверьте ошибки и поведение двигателя.</li>
</ol>
<h2>Типичные ошибки</h2>
<ul>
<li><b>«WinOLS license error»</b> — активация не применена или антивирус удалил файл; повторите применение из Crack.</li>
<li><b>«Checksum mismatch / ошибка контрольной суммы»</b> — не выполнили пересчёт в WinOLS или использовали неверный модуль. Пересчитайте сумму перед записью.</li>
<li><b>KSuite не видит KESS/KTAG</b> — нет драйвера, USB-хаб, прибор не запитан; проверьте Диспетчер устройств и кабель.</li>
<li><b>KTAG: нет связи с блоком</b> — неверный протокол, распиновка, напряжение питания; проверьте подключение и тип ЭБУ.</li>
<li><b>После записи машина не заводится / ошибки</b> — верните сохранённый сток тем же прибором; если блок не выходит на связь — восстановление в boot/на столе.</li>
<li><b>KESS v2 требует другую версию KSuite</b> — клоны разных ревизий работают с разными версиями (обычно 2.47/2.80); подбирайте ПО под прибор, а не наоборот.</li>
</ul>
<div class="warn">Чип-тюнинг — зона повышенного риска для ЭБУ и экологии. Не записывайте непроверенные калибровки, соблюдайте требования к питанию и всегда имейте под рукой оригинал прошивки.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=WinOLS%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B0%D0%BA%D1%82%D0%B8%D0%B2%D0%B0%D1%86%D0%B8%D1%8F" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка WinOLS</span><span class="gv-d">Установка, активация и работа с картами (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=KESS%20v2%20KSuite%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B4%D1%80%D0%B0%D0%B9%D0%B2%D0%B5%D1%80%D1%8B" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка KSuite (KESS v2 / KTAG)</span><span class="gv-d">Драйверы, K-Suite и первое подключение (YouTube)</span></span></a></li></ul>
`
},
{
 id: "cracked-soft-install",
 cat: "Установка ПО",
 fallback: true,
 title: "Как установить программу или автософт с SOFTBASE: архивы, SmartScreen, антивирус, зависимости и «отломы»",
 intro: "Универсальная памятка: пароль архива, блокировки Защитника Windows и SmartScreen, зависимости Windows и активация сложных сборок автософта.",
 level: "Для начинающих",
 time: "10–30 мин",
 progIds: [],
 body: `
<h2>1. Подготовка системы</h2>
<ol>
<li><b>Архиватор.</b> Установите 7-Zip (или WinRAR): большинство сборок лежат в архивах <code>.rar</code>, <code>.7z</code>, <code>.iso</code>. ISO в Windows 10/11 можно смонтировать двойным кликом или распаковать 7-Zip.</li>
<li><b>Папка без кириллицы.</b> Распакуйте архив в короткий путь латиницей: <code>C:/AutoSoft</code>, <code>C:/Apps</code>. Русские буквы и пробелы в пути часто ломают установщики и Java-программы.</li>
<li><b>Точка восстановления.</b> ПКМ по «Этот компьютер» → Свойства → Защита системы → Создать. Если установка пойдёт не так — откатитесь за пару минут.</li>
<li><b>Питание и место.</b> Освободите 10–80 ГБ на диске C:, ноутбук подключите к зарядке.</li>
</ol>
<h2>2. Пароль и целостность архива</h2>
<p>Пароль к архиву (если есть) смотрите в описании программы или в README рядом с архивом. Если 7-Zip пишет «Data error» или «CRC failed» — архив скачан не полностью или повреждён: перекачайте файл. Многочастные архивы (<code>.part1.rar</code>, <code>.z01</code>) распаковывайте только с первой части, когда все части лежат в одной папке.</p>
<h2>3. Антивирус и SmartScreen</h2>
<div class="warn">Автомобильные дилерские программы (ODIS, Xentry, ISTA, E-Sys, Vediamo, DTS Monaco, Techstream, FORScan и др.) и их «лекарства» почти всегда определяются антивирусом как HackTool / PUA / Trojan:Win32/Wacatac. Это типично для патчей и кейгенов. Скачивайте только из проверенного источника и проверяйте файлы на VirusTotal.</div>
<ol>
<li><b>SmartScreen:</b> «Параметры Windows → Конфиденциальность и защита → Безопасность Windows → Управление приложениями и браузером → Проверка приложений и браузера» → выберите «Отключить» (или «Предупреждать»). Либо при запуске: «Подробнее → Выполнить в любом случае».</li>
<li><b>Защитник Windows:</b> «Безопасность Windows → Защита от вирусов и угроз → Параметры управления → Исключения → Добавить исключение → Папка» — добавьте папку с архивом и будущую папку установки. Если файл уже удалён: «Журнал защиты → Последнее действие → Восстановить».</li>
<li><b>Защита от подделки</b> (Tamper Protection) при необходимости отключается в «Защита от вирусов и угроз → Параметры управления». Не оставляйте антивирус отключённым навсегда — после установки включите защиту, оставив папки в исключениях.</li>
<li><b>Сторонний антивирус</b> (Kaspersky, ESET, Dr.Web): добавьте папку в исключения или приостановите защиту на время установки.</li>
</ol>
<h2>4. Зависимости Windows</h2>
<p>Перед установкой поставьте типовой набор (обычно уже есть в папке <code>Redist</code> сборки):</p>
<ul>
<li><b>.NET Framework 3.5</b> (включается в «Компоненты Windows») и <b>.NET Framework 4.8</b>.</li>
<li><b>Visual C++ Redistributable</b> 2005 / 2008 / 2010 / 2013 / 2015–2022 — ставьте и x86, и x64.</li>
<li><b>Java JRE x64</b> — для E-Sys, ISTA, ETKA и других.</li>
<li><b>SQL Server Express</b> — для ELSAWin и некоторых каталогов запчастей.</li>
<li><b>Драйверы адаптеров</b> (FTDI VCP, CH340, J2534, Softing) — устанавливаются ДО подключения кабеля к машине. Для K+DCAN задайте Latency Timer 1 мс и COM1–COM4.</li>
</ul>
<h2>5. Установка программы</h2>
<ol>
<li>Запустите <code>setup.exe</code> / <code>install.exe</code> / <code>*.msi</code> от имени администратора (ПКМ → Запуск от имени администратора).</li>
<li>Путь установки — латиницей, по возможности без пробелов (<code>C:/Apps/...</code>).</li>
<li>После установки <b>не запускайте</b> программу сразу, если в сборке есть папка <code>Crack</code>, <code>Patch</code>, <code>Fix</code>, «Лекарство», <code>Activator</code> — сначала выполните шаг 6.</li>
<li>Portable-сборки без установщика просто распакуйте в отдельную папку и запускайте <code>*.exe</code> от администратора.</li>
</ol>
<h2>6. Активация / «лечение»</h2>
<p>Внимательно прочитайте <code>README.txt</code> в папке Crack — порядок в разных сборках отличается. Типовые схемы:</p>
<ul>
<li><b>Замена файлов:</b> скопируйте файлы из <code>Crack</code> в папку установки с заменой (сначала сохраните копию оригиналов).</li>
<li><b>Патч/лоадер:</b> запустите <code>Patch.exe</code> от администратора, укажите папку установки и нажмите Patch; либо всегда запускайте программу через <code>Loader.exe</code> из папки Crack.</li>
<li><b>Кейген/регистрация:</b> запустите <code>Keygen.exe</code> (часто требуется отключить интернет и антивирус), сгенерируйте ключ и введите его в окно регистрации программы.</li>
<li><b>Лицензионный файл:</b> скопируйте <code>license.dat/.lic/.key</code> в папку, указанную в README (часто папка установки или ProgramData).</li>
<li><b>Готовый скрипт:</b> в некоторых сборках всё делает один файл <code>Install.cmd</code>/<code>Setup.bat</code> — запустите его от администратора и следуйте подсказкам.</li>
</ul>
<div class="note"><b>Если файл из Crack исчез после распаковки</b> — его удалил Защитник. Откройте «Журнал защиты → Восстановить», добавьте папку в исключения (шаг 3) и повторите.</div>
<h2>7. Сетевая привязка и блокировка обновлений</h2>
<ul>
<li>Если программе нужен «постоянный» MAC-адрес или локальный сервер лицензий — установите виртуальный адаптер <b>Microsoft KM-TEST Loopback Adapter</b> (Диспетчер устройств → Действие → Добавить устаревшее оборудование → Сетевые адаптеры → Microsoft → Microsoft KM-TEST Loopback Adapter).</li>
<li>Чтобы программа не «слетела» при обновлении, заблокируйте её исполняемый файл в брандмауэре Windows (Правила для исходящего подключения → Создать правило → Программа → указать <code>*.exe</code> → Блокировать).</li>
<li>Отключите автообновление программы в её настройках, если оно есть.</li>
<li>Если сборка требует «правильную» дату — отключите синхронизацию времени в Windows и установите дату из README.</li>
</ul>
<h2>8. Безопасность: виртуальная машина</h2>
<p>Для «сомнительных» сборок и кейгенов безопаснее использовать <b>виртуальную машину</b> (VirtualBox или VMware Workstation): установите чистую Windows 10 x64, сделайте снимок (Snapshot), отключите общие папки и буфер обмена, не входите в личные аккаунты. При заражении или поломке просто откатитесь к снимку. Для работы с USB-адаптером пробросьте устройство в ВМ (в VirtualBox — меню «Devices → USB»).</p>
<h2>9. Проверка после установки</h2>
<ul>
<li>Запустите программу от администратора, убедитесь, что нет ошибок лицензии/триала.</li>
<li>Откройте «О программе» — версия должна совпадать с заявленной.</li>
<li>Подключите адаптер/машину и проверьте чтение VIN или идентификацию блоков.</li>
<li>Сделайте снимок ВМ или точку восстановления с уже установленной программой.</li>
</ul>
<div class="warn"><b>Правовая памятка:</b> неофициальные сборки и патчи нарушают лицензионные соглашения правообладателей. Используйте их только на собственном оборудовании и на свой риск; для коммерческой работы приобретайте официальные лицензии.</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%BF%D1%80%D0%BE%D0%B3%D1%80%D0%B0%D0%BC%D0%BC%20Windows%2010%20SmartScreen%20%D0%B0%D0%BD%D1%82%D0%B8%D0%B2%D0%B8%D1%80%D1%83%D1%81" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: установка программ на Windows 10/11</span><span class="gv-d">SmartScreen, антивирус и зависимости (YouTube)</span></span></a></li></ul>
`
},
{
 id: "remote-install-help",
 cat: "Установка ПО",
 title: "Удалённая установка и помощь: как подключить специалиста к ПК и поставить автософт",
 intro: "Памятка для всей группы BMW: подготовка компьютера, безопасный доступ через AnyDesk, RustDesk или TeamViewer, что происходит во время сеанса и что сделать после него.",
 level: "Начальный",
 time: "20–60 мин",
 progIds: [1, 2, 3, 4, 46, 47, 82, 115, 116, 151, 152, 179, 201, 17, 120],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/rustdesk-remote.jpg" alt="RustDesk: удалённое управление рабочим столом с планшета и телефона"><figcaption><b>RustDesk</b> — удалённый доступ к рабочему столу с другого ПК, планшета или телефона (демо из проекта RustDesk); так специалист подключается к вашему компьютеру для установки софта.</figcaption></figure></div>
<h2>Когда нужна удалённая установка</h2>
<p>Удалённая установка — это когда специалист подключается к вашему компьютеру через интернет (AnyDesk, RustDesk, TeamViewer и т. п.) и устанавливает программу за вас: вы видите каждое действие на своём экране и в любой момент можете прервать сеанс. Для BMW-софта это самый быстрый путь: ISTA+ весит около 95 ГБ, E-Sys требует PSdZData и правильных профилей, а драйверы адаптеров — отдельных настроек.</p>
<p>Удалённый сеанс имеет смысл, когда:</p>
<ul>
<li>ISTA+ / ISTA+ EN_RU / ISTA-P (id 2, 201, 46) — долгая распаковка, база, ярлыки и настройка запуска;</li>
<li>E-Sys 3.30.1 или E-Sys 24.06 (id 1, 152) не стартует: Launcher PRO, PSdZData, «PSdZData not found», «TAL not found»;</li>
<li>адаптер не виден системе: K+DCAN (драйвер FTDI, id 17), ENET (сетевой адрес 169.254.x.x), D-PDU/J2534 (id 120);</li>
<li>нет опыта кодирования FDL (id 1, 115, 151), генерации FSC (id 82) или работы с Dr. Gini (id 116) — специалист сделает и покажет;</li>
<li>после переустановки Windows нужно разом поднять весь комплект инструментов.</li>
</ul>
<h2>Что подготовить до сеанса</h2>
<ol>
<li><b>Стабильный интернет.</b> Проводное подключение или Wi-Fi не хуже 20–30 Мбит/с. По мобильному интернету скачивать 50–100 ГБ не стоит.</li>
<li><b>Питание.</b> Ноутбук — с зарядкой в розетку; стационарный ПК — желательно через ИБП.</li>
<li><b>Место на диске.</b> ISTA+ и ISTA-P: 150–200 ГБ свободно на системном диске или отдельном SSD; E-Sys с PSdZData — 10–30 ГБ.</li>
<li><b>Архивы.</b> Скачайте нужный архив заранее по кнопке из карточки программы и проверьте, что он открывается. Пароль от архива, если есть, держите под рукой.</li>
<li><b>Данные автомобиля.</b> VIN (17 символов), модель и год, тип адаптера (K+DCAN, ENET, ICOM, D-PDU). Адаптер подключите к ПК заранее.</li>
<li><b>Пароль Windows.</b> Если вход по паролю или PIN — введите его сами в начале сеанса. Сообщать пароль специалисту не нужно.</li>
<li><b>Антивирус.</b> На время установки Defender и сторонние антивирусы обычно ставят на паузу или добавляют папку с программой в исключения — иначе кейгены и трекер удаляются. После установки защиту включите обратно.</li>
<li><b>Личное — закрыть.</b> Банковские приложения, почту, мессенджеры, вкладки с паролями закройте до подключения.</li>
</ol>
<h2>Какую программу удалённого доступа выбрать</h2>
<table>
<tr><th>Программа</th><th>Бесплатно</th><th>Плюсы</th><th>Минусы</th></tr>
<tr><td><b>RustDesk</b></td><td>Да, open-source</td><td>Около 10 МБ, есть portable-версия, простой ID и одноразовый пароль</td><td>Иногда медленнее на слабом канале</td></tr>
<tr><td><b>AnyDesk</b></td><td>Да, для личного использования</td><td>Быстрый отклик, portable-версия, понятный интерфейс</td><td>Бесплатная лицензия только для личного использования</td></tr>
<tr><td><b>TeamViewer</b></td><td>Да, для личного использования</td><td>Самый известный, стабильный</td><td>Часто ограничивает сеанс 5 минутами, посчитав использование коммерческим</td></tr>
<tr><td><b>AeroAdmin</b></td><td>Да</td><td>Простейший запуск — один EXE без установки</td><td>Меньше настроек, интерфейс на английском</td></tr>
</table>
<div class="note">Скачивайте программу только с официального сайта: rustdesk.com, anydesk.com, teamviewer.com, aeroadmin.com. Файлы «хелпер для удалённого доступа» из чатов и файлопомоек не запускайте — это типичный способ украсть данные.</div>
<h2>Как дать доступ правильно</h2>
<ol>
<li>Запустите программу (portable-версия работает без установки).</li>
<li>В главном окне найдите <b>Ваш ID</b> (9–10 цифр) и <b>пароль</b> (обычно одноразовый, 4–6 символов).</li>
<li>Отправьте ID и пароль специалисту в личный чат (Telegram). В общие чаты пароль не пишите.</li>
<li>Когда появится запрос «Входящее подключение» — нажмите «Принять». Дальше вы видите движение курсора на своём экране.</li>
<li>Пароль одноразовый и меняется при каждом запуске программы. <b>Не задавайте постоянный пароль</b> и не включайте «неконтролируемый доступ».</li>
<li>В любой момент нажмите «Отключить» или закройте программу — доступ прекратится мгновенно.</li>
</ol>
<h2>Что делает специалист во время сеанса</h2>
<ol>
<li>Проверяет версию Windows, разрядность, свободное место и права администратора.</li>
<li>Ставит драйверы адаптера: FTDI для K+DCAN (id 17), сетевой адрес 169.254.x.x для ENET, D-PDU/J2534 (id 120) — и проверяет, что адаптер виден системе.</li>
<li>Распаковывает и устанавливает программу, прописывает пути (PSdZData, SP-Daten, база ISTA), создаёт ярлыки и профиль подключения.</li>
<li>Проверяет запуск: E-Sys, ISTA, INPA или Dr. Gini выходят на связь с автомобилем.</li>
<li>Коротко показывает, что нажимать дальше, и отвечает на вопросы.</li>
</ol>
<div class="note">Всё, что делает специалист, видно на вашем экране. Если открывается что-то, не относящееся к установке, — спросите зачем или нажмите «Отключить».</div>
<h2>Безопасность: три главных правила</h2>
<div class="warn"><b>1.</b> Никто не должен спрашивать пароли от почты, банка, госуслуг и коды из SMS. <b>2.</b> Во время сеанса не открывайте банковские приложения. <b>3.</b> После сеанса закройте программу удалённого доступа, а если сомневаетесь — смените важные пароли.</div>
<ul>
<li>Доступ — только по ID и одноразовому паролю, который вы сообщаете сами.</li>
<li>Если архивы уже скачаны на диск, сеанс не зависит от скорости вашего интернета.</li>
<li>После установки снова включите антивирус; при желании добавьте папку с программой в исключения.</li>
<li>Программа удалённого доступа не сохраняет ваши пароли и не оставляет «входов» после закрытия.</li>
</ul>
<h2>После сеанса</h2>
<ol>
<li>Нажмите «Отключить» и закройте программу доступа; если ставили её только ради сеанса — удалите.</li>
<li>Запустите установленную программу вместе с адаптером и проверьте связь с автомобилем.</li>
<li>Сделайте точку восстановления Windows или снимок системы — чтобы откатиться за пару минут.</li>
<li>Если что-то не работает — напишите в Telegram: какая программа, текст ошибки, скриншот.</li>
</ol>
<h2>Где попросить помощь</h2>
<p>Telegram-канал автора SOFTBASE: <code>https://t.me/Igorjan29</code>. В первом сообщении укажите: модель и год автомобиля, VIN (можно последние 7 символов), версию Windows и разрядность (x64/x86), какой адаптер (K+DCAN, ENET, ICOM), какую программу ставите и на каком шаге ошибка. Приложите скриншот — так решение найдётся быстрее.</p>
<div class="note">Часть проблем решается без удалённого доступа: проверьте драйвер в диспетчере устройств, включённое зажигание, USB-порт напрямую без хаба — и загляните в инструкцию «Кабели для BMW: K+DCAN, ENET и ICOM — что выбрать и как настроить».</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=RustDesk%20%D0%BA%D0%B0%D0%BA%20%D0%BF%D0%BE%D0%B4%D0%BA%D0%BB%D1%8E%D1%87%D0%B8%D1%82%D1%8C%D1%81%D1%8F%20%D1%83%D0%B4%D0%B0%D0%BB%D1%91%D0%BD%D0%BD%D0%BE" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: RustDesk — удалённое подключение</span><span class="gv-d">Установка и подключение по ID (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=AnyDesk%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20%D0%B8%20%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: AnyDesk — установка и настройка</span><span class="gv-d">Удалённая помощь через AnyDesk (YouTube)</span></span></a></li></ul>
`
},
{
 id: "bimmercode-pc",
 cat: "BMW",
 title: "BimmerCode и BimmerLink на ПК: BimmerCode Desktop и эмулятор Android, адаптеры, кодирование",
 intro: "Официальная настольная версия BimmerCode Desktop (ENET и DCAN-кабель) и запуск мобильных приложений через эмулятор Android: подготовка авто, резервные копии, экспертный режим и BimmerLink.",
 level: "Начальный",
 time: "25–45 мин",
 progIds: [47, 115, 1],
 body: `
<h2>Что умеют BimmerCode и BimmerLink</h2>
<table>
<tr><th>Приложение</th><th>Задачи</th><th>Режимы</th></tr>
<tr><td><b>BimmerCode</b></td><td>Кодирование скрытых функций и опций: подсветка, зеркала, старт-стоп, приветствие, спорт-режим и сотни других параметров для BMW, MINI и Toyota Supra (A90)</td><td>Базовый (простые галочки) и Экспертный (FDL, как в E-Sys)</td></tr>
<tr><td><b>BimmerLink</b></td><td>Диагностика: чтение и сброс ошибок, живые данные, регистрация аккумулятора, регенерация DPF, сервисные функции</td><td>Коды ошибок, параметры, сервисные процедуры</td></tr>
</table>
<p>У BimmerCode есть официальная версия для компьютера — <b>BimmerCode Desktop</b> (Windows и macOS). В каталоге под id 47 лежит сборка «Эмулятор ПК»: приложение для Android внутри эмулятора. Ниже разобраны оба варианта — выбирайте тот, к которому у вас есть адаптер.</p>
<h2>Какие адаптеры поддерживаются</h2>
<table>
<tr><th>Вариант</th><th>Адаптер</th><th>Серии</th></tr>
<tr><td><b>BimmerCode Desktop</b> (ПК)</td><td>Кабель ENET + Ethernet (USB-LAN)</td><td>F, G, I</td></tr>
<tr><td><b>BimmerCode Desktop</b> (ПК)</td><td>DCAN USB-кабель (K+DCAN)</td><td>E, R</td></tr>
<tr><td><b>Эмулятор Android</b></td><td>Bluetooth: OBDLink MX+ / CX, vLinker BM+ / MC+, UniCarScan UCSI-2100, Veepeak OBDCheck BLE</td><td>E 2008+, R, F, G, I</td></tr>
<tr><td><b>Эмулятор Android</b></td><td>Wi-Fi ENET: UniCarScan UCSI-3000, MHD ENET, THOR Wi-Fi, vLinker MC Wi-Fi и другие</td><td>F, G, I (часть — E, R)</td></tr>
</table>
<div class="warn">Работают только адаптеры из официального списка bimmercode.app/ru/obd-adaptery. Дешёвые клоны ELM327 («синие мини») для кодирования не подходят: ошибки прочитать могут, а запись обрывают. Также не подходит ENET на E-серии и K+DCAN на F-серии.</div>
<h2>Вариант 1. BimmerCode Desktop (официальный, для ПК)</h2>
<ol>
<li>Скачайте BimmerCode Desktop с официального сайта bimmercode.app (раздел Desktop) и установите на Windows 10/11.</li>
<li>Подготовьте драйверы кабеля: для ENET — USB-Ethernet адаптер (Windows обычно ставит драйвер сам), для DCAN — драйвер FTDI (карточка id 17).</li>
<li>Подключите ENET-кабель в разъём OBD-II (под рулём, в нише для ног водителя) и к ПК. На DCAN-кабеле установите переключатель в положение для вашей модели.</li>
<li>Убедитесь, что ПК подключён к интернету: для кодирования в Desktop нужен доступ в сеть.</li>
<li>Запустите BimmerCode Desktop → «Подключиться» → выберите адаптер (ENET или DCAN) и модель автомобиля.</li>
</ol>
<div class="note">После подключения приложение само определит блоки управления. Резервная копия кодирования блока создаётся автоматически при первом чтении и хранится в папке backups (открывается в настройках через «Управление файлами»).</div>
<h2>Вариант 2. Эмулятор Android на ПК (сборка из каталога)</h2>
<ol>
<li>Если в архиве уже есть готовая сборка с эмулятором BlueStacks — установите её и запустите. Если ставите с нуля — скачайте BlueStacks 5 с официального сайта bluestacks.com (Windows 10/11; в BIOS должна быть включена виртуализация VT-x/AMD-V).</li>
<li>Внутри эмулятора установите BimmerCode и BimmerLink из Play Маркета (нужен вход в Google-аккаунт) либо перетащите APK-файлы на окно эмулятора.</li>
<li>Выделите эмулятору 4 ГБ ОЗУ и отключите энергосбережение в его настройках.</li>
<li>Bluetooth-адаптер сначала сопрягите в Windows, затем включите Bluetooth в эмуляторе. Если эмулятор адаптер не увидел — используйте Wi-Fi-адаптер (MHD ENET, UniCarScan UCSI-3000) или запустите приложение на телефоне.</li>
</ol>
<div class="note">Для кодирования надёжнее официальный BimmerCode Desktop с ENET-кабелем: у эмулятора ПК нет полноценной поддержки USB-Ethernet, а Bluetooth часто работает нестабильно.</div>
<h2>Подготовка автомобиля перед кодированием</h2>
<ol>
<li>Включите зажигание, двигатель не запускайте. Для G-серии дополнительно активируйте диагностический режим: трижды быстро нажмите кнопку старта без нажатия педали тормоза или сцепления.</li>
<li>Селектор АКПП в P, стояночный тормоз включён, все потребители (свет, обогревы, вентиляция) выключены.</li>
<li>Отключите стороннее оборудование на CAN-шине (JB4, сторонние камеры, управление заслонкой выхлопа) — оно мешает связи.</li>
<li>Головное устройство должно быть в заводском состоянии: если CarPlay активировали сторонним модулем или разблокировали навигацию — сначала откатите изменения.</li>
<li>Для долгих операций подключите зарядное устройство — просадка АКБ обрывает запись.</li>
</ol>
<h2>Кодирование</h2>
<ol>
<li>В базовом режиме выберите блок управления (FEM/BDC, HU_NBT, KOMBI, FRM и т. д.) и включите нужные функции — список зависит от комплектации.</li>
<li>Нажмите «Кодировать» и не трогайте кабель и зажигание до окончания записи.</li>
<li>Для параметров, которых нет в базовом режиме, откройте «Экспертный режим» — только для опытных: ошибка в FDL может привести к проблемам с автомобилем. Значения параметров берите из BMW Coding Database (id 115) и инструкции «Кодирование FDL в E-Sys».</li>
<li>После кодирования возможны «всплывшие» ошибки — это нормально, они уйдут после выключения и включения зажигания. На приборке могут сброситься расход и температура — восстановится через несколько поездок.</li>
</ol>
<h2>Если кодирование не удалось</h2>
<ol>
<li>Отключите адаптер и подключите заново, перезапустите приложение.</li>
<li>Повторите подключение по шагам выше: зажигание, потребители, CAN-оборудование, интернет для Desktop.</li>
<li>Откройте блок и перейдите в «Резервные копии» → выберите последнюю копию (исходное состояние) → «Кодировать».</li>
<li>Если ошибка повторяется — проверьте адаптер по официальному списку и заряд АКБ.</li>
</ol>
<h2>BimmerLink: диагностика и сервис</h2>
<ul>
<li>Чтение и сброс кодов ошибок по блокам: сначала зафиксируйте коды и расшифровку, стирайте только после устранения причины.</li>
<li>Живые параметры: давление, температура, лямбда, наддув, состояния исполнительных механизмов.</li>
<li>Сервисные функции: регистрация нового аккумулятора, регенерация DPF, обслуживание стояночного тормоза, сброс сервисных интервалов.</li>
<li>BimmerLink работает на Android/iOS с теми же адаптерами (Bluetooth, Wi-Fi, ENET-кабель) — в эмуляторе ПК или на телефоне.</li>
</ul>
<div class="note">Смежные инструкции: «Кодирование FDL в E-Sys», «BMW Coding Database», «Кабели для BMW: K+DCAN, ENET и ICOM», «Удалённая установка и помощь».</div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BimmerCode%20%D0%BA%D0%BE%D0%B4%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5%20BMW" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: кодирование BMW в BimmerCode</span><span class="gv-d">Популярные функции и адаптеры (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BimmerCode%20Desktop%20BimmerLink" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: BimmerCode Desktop и BimmerLink</span><span class="gv-d">Работа с ПК и телефоном (YouTube)</span></span></a></li></ul>
`
},
{
 id: "dr-gini-b022",
 cat: "BMW",
 title: "Dr. Gini B022: установка поверх EDIABAS/INPA, адаптеры и работа с BMW",
 intro: "Неофициальная утилита для диагностики и кодирования BMW с понятным интерфейсом поверх платформы EDIABAS: как установить, подключить K+DCAN/ENET/ICOM, читать ошибки, проводить тесты и работать с FSC и FRM.",
 level: "Начальный",
 time: "20–40 мин",
 progIds: [116, 3, 1, 47],
 body: `
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/klemme15-e90.png" alt="Klemme15: диагностика BMW E9x — карта блоков и ошибки"><figcaption><b>Неофициальный диагностический клиент для BMW</b> — Klemme15 на примере E9x 325i: опрос блоков, карта модулей и активные/сохранённые ошибки (скриншот проекта Klemme15).</figcaption></figure><figure class="gfig"><img src="img/guides/gh/ediabas-interfaces.png" alt="ESeries Link: интерфейсы EDIABAS, ICOM Next"><figcaption><b>EDIABAS-интерфейсы</b> — Dr. Gini, как и INPA, работает поверх EDIABAS; ESeries Link показывает ICOM Next и состояние EDIABAS.</figcaption></figure></div>
<h2>Что такое Dr. Gini (B022)</h2>
<p>Dr. Gini — неофициальная программа энтузиаста (ник Gini) для диагностики и кодирования BMW. Это не самостоятельная платформа: она работает поверх <b>EDIABAS</b> — той же базы, что используют INPA и NCS Expert из пакета BMW Standard Tools (id 3). За счёт более простого интерфейса Dr. Gini удобен для быстрых операций: прочитать и сбросить ошибки, посмотреть параметры, активировать исполнительные механизмы, выполнить сервисные функции, поработать с FRM и FSC. Поддерживаются кузова начиная примерно с E60/E90 (E и новее, F, G) и адаптеры K+DCAN, ENET, ICOM.</p>
<table>
<tr><th>Возможность</th><th>Что делается</th></tr>
<tr><td>Диагностика</td><td>Чтение и удаление кодов неисправностей (DTC), живые параметры датчиков, активация исполнительных механизмов, тесты и калибровки</td></tr>
<tr><td>Кодирование</td><td>Изменение конфигурации ЭБУ, активация и деактивация функций автомобиля</td></tr>
<tr><td>Спецфункции</td><td>Работа с FSC-кодами (навигация, опции), кодирование приборной панели, работа с FRM (Footwell Module)</td></tr>
<tr><td>Программирование</td><td>Чтение и запись прошивок ЭБУ — в части версий и блоков</td></tr>
</table>
<h2>Что понадобится</h2>
<ul>
<li>Windows 10/11 x64, права администратора.</li>
<li><b>BMW Standard Tools 2.12 (INPA + EDIABAS)</b> — id 3. Если INPA ещё не работает с вашим адаптером, сначала настройте его по инструкции «BMW Standard Tools: INPA, NCS Expert, WinKFP».</li>
<li>Адаптер: <b>K+DCAN</b> для E-серии (драйвер FTDI — id 17), <b>ENET</b> для F/G, <b>ICOM</b> для тяжёлых случаев. D-PDU/J2534 адаптеры должны иметь рабочий драйвер (id 120).</li>
<li>Зарядное устройство или заведённый двигатель для длительных операций.</li>
</ul>
<div class="warn">Dr. Gini без установленного и настроенного EDIABAS/INPA не запустится или не увидит адаптер. Сначала добейтесь, чтобы INPA читала ошибки, и только потом ставьте Dr. Gini.</div>
<h2>Установка</h2>
<ol>
<li>Установите BMW Standard Tools и проверьте INPA: читается VIN и блоки — значит кабель и драйверы в порядке.</li>
<li>Запустите установщик Dr. Gini от имени администратора. Программа ставится в папку EDIABAS (обычно C:\EDIABAS\Bin); если установщик спрашивает путь — укажите папку вашего EDIABAS.</li>
<li>Антивирус может ругаться на сборку — на время установки добавьте папку в исключения, после установки защиту верните.</li>
<li>Запустите Dr. Gini от имени администратора. При первом старте выберите интерфейс, совпадающий с тем, что уже работает в INPA: K+DCAN (STD:OBD), ENET (для F-серии) или ICOM.</li>
<li>Проверьте, что программа видит адаптер и находит блоки автомобиля.</li>
</ol>
<h2>Подключение к автомобилю</h2>
<ol>
<li>Вставьте адаптер в разъём OBD-II под рулём и включите зажигание (двигатель не запускайте; для G-серии — диагностический режим тройным нажатием кнопки старта).</li>
<li>Запустите Dr. Gini, выберите серию и кузов автомобиля, затем блок управления.</li>
<li>Проверьте VIN и список блоков: если VIN не читается — проблема в адаптере или зажигании, а не в программе.</li>
</ol>
<h2>Чтение ошибок и живые данные</h2>
<ol>
<li>Откройте список блоков и выберите нужный (двигатель, КПП, кузовной блок, приборная панель) или просканируйте все блоки.</li>
<li>Прочитайте коды ошибок и их описания. Зафиксируйте коды до сброса — по ним ищут причину.</li>
<li>Для проверки датчиков откройте живые данные: температура, давление, напряжения, лямбда, положения.</li>
<li>Тесты исполнительных механизмов запускайте кратковременно и при заряженном АКБ: насосы и моторы активно расходуют энергию.</li>
<li>Стирайте ошибки только после устранения причины; если код возвращается — неисправность осталась.</li>
</ol>
<div class="note">Dr. Gini — быстрый «карманный» инструмент. Для полной диагностики с планами проверок и историей используйте ISTA+ (id 2 / 201).</div>
<h2>Кодирование, FRM, FSC</h2>
<ol>
<li><b>Перед любым кодированием сделайте резервную копию</b>: сохраните текущие данные блока в Dr. Gini, а лучше — сделайте бэкап FDL в E-Sys или выгрузку в NCS Expert.</li>
<li>Для изменения конфигурации выберите блок и параметр, измените значение и выполните запись. Не выключайте зажигание и не отключайте кабель до сообщения о завершении.</li>
<li><b>FRM:</b> работа с Footwell Module — только при заряженном АКБ. Блок выдерживает ограниченное число циклов записи (порядка 40) и при сбое может заблокироваться — тогда понадобится восстановление дампом.</li>
<li><b>FSC:</b> работа с кодами навигации и опций — коды привязаны к VIN и блоку. Подробнее — в инструкции «FSC-коды BMW: генерация через HuTool и активация».</li>
</ol>
<div class="warn">Неофициальная программа не даёт гарантии по всем моделям и ЭБУ: разные версии Dr. Gini поддерживают разные блоки. Перед кодированием на «живом» автомобиле проверяйте операции, держите резервную копию и помните, что ответственность за результат — на вас.</div>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Симптом</th><th>Причина и решение</th></tr>
<tr><td>Программа не запускается или не находит EDIABAS</td><td>Не установлен BMW Standard Tools (id 3) либо неверный путь. Установите INPA/EDIABAS, поставьте Dr. Gini в папку EDIABAS, запускайте от имени администратора.</td></tr>
<tr><td>«No response from control unit» (IFH-0009)</td><td>Не выбран нужный интерфейс, зажигание выключено, переключатель K+DCAN в неверном положении. Проверьте, что INPA на этом же кабеле работает.</td></tr>
<tr><td>Нет связи на F-серии через K+DCAN</td><td>Для F-серии нужен ENET или ICOM. K+DCAN работает только с E-серией.</td></tr>
<tr><td>ENET не подключается</td><td>В сетевом адаптере Windows не задан адрес 169.254.x.x (обычно 169.254.0.1, маска 255.255.0.0), мешает брандмауэр или кабель.</td></tr>
<tr><td>Ошибка при записи кодирования</td><td>Села АКБ, стороннее оборудование на CAN (JB4, камеры), адаптер отвалился. Восстановите блок из резервной копии.</td></tr>
<tr><td>После кодирования появились ошибки</td><td>Часть ошибок после записи нормальна — выключите и включите зажигание, перечитайте ошибки.</td></tr>
</table>
<h2>Как встроить Dr. Gini в работу</h2>
<ul>
<li>Быстрая проверка при осмотре: ошибки, живые параметры, сервисные функции — Dr. Gini (id 116).</li>
<li>Глубокая диагностика и история — ISTA+ (id 2 / 201).</li>
<li>Кодирование и прошивка — E-Sys (id 1 / 152), FDL — по инструкции «Кодирование FDL в E-Sys».</li>
<li>Мобильное кодирование без ПК — BimmerCode / BimmerLink (id 47).</li>
</ul>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=BMW%20INPA%20EDIABAS%20%D0%B4%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82%D0%B8%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: диагностика BMW через INPA / EDIABAS</span><span class="gv-d">Чтение ошибок и живых данных (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=Dr.%20Gini%20BMW%20%D0%B4%D0%B8%D0%B0%D0%B3%D0%BD%D0%BE%D1%81%D1%82%D0%B8%D0%BA%D0%B0" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: Dr. Gini B022 для BMW</span><span class="gv-d">Установка и работа с программой (YouTube)</span></span></a></li></ul>
`
},
{
 id: "ediabas-install",
 cat: "BMW",
 title: "EDIABAS: настройка EDIABAS.INI, obd.ini и Tool32 по шагам",
 intro: "Пошаговая настройка EDIABAS с картинками: где лежат файлы, какие строки EDIABAS.INI менять для K+DCAN, ENET и REMOTE, как прописать COM-порт в obd.ini, проверить связь через Tool32 и найти лог в TRACE.",
 level: "Для начинающих",
 time: "15–20 мин",
 progIds: [120, 179, 3],
 body: `
<h2>Что такое EDIABAS</h2>
<p><b>EDIABAS</b> — диагностическое ядро BMW: через него INPA, Tool32, NCS Expert, WinKFP и ISTA (через PSdZ/EdiabasLib) общаются с блоками автомобиля. Интерфейс задаётся в файле <code>EDIABAS.INI</code>, параметры кабеля — в <code>obd.ini</code>, а лог каждого сеанса пишется в папку <code>TRACE</code>. Отдельно EDIABAS можно поставить из комплекта D-PDU API / EDIABAS (программа 120), либо он уже установлен вместе с BMW Standard Tools.</p>
<h2>Что понадобится</h2>
<ul>
<li>Установленный EDIABAS в <code>C:\\EDIABAS</code> (из Standard Tools 2.12 или отдельного дистрибутива D-PDU API / EDIABAS).</li>
<li>Драйвер кабеля и известный номер COM-порта (см. инструкцию по Standard Tools / INPA, шаги 1–5).</li>
<li>Права администратора: файлы конфигурации лежат в <code>C:\\</code> и сохраняются только из-под администратора.</li>
</ul>
<div class="warn">Перед правкой сделайте копию <code>EDIABAS.INI</code> и <code>obd.ini</code> (например <code>EDIABAS.INI.bak</code>) — так можно быстро вернуть рабочую конфигурацию.</div>
<h2>Пошаговая настройка с картинками</h2>
<p>Шаги 1–6 — от структуры папок до проверки связи через Tool32 и разбора логов. Красной рамкой на схемах выделены строки и элементы, которые нужно изменить или нажать.</p>
<div class="gsteps">
<div class="gstep"><div class="gstep-h"><span class="gstep-n">1</span><b>Структура папки C:\\EDIABAS</b></div><figure class="gfig"><img src="img/guides/ediabas-01.svg" alt="Проводник: папка C:\\EDIABAS с папками Api, Bin, Ecu, Sim, Trace, Hardware, Doku" width="760" height="420"><figcaption>Настройки — в Bin, задачи блоков (*.prg) — в Ecu, логи — в Trace.</figcaption></figure><p>Проверьте состав папки <code>C:\\EDIABAS</code>: <code>Bin</code> — исполняемые файлы и конфигурация (<code>EDIABAS.INI</code>, <code>obd.ini</code>, <code>Tool32.exe</code>, <code>EDIABAS Konfigurator</code>); <code>Ecu</code> — задачи блоков <code>*.prg</code>; <code>Sim</code> — данные симуляции; <code>Trace</code> — логи обмена; <code>Hardware</code>, <code>Api</code>, <code>Doku</code> — вспомогательные файлы и документация. Если папки <code>Ecu</code> нет или она пуста — задачи не установлены (нужны SP-Daten / полный комплект Standard Tools).</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">2</span><b>Выберите интерфейс в EDIABAS.INI: Interface = STD:OBD</b></div><figure class="gfig"><img src="img/guides/ediabas-02.svg" alt="Блокнот: EDIABAS.INI, секция [Configuration], строка Interface = STD:OBD выделена" width="760" height="420"><figcaption>Для кабеля K+DCAN: Interface = STD:OBD, Simulation = 0.</figcaption></figure><p>Откройте Блокнотом от администратора <code>C:\\EDIABAS\\Bin\\EDIABAS.INI</code>. В секции <code>[Configuration]</code> оставьте активной только одну строку <code>Interface</code> — остальные закомментируйте символом <code>#</code> в начале строки. Для USB-кабеля K+DCAN это <code>Interface = STD:OBD</code>. <code>Simulation = 0</code> — работа с реальным авто (значение <code>1</code> включает офлайн-режим без машины). Пути <code>EcuPath</code>, <code>SimulationPath</code>, <code>TracePath</code> должны указывать на существующие папки <code>C:\\EDIABAS\\ECU</code>, <code>SIM</code>, <code>TRACE</code>. Сохраните файл.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">3</span><b>Пропишите COM-порт кабеля в obd.ini</b></div><figure class="gfig"><img src="img/guides/ediabas-04.svg" alt="Блокнот: obd.ini, секция [OBD], строка Port=Com3 выделена" width="760" height="420"><figcaption>Port=Com3 — ваш номер порта из Диспетчера устройств.</figcaption></figure><p>Откройте <code>C:\\EDIABAS\\Bin\\obd.ini</code>. В секции <code>[OBD]</code> в строке <code>Port=Com3</code> укажите номер COM-порта вашего кабеля (как в Диспетчере устройств — например COM3). Строки <code>Hardware=OBD</code> и <code>RETRY=ON</code> не меняйте. Секции <code>[UNIT_A]</code> и <code>[UNIT_B]</code> нужны только для второго интерфейса (обновление по MOST) — их можно не трогать. Сохраните файл.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">4</span><b>ENET и REMOTE: секции [TCP] и [XEthernet]</b></div><figure class="gfig"><img src="img/guides/ediabas-03.svg" alt="Блокнот: EDIABAS.INI, секции [TCP] и [XEthernet] с параметрами RemoteHost и портами" width="760" height="420"><figcaption>Для ENET-кабеля: Interface = ENET и RemoteHost = Autodetect в [XEthernet].</figcaption></figure><p>Если машина F/G-серии подключается по Ethernet (ENET) или через удалённый шлюз, нужна другая секция:</p>
<ul>
<li><b>ENET (кабель OBD–RJ45):</b> в <code>[Configuration]</code> поставьте <code>Interface = ENET</code>, а в секции <code>[XEthernet]</code> — <code>RemoteHost = Autodetect</code>, <code>HeaderFormat = 0</code>, <code>TesterAddress = F4,F5</code>, <code>ControlPort = 6811</code>, <code>DiagnosticPort = 6801</code>. В некоторых установках используется отдельный файл <code>EDIABAS(ENET).INI</code>.</li>
<li><b>REMOTE (удалённый ПК/головка):</b> в <code>[Configuration]</code> — <code>Interface = REMOTE</code>, в секции <code>[TCP]</code> — <code>RemoteHost</code> = IP-адрес удалённого компьютера (например <code>192.168.68.40</code>), <code>Port = 6801</code>.</li>
</ul>
<p>Для ноутбука, подключённого к авто обычным USB-кабелем K+DCAN, эти секции менять не нужно — достаточно шагов 2 и 3.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">5</span><b>Проверка связи через Tool32</b></div><figure class="gfig"><img src="img/guides/ediabas-05.svg" alt="Tool32: загружен SGBD CAS.prg, задача STATUS_LESEN, кнопка Job ausführen" width="760" height="420"><figcaption>Tool32 → Datei → SGBD laden → CAS.prg → STATUS_LESEN → Job ausführen → JOB_STATUS = OKAY.</figcaption></figure><p>Запустите <code>C:\\EDIABAS\\Bin\\Tool32.exe</code> от администратора. Меню <b>Datei → SGBD laden</b>, выберите файл блока из <code>C:\\EDIABAS\\Ecu</code> (например <code>CAS.prg</code>). В списке задач выберите <code>STATUS_LESEN</code> (или введите её имя) и нажмите <b>Job ausführen</b>. Если внизу появился результат и <code>JOB_STATUS = OKAY</code> — EDIABAS настроен верно и видит блок. Сообщение о неизвестном интерфейсе или таймауте значит, что <code>EDIABAS.INI</code> / <code>obd.ini</code> / COM-порт заданы неверно.</p></div>
<div class="gstep"><div class="gstep-h"><span class="gstep-n">6</span><b>Логи обмена: папка C:\\EDIABAS\\TRACE</b></div><figure class="gfig"><img src="img/guides/ediabas-06.svg" alt="Проводник: папка C:\\EDIABAS\\TRACE с файлами trace-27122026-142210.txt и ifh…log" width="760" height="420"><figcaption>Свежий trace-файл показывает, на каком шаге оборвалась связь.</figcaption></figure><p>После каждого сеанса INPA/Tool32 в <code>C:\\EDIABAS\\TRACE</code> появляется текстовый <code>trace-*.txt</code> с пошаговым обменом. Если связь не устанавливается, откройте самый свежий файл: там видно, открылся ли порт, ушёл ли запрос и пришёл ли ответ. Для подробного лога интерфейса временно поставьте в <code>EDIABAS.INI</code> <code>IfhTrace = 1</code> или <code>ApiTrace = 1</code> и повторите попытку.</p></div>
</div>
<h2>Таблица интерфейсов</h2>
<table>
<tr><th>Значение Interface</th><th>Для чего</th><th>Где задаются параметры</th></tr>
<tr><td><code>STD:OBD</code></td><td>USB-кабель K+DCAN (FTDI/CH340), также ICOM через COM</td><td><code>obd.ini</code>, секция <code>[OBD]</code></td></tr>
<tr><td><code>ENET</code></td><td>Ethernet-кабель OBD–RJ45 для F/G-серии</td><td>секция <code>[XEthernet]</code> (<code>RemoteHost = Autodetect</code>)</td></tr>
<tr><td><code>REMOTE</code></td><td>Работа через удалённый ПК или диагностическую головку по сети</td><td>секция <code>[TCP]</code> (IP и порт 6801)</td></tr>
<tr><td><code>EDIC</code></td><td>Кабель ADS/OBD (старые E-серии до 2000 г.)</td><td><code>edic.ini</code> и COM-порт</td></tr>
</table>
<h2>Типичные ошибки</h2>
<table>
<tr><th>Проблема</th><th>Причина и решение</th></tr>
<tr><td>INPA / Tool32: «API Error» или «interface not found»</td><td>В <code>EDIABAS.INI</code> активны несколько строк <code>Interface</code> или опечатка. Оставьте только одну нужную, остальные — с <code>#</code>.</td></tr>
<tr><td>Таймаут при попытке чтения блока</td><td>Неверный COM-порт в <code>obd.ini</code>, порт выше COM4, отсутствует драйвер FTDI или кабель не видит питание/зажигание.</td></tr>
<tr><td>Симуляция вместо реального авто</td><td><code>Simulation = 1</code> — поставьте <code>0</code>.</td></tr>
<tr><td>ENET-кабель: «NET_…» ошибки, нет связи</td><td><code>Interface = ENET</code> и в <code>[XEthernet]</code> <code>RemoteHost = Autodetect</code>; сетевой адаптер ПК должен получать IP автоматически (DHCP) от шлюза авто.</td></tr>
<tr><td>Нет результата при Job в Tool32</td><td>Нет файла задачи <code>*.prg</code> в <code>C:\\EDIABAS\\Ecu</code> (не залиты SP-Daten) или задача требует другого состояния авто (зажигание/двигатель).</td></tr>
<tr><td>Ошибки после правки INI</td><td>Вернитесь к резервной копии <code>EDIABAS.INI.bak</code> / <code>obd.ini.bak</code> и повторите шаги внимательно.</td></tr>
</table>
<div class="note"><b>Совет:</b> вместо ручной правки <code>EDIABAS.INI</code> можно воспользоваться утилитой <b>EDIABAS Konfigurator</b> из комплекта Standard Tools — она меняет те же параметры в понятном интерфейсе. Перед любыми изменениями сохраняйте резервные копии конфигурационных файлов.</div>
<div class="gphotos"><figure class="gfig"><img src="img/guides/gh/ediabas-interfaces.png" alt="ESeries Link: интерфейсы EDIABAS, ICOM Next"><figcaption><b>EDIABAS-интерфейсы</b> — ESeries Link: ICOM Next, напряжение АКБ и зажигание, переключатель EDIABAS.</figcaption></figure></div>
<h2>Видеоинструкции</h2>
<ul class="gvids"><li><a class="gv-search" href="https://www.youtube.com/results?search_query=EDIABAS%20%D0%BD%D0%B0%D1%81%D1%82%D1%80%D0%BE%D0%B9%D0%BA%D0%B0%20obd.ini%20INPA" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: настройка EDIABAS.INI и obd.ini</span><span class="gv-d">Интерфейс, COM-порт и EDIABAS.INI (YouTube)</span></span></a></li><li><a class="gv-search" href="https://www.youtube.com/results?search_query=INPA%20%D1%83%D1%81%D1%82%D0%B0%D0%BD%D0%BE%D0%B2%D0%BA%D0%B0%20EDIABAS%20K%2BDCAN" target="_blank" rel="noopener nofollow"><span class="gv-ico">&#8599;</span><span><span class="gv-t">Поиск видео: INPA и EDIABAS с K+DCAN</span><span class="gv-d">Установка и проверка связи с автомобилем (YouTube)</span></span></a></li></ul>
`
}
];
