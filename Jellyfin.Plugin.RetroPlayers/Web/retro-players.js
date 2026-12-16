(() => {
'use strict';
if (window.__visualitzadorJellyfin) return;
window.__visualitzadorJellyfin = true;
const IDIOMES = {"de":{"Ràdio de cotxe":"Autoradio","Reproductor de butxaca":"Taschenplayer","Casset":"Kassette","Platina blava":"Blaues Deck","Minicadena":"Minianlage","Platina negra":"Schwarzes Deck","Vinil":"Schallplatte","Disc compacte":"Compact Disc","Amplificador":"Verstärker","Altaveus":"Lautsprecher","Vàlvules":"Röhren","Paper":"Papier","Fluorescent":"Fluoreszenz","Llums LED":"LED-Leuchten","Tubs de neó":"Neonröhren","Discos que giren":"Flipdots","Blocs 3D":"3D-Blöcke","8 bits":"8-Bit","Ordinador":"Computer","Fòsfor":"Phosphor","LCD de barres":"LCD-Balken","Píxels LCD":"LCD-Pixel","Anys 50":"50er","Anys 60":"60er","Anys 70":"70er","Anys 80":"80er","Anys 90":"90er","Anys 2000":"2000er","Estudi":"Studio","Avui":"Heute","Estacions":"Bahnhöfe","Amples":"Breit","Normals":"Normal","Fines":"Schmal","Fusta":"Holz","Plat negre":"Schwarzer Teller","Vinil de color":"Farbiges Vinyl","Platejat":"Silber","Platejada":"Silber","Daurat":"Gold","Amb etiqueta":"Mit Label","Xampany":"Champagner","Negre":"Schwarz","Negra":"Schwarz","Noguera":"Nussbaum","Blanc":"Weiß","Alumini":"Aluminium","Cables":"Kabel","Tinta":"Tinte","Retallat":"Scherenschnitt","Nit":"Nacht","Ratlles":"Streifen","Crom":"Chrom","Geomètrica":"Geometrisch","Transparent":"Transparent","Bobines":"Spulen","Crema":"Creme","Maqueta":"Demo","Verd":"Grün","Blau":"Blau","Ambre":"Bernstein","Vermell":"Rot","Tinta electrònica":"E-Ink","Tinta amb trama de punts":"E-Ink mit Punktraster","Platejats":"Silber","Daurats":"Gold","Negres":"Schwarz","Grafit":"Graphit","Coure":"Kupfer","Baquelita":"Bakelit","Pla":"Neutral","Més greus":"Mehr Bass","Més aguts":"Mehr Höhen","Clàssica":"Klassik","Veu":"Stimme","Nivells":"Pegel","Blocs":"Blöcke","Lluna":"Mond","Disc":"Disc","Planeta":"Planet","ESTÈREO":"STEREO","ESTEREO":"STEREO","Estèreo":"Stereo","GREUS":"BASS","AGUTS":"HÖHEN","VOLUM":"LAUTST.","Greus":"Bass","Aguts":"Höhen","Balanç":"Balance","Volum":"Lautstärke","NIT":"NACHT","ZERO":"NULL","Zero":"Null","MUSICA":"MUSIK","EQUALITZADOR":"EQUALIZER","Equalitz.":"Equalizer","ESQ":"LI","DRE":"RE","E":"L","D":"R","E - D":"L - R","Esq.":"Links","Esquerre":"Links","Dret":"Rechts","Pic":"Spitze","BLOCS":"BLÖCKE","So digital":"Digitalton","Cara A":"Seite A","TIPUS I · POSICIÓ NORMAL":"TYP I · NORMAL","RED. SOROLL":"RAUSCHF.","SÍ":"JA","NO":"NEIN","PLATINA ESTÈREO":"STEREO-DECK","dos motors · dos capçals":"zwei Motoren · zwei Köpfe","TRES CAPÇALS":"DREI TONKÖPFE","doble cabrestant · bucle tancat":"Doppelcapstan · geschlossen","REPRODUCCIÓ":"WIEDERGABE","PAUSA":"PAUSE","ENGEGADA":"NETZ","AURICULARS":"KOPFHÖRER","COMPTADOR":"ZÄHLER","Engegat":"Netz","Cascos":"Kopfhörer","SORTIDA":"AUSGANG","CONNEXIONS":"STECKFELD","ENTRADES I SORTIDES":"EIN- UND AUSGÄNGE","REPRODUCTOR":"PLAYER","ANALITZADOR":"ANALYZER","31 BANDES":"31 BÄNDER","NIVELLS":"PEGEL","TO I VOLUM":"KLANG UND LAUTSTÄRKE","Ara sona":"Läuft gerade","En pausa":"Pausiert","Cançó de demostració":"Demo-Titel","Posa música per començar":"Starte etwas Musik","Música":"Musik","Visualitzador d'àudio":"Audio-Visualisierung","Controls":"Steuerung","Tanca":"Schließen","Anterior":"Zurück","Pausa":"Pause","Reprodueix":"Wiedergabe","Següent":"Weiter","Galeria":"Galerie","Galeria d'estils":"Stilgalerie","Tria una pantalla":"Anzeige wählen","Estil anterior":"Vorheriger Stil","Estil següent":"Nächster Stil","So":"Klang","Color":"Farbe","So de la demo":"Demo-Ton","Entrada d'àudio":"Audioeingang","Entrada":"Eingang","Dispositiu d'entrada":"Eingabegerät","Sensibilitat":"Empfindlichkeit","Pantalla completa":"Vollbild","Ajustos de so":"Klangeinstellungen","Fet":"Fertig","10 bandes":"10 Bänder","Tot a zero":"Alles zurücksetzen","Iguala els fragments fluixos i els forts":"Gleicht leise und laute Stellen an","Mode nit":"Nachtmodus","Canvia el disseny":"Design wechseln","Barres: ":"Balken: ","Disseny: ":"Design: ","Color original de l'estil":"Originalfarbe des Stils","Tria un color":"Farbe wählen","Activat":"Ein","Desactivat":"Aus","No s'ha pogut engegar el so en aquest dispositiu.":"Der Ton konnte auf diesem Gerät nicht gestartet werden.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"Der Audioeingang wurde getrennt. Zurück zur Demo.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"Der Browser erlaubt den Audioeingang nur über https oder localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"Audioeingang nicht erlaubt. Aktiviere das Mikrofon in den Seitenberechtigungen und versuche es erneut.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"Kein Mikrofon oder Line-Eingang gefunden. Schließe eins an und versuche es erneut.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Eine andere App verwendet den Audioeingang. Schließe sie und versuche es erneut.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"Der Audioeingang konnte nicht geöffnet werden. Prüfe die Verbindung und versuche es erneut.","Aquest navegador no permet la pantalla completa.":"Dieser Browser unterstützt kein Vollbild.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"Die Demo konnte nicht erstellt werden. Probiere den Audioeingang.","Àlbum. Prem per veure'n el darrere":"Album. Drücken, um die Rückseite zu sehen","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Album ziehen, um es zu drehen. Tippen: andere Seite","Finestra":"Fenster","Taula de mescles":"Mischpult","Columnes de llum":"Lichtsäulen","Corba":"Kurve","Poms":"Drehknöpfe","Arrossega'l. Dos tocs: a zero":"Ziehen. Doppeltippen: zurücksetzen","Acabat dels poms":"Knopf-Oberfläche","Els de l'aparell":"Wie das Gerät","El de l'aparell":"Wie das Gerät","Canvia el disseny de l'equalitzador":"Equalizer-Design wechseln","Cançons":"Titel","Lletra":"Songtext","Buscant la lletra…":"Songtext wird gesucht…","No s'ha pogut demanar la lletra a Jellyfin.":"Der Songtext konnte nicht bei Jellyfin angefragt werden.","Aquesta cançó no té lletra.":"Dieser Titel hat keinen Songtext.","No s'ha pogut carregar la lletra.":"Der Songtext konnte nicht geladen werden.","Pantalla retro":"Retro-Anzeige","Pantalla retro o caràtula":"Retro-Anzeige oder Cover","Equalitzador":"Equalizer","Personal":"Eigene","Apagat":"Aus","Amaga la caràtula":"Cover ausblenden","Mostra la caràtula":"Cover einblenden","Radiocasset portàtil":"Ghettoblaster","Magnetòfon de bobines":"Tonbandgerät","Receptor":"Receiver","Etapa de potència":"Endstufe","Sintonia":"Abstimmung","Daurada":"Gold"},"en":{"Ràdio de cotxe":"Car stereo","Reproductor de butxaca":"Pocket player","Casset":"Cassette","Platina blava":"Blue display deck","Minicadena":"Mini system","Platina negra":"Black deck","Vinil":"Vinyl","Disc compacte":"Compact disc","Amplificador":"Amplifier","Altaveus":"Speakers","Vàlvules":"Tubes","Paper":"Paper","Fluorescent":"Fluorescent","Llums LED":"LED lights","Tubs de neó":"Neon tubes","Discos que giren":"Flip discs","Blocs 3D":"3D blocks","8 bits":"8-bit","Ordinador":"Computer","Fòsfor":"Phosphor","LCD de barres":"LCD bars","Píxels LCD":"LCD pixels","Anys 50":"1950s","Anys 60":"1960s","Anys 70":"1970s","Anys 80":"1980s","Anys 90":"1990s","Anys 2000":"2000s","Estudi":"Studio","Avui":"Today","Estacions":"Stations","Amples":"Wide","Normals":"Normal","Fines":"Thin","Fusta":"Wood","Plat negre":"Black platter","Vinil de color":"Colored vinyl","Platejat":"Silver","Platejada":"Silver","Daurat":"Gold","Amb etiqueta":"With label","Xampany":"Champagne","Negre":"Black","Negra":"Black","Noguera":"Walnut","Blanc":"White","Alumini":"Aluminum","Cables":"Cables","Tinta":"Ink","Retallat":"Paper cut","Nit":"Night","Ratlles":"Stripes","Crom":"Chrome","Geomètrica":"Geometric","Transparent":"Clear","Bobines":"Reels","Crema":"Cream","Maqueta":"Demo tape","Verd":"Green","Blau":"Blue","Ambre":"Amber","Vermell":"Red","Tinta electrònica":"E-ink","Tinta amb trama de punts":"E-ink with halftone dots","Platejats":"Silver","Daurats":"Gold","Negres":"Black","Grafit":"Graphite","Coure":"Copper","Baquelita":"Bakelite","Pla":"Flat","Més greus":"More bass","Més aguts":"More treble","Clàssica":"Classical","Veu":"Vocal","Nivells":"Levels","Blocs":"Blocks","Lluna":"Moon","Disc":"Disc","Planeta":"Planet","ESTÈREO":"STEREO","ESTEREO":"STEREO","Estèreo":"Stereo","GREUS":"BASS","AGUTS":"TREBLE","VOLUM":"VOLUME","Greus":"Bass","Aguts":"Treble","Balanç":"Balance","Volum":"Volume","NIT":"NIGHT","ZERO":"RESET","Zero":"Reset","MUSICA":"MUSIC","EQUALITZADOR":"EQUALIZER","Equalitz.":"Equalizer","ESQ":"LFT","DRE":"RGT","E":"L","D":"R","E - D":"L - R","Esq.":"Left","Esquerre":"Left","Dret":"Right","Pic":"Peak","BLOCS":"LINES","So digital":"Digital audio","Cara A":"Side A","TIPUS I · POSICIÓ NORMAL":"TYPE I · NORMAL POSITION","RED. SOROLL":"NOISE RED.","SÍ":"YES","NO":"NO","PLATINA ESTÈREO":"STEREO DECK","dos motors · dos capçals":"two motors · two heads","TRES CAPÇALS":"THREE HEADS","doble cabrestant · bucle tancat":"dual capstan · closed loop","REPRODUCCIÓ":"PLAY","PAUSA":"PAUSE","ENGEGADA":"POWER","AURICULARS":"PHONES","COMPTADOR":"COUNTER","Engegat":"Power","Cascos":"Phones","SORTIDA":"OUTPUT","CONNEXIONS":"PATCH BAY","ENTRADES I SORTIDES":"INPUTS AND OUTPUTS","REPRODUCTOR":"PLAYER","ANALITZADOR":"ANALYZER","31 BANDES":"31 BANDS","NIVELLS":"LEVELS","TO I VOLUM":"TONE AND VOLUME","Ara sona":"Now playing","En pausa":"Paused","Cançó de demostració":"Demo song","Posa música per començar":"Play some music to start","Música":"Music","Visualitzador d'àudio":"Audio visualizer","Controls":"Controls","Tanca":"Close","Anterior":"Previous","Pausa":"Pause","Reprodueix":"Play","Següent":"Next","Galeria":"Gallery","Galeria d'estils":"Style gallery","Tria una pantalla":"Choose a display","Estil anterior":"Previous style","Estil següent":"Next style","So":"Sound","Color":"Color","So de la demo":"Demo sound","Entrada d'àudio":"Audio input","Entrada":"Input","Dispositiu d'entrada":"Input device","Sensibilitat":"Sensitivity","Pantalla completa":"Full screen","Ajustos de so":"Sound settings","Fet":"Done","10 bandes":"10 bands","Tot a zero":"Reset all","Iguala els fragments fluixos i els forts":"Evens out quiet and loud parts","Mode nit":"Night mode","Canvia el disseny":"Change the design","Barres: ":"Bars: ","Disseny: ":"Design: ","Color original de l'estil":"Original style color","Tria un color":"Choose a color","Activat":"On","Desactivat":"Off","No s'ha pogut engegar el so en aquest dispositiu.":"Couldn't start audio on this device.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"The audio input was disconnected. Back to the demo.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"The browser only allows audio input when the page is opened over https or from localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"Audio input isn't allowed. Turn on the microphone in this page's permissions and try again.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"No microphone or line input found. Connect one and try again.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Another app is using the audio input. Close it and try again.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"Couldn't open the audio input. Check that it's connected and try again.","Aquest navegador no permet la pantalla completa.":"This browser doesn't support full screen.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"Couldn't create the demo. Try the audio input.","Àlbum. Prem per veure'n el darrere":"Album. Press to see the back","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Drag the album to turn it. Tap for the other side","Finestra":"Window","Taula de mescles":"Mixing desk","Columnes de llum":"Light columns","Corba":"Curve","Poms":"Knobs","Arrossega'l. Dos tocs: a zero":"Drag it. Double tap: reset","Acabat dels poms":"Knob finish","Els de l'aparell":"Match the device","El de l'aparell":"Match the device","Canvia el disseny de l'equalitzador":"Change the equalizer design","Cançons":"Songs","Lletra":"Lyrics","Buscant la lletra…":"Looking for lyrics…","No s'ha pogut demanar la lletra a Jellyfin.":"Couldn't ask Jellyfin for the lyrics.","Aquesta cançó no té lletra.":"This song has no lyrics.","No s'ha pogut carregar la lletra.":"Couldn't load the lyrics.","Pantalla retro":"Retro display","Pantalla retro o caràtula":"Retro display or cover","Equalitzador":"Equalizer","Personal":"Custom","Apagat":"Off","Amaga la caràtula":"Hide the cover","Mostra la caràtula":"Show the cover","Radiocasset portàtil":"Boombox","Magnetòfon de bobines":"Reel-to-reel","Receptor":"Receiver","Etapa de potència":"Power amp","Sintonia":"Tuning","Daurada":"Gold"},"es":{"Ràdio de cotxe":"Radio de coche","Reproductor de butxaca":"Reproductor de bolsillo","Casset":"Casete","Platina blava":"Pletina azul","Minicadena":"Minicadena","Platina negra":"Pletina negra","Vinil":"Vinilo","Disc compacte":"Disco compacto","Amplificador":"Amplificador","Altaveus":"Altavoces","Vàlvules":"Válvulas","Paper":"Papel","Fluorescent":"Fluorescente","Llums LED":"Luces LED","Tubs de neó":"Tubos de neón","Discos que giren":"Discos giratorios","Blocs 3D":"Bloques 3D","8 bits":"8 bits","Ordinador":"Ordenador","Fòsfor":"Fósforo","LCD de barres":"LCD de barras","Píxels LCD":"Píxeles LCD","Anys 50":"Años 50","Anys 60":"Años 60","Anys 70":"Años 70","Anys 80":"Años 80","Anys 90":"Años 90","Anys 2000":"Años 2000","Estudi":"Estudio","Avui":"Hoy","Estacions":"Estaciones","Amples":"Anchas","Normals":"Normales","Fines":"Finas","Fusta":"Madera","Plat negre":"Plato negro","Vinil de color":"Vinilo de color","Platejat":"Plateado","Platejada":"Plateada","Daurat":"Dorado","Amb etiqueta":"Con etiqueta","Xampany":"Champán","Negre":"Negro","Negra":"Negra","Noguera":"Nogal","Blanc":"Blanco","Alumini":"Aluminio","Cables":"Cables","Tinta":"Tinta","Retallat":"Recortado","Nit":"Noche","Ratlles":"Rayas","Crom":"Cromo","Geomètrica":"Geométrica","Transparent":"Transparente","Bobines":"Bobinas","Crema":"Crema","Maqueta":"Maqueta","Verd":"Verde","Blau":"Azul","Ambre":"Ámbar","Vermell":"Rojo","Tinta electrònica":"Tinta electrónica","Tinta amb trama de punts":"Tinta con trama de puntos","Platejats":"Plateados","Daurats":"Dorados","Negres":"Negros","Grafit":"Grafito","Coure":"Cobre","Baquelita":"Baquelita","Pla":"Plano","Més greus":"Más graves","Més aguts":"Más agudos","Clàssica":"Clásica","Veu":"Voz","Nivells":"Niveles","Blocs":"Bloques","Lluna":"Luna","Disc":"Disco","Planeta":"Planeta","ESTÈREO":"ESTÉREO","ESTEREO":"ESTEREO","Estèreo":"Estéreo","GREUS":"GRAVES","AGUTS":"AGUDOS","VOLUM":"VOLUMEN","Greus":"Graves","Aguts":"Agudos","Balanç":"Balance","Volum":"Volumen","NIT":"NOCHE","ZERO":"CERO","Zero":"Cero","MUSICA":"MUSICA","EQUALITZADOR":"ECUALIZADOR","Equalitz.":"Ecualiz.","ESQ":"IZQ","DRE":"DER","E":"I","D":"D","E - D":"I - D","Esq.":"Izq.","Esquerre":"Izquierdo","Dret":"Derecho","Pic":"Pico","BLOCS":"BLOQUES","So digital":"Sonido digital","Cara A":"Cara A","TIPUS I · POSICIÓ NORMAL":"TIPO I · POSICIÓN NORMAL","RED. SOROLL":"RED. RUIDO","SÍ":"SÍ","NO":"NO","PLATINA ESTÈREO":"PLETINA ESTÉREO","dos motors · dos capçals":"dos motores · dos cabezales","TRES CAPÇALS":"TRES CABEZALES","doble cabrestant · bucle tancat":"doble cabrestante · bucle cerrado","REPRODUCCIÓ":"REPRODUCIR","PAUSA":"PAUSA","ENGEGADA":"ENCENDIDO","AURICULARS":"AURICULARES","COMPTADOR":"CONTADOR","Engegat":"Encendido","Cascos":"Cascos","SORTIDA":"SALIDA","CONNEXIONS":"CONEXIONES","ENTRADES I SORTIDES":"ENTRADAS Y SALIDAS","REPRODUCTOR":"REPRODUCTOR","ANALITZADOR":"ANALIZADOR","31 BANDES":"31 BANDAS","NIVELLS":"NIVELES","TO I VOLUM":"TONO Y VOLUMEN","Ara sona":"Suena ahora","En pausa":"En pausa","Cançó de demostració":"Canción de demostración","Posa música per començar":"Pon música para empezar","Música":"Música","Visualitzador d'àudio":"Visualizador de audio","Controls":"Controles","Tanca":"Cerrar","Anterior":"Anterior","Pausa":"Pausa","Reprodueix":"Reproducir","Següent":"Siguiente","Galeria":"Galería","Galeria d'estils":"Galería de estilos","Tria una pantalla":"Elige una pantalla","Estil anterior":"Estilo anterior","Estil següent":"Estilo siguiente","So":"Sonido","Color":"Color","So de la demo":"Sonido de la demo","Entrada d'àudio":"Entrada de audio","Entrada":"Entrada","Dispositiu d'entrada":"Dispositivo de entrada","Sensibilitat":"Sensibilidad","Pantalla completa":"Pantalla completa","Ajustos de so":"Ajustes de sonido","Fet":"Hecho","10 bandes":"10 bandas","Tot a zero":"Todo a cero","Iguala els fragments fluixos i els forts":"Iguala las partes suaves y las fuertes","Mode nit":"Modo noche","Canvia el disseny":"Cambiar el diseño","Barres: ":"Barras: ","Disseny: ":"Diseño: ","Color original de l'estil":"Color original del estilo","Tria un color":"Elige un color","Activat":"Activado","Desactivat":"Desactivado","No s'ha pogut engegar el so en aquest dispositiu.":"No se ha podido iniciar el sonido en este dispositivo.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"Se ha desconectado la entrada de audio. Vuelve la demostración.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"El navegador solo permite la entrada de audio si la página se abre con https o desde localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"No hay permiso para la entrada de audio. Activa el micrófono en los permisos de esta página y vuelve a probar.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"No se ha encontrado ningún micrófono ni línea de entrada. Conecta uno y vuelve a probar.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Otra aplicación está usando la entrada de audio. Ciérrala y vuelve a probar.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"No se ha podido abrir la entrada de audio. Comprueba que esté conectada y vuelve a probar.","Aquest navegador no permet la pantalla completa.":"Este navegador no permite la pantalla completa.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"No se ha podido crear la demostración. Prueba la entrada de audio.","Àlbum. Prem per veure'n el darrere":"Álbum. Pulsa para ver el reverso","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Arrastra el álbum para girarlo. Un toque: la otra cara","Finestra":"Ventana","Taula de mescles":"Mesa de mezclas","Columnes de llum":"Columnas de luz","Corba":"Curva","Poms":"Mandos","Arrossega'l. Dos tocs: a zero":"Arrástralo. Dos toques: a cero","Acabat dels poms":"Acabado de los mandos","Els de l'aparell":"Los del aparato","El de l'aparell":"El del aparato","Canvia el disseny de l'equalitzador":"Cambiar el diseño del ecualizador","Cançons":"Canciones","Lletra":"Letra","Buscant la lletra…":"Buscando la letra…","No s'ha pogut demanar la lletra a Jellyfin.":"No se ha podido pedir la letra a Jellyfin.","Aquesta cançó no té lletra.":"Esta canción no tiene letra.","No s'ha pogut carregar la lletra.":"No se ha podido cargar la letra.","Pantalla retro":"Pantalla retro","Pantalla retro o caràtula":"Pantalla retro o carátula","Equalitzador":"Ecualizador","Personal":"Personal","Apagat":"Apagado","Amaga la caràtula":"Ocultar la carátula","Mostra la caràtula":"Mostrar la carátula","Radiocasset portàtil":"Radiocasete portátil","Magnetòfon de bobines":"Magnetófono de bobinas","Receptor":"Receptor","Etapa de potència":"Etapa de potencia","Sintonia":"Sintonía","Daurada":"Dorada"},"fr":{"Ràdio de cotxe":"Autoradio","Reproductor de butxaca":"Baladeur","Casset":"Cassette","Platina blava":"Platine bleue","Minicadena":"Minichaîne","Platina negra":"Platine noire","Vinil":"Vinyle","Disc compacte":"Disque compact","Amplificador":"Amplificateur","Altaveus":"Enceintes","Vàlvules":"Lampes","Paper":"Papier","Fluorescent":"Fluorescent","Llums LED":"Voyants LED","Tubs de neó":"Tubes néon","Discos que giren":"Disques pivotants","Blocs 3D":"Blocs 3D","8 bits":"8 bits","Ordinador":"Ordinateur","Fòsfor":"Phosphore","LCD de barres":"LCD à barres","Píxels LCD":"Pixels LCD","Anys 50":"Années 50","Anys 60":"Années 60","Anys 70":"Années 70","Anys 80":"Années 80","Anys 90":"Années 90","Anys 2000":"Années 2000","Estudi":"Studio","Avui":"Aujourd'hui","Estacions":"Gares","Amples":"Larges","Normals":"Normales","Fines":"Fines","Fusta":"Bois","Plat negre":"Plateau noir","Vinil de color":"Vinyle coloré","Platejat":"Argenté","Platejada":"Argentée","Daurat":"Doré","Amb etiqueta":"Avec étiquette","Xampany":"Champagne","Negre":"Noir","Negra":"Noire","Noguera":"Noyer","Blanc":"Blanc","Alumini":"Aluminium","Cables":"Câbles","Tinta":"Encre","Retallat":"Papier découpé","Nit":"Nuit","Ratlles":"Rayures","Crom":"Chrome","Geomètrica":"Géométrique","Transparent":"Transparente","Bobines":"Bobines","Crema":"Crème","Maqueta":"Maquette","Verd":"Vert","Blau":"Bleu","Ambre":"Ambre","Vermell":"Rouge","Tinta electrònica":"Encre électronique","Tinta amb trama de punts":"Encre tramée à points","Platejats":"Argentés","Daurats":"Dorés","Negres":"Noirs","Grafit":"Graphite","Coure":"Cuivre","Baquelita":"Bakélite","Pla":"Plat","Més greus":"Plus de graves","Més aguts":"Plus d'aigus","Clàssica":"Classique","Veu":"Voix","Nivells":"Niveaux","Blocs":"Blocs","Lluna":"Lune","Disc":"Disque","Planeta":"Planète","ESTÈREO":"STÉRÉO","ESTEREO":"STEREO","Estèreo":"Stéréo","GREUS":"GRAVES","AGUTS":"AIGUS","VOLUM":"VOLUME","Greus":"Graves","Aguts":"Aigus","Balanç":"Balance","Volum":"Volume","NIT":"NUIT","ZERO":"ZÉRO","Zero":"Zéro","MUSICA":"MUSIQUE","EQUALITZADOR":"EGALISEUR","Equalitz.":"Égaliseur","ESQ":"GAU","DRE":"DRO","E":"G","D":"D","E - D":"G - D","Esq.":"Gauche","Esquerre":"Gauche","Dret":"Droite","Pic":"Crête","BLOCS":"BLOCS","So digital":"Son numérique","Cara A":"Face A","TIPUS I · POSICIÓ NORMAL":"TYPE I · POSITION NORMALE","RED. SOROLL":"RÉD. BRUIT","SÍ":"OUI","NO":"NON","PLATINA ESTÈREO":"PLATINE STÉRÉO","dos motors · dos capçals":"deux moteurs · deux têtes","TRES CAPÇALS":"TROIS TÊTES","doble cabrestant · bucle tancat":"double cabestan · boucle fermée","REPRODUCCIÓ":"LECTURE","PAUSA":"PAUSE","ENGEGADA":"MARCHE","AURICULARS":"CASQUE","COMPTADOR":"COMPTEUR","Engegat":"Marche","Cascos":"Casque","SORTIDA":"SORTIE","CONNEXIONS":"CONNEXIONS","ENTRADES I SORTIDES":"ENTRÉES ET SORTIES","REPRODUCTOR":"LECTEUR","ANALITZADOR":"ANALYSEUR","31 BANDES":"31 BANDES","NIVELLS":"NIVEAUX","TO I VOLUM":"TONALITÉ ET VOLUME","Ara sona":"En cours","En pausa":"En pause","Cançó de demostració":"Morceau de démonstration","Posa música per començar":"Lancez de la musique","Música":"Musique","Visualitzador d'àudio":"Visualiseur audio","Controls":"Commandes","Tanca":"Fermer","Anterior":"Précédent","Pausa":"Pause","Reprodueix":"Lecture","Següent":"Suivant","Galeria":"Galerie","Galeria d'estils":"Galerie de styles","Tria una pantalla":"Choisissez un écran","Estil anterior":"Style précédent","Estil següent":"Style suivant","So":"Son","Color":"Couleur","So de la demo":"Son de la démo","Entrada d'àudio":"Entrée audio","Entrada":"Entrée","Dispositiu d'entrada":"Périphérique d'entrée","Sensibilitat":"Sensibilité","Pantalla completa":"Plein écran","Ajustos de so":"Réglages du son","Fet":"Terminé","10 bandes":"10 bandes","Tot a zero":"Tout remettre à zéro","Iguala els fragments fluixos i els forts":"Équilibre les passages faibles et forts","Mode nit":"Mode nuit","Canvia el disseny":"Changer le modèle","Barres: ":"Barres : ","Disseny: ":"Modèle : ","Color original de l'estil":"Couleur d'origine du style","Tria un color":"Choisir une couleur","Activat":"Activé","Desactivat":"Désactivé","No s'ha pogut engegar el so en aquest dispositiu.":"Impossible de démarrer le son sur cet appareil.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"L'entrée audio a été déconnectée. Retour à la démo.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"Le navigateur n'autorise l'entrée audio que si la page est ouverte en https ou depuis localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"L'entrée audio n'est pas autorisée. Activez le micro dans les autorisations de la page et réessayez.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"Aucun micro ni entrée ligne trouvé. Branchez-en un et réessayez.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Une autre application utilise l'entrée audio. Fermez-la et réessayez.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"Impossible d'ouvrir l'entrée audio. Vérifiez qu'elle est branchée et réessayez.","Aquest navegador no permet la pantalla completa.":"Ce navigateur ne permet pas le plein écran.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"Impossible de créer la démo. Essayez l'entrée audio.","Àlbum. Prem per veure'n el darrere":"Album. Appuyez pour voir le verso","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Faites glisser l'album pour le tourner. Un appui : l'autre face","Finestra":"Fenêtre","Taula de mescles":"Table de mixage","Columnes de llum":"Colonnes lumineuses","Corba":"Courbe","Poms":"Boutons","Arrossega'l. Dos tocs: a zero":"Faites-le glisser. Deux appuis : zéro","Acabat dels poms":"Finition des boutons","Els de l'aparell":"Ceux de l'appareil","El de l'aparell":"Celui de l'appareil","Canvia el disseny de l'equalitzador":"Changer le modèle de l'égaliseur","Cançons":"Morceaux","Lletra":"Paroles","Buscant la lletra…":"Recherche des paroles…","No s'ha pogut demanar la lletra a Jellyfin.":"Impossible de demander les paroles à Jellyfin.","Aquesta cançó no té lletra.":"Ce morceau n'a pas de paroles.","No s'ha pogut carregar la lletra.":"Impossible de charger les paroles.","Pantalla retro":"Écran rétro","Pantalla retro o caràtula":"Écran rétro ou pochette","Equalitzador":"Égaliseur","Personal":"Personnalisé","Apagat":"Désactivé","Amaga la caràtula":"Masquer la pochette","Mostra la caràtula":"Afficher la pochette","Radiocasset portàtil":"Radiocassette portable","Magnetòfon de bobines":"Magnétophone à bandes","Receptor":"Ampli-tuner","Etapa de potència":"Ampli de puissance","Sintonia":"Accord","Daurada":"Dorée"},"it":{"Ràdio de cotxe":"Autoradio","Reproductor de butxaca":"Lettore tascabile","Casset":"Cassetta","Platina blava":"Piastra blu","Minicadena":"Minicompatto","Platina negra":"Piastra nera","Vinil":"Vinile","Disc compacte":"Compact disc","Amplificador":"Amplificatore","Altaveus":"Altoparlanti","Vàlvules":"Valvole","Paper":"Carta","Fluorescent":"Fluorescente","Llums LED":"Luci LED","Tubs de neó":"Tubi al neon","Discos que giren":"Dischi rotanti","Blocs 3D":"Blocchi 3D","8 bits":"8 bit","Ordinador":"Computer","Fòsfor":"Fosforo","LCD de barres":"LCD a barre","Píxels LCD":"Pixel LCD","Anys 50":"Anni 50","Anys 60":"Anni 60","Anys 70":"Anni 70","Anys 80":"Anni 80","Anys 90":"Anni 90","Anys 2000":"Anni 2000","Estudi":"Studio","Avui":"Oggi","Estacions":"Stazioni","Amples":"Larghe","Normals":"Normali","Fines":"Sottili","Fusta":"Legno","Plat negre":"Piatto nero","Vinil de color":"Vinile colorato","Platejat":"Argento","Platejada":"Argento","Daurat":"Oro","Amb etiqueta":"Con etichetta","Xampany":"Champagne","Negre":"Nero","Negra":"Nera","Noguera":"Noce","Blanc":"Bianco","Alumini":"Alluminio","Cables":"Cavi","Tinta":"Inchiostro","Retallat":"Ritagliato","Nit":"Notte","Ratlles":"Righe","Crom":"Cromo","Geomètrica":"Geometrica","Transparent":"Trasparente","Bobines":"Bobine","Crema":"Crema","Maqueta":"Demo","Verd":"Verde","Blau":"Blu","Ambre":"Ambra","Vermell":"Rosso","Tinta electrònica":"Inchiostro elettronico","Tinta amb trama de punts":"Inchiostro con retino a punti","Platejats":"Argento","Daurats":"Oro","Negres":"Neri","Grafit":"Grafite","Coure":"Rame","Baquelita":"Bachelite","Pla":"Piatto","Més greus":"Più bassi","Més aguts":"Più alti","Clàssica":"Classica","Veu":"Voce","Nivells":"Livelli","Blocs":"Blocchi","Lluna":"Luna","Disc":"Disco","Planeta":"Pianeta","ESTÈREO":"STEREO","ESTEREO":"STEREO","Estèreo":"Stereo","GREUS":"BASSI","AGUTS":"ALTI","VOLUM":"VOLUME","Greus":"Bassi","Aguts":"Alti","Balanç":"Bilanc.","Volum":"Volume","NIT":"NOTTE","ZERO":"ZERO","Zero":"Zero","MUSICA":"MUSICA","EQUALITZADOR":"EQUALIZZATORE","Equalitz.":"Equalizz.","ESQ":"SX","DRE":"DX","E":"S","D":"D","E - D":"S - D","Esq.":"Sin.","Esquerre":"Sinistro","Dret":"Destro","Pic":"Picco","BLOCS":"BLOCCHI","So digital":"Audio digitale","Cara A":"Lato A","TIPUS I · POSICIÓ NORMAL":"TIPO I · POSIZIONE NORMALE","RED. SOROLL":"RID. RUMORE","SÍ":"SÌ","NO":"NO","PLATINA ESTÈREO":"PIASTRA STEREO","dos motors · dos capçals":"due motori · due testine","TRES CAPÇALS":"TRE TESTINE","doble cabrestant · bucle tancat":"doppio capstan · anello chiuso","REPRODUCCIÓ":"RIPRODUZIONE","PAUSA":"PAUSA","ENGEGADA":"ACCESO","AURICULARS":"CUFFIE","COMPTADOR":"CONTATORE","Engegat":"Acceso","Cascos":"Cuffie","SORTIDA":"USCITA","CONNEXIONS":"CONNESSIONI","ENTRADES I SORTIDES":"INGRESSI E USCITE","REPRODUCTOR":"LETTORE","ANALITZADOR":"ANALIZZATORE","31 BANDES":"31 BANDE","NIVELLS":"LIVELLI","TO I VOLUM":"TONO E VOLUME","Ara sona":"In riproduzione","En pausa":"In pausa","Cançó de demostració":"Brano dimostrativo","Posa música per començar":"Avvia la musica per iniziare","Música":"Musica","Visualitzador d'àudio":"Visualizzatore audio","Controls":"Controlli","Tanca":"Chiudi","Anterior":"Precedente","Pausa":"Pausa","Reprodueix":"Riproduci","Següent":"Successivo","Galeria":"Galleria","Galeria d'estils":"Galleria degli stili","Tria una pantalla":"Scegli uno schermo","Estil anterior":"Stile precedente","Estil següent":"Stile successivo","So":"Suono","Color":"Colore","So de la demo":"Audio demo","Entrada d'àudio":"Ingresso audio","Entrada":"Ingresso","Dispositiu d'entrada":"Dispositivo di ingresso","Sensibilitat":"Sensibilità","Pantalla completa":"Schermo intero","Ajustos de so":"Impostazioni audio","Fet":"Fine","10 bandes":"10 bande","Tot a zero":"Azzera tutto","Iguala els fragments fluixos i els forts":"Livella le parti deboli e forti","Mode nit":"Modalità notte","Canvia el disseny":"Cambia il design","Barres: ":"Barre: ","Disseny: ":"Design: ","Color original de l'estil":"Colore originale dello stile","Tria un color":"Scegli un colore","Activat":"Attivo","Desactivat":"Disattivo","No s'ha pogut engegar el so en aquest dispositiu.":"Impossibile avviare l'audio su questo dispositivo.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"L'ingresso audio è stato scollegato. Torna la demo.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"Il browser consente l'ingresso audio solo se la pagina è aperta con https o da localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"L'ingresso audio non è autorizzato. Attiva il microfono nei permessi della pagina e riprova.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"Nessun microfono o ingresso di linea trovato. Collegane uno e riprova.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Un'altra app sta usando l'ingresso audio. Chiudila e riprova.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"Impossibile aprire l'ingresso audio. Verifica che sia collegato e riprova.","Aquest navegador no permet la pantalla completa.":"Questo browser non supporta lo schermo intero.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"Impossibile creare la demo. Prova l'ingresso audio.","Àlbum. Prem per veure'n el darrere":"Album. Premi per vedere il retro","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Trascina l'album per girarlo. Un tocco: l'altro lato","Finestra":"Finestra","Taula de mescles":"Mixer","Columnes de llum":"Colonne di luce","Corba":"Curva","Poms":"Manopole","Arrossega'l. Dos tocs: a zero":"Trascinalo. Due tocchi: azzera","Acabat dels poms":"Finitura delle manopole","Els de l'aparell":"Quelle dell'apparecchio","El de l'aparell":"Quello dell'apparecchio","Canvia el disseny de l'equalitzador":"Cambia il design dell'equalizzatore","Cançons":"Brani","Lletra":"Testo","Buscant la lletra…":"Ricerca del testo…","No s'ha pogut demanar la lletra a Jellyfin.":"Impossibile chiedere il testo a Jellyfin.","Aquesta cançó no té lletra.":"Questo brano non ha testo.","No s'ha pogut carregar la lletra.":"Impossibile caricare il testo.","Pantalla retro":"Schermo rétro","Pantalla retro o caràtula":"Schermo rétro o copertina","Equalitzador":"Equalizzatore","Personal":"Personale","Apagat":"Spento","Amaga la caràtula":"Nascondi la copertina","Mostra la caràtula":"Mostra la copertina","Radiocasset portàtil":"Radioregistratore","Magnetòfon de bobines":"Registratore a bobine","Receptor":"Sintoamplificatore","Etapa de potència":"Finale di potenza","Sintonia":"Sintonia","Daurada":"Dorata"},"pt":{"Ràdio de cotxe":"Rádio de carro","Reproductor de butxaca":"Leitor de bolso","Casset":"Cassete","Platina blava":"Deck azul","Minicadena":"Minissistema","Platina negra":"Deck preto","Vinil":"Vinil","Disc compacte":"Disco compacto","Amplificador":"Amplificador","Altaveus":"Colunas","Vàlvules":"Válvulas","Paper":"Papel","Fluorescent":"Fluorescente","Llums LED":"Luzes LED","Tubs de neó":"Tubos de néon","Discos que giren":"Discos giratórios","Blocs 3D":"Blocos 3D","8 bits":"8 bits","Ordinador":"Computador","Fòsfor":"Fósforo","LCD de barres":"LCD de barras","Píxels LCD":"Píxeis LCD","Anys 50":"Anos 50","Anys 60":"Anos 60","Anys 70":"Anos 70","Anys 80":"Anos 80","Anys 90":"Anos 90","Anys 2000":"Anos 2000","Estudi":"Estúdio","Avui":"Hoje","Estacions":"Estações","Amples":"Largas","Normals":"Normais","Fines":"Finas","Fusta":"Madeira","Plat negre":"Prato preto","Vinil de color":"Vinil colorido","Platejat":"Prateado","Platejada":"Prateada","Daurat":"Dourado","Amb etiqueta":"Com etiqueta","Xampany":"Champanhe","Negre":"Preto","Negra":"Preta","Noguera":"Nogueira","Blanc":"Branco","Alumini":"Alumínio","Cables":"Cabos","Tinta":"Tinta","Retallat":"Recortado","Nit":"Noite","Ratlles":"Riscas","Crom":"Cromo","Geomètrica":"Geométrica","Transparent":"Transparente","Bobines":"Bobinas","Crema":"Creme","Maqueta":"Maquete","Verd":"Verde","Blau":"Azul","Ambre":"Âmbar","Vermell":"Vermelho","Tinta electrònica":"Tinta eletrónica","Tinta amb trama de punts":"Tinta com trama de pontos","Platejats":"Prateados","Daurats":"Dourados","Negres":"Pretos","Grafit":"Grafite","Coure":"Cobre","Baquelita":"Baquelite","Pla":"Plano","Més greus":"Mais graves","Més aguts":"Mais agudos","Clàssica":"Clássica","Veu":"Voz","Nivells":"Níveis","Blocs":"Blocos","Lluna":"Lua","Disc":"Disco","Planeta":"Planeta","ESTÈREO":"ESTÉREO","ESTEREO":"ESTEREO","Estèreo":"Estéreo","GREUS":"GRAVES","AGUTS":"AGUDOS","VOLUM":"VOLUME","Greus":"Graves","Aguts":"Agudos","Balanç":"Balanço","Volum":"Volume","NIT":"NOITE","ZERO":"ZERO","Zero":"Zero","MUSICA":"MUSICA","EQUALITZADOR":"EQUALIZADOR","Equalitz.":"Equaliz.","ESQ":"ESQ","DRE":"DIR","E":"E","D":"D","E - D":"E - D","Esq.":"Esq.","Esquerre":"Esquerdo","Dret":"Direito","Pic":"Pico","BLOCS":"BLOCOS","So digital":"Som digital","Cara A":"Lado A","TIPUS I · POSICIÓ NORMAL":"TIPO I · POSIÇÃO NORMAL","RED. SOROLL":"RED. RUÍDO","SÍ":"SIM","NO":"NÃO","PLATINA ESTÈREO":"DECK ESTÉREO","dos motors · dos capçals":"dois motores · duas cabeças","TRES CAPÇALS":"TRÊS CABEÇAS","doble cabrestant · bucle tancat":"duplo cabrestante · malha fechada","REPRODUCCIÓ":"REPRODUZIR","PAUSA":"PAUSA","ENGEGADA":"LIGAR","AURICULARS":"AUSCULT.","COMPTADOR":"CONTADOR","Engegat":"Ligado","Cascos":"Fones","SORTIDA":"SAÍDA","CONNEXIONS":"LIGAÇÕES","ENTRADES I SORTIDES":"ENTRADAS E SAÍDAS","REPRODUCTOR":"LEITOR","ANALITZADOR":"ANALISADOR","31 BANDES":"31 BANDAS","NIVELLS":"NÍVEIS","TO I VOLUM":"TOM E VOLUME","Ara sona":"A tocar","En pausa":"Em pausa","Cançó de demostració":"Música de demonstração","Posa música per començar":"Ponha música para começar","Música":"Música","Visualitzador d'àudio":"Visualizador de áudio","Controls":"Controlos","Tanca":"Fechar","Anterior":"Anterior","Pausa":"Pausa","Reprodueix":"Reproduzir","Següent":"Seguinte","Galeria":"Galeria","Galeria d'estils":"Galeria de estilos","Tria una pantalla":"Escolha um ecrã","Estil anterior":"Estilo anterior","Estil següent":"Estilo seguinte","So":"Som","Color":"Cor","So de la demo":"Som da demo","Entrada d'àudio":"Entrada de áudio","Entrada":"Entrada","Dispositiu d'entrada":"Dispositivo de entrada","Sensibilitat":"Sensibilidade","Pantalla completa":"Ecrã inteiro","Ajustos de so":"Definições de som","Fet":"Concluído","10 bandes":"10 bandas","Tot a zero":"Repor tudo a zero","Iguala els fragments fluixos i els forts":"Equilibra as partes baixas e altas","Mode nit":"Modo noturno","Canvia el disseny":"Mudar o design","Barres: ":"Barras:","Disseny: ":"Design:","Color original de l'estil":"Cor original do estilo","Tria un color":"Escolha uma cor","Activat":"Ligado","Desactivat":"Desligado","No s'ha pogut engegar el so en aquest dispositiu.":"Não foi possível iniciar o som neste dispositivo.","S'ha desconnectat l'entrada d'àudio. Torna la demostració.":"A entrada de áudio foi desligada. Volta a demonstração.","El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost.":"O navegador só permite a entrada de áudio se a página for aberta com https ou a partir de localhost.","No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar.":"Sem permissão para a entrada de áudio. Ative o microfone nas permissões desta página e tente novamente.","No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar.":"Nenhum microfone ou entrada de linha encontrado. Ligue um e tente novamente.","Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar.":"Outra aplicação está a usar a entrada de áudio. Feche-a e tente novamente.","No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar.":"Não foi possível abrir a entrada de áudio. Verifique se está ligada e tente novamente.","Aquest navegador no permet la pantalla completa.":"Este navegador não permite ecrã inteiro.","No s'ha pogut crear la demostració. Prova l'entrada d'àudio.":"Não foi possível criar a demonstração. Experimente a entrada de áudio.","Àlbum. Prem per veure'n el darrere":"Álbum. Prima para ver o verso","Arrossega l'àlbum per girar-lo. Un toc: l'altra cara":"Arraste o álbum para o rodar. Um toque: o outro lado","Finestra":"Janela","Taula de mescles":"Mesa de mistura","Columnes de llum":"Colunas de luz","Corba":"Curva","Poms":"Botões","Arrossega'l. Dos tocs: a zero":"Arraste. Dois toques: repor a zero","Acabat dels poms":"Acabamento dos botões","Els de l'aparell":"Os do aparelho","El de l'aparell":"O do aparelho","Canvia el disseny de l'equalitzador":"Mudar o design do equalizador","Cançons":"Músicas","Lletra":"Letra","Buscant la lletra…":"A procurar a letra…","No s'ha pogut demanar la lletra a Jellyfin.":"Não foi possível pedir a letra ao Jellyfin.","Aquesta cançó no té lletra.":"Esta música não tem letra.","No s'ha pogut carregar la lletra.":"Não foi possível carregar a letra.","Pantalla retro":"Ecrã retro","Pantalla retro o caràtula":"Ecrã retro ou capa","Equalitzador":"Equalizador","Personal":"Pessoal","Apagat":"Desligado","Amaga la caràtula":"Ocultar a capa","Mostra la caràtula":"Mostrar a capa","Radiocasset portàtil":"Rádio-gravador","Magnetòfon de bobines":"Gravador de bobinas","Receptor":"Receiver","Etapa de potència":"Amplificador de potência","Sintonia":"Sintonia","Daurada":"Dourada"}};
let textos = IDIOMES.en;
function triaIdioma(codi = document.documentElement.lang || 'en') {
  codi = codi.toLowerCase(); const curt = codi.split(/[-_]/)[0]; textos = IDIOMES[codi] || (curt === 'ca' ? {} : IDIOMES[curt]) || IDIOMES.en;
}
const TXT = t => Object.hasOwn(textos, t) ? textos[t] : Object.hasOwn(IDIOMES.en, t) && textos !== IDIOMES.en && Object.keys(textos).length ? IDIOMES.en[t] : t;
function tradueix(arrel) {
  const w = document.createTreeWalker(arrel, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT); let n;
  while ((n = w.nextNode())) {
    if (n.nodeType === 1) { for (const a of ['title', 'aria-label']) if (n.hasAttribute(a)) n.setAttribute(a, TXT(n.getAttribute(a))); }
    else if (n.parentNode.nodeName !== 'STYLE') { const t = n.data.trim(); if (t) n.data = n.data.replace(t, () => TXT(t)); }
  }
}
triaIdioma();
const limita = (v, a, b) => v < a ? a : v > b ? b : v;
const dosDigits = n => String(Math.floor(n)).padStart(2, '0');
const minutsSegons = s => dosDigits(s / 60 % 100) + ':' + dosDigits(s % 60);
const horaActual = () => { const d = new Date(); return dosDigits(d.getHours()) + ':' + dosDigits(d.getMinutes()); };
const LLETRA = '"sans-serif-condensed", "Roboto Condensed", Bahnschrift, "Arial Narrow", sans-serif';
function nouLlenc(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}
function creaPaleta(h, s, extra) {
  const c = (l, sat = 1, a = 1, gir = 0) => `hsla(${(h + gir + 360) % 360},${limita(s * sat, 0, 100)}%,${l}%,${a})`;
  const negatiu = h > 195 && h < 290 && s > 25;
  return Object.assign({
    c,
    fons: [c(7, 0.7), c(1.5, 0.7)], focus: c(40, 0.95), focusFosc: c(10, 0.9),
    tenue: c(15, 0.6), fix: c(46, 0.62), mig: c(47, 0.8), viu: c(76), clar: c(95),
    llum: negatiu ? [c(50), c(40), c(20)] : [c(62), c(51), c(33)],
    tinta: negatiu ? c(95) : c(7, 0.8),
    paper: false, serie: false,
  }, extra);
}
const PAPER = '#dddbd2', TINTA = '#1d1d1c';
const BAYER = (() => { let m = [[0]]; for (let k = 0; k < 3; k++) { const n = m.length, r = []; for (let y = 0; y < n * 2; y++) { r[y] = []; for (let x = 0; x < n * 2; x++) r[y][x] = 4 * m[y % n][x % n] + [[0, 2], [3, 1]][y < n ? 0 : 1][x < n ? 0 : 1]; } m = r; } return m; })();
function creaTrama() {
  let petit, c, dalt = [];
  return (canvas, inverteix, punt) => {
    const w = Math.ceil(canvas.width / punt), h = Math.ceil(canvas.height / punt); if (!petit || petit.width !== w || petit.height !== h) { petit = nouLlenc(w, h); c = petit.getContext('2d', { willReadFrequently: true }); }
    c.drawImage(canvas, 0, 0, w, h); const im = c.getImageData(0, 0, w, h), p = im.data, fulls = new Uint32Array(p.buffer), T = 0xff1c1d1d, F = 0xffd2dbdd;
    if (dalt.length !== w) dalt = new Float32Array(w);
    for (let y = 0, i = 0; y < h; y++) { const fila = BAYER[y & 7]; let abans = -1; for (let x = 0; x < w; x++, i++) { let l = p[i * 4] * 0.3 + p[i * 4 + 1] * 0.59 + p[i * 4 + 2] * 0.11; if (inverteix) l = 255 - l; const vora = y && abans >= 0 ? l * 2 - abans - dalt[x] : 0; abans = dalt[x] = l; fulls[i] = (l - 128) * 1.25 + 118 + vora * 1.6 > fila[x & 7] * 4 + 2 ? F : T; } }
    c.putImageData(im, 0, 0); const g = canvas.getContext('2d'); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; g.drawImage(petit, 0, 0, w, h, 0, 0, w * punt, h * punt); g.restore();
  };
}
const PALETES = {
  verd: { nom: 'Verd', mostra: '#4be080', p: creaPaleta(141, 80, { llum: ['#bdd058', '#a0b83c', '#6c8120'], tinta: '#1a2408', lcd: true }) },
  blau: { nom: 'Blau', mostra: '#3f8cff', p: creaPaleta(217, 100) },
  ambre: { nom: 'Ambre', mostra: '#ffa02e', p: creaPaleta(34, 100) },
  vermell: { nom: 'Vermell', mostra: '#ff5140', p: creaPaleta(7, 100) },
  tinta: { nom: 'Tinta electrònica', mostra: PAPER, p: creaPaleta(0, 0, { paper: true, focus: '#000', focusFosc: '#000', fons: ['#000', '#000'], mig: '#8c8c8c', viu: '#fff', clar: '#fff', fix: '#b0b0b0', tenue: '#3a3a3a', llum: [PAPER, '#d8d6cd', '#cfcdc4'], tinta: TINTA }) },
};
PALETES.trama = { nom: 'Tinta amb trama de punts', mostra: 'radial-gradient(circle at 25% 25%, #1d1d1c 0 1.3px, #0000 1.7px) 0 0 / 5px 5px, ' + PAPER, p: { ...PALETES.tinta.p, trama: true } };
function paletaDeColor(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m;
  const h = !d ? 0 : M === r ? (g - b) / d * 60 : M === g ? 120 + (b - r) / d * 60 : 240 + (r - g) / d * 60;
  return creaPaleta((h + 360) % 360, M ? d / M * 100 : 0);
}
const PUNTS = {
  A:'EHHVHHH', B:'UHHUHHU', C:'EHGGGHE', D:'UHHHHHU', E:'VGGUGGV', F:'VGGUGGG', G:'EHGNHHF', H:'HHHVHHH', I:'E44444E',
  J:'72222IC', K:'HIKOKIH', L:'GGGGGGV', M:'HRLLHHH', N:'HPLJHHH', O:'EHHHHHE', P:'UHHUGGG', Q:'EHHHLID', R:'UHHUKIH',
  S:'FGGE11U', T:'V444444', U:'HHHHHHE', V:'HHHHHA4', W:'HHHLLRH', X:'HHA4AHH', Y:'HHA4444', Z:'V1248GV',
  0:'EHJLPHE', 1:'4C4444E', 2:'EH168GV', 3:'EH161HE', 4:'26AIV22', 5:'VGU11HE', 6:'68GUHHE', 7:'V124888', 8:'EHHEHHE', 9:'EHHF12C',
  ':':'0440440', '-':'000E000', '.':'00000CC', ',':'00000C8', "'":'4480000', '/':'01248G0', '+':'044V440', '!':'4444404', '?':'EH12404', '(':'2488842', ')':'8422248', '&':'CIK8LID',
};
const textPunts = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'").replace(/[–—]/g, '-').toUpperCase();
function puntsDelText(text, punt) {
  for (let i = 0; i < text.length; i++) {
    const g = PUNTS[text[i]];
    if (!g) continue;
    for (let y = 0; y < 7; y++) {
      const fila = parseInt(g[y], 32);
      for (let x = 0; x < 5; x++) if (fila & (16 >> x)) punt(i * 6 + x, y);
    }
  }
}
const ampleText = text => text.length * 6 - 1;
function textCorrent(text, caben, t) {
  text = textPunts(text); caben = Math.max(1, Math.floor(caben));
  if (text.length <= caben) return text;
  const volta = text + '   -   ', i = Math.floor(t * 3.5) % volta.length;
  return (volta + volta + volta).slice(i, i + caben);
}
function escriuPunts(ctx, text, x, y, p, color) {
  const m = p * 0.86;
  ctx.fillStyle = color;
  ctx.beginPath();
  puntsDelText(text, (cx, cy) => ctx.rect(x + cx * p, y + cy * p, m, m));
  ctx.fill();
}
function escriuPeu(ctx, d, x, y, w, mida, color) {
  ctx.font = `${mida}px ${LLETRA}`; ctx.textBaseline = 'top'; ctx.fillStyle = color;
  const temps = minutsSegons(d.temps), lliure = w - ctx.measureText('00:00').width - mida * 1.5;
  let t = d.titol;
  if (ctx.measureText(t).width > lliure) { while (t.length > 1 && ctx.measureText(t + '…').width > lliure) t = t.slice(0, -1); t += '…'; }
  ctx.textAlign = 'left'; ctx.fillText(t, x, y);
  ctx.textAlign = 'right'; ctx.fillText(temps, x + w, y);
  ctx.textAlign = 'left';
}
const SEGMENTS = [0x7e, 0x30, 0x6d, 0x79, 0x33, 0x5b, 0x5f, 0x70, 0x7f, 0x7b];
function segmentsDe(ctx, text, x, y, h) {
  const w = h * 0.52, g = h * 0.115, s = h * 0.018;
  const poligon = pts => { pts.forEach(([a, b], i) => i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)); ctx.closePath(); };
  const hor = (a, b) => poligon([[a + s, b], [a + s + g / 2, b - g / 2], [a + w - s - g / 2, b - g / 2], [a + w - s, b], [a + w - s - g / 2, b + g / 2], [a + s + g / 2, b + g / 2]]);
  const ver = (a, b, l) => poligon([[a, b + s], [a + g / 2, b + s + g / 2], [a + g / 2, b + l - s - g / 2], [a, b + l - s], [a - g / 2, b + l - s - g / 2], [a - g / 2, b + s + g / 2]]);
  ctx.beginPath();
  for (const c of text) {
    if (c === ':') { ctx.rect(x, y + h * 0.28, g, g); ctx.rect(x, y + h * 0.64, g, g); x += h * 0.26; continue; }
    const b = SEGMENTS[+c] || 0, m = h / 2;
    if (b & 64) hor(x, y);
    if (b & 32) ver(x + w, y, m);
    if (b & 16) ver(x + w, y + m, m);
    if (b & 8) hor(x, y + h);
    if (b & 4) ver(x, y + m, m);
    if (b & 2) ver(x, y, m);
    if (b & 1) hor(x, y + m);
    x += h * 0.74;
  }
  ctx.fill();
}
const ampleSegments = (text, h) => [...text].reduce((a, c) => a + (c === ':' ? 0.26 : 0.74), -0.2) * h;
function creaResplendor(w, h) {
  const a = nouLlenc(w / 6, h / 6), b = nouLlenc(w / 22, h / 22);
  const ca = a.getContext('2d'), cb = b.getContext('2d');
  return (ctx, capa, forca) => {
    ca.globalCompositeOperation = cb.globalCompositeOperation = 'copy';
    ca.drawImage(capa, 0, 0, a.width, a.height);
    cb.drawImage(a, 0, 0, b.width, b.height);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = forca;
    ctx.drawImage(a, 0, 0, w, h); ctx.drawImage(b, 0, 0, w, h);
    ctx.restore();
  };
}
function creaPics(n, espera = 0.45, gravetat = 1.6) {
  const pics = Array.from({ length: n }, () => ({ v: 0, vel: 0, fins: 0 }));
  return (valors, t, dt) => {
    for (let i = 0; i < n; i++) {
      const p = pics[i];
      if (valors[i] >= p.v) { p.v = valors[i]; p.vel = 0; p.fins = t + espera; }
      else if (t > p.fins) { p.vel += gravetat * dt; p.v = Math.max(valors[i], p.v - p.vel * dt); }
    }
    return pics;
  };
}
function arrodonit(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
const atzar = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
function degradat(ctx, x0, y0, x1, y1, colors) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  colors.forEach((c, i) => Array.isArray(c) ? g.addColorStop(c[0], c[1]) : g.addColorStop(i / (colors.length - 1), c));
  return g;
}
const TEXTURES = {};
const textura = (nom, fes) => TEXTURES[nom] || (TEXTURES[nom] = fes());
const texturaMetall = () => textura('metall', () => {
  const w = 1024, h = 512, c = nouLlenc(w, h), x = c.getContext('2d');
  for (let i = 0; i < 15000; i++) {
    const a = atzar(i), l = 12 + Math.pow(atzar(i + 0.3), 3) * 260, X = atzar(i + 0.5) * w, y = atzar(i + 0.7) * h, f = 0.05 + atzar(i + 0.9) * 0.22, q = a > 0.5 ? '255,255,255' : '0,0,0';
    for (const d of X + l > w ? [0, -w] : [0]) { const g = x.createLinearGradient(X + d, 0, X + d + l, 0); g.addColorStop(0, `rgba(${q},0)`); g.addColorStop(0.5, `rgba(${q},${f})`); g.addColorStop(1, `rgba(${q},0)`); x.fillStyle = g; x.fillRect(X + d, y, l, 0.4 + atzar(i + 0.1) * 0.7); }
  }
  return c;
});
function raspalla(ctx, x, y, w, h, forca = 0.05) {
  const k = Math.max(1, Math.max(w, h) / 1500); ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha *= Math.min(1, forca * 5); ctx.fillStyle = ctx.createPattern(texturaMetall(), 'repeat'); ctx.fillRect(0, 0, w / k, h / k); ctx.restore();
}
const soroll2 = (() => {
  const N = 4096, taula = Float32Array.from({ length: N }, (_, i) => atzar(i + 0.37)), v = (a, b) => taula[(a * 57 + b * 971) & (N - 1)];
  return (a, b) => { const i = Math.floor(a), j = Math.floor(b), s = a - i, t = b - j, e = s * s * (3 - 2 * s), f = t * t * (3 - 2 * t), q = v(i, j), r = v(i, j + 1); return (q + (v(i + 1, j) - q) * e) * (1 - f) + (r + (v(i + 1, j + 1) - r) * e) * f; };
})();
function puntPerPunt(mida, fes) {
  const c = nouLlenc(mida, mida), x = c.getContext('2d'), im = x.createImageData(mida, mida), p = im.data;
  for (let j = 0, k = 0; j < mida; j++) for (let i = 0; i < mida; i++, k += 4) { const q = fes((i + 0.5) / mida * 2 - 1, (j + 0.5) / mida * 2 - 1); if (q) { p[k] = q[0]; p[k + 1] = q[1]; p[k + 2] = q[2]; p[k + 3] = q[3]; } }
  x.putImageData(im, 0, 0); return c;
}
const texturaFusta = () => textura('fusta', () => {
  const w = 1600, h = 800, c = nouLlenc(w, h), x = c.getContext('2d'), im = x.createImageData(w, h), p = im.data;
  const TONS = [[30, 13, 6], [78, 40, 19], [128, 73, 37], [171, 108, 60], [206, 148, 92]];
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k += 4) {
    const dy = j - h * 0.47 + (soroll2(i / 430, j / 270) - 0.5) * 120 + (soroll2(i / 120 + 40, j / 60) - 0.5) * 12, z = 18 + i * 0.2 + soroll2(i / 330, 5.5) * 46;
    let r = Math.sqrt(dy * dy + z * z); r += soroll2(r / 44, 3.3) * 26;
    const a = r / 15, n = Math.floor(a), anell = a - n, tardor = anell * anell * anell * (0.3 + 0.7 * soroll2(n * 3.7, i / 420)) * (anell > 0.94 ? (1 - anell) / 0.06 : 1);
    const cor = soroll2(r / 62, 9.1) - 0.5, taca = soroll2(i / 300 + 7, j / 130 + 3) - 0.5, fibra = soroll2(i / 60, j * 0.8) - 0.5, fina = soroll2(i / 11, j * 1.9 + 90) - 0.5, aigua = soroll2(i / 34 + j / 120, j / 210 + 60) - 0.5;
    const por = soroll2(i / 20 + 200, j * 0.85 + 300), forat = por > 0.8 ? (por - 0.8) * 2.1 * (1.15 - anell * 0.6) : 0;
    const l = limita(0.63 - tardor * 0.5 + cor * 0.34 + taca * 0.2 + fibra * 0.11 + fina * 0.07 + aigua * 0.13 - forat, 0, 0.999) * 4, q = Math.floor(l), s = l - q, A = TONS[q], B = TONS[q + 1];
    p[k] = A[0] + (B[0] - A[0]) * s; p[k + 1] = A[1] + (B[1] - A[1]) * s; p[k + 2] = A[2] + (B[2] - A[2]) * s; p[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); return c;
});
const texturaPaper = () => textura('paper', () => {
  const n = 384, c = puntPerPunt(n, (x, y) => { const i = (x + 1) * n / 2, j = (y + 1) * n / 2, d = (soroll2(i / 2.2, j / 2.2) - soroll2((i + 1) / 2.2, (j + 1) / 2.2)) * 0.8 + (soroll2(i / 7 + 50, j / 7) - 0.5) * 0.3; return [d > 0 ? 255 : 40, d > 0 ? 255 : 25, d > 0 ? 250 : 10, Math.min(17, Math.abs(d) * 34)]; }), x = c.getContext('2d');
  for (let i = 0; i < 90; i++) { const X = atzar(i + 9) * n, Y = atzar(i + 9.3) * n, a = atzar(i + 9.5) * 6.3, l = 3 + atzar(i + 9.7) * 8; x.strokeStyle = `rgba(${i % 2 ? '80,55,25' : '255,255,255'},.07)`; x.lineWidth = 0.6; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(a) * l, Y + Math.sin(a) * l, X + Math.cos(a + 0.7) * l * 1.5, Y + Math.sin(a + 0.7) * l * 1.5); x.stroke(); }
  return c;
});
function fusta(ctx, w, h) { const t = texturaFusta(), k = Math.max(w / t.width, h / t.height, 0.45); ctx.drawImage(t, 0, 0, Math.min(t.width, w / k), Math.min(t.height, h / k), 0, 0, w, h); }
function railRack(nom, clar, mig, fosc) {
  return textura('rail' + nom, () => ['0 0', '100% 0'].map((lloc, k) => {
    const e = 3, c = nouLlenc(24 * e, 88 * e), x = c.getContext('2d'); x.scale(e, e); if (k) { x.translate(24, 0); x.scale(-1, 1); }
    x.fillStyle = degradat(x, 0, 0, 9, 0, [[0, fosc], [0.22, clar], [0.4, mig], [0.8, mig], [1, fosc]]); x.fillRect(0, 0, 9, 88); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(5, 0, 0.8, 88); x.fillStyle = 'rgba(255,255,255,.13)'; x.fillRect(5.8, 0, 0.6, 88);
    x.fillStyle = '#050606'; x.fillRect(8.6, 0, 1.5, 88); x.fillStyle = degradat(x, 10, 0, 24, 0, [[0, clar], [0.08, mig], [0.75, mig], [1, fosc]]); x.fillRect(10.1, 0, 13.9, 88);
    for (let u = 0; u < 2; u++) { x.fillStyle = 'rgba(0,0,0,.5)'; x.fillRect(10.1, u * 44, 13.9, 0.7); x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(10.1, u * 44 + 0.7, 13.9, 0.5);
      [8, 22, 36].forEach((y, i) => { const Y = u * 44 + y - 3.6; x.fillStyle = 'rgba(255,255,255,.4)'; arrodonit(x, 13, Y + 0.5, 7.4, 7.4, 1.3); x.fill(); x.fillStyle = '#040505'; arrodonit(x, 13, Y, 7.2, 7.2, 1.2); x.fill();
        if ((u + i) % 3 === 1) { x.fillStyle = degradat(x, 13.6, Y, 19.6, Y + 7, ['#d9c9a0', '#8d7a4d', '#5b4d2c']); arrodonit(x, 13.9, Y + 0.9, 5.4, 5.4, 0.8); x.fill(); x.fillStyle = '#090806'; cercle(x, 16.6, Y + 3.6, 1.7); x.fill(); x.strokeStyle = 'rgba(255,240,200,.6)'; x.lineWidth = 0.4; x.beginPath(); x.arc(16.6, Y + 3.6, 1.9, 0.3, 1.9); x.stroke(); } }); }
    return `url(${c.toDataURL()}) ${lloc} / var(--p-rail, 14px) auto repeat-y`;
  }).join(', '));
}
const texturaCss = {
  railNegre: () => railRack('Negre', '#6a6f73', '#2c3033', '#0d0f10'), railAlumini: () => railRack('Alumini', '#f4f5f6', '#b3b8bb', '#5d6265'), railBlau: () => railRack('Blau', '#6d8bb0', '#2b4059', '#0c1521'), railCrema: () => railRack('Crema', '#f6edd8', '#c9bd9f', '#6b5f45'),
  cargol: () => textura('cssCargol', () => { const c = nouLlenc(60, 60); cargol(c.getContext('2d'), 30, 30, 25, 0.5); const u = `url(${c.toDataURL()})`; return ['5px 5px', 'calc(100% - 5px) 5px', '5px calc(100% - 5px)', 'calc(100% - 5px) calc(100% - 5px)'].map(p => `${u} ${p} / 15px 15px no-repeat`).join(', '); }),
  paper: () => textura('cssPaper', () => `url(${texturaPaper().toDataURL()}) 0 0 / 256px`),
  trama: () => textura('cssTrama', () => { const c = nouLlenc(16, 16), x = c.getContext('2d'); BAYER.forEach((f, j) => f.forEach((v, i) => { const k = v * 4; x.fillStyle = `rgb(${k},${k},${k})`; x.fillRect(i * 2, j * 2, 2, 2); })); return `url(${c.toDataURL()})`; }),
  metall: () => textura('cssMetall', () => { const c = nouLlenc(512, 256); const x = c.getContext('2d'); x.globalAlpha = 0.55; x.drawImage(texturaMetall(), 0, 0, 512, 256, 0, 0, 512, 256); return `url(${c.toDataURL()})`; }),
  fusta: () => textura('cssFusta', () => { const c = nouLlenc(900, 450); c.getContext('2d').drawImage(texturaFusta(), 0, 0, 1200, 600, 0, 0, 900, 450); return `url(${c.toDataURL('image/jpeg', 0.86)})`; }),
  fustaDreta: () => textura('cssFustaDreta', () => { const c = nouLlenc(60, 900), x = c.getContext('2d'); x.rotate(Math.PI / 2); x.drawImage(texturaFusta(), 100, 200, 1000, 70, 0, -60, 900, 60); return `url(${c.toDataURL('image/jpeg', 0.86)})`; }),
};
function cargol(ctx, x, y, r, gir = 0.6) {
  const bola = (X, Y, R, tons) => { ctx.fillStyle = degradat(ctx, X - R * 0.7, Y - R * 0.7, X + R * 0.7, Y + R * 0.7, tons); ctx.beginPath(); ctx.arc(X, Y, R, 0, 7); ctx.fill(); };
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.arc(x + r * 0.1, y + r * 0.2, r * 1.08, 0, 7); ctx.fill();
  bola(x, y, r, ['#f7f8f8', '#8b9094', '#4c5053']); bola(x, y, r * 0.86, ['#ffffff', '#c6cacd', '#85898d']);
  ctx.save(); ctx.translate(x + r * 0.05, y + r * 0.07); ctx.rotate(gir); ctx.fillStyle = 'rgba(255,255,255,.75)'; creuCargol(ctx, r); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.rotate(gir); ctx.fillStyle = '#1c1e20'; creuCargol(ctx, r); ctx.restore();
}
function creuCargol(ctx, r) { const l = r * 0.58, g = r * 0.13; ctx.beginPath(); for (let i = 0; i < 4; i++) { const q = i * Math.PI / 2, c = Math.cos(q), s = Math.sin(q); for (const [X, Y] of [[-g, -l], [g, -l], [g * 1.5, -g * 1.5]]) ctx.lineTo(X * c - Y * s, X * s + Y * c); } ctx.closePath(); ctx.fill(); }
const M4 = {
  mul(a, b) { const r = new Float32Array(16); for (let c = 0; c < 4; c++) for (let f = 0; f < 4; f++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + f] * b[c * 4 + k]; r[c * 4 + f] = s; } return r; },
  lloc: (x, y, z) => new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]),
  escala: (x, y, z) => new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]),
  girX(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  girY(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  girZ(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  perspectiva(fov, asp, a, b) { const f = 1 / Math.tan(fov / 2); return new Float32Array([f / asp, 0, 0, 0, 0, f, 0, 0, 0, 0, (a + b) / (a - b), -1, 0, 0, 2 * a * b / (a - b), 0]); },
  plana: (r, a, b) => new Float32Array([1 / r, 0, 0, 0, 0, 1 / r, 0, 0, 0, 0, -2 / (b - a), 0, 0, 0, -(b + a) / (b - a), 1]),
  mira(ull, cap) {
    const n = v => { const l = Math.hypot(...v); return v.map(k => k / l); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const z = n(ull.map((k, i) => k - cap[i])), X = n(x([0, 1, 0], z)), Y = x(z, X);
    return new Float32Array([X[0], Y[0], z[0], 0, X[1], Y[1], z[1], 0, X[2], Y[2], z[2], 0, -d(X, ull), -d(Y, ull), -d(z, ull), 1]);
  },
  punt(m, [x, y, z]) { const w = m[3] * x + m[7] * y + m[11] * z + m[15]; return [(m[0] * x + m[4] * y + m[8] * z + m[12]) / w, (m[1] * x + m[5] * y + m[9] * z + m[13]) / w, (m[2] * x + m[6] * y + m[10] * z + m[14]) / w]; },
};
const FORMES = {
  torn(perfil, seg = 40, dents = 0) {
    const g = { p: [], n: [], u: [], i: [] }, N = []; let llarg = 0;
    for (let k = 0; k < perfil.length - 1; k++) { const a = perfil[k], b = perfil[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; N.push([dy / l, -dx / l, l]); llarg += l; }
    let v = 0;
    for (let k = 0; k < N.length; k++) {
      const base = g.p.length / 3;
      for (const e of [0, 1]) {
        const q = perfil[k + e], o = N[k + (e ? 1 : -1)], nn = o && o[0] * N[k][0] + o[1] * N[k][1] > 0.6 ? [o[0] + N[k][0], o[1] + N[k][1]] : N[k], l = Math.hypot(nn[0], nn[1]), t = (v + e * N[k][2]) / llarg;
        for (let s = 0; s <= seg; s++) { const a = s / seg * Math.PI * 2, c = Math.sin(a), z = Math.cos(a), ds = q[2] ? q[2] * Math.cos(a * dents) : 0, dn = q[2] ? q[2] * dents * Math.sin(a * dents) / q[0] : 0, r = q[0] + ds, nx = nn[0] / l; g.p.push(c * r, q[1], z * r); g.n.push(c * nx + z * dn, nn[1] / l, z * nx - c * dn); g.u.push(s / seg, t); }
      }
      v += N[k][2]; for (let s = 0; s < seg; s++) { const a = base + s, b = a + seg + 1; g.i.push(a, a + 1, b, b, a + 1, b + 1); }
    }
    return g;
  },
  caixa(w, h, d, r = 0.02, pas = 3) {
    const g = { p: [], n: [], u: [], i: [] }, H = [w / 2, h / 2, d / 2]; r = Math.min(r, ...H);
    const llista = m => { const l = []; for (let k = 0; k <= pas; k++) l.push(-m + r * k / pas); for (let k = pas; k >= 0; k--) l.push(m - r * k / pas); return l; };
    for (const [a, b, c] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [-1, 1]) {
      const A = llista(H[a]), B = llista(H[b]), base = g.p.length / 3;
      for (const y of B) for (const x of A) {
        const q = [0, 0, 0]; q[a] = x; q[b] = y; q[c] = s * H[c];
        const k = q.map((t, i) => limita(t, -H[i] + r, H[i] - r)), n = q.map((t, i) => t - k[i]), l = Math.hypot(...n) || 1;
        for (let i = 0; i < 3; i++) { g.p.push(k[i] + n[i] / l * r); g.n.push(n[i] / l); }
        const U = c === 2 ? q[0] / w * s : c === 0 ? -q[2] / d * s : q[0] / w, V = c === 1 ? -q[2] / d : q[1] / h; g.u.push(U + 0.5, V + 0.5);
      }
      const L = A.length; for (let y = 0; y < B.length - 1; y++) for (let x = 0; x < L - 1; x++) { const k = base + y * L + x; s > 0 ? g.i.push(k, k + 1, k + L, k + L, k + 1, k + L + 1) : g.i.push(k, k + L, k + 1, k + 1, k + L, k + L + 1); }
    }
    return g;
  },
  fil(punts, r, seg = 6) {
    const g = { p: [], n: [], u: [], i: [] }, nor = v => { const l = Math.hypot(...v) || 1; return v.map(k => k / l); }, x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    punts.forEach((q, k) => {
      const a = punts[Math.max(0, k - 1)], b = punts[Math.min(punts.length - 1, k + 1)], t = nor(b.map((c, i) => c - a[i])), e = nor(x(t, Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), f = x(t, e);
      for (let s = 0; s <= seg; s++) { const w = s / seg * Math.PI * 2, n = e.map((c, i) => c * Math.cos(w) + f[i] * Math.sin(w)); g.n.push(...n); g.p.push(...q.map((c, i) => c + n[i] * r)); g.u.push(s / seg, k / punts.length); }
      if (k) for (let s = 0; s < seg; s++) { const j = (k - 1) * (seg + 1) + s, m = j + seg + 1; g.i.push(j, m, j + 1, j + 1, m, m + 1); }
    });
    return g;
  },
  pla: (w, h) => ({ p: [-w / 2, -h / 2, 0, w / 2, -h / 2, 0, w / 2, h / 2, 0, -w / 2, h / 2, 0], n: [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], u: [0, 0, 1, 0, 1, 1, 0, 1], i: [0, 1, 2, 0, 2, 3] }),
  posa(g, m) { const r = { p: [], n: [], u: g.u, i: g.i }; for (let k = 0; k < g.p.length; k += 3) { r.p.push(...M4.punt(m, [g.p[k], g.p[k + 1], g.p[k + 2]])); const [a, b, c] = [g.n[k], g.n[k + 1], g.n[k + 2]]; r.n.push(m[0] * a + m[4] * b + m[8] * c, m[1] * a + m[5] * b + m[9] * c, m[2] * a + m[6] * b + m[10] * c); } return r; },
  uneix(...l) { const r = { p: [], n: [], u: [], i: [] }; for (const g of l.flat()) { const b = r.p.length / 3; for (const k of g.p) r.p.push(k); for (const k of g.n) r.n.push(k); for (const k of g.u) r.u.push(k); for (const k of g.i) r.i.push(k + b); } return r; },
};
const VERTEX_3D = `#version 300 es
layout(location=0) in vec3 p; layout(location=1) in vec3 n; layout(location=2) in vec2 u;
uniform mat4 uPV, uM, uSombra; uniform vec3 uDreta, uAmunt; uniform highp int uTip; uniform vec2 uMida;
out vec3 vP, vN, vL; out vec2 vU; out vec4 vS;
void main() {
  vec4 w = uM * vec4(p, 1.);
  if (uTip == 3) w = vec4(uM[3].xyz + uDreta * p.x * uMida.x + uAmunt * p.y * uMida.y, 1.);   // halo: sempre de cara
  vP = w.xyz; vL = p; vN = mat3(uM) * n; vU = u; vS = uSombra * w; gl_Position = uPV * w;
}`;
const FRAGMENT_3D = `#version 300 es
precision highp float; precision highp int; precision highp sampler2DShadow;
in vec3 vP, vN, vL; in vec2 vU; in vec4 vS; out vec4 surt;
uniform vec3 uUll, uCol, uEmi, uLlum; uniform float uMet, uRug, uRasp, uNiv, uAlfa, uTeTex, uMirall, uAlt; uniform int uTip, uNL;
uniform vec4 uLl[12]; uniform sampler2D uTex; uniform sampler2DShadow uOmbra;
const vec3 SOL = vec3(-.3681, .7537, .5434);
float soroll(vec2 q) { return fract(sin(dot(floor(q), vec2(12.9898, 78.233))) * 43758.5453); }
float difusor(vec3 d, vec3 l, vec2 m, float r) {
  float k = dot(d, l); if (k < .02) return 0.; vec3 x = normalize(cross(vec3(0, 1, .01), l)), y = cross(l, x); vec2 q = abs(vec2(dot(d, x), dot(d, y)) / k) - m;
  float v = .03 + r * 1.1; return (1. - smoothstep(-v, v, q.x)) * (1. - smoothstep(-v, v, q.y)) / (1. + r * 2.2);
}
vec3 estudi(vec3 d, float r) {
  vec3 c = mix(vec3(.05, .026, .014), mix(vec3(.46, .41, .35), vec3(.05), clamp(d.y * 1.5, 0., 1.)), smoothstep(-.12 - r, .12 + r, d.y));
  c += vec3(.62, .58, .52) * smoothstep(.1, 1., d.z) * smoothstep(-1., .1, d.y);               // la sala, davant de l'aparell
  c += vec3(2.6, 2.45, 2.2) * difusor(d, normalize(vec3(-.75, .62, .55)), vec2(.42, .7), r);
  c += vec3(1.1, 1.2, 1.4) * difusor(d, normalize(vec3(.95, .35, .45)), vec2(.12, .9), r);
  c += vec3(.55, .5, .45) * difusor(d, normalize(vec3(.1, .95, -.5)), vec2(1.1, .3), r); return c;
}
float ombra() {
  vec3 q = vS.xyz / vS.w * .5 + .5; if (q.x < 0. || q.x > 1. || q.y < 0. || q.y > 1.) return 1.;
  float s = 0., g = 6.28 * soroll(gl_FragCoord.xy); mat2 m = mat2(cos(g), sin(g), -sin(g), cos(g));
  for (int i = 0; i < 12; i++) { float a = float(i) * 2.4, r = sqrt((float(i) + .5) / 12.) * .0055; s += texture(uOmbra, vec3(q.xy + m * vec2(cos(a), sin(a)) * r, q.z - .0016)); } return s / 12.;
}
vec3 revela(vec3 x) { x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return pow(clamp(x, 0., 1.), vec3(1. / 2.2)); }
void main() {
  if (uMirall > .5 && vP.y > 0.) discard;
  if (uTip == 3) { float d = length(vU - .5) * 2.; surt = vec4(uEmi * pow(max(0., 1. - d), 2.6), 0.); return; }
  vec3 V = normalize(uUll - vP), N = normalize(vN); if (dot(N, V) < 0.) N = -N;
  float nv = max(dot(N, V), 0.001), rug = uRug; vec3 base = uCol, R = reflect(-V, N);
  if (uTip == 2) {                                              // vidre, amb el mirall de plata a la cúpula
    float F = .04 + .96 * pow(1. - nv, 4.5), plata = smoothstep(uAlt - uNiv, uAlt - uNiv * .55, vL.y); vec3 e = estudi(R, .02);
    vec3 c = e * F * 1.1 + vec3(.5, .6, .7) * pow(1. - nv, 3.) * .06, m = estudi(R, .12) * vec3(.62, .64, .68) + .015; float a = F * .5 + .02;
    surt = vec4(mix(revela(c), revela(m), plata), mix(a, .96, plata)); return;
  }
  if (uTip == 1) { float k = 1. - smoothstep(uNiv - .1, uNiv + .06, vU.y); surt = vec4(revela(uEmi * (.3 + k * 4.) * (.5 + .5 * nv)), 1.); return; }
  if (uTip == 6) { vec4 t = texture(uTex, vU); if (t.a < .4) discard; surt = vec4(t.rgb + revela(estudi(R, .02)) * .10, 1.); return; }
  float met = uMet;
  if (uTeTex > .5) { vec4 t = texture(uTex, vU); base = mix(base, pow(t.rgb, vec3(2.2)), t.a); met *= 1. - t.a * .9; rug = mix(rug, .55, t.a); }
  if (uRasp > 0.) { float s = soroll(vec2(vP.x * 1.3 + soroll(vec2(1., (vP.y + vP.z) * 170.)) * 9., (vP.y + vP.z) * 170.)) - .5; base *= 1. + s * uRasp; rug += s * uRasp * .35; }
  float sol = max(dot(N, SOL), 0.); if (sol > 0.) sol *= ombra(); float ao = 1.;
  if (uTip == 5) for (int i = 0; i < uNL; i++) { vec2 d = vP.xz - uLl[i].xz; ao *= 1. - .5 * exp(-dot(d, d) * 5.); }
  vec3 F0 = mix(vec3(.04), base, met), F = F0 + (max(vec3(1. - rug), F0) - F0) * pow(1. - nv, 5.);
  vec3 dif = vec3(2.1, 1.95, 1.75) * sol + mix(vec3(.10, .06, .035), vec3(.26, .25, .25), N.y * .5 + .5) * ao, esp = estudi(R, rug) * mix(.45, 1., ao) * (.55 + .45 * min(1., sol * 2.));
  esp += vec3(1.9, 1.8, 1.65) * sol * pow(max(dot(R, SOL), 0.), mix(180., 5., rug)) * (1.2 - rug);
  for (int i = 0; i < uNL; i++) { vec3 d = uLl[i].xyz - vP; float l2 = dot(d, d); d /= sqrt(l2); float f = uLl[i].w / (.35 + l2); dif += uLlum * max(dot(N, d) * .8 + .2, 0.) * f; esp += uLlum * pow(max(dot(R, d), 0.), mix(70., 5., rug)) * f * 1.6; }
  vec3 c = base * (1. - met) * dif + F * esp + uEmi; surt = vec4(revela(c), uAlfa);
}`;
function creaMotor3D() {
  const llenc = document.createElement('canvas'), gl = llenc.getContext('webgl2', { alpha: false, antialias: true, powerPreference: 'high-performance' }); if (!gl) return null;
  const pr = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, VERTEX_3D], [gl.FRAGMENT_SHADER, FRAGMENT_3D]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) { console.warn('3D:', gl.getShaderInfoLog(o)); return null; } gl.attachShader(pr, o); }
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { console.warn('3D:', gl.getProgramInfoLog(pr)); return null; } gl.useProgram(pr);
  const llocs = {}, U = n => n in llocs ? llocs[n] : (llocs[n] = gl.getUniformLocation(pr, n)), aniso = gl.getExtension('EXT_texture_filter_anisotropic');
  const MIDA = 2048, marc = gl.createFramebuffer(), profunditat = mida => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, mida, mida); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  gl.activeTexture(gl.TEXTURE1); const buida = profunditat(1), tOmbra = profunditat(MIDA);
  gl.bindFramebuffer(gl.FRAMEBUFFER, marc); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, tOmbra, 0); gl.drawBuffers([gl.NONE]); gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(U('uTex'), 0); gl.uniform1i(U('uOmbra'), 1); gl.enable(gl.DEPTH_TEST);
  const motor = {
    gl, llenc, U,
    malla(g) { const v = gl.createVertexArray(); gl.bindVertexArray(v); [[g.p, 3], [g.n, 3], [g.u, 2]].forEach(([d, n], k) => { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); gl.enableVertexAttribArray(k); gl.vertexAttribPointer(k, n, gl.FLOAT, false, 0, 0); }); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(g.i), gl.STATIC_DRAW); return { v, n: g.i.length }; },
    textura(c, t = gl.createTexture()) { gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8); return t; },
    pinta(o, M = o.M) {
      const q = o.mat; gl.uniformMatrix4fv(U('uM'), false, M); gl.uniform1i(U('uTip'), q.tip || 0); gl.uniform3fv(U('uCol'), q.col || [0, 0, 0]); gl.uniform3fv(U('uEmi'), o.emi || q.emi || [0, 0, 0]); gl.uniform1f(U('uMet'), q.met || 0); gl.uniform1f(U('uRug'), q.rug === undefined ? 0.5 : q.rug); gl.uniform1f(U('uRasp'), q.rasp || 0);
      gl.uniform1f(U('uNiv'), o.niv === undefined ? q.niv || 0 : o.niv); gl.uniform1f(U('uAlt'), q.alt || 0); gl.uniform1f(U('uAlfa'), q.alfa || 1); gl.uniform1f(U('uTeTex'), q.tex ? 1 : 0);
      if (q.tex) gl.bindTexture(gl.TEXTURE_2D, q.tex); if (o.mida) gl.uniform2fv(U('uMida'), o.mida); gl.bindVertexArray(o.malla.v); gl.drawElements(gl.TRIANGLES, o.malla.n, gl.UNSIGNED_INT, 0);
    },
    ombres(objectes, radi) {
      const S = M4.mul(M4.plana(radi, 1, 40), M4.mira([-7.3, 15, 10.8], [0, 0, 0])), lliga = t => { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, t); gl.activeTexture(gl.TEXTURE0); };
      lliga(buida); gl.bindFramebuffer(gl.FRAMEBUFFER, marc); gl.viewport(0, 0, MIDA, MIDA); gl.clear(gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U('uPV'), false, S); gl.uniform1f(U('uMirall'), 0); gl.uniform1i(U('uNL'), 0); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 3);
      for (const o of objectes) motor.pinta({ ...o, mat: {} }); gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindFramebuffer(gl.FRAMEBUFFER, null); lliga(tOmbra); gl.uniformMatrix4fv(U('uSombra'), false, S);
    },
    treu() { const e = gl.getExtension('WEBGL_lose_context'); if (e) e.loseContext(); },
  };
  return motor;
}
const aLineal = (() => { let c; return css => { c = c || nouLlenc(1, 1).getContext('2d', { willReadFrequently: true }); c.fillStyle = css; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data].slice(0, 3).map(k => Math.pow(k / 255, 2.2)); }; })();
const SEGMENTS_LCD = {
  A: 'ABCEFgG', B: 'ABCDILG', C: 'ADEF', D: 'ABCDIL', E: 'ADEFgG', F: 'AEFgG', G: 'ACDEFG', H: 'BCEFgG', I: 'ADIL', J: 'BCDE', K: 'EFgJM', L: 'DEF', M: 'BCEFHJ', N: 'BCEFHM', O: 'ABCDEF', P: 'ABEFgG', Q: 'ABCDEFM', R: 'ABEFgGM', S: 'ACDFgG', T: 'AIL', U: 'BCDEF', V: 'EFKJ', W: 'BCEFKM', X: 'HJKM', Y: 'HJL', Z: 'ADJK',
  0: 'ABCDEF', 1: 'BC', 2: 'ABDEgG', 3: 'ABCDgG', 4: 'BCFgG', 5: 'ACDFgG', 6: 'ACDEFgG', 7: 'ABC', 8: 'ABCDEFgG', 9: 'ABCDFgG',
  '-': 'gG', '–': 'gG', '—': 'gG', '−': 'gG', '·': 'gG', '•': 'gG', '+': 'gGIL', '=': 'gGD', '_': 'D', '/': 'JK', '\\': 'HM', '|': 'IL', "'": 'J', '’': 'J', '‘': 'H', '`': 'H', '´': 'J', '"': 'FI', '“': 'FI', '”': 'FI', '*': 'gGHIJKLM', '×': 'HJKM', '%': 'FJKC', '&': 'AHJDEM', '#': 'BCDgGIL', '$': 'ACDFgGIL', '<': 'JM', '>': 'HK', '(': 'JM', ')': 'HK', '[': 'ADEF', ']': 'ABCD', '?': 'ABGL', '¿': 'DEgI', 'ß': 'ABCDILG', 'Ø': 'ABCDEFJK', 'Æ': 'AEFgGILD', 'Œ': 'ADEFGIL', 'Ł': 'DEFJ', 'Đ': 'ABCDILg', '♪': 'ILGC', '♫': 'ABCEF', '': 'ABCDEFgGHIJKLM',
};
const LLETRA_LCD = '"Segments Retro", ' + LLETRA;
(() => {
  if (typeof FontFace === 'undefined') return;
  const M = 44, g = 9, X = [44, 250, 456], Y = [44, 360, 676];
  const hor = (a, b, y) => [[a + g, y], [a + g + M, y + M], [b - g - M, y + M], [b - g, y], [b - g - M, y - M], [a + g + M, y - M]];
  const ver = (x, a, b) => [[x, a + g], [x - M, a + g + M], [x - M, b - g - M], [x, b - g], [x + M, b - g - M], [x + M, a + g + M]];
  const raig = (x0, y0, x1, y1, w = 34) => { const d = Math.hypot(x1 - x0, y1 - y0), a = -(y1 - y0) / d * w, b = (x1 - x0) / d * w; return [[x0 + a, y0 + b], [x1 + a, y1 + b], [x1 - a, y1 - b], [x0 - a, y0 - b]]; };
  const quadre = (x, y, m = 48) => [[x - m, y - m], [x - m, y + m], [x + m, y + m], [x + m, y - m]];
  const S = { A: hor(X[0], X[2], Y[2]), D: hor(X[0], X[2], Y[0]), g: hor(X[0], X[1], Y[1]), G: hor(X[1], X[2], Y[1]), E: ver(X[0], Y[0], Y[1]), F: ver(X[0], Y[1], Y[2]), C: ver(X[2], Y[0], Y[1]), B: ver(X[2], Y[1], Y[2]), I: ver(X[1], Y[1], Y[2] - M), L: ver(X[1], Y[0] + M, Y[1]), H: raig(122, 602, 203, 438), J: raig(378, 602, 297, 438), K: raig(122, 118, 203, 282), M: raig(378, 118, 297, 282) };
  const MARQUES = { '̀': [raig(190, 890, 300, 790, 32)], '́': [raig(310, 890, 200, 790, 32)], '̂': [raig(160, 790, 250, 880, 30), raig(340, 790, 250, 880, 30)], '̃': [raig(130, 830, 370, 850, 32)], '̄': [raig(130, 840, 370, 840, 32)], '̈': [quadre(160, 835, 42), quadre(340, 835, 42)], '̊': [quadre(250, 840, 48)], '̌': [raig(160, 890, 250, 800, 30), raig(340, 890, 250, 800, 30)], '̧': [raig(260, -20, 200, -140, 30)] };
  const ESTRETS = { '.': [quadre(90, 48)], ',': [quadre(90, 48), raig(98, 0, 60, -110, 28)], ':': [quadre(90, 190), quadre(90, 500)], ';': [quadre(90, 500), quadre(90, 190), raig(98, 140, 60, 30, 28)], '!': [quadre(90, 48), ver(90, 130, 730)], '¡': [quadre(90, 672), ver(90, -10, 590)] };
  const glifs = [{ p: [], a: 640 }, { p: [], a: 420 }], mapa = new Map([[32, 1], [160, 1]]), posa = (ch, p, a) => { const i = glifs.push({ p, a }) - 1; for (const q of new Set([ch, ch.toLowerCase()])) if (q.length === 1 && !mapa.has(q.charCodeAt(0))) mapa.set(q.charCodeAt(0), i); };
  for (const ch in SEGMENTS_LCD) posa(ch, [...SEGMENTS_LCD[ch]].map(q => S[q]), 640); for (const ch in ESTRETS) posa(ch, ESTRETS[ch], 250); posa('…', [quadre(90, 48), quadre(250, 48), quadre(410, 48)], 560);
  for (let n = 0xC0; n < 0x180; n++) { const ch = String.fromCharCode(n), [base, ...m] = ch.toUpperCase().normalize('NFD'); if (m.length && SEGMENTS_LCD[base] && m.every(q => MARQUES[q]) && ch === ch.toUpperCase()) posa(ch, [...[...SEGMENTS_LCD[base]].map(q => S[q]), ...m.flatMap(q => MARQUES[q])], 640); }
  const bytes = f => { const o = [], w = { u8: v => { o.push(v & 255); return w; }, u16: (...l) => { for (const v of l) o.push(v >> 8 & 255, v & 255); return w; }, u32: (...l) => { for (const v of l) o.push(v >>> 24 & 255, v >>> 16 & 255, v >>> 8 & 255, v & 255); return w; }, n: () => o.length, o }; f(w); return o; };
  const loca = [0], glyf = []; let maxP = 0, maxC = 0;
  for (const q of glifs) {
    if (q.p.length) {
      const ctr = q.p.map(c => { const r = c.map(([x, y]) => [Math.round(x + 48 + y * 0.1), Math.round(y)]); const area = r.reduce((a, [x, y], i) => { const [X1, Y1] = r[(i + 1) % r.length]; return a + x * Y1 - X1 * y; }, 0); return area > 0 ? r.reverse() : r; }), pts = ctr.flat(), xs = pts.map(v => v[0]), ys = pts.map(v => v[1]); maxP = Math.max(maxP, pts.length); maxC = Math.max(maxC, ctr.length); q.xMin = Math.min(...xs);
      const b = bytes(w => { w.u16(ctr.length, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)); let e = -1; for (const c of ctr) w.u16(e += c.length); w.u16(0); for (const _ of pts) w.u8(1); let a = 0; for (const x of xs) { w.u16(x - a); a = x; } a = 0; for (const y of ys) { w.u16(y - a); a = y; } }); while (b.length % 4) b.push(0); for (const v of b) glyf.push(v);
    }
    loca.push(glyf.length);
  }
  const codis = [...mapa.keys()].sort((a, b) => a - b), N = glifs.length, nom = t => [...t].flatMap(c => [0, c.charCodeAt(0)]), noms = [[1, 'Segments Retro'], [2, 'Regular'], [3, 'Segments Retro 1'], [4, 'Segments Retro'], [5, 'Version 1.0'], [6, 'SegmentsRetro']];
  const taules = {
    'OS/2': bytes(w => { w.u16(4, 600, 400, 5, 0, 600, 600, 0, 100, 600, 600, 0, 300, 50, 300, 0); for (let i = 0; i < 10; i++) w.u8(0); w.u32(3, 0, 0, 0, 0x20202020).u16(0x40, codis[0], codis[codis.length - 1], 930, -200, 0, 930, 200).u32(1, 0).u16(720, 720, 0, 32, 1); }),
    cmap: bytes(w => { const n = codis.length + 1, p = 2 ** Math.floor(Math.log2(n)); w.u16(0, 1, 3, 1).u32(12).u16(4, 16 + n * 8, 0, n * 2, p * 2, Math.log2(p), (n - p) * 2, ...codis, 0xFFFF, 0, ...codis, 0xFFFF, ...codis.map(q => mapa.get(q) - q), 1); for (let i = 0; i < n; i++) w.u16(0); }),
    glyf, head: bytes(w => w.u32(0x10000, 0x10000, 0, 0x5F0F3CF5).u16(3, 1000).u32(0, 0, 0, 0).u16(0, -200, 700, 930, 0, 8, 2, 1, 0)),
    hhea: bytes(w => w.u32(0x10000).u16(930, -200, 0, 640, 0, 0, 700, 1, 0, 0, 0, 0, 0, 0, 0, N)), hmtx: bytes(w => glifs.forEach(q => w.u16(q.a, q.xMin || 0))), loca: bytes(w => w.u32(...loca)),
    maxp: bytes(w => w.u32(0x10000).u16(N, maxP, maxC, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)),
    name: bytes(w => { w.u16(0, noms.length, 6 + noms.length * 12); let o = 0; for (const [id, t] of noms) { w.u16(3, 1, 0x409, id, t.length * 2, o); o += t.length * 2; } for (const [, t] of noms) for (const v of nom(t)) w.u8(v); }),
    post: bytes(w => w.u32(0x30000, 0).u16(-100, 50).u32(0, 0, 0, 0, 0)),
  };
  const ids = Object.keys(taules), nt = ids.length, pot = 2 ** Math.floor(Math.log2(nt)), tot = []; let on = 12 + nt * 16;
  const suma = b => { let s = 0; for (let i = 0; i < b.length; i += 4) s = (s + ((b[i] << 24 | (b[i + 1] || 0) << 16 | (b[i + 2] || 0) << 8 | (b[i + 3] || 0)) >>> 0)) >>> 0; return s; };
  const cap0 = bytes(w => { w.u32(0x10000).u16(nt, pot * 16, Math.log2(pot), (nt - pot) * 16); for (const id of ids) { const t = taules[id], l = t.length; w.u32(id.split('').reduce((a, c) => (a << 8 | c.charCodeAt(0)) >>> 0, 0), suma(t), on, l); on += l + 3 & ~3; } });
  for (const v of cap0) tot.push(v); for (const id of ids) { for (const v of taules[id]) tot.push(v); while (tot.length % 4) tot.push(0); }
  try { const ff = new FontFace('Segments Retro', new Uint8Array(tot).buffer); document.fonts.add(ff); ff.load().catch(e => console.warn('Lletra LCD:', e)); } catch (e) {   }
})();
const N = 4096;
const FREQ_MIN = 45, FREQ_MAX = 15000;
const comandaments = { greus: 0, aguts: 0, balanc: 0, actiu: true, nit: false };
const audio = {
  ctx: null, font: 'DEMO', inici: 0, guany: 1, sensibilitat: 1,
  canco: null, posicio: 0, node: null, ctxInici: 0, posInici: 0,
  analitzadors: null, divisor: null, origen: null, mostreig: 44100,
  flux: null, peticio: 0, element: null, volum: 0.6, guanyDemo: null,
};
async function creaCanco() {
  if (audio.canco) return;
  const sr = 44100, temps = 60 / 108, compas = temps * 4, durada = compas * 8, cua = 1.5;
  const c = new OfflineAudioContext(2, Math.ceil((durada + cua) * sr), sr);
  const sortida = c.createDynamicsCompressor(); sortida.connect(c.destination);
  const nota = m => 440 * Math.pow(2, (m - 69) / 12);
  const soroll = c.createBuffer(1, sr, sr);
  { const d = soroll.getChannelData(0); let s = 7; for (let i = 0; i < sr; i++) { s = s * 16807 % 2147483647; d[i] = s / 1073741823.5 - 1; } }
  const toca = (font, t, dur, vol, { filtre, freq = 1000, q = 0.7, fins, pan = 0, atac = 0.004 } = {}) => {
    let n = font;
    if (filtre) {
      const f = c.createBiquadFilter(); f.type = filtre; f.Q.value = q;
      f.frequency.setValueAtTime(freq, t); if (fins) f.frequency.exponentialRampToValueAtTime(fins, t + dur);
      n.connect(f); n = f;
    }
    const g = c.createGain();
    g.gain.value = 0; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + atac); g.gain.exponentialRampToValueAtTime(0.0004, t + dur);
    n.connect(g);
    const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(sortida);
    font.start(t); font.stop(t + dur + 0.02);
  };
  const osc = (tipus, f, desafina = 0) => { const o = c.createOscillator(); o.type = tipus; o.frequency.value = f; o.detune.value = desafina; return o; };
  const sor = () => { const s = c.createBufferSource(); s.buffer = soroll; s.loop = true; return s; };
  const acords = [[50, 57, 60, 65], [46, 53, 57, 62], [53, 57, 60, 67], [48, 55, 59, 64]];
  for (let k = 0; k < 8; k++) {
    const t0 = k * compas, ac = acords[k % 4], calma = k === 4 || k === 5;
    for (const [i, m] of ac.entries()) for (const d of [-9, 9])
      toca(osc('sawtooth', nota(m + 12), d), t0, compas * 1.05, 0.05, { filtre: 'lowpass', freq: 500, fins: calma ? 3800 : 1600, pan: (i - 1.5) * 0.4 * Math.sign(d), atac: 0.15 });
    for (let p = 0; p < 16; p++) {
      const t = t0 + p * temps / 4;
      if ([0, 3, 6, 8, 11, 14].includes(p)) toca(osc('sawtooth', nota(ac[0] - 12)), t, 0.28, calma ? 0.16 : 0.34, { filtre: 'lowpass', freq: 900, fins: 110, q: 4 });
      if (!calma && p % 4 === 0) { const o = osc('sine', 150); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(46, t + 0.11); toca(o, t, 0.34, 0.9); }
      if (!calma && (p === 4 || p === 12)) toca(sor(), t, 0.2, 0.34, { filtre: 'bandpass', freq: 1900, q: 0.6 });
      if (!calma || p % 4 === 2) toca(sor(), t, p % 4 === 2 ? 0.16 : 0.045, p % 4 === 2 ? 0.15 : 0.09, { filtre: 'highpass', freq: 7500, pan: p % 2 ? 0.45 : -0.3 });
      if ((p * 5 + k * 3) % 8 < 4) {
        const m = ac[(p * 3 + k) % 4] + (p % 8 > 4 ? 36 : 24), dreta = p % 2 ? 0.6 : -0.6;
        toca(osc('square', nota(m)), t, 0.3, 0.085, { filtre: 'lowpass', freq: 5200, fins: 1200, pan: dreta });
        toca(osc('square', nota(m)), t + temps * 0.75, 0.3, 0.035, { filtre: 'lowpass', freq: 3000, fins: 900, pan: -dreta });
      }
    }
  }
  const r = await c.startRendering();
  const L = Math.round(durada * sr), canals = [r.getChannelData(0), r.getChannelData(1)];
  let pic = 0;
  for (const ch of canals) {
    for (let i = L; i < ch.length; i++) ch[i - L] += ch[i];
    for (let i = 0; i < L; i++) pic = Math.max(pic, Math.abs(ch[i]));
  }
  const net = new AudioBuffer({ numberOfChannels: 2, length: L, sampleRate: sr });
  canals.forEach((ch, i) => { const d = net.getChannelData(i); for (let j = 0; j < L; j++) d[j] = ch[j] * 0.85 / pic; });
  audio.canco = net;
}
async function contextAudio() {
  if (!audio.ctx) audio.ctx = new (window.AudioContext || window.webkitAudioContext)();
  await audio.ctx.resume();
  return audio.ctx;
}
async function engegaSoDemo() {
  if (!audio.canco || audio.node) return;
  const ctx = await contextAudio();
  if (audio.node || audio.font !== 'DEMO') return;
  const n = ctx.createBufferSource(); n.buffer = audio.canco; n.loop = true;
  const g = ctx.createGain(); g.gain.value = audio.volum; audio.guanyDemo = g; n.connect(g); const so = creaCadena(ctx); g.connect(so.entrada); so.sortida.connect(ctx.destination);
  audio.posInici = audio.posicio; audio.ctxInici = ctx.currentTime;
  n.start(0, audio.posicio % audio.canco.duration);
  audio.node = n; audio.cadena = so; audio.demoParada = false;
}
function aturaSoDemo() {
  if (!audio.node) return;
  audio.node.stop(); audio.node.disconnect(); audio.node = null;
  audio.cadena.sortida.disconnect(); cadenes.delete(audio.cadena); audio.cadena = null;
}
function connectaAnalisi(node) {
  desconnectaAnalisi();
  const ctx = node.context, divisor = ctx.createChannelSplitter(2);
  node.connect(divisor);
  audio.analitzadors = [0, 1].map(i => { const a = ctx.createAnalyser(); a.fftSize = N; divisor.connect(a, i); return a; });
  audio.origen = node; audio.divisor = divisor; audio.mostreig = ctx.sampleRate;
}
function desconnectaAnalisi() {
  if (!audio.divisor) return;
  audio.origen.disconnect(audio.divisor); audio.divisor.disconnect();
  audio.origen = audio.divisor = audio.analitzadors = null;
}
async function engegaEntrada(dispositiu, enPerdre) {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw new DOMException('', 'SenseHttps');
  const torn = ++audio.peticio;
  const ctx = await contextAudio();
  const flux = await navigator.mediaDevices.getUserMedia({ audio: {
    deviceId: dispositiu ? { exact: dispositiu } : undefined, channelCount: { ideal: 2 },
    echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
  if (torn !== audio.peticio) { flux.getTracks().forEach(p => p.stop()); return false; }
  tancaFlux(); aturaSoDemo();
  connectaAnalisi(ctx.createMediaStreamSource(flux));
  audio.flux = flux; audio.font = 'ENTRADA'; audio.inici = performance.now(); audio.guany = 4;
  flux.getAudioTracks()[0].onended = () => { if (audio.flux === flux) { tornaADemo(); enPerdre(); } };
  return true;
}
function tancaFlux() {
  if (!audio.flux) return;
  audio.flux.getTracks().forEach(p => { p.onended = null; p.stop(); });
  audio.flux = null;
  desconnectaAnalisi();
}
function tornaADemo() {
  audio.peticio++;
  tancaFlux();
  audio.font = 'DEMO'; audio.guany = 1; audio.inici = performance.now();
}
const COS = new Float32Array(N / 2), SIN = new Float32Array(N / 2), HANN = new Float32Array(N), GIR = new Uint16Array(N);
for (let i = 0; i < N / 2; i++) { COS[i] = Math.cos(2 * Math.PI * i / N); SIN[i] = -Math.sin(2 * Math.PI * i / N); }
for (let i = 0, bits = Math.log2(N); i < N; i++) { HANN[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / N); GIR[i] = (GIR[i >> 1] >> 1) | ((i & 1) << (bits - 1)); }
function fft(re, im) {
  for (let i = 0; i < N; i++) { const j = GIR[i]; if (j > i) { let a = re[i]; re[i] = re[j]; re[j] = a; a = im[i]; im[i] = im[j]; im[j] = a; } }
  for (let mida = 2; mida <= N; mida *= 2) {
    const mig = mida / 2, pas = N / mida;
    for (let i = 0; i < N; i += mida) for (let j = 0, k = 0; j < mig; j++, k += pas) {
      const a = i + j, b = a + mig, tr = re[b] * COS[k] - im[b] * SIN[k], ti = re[b] * SIN[k] + im[b] * COS[k];
      re[b] = re[a] - tr; im[b] = im[a] - ti; re[a] += tr; im[a] += ti;
    }
  }
}
const re = new Float32Array(N), im = new Float32Array(N);
const mags = { mono: new Float32Array(N / 2), esq: new Float32Array(N / 2), dre: new Float32Array(N / 2) };
const memoria = new Map();
const dades = {
  t: 0, dt: 0.016, temps: 0, font: 'DEMO', titol: '', durada: 0, sona: true, caratula: null, mostreig: 44100, cop: 0,
  ones: { esq: new Float32Array(N), dre: new Float32Array(N) }, nivell: { esq: 0, dre: 0 }, bandes: donaBandes, comandaments,
};
function ordenaDemo(id) {
  const sonava = !!audio.node || audio.demoSonava; aturaSoDemo();
  if (id === 'pausa') { audio.demoParada = true; audio.demoSonava = sonava; return; }
  if (id === 'sona') audio.demoParada = false; else audio.posicio = id === 'enrere' ? Math.max(0, audio.posicio - 10) : id === 'endavant' ? audio.posicio + 10 : 0;
  if (!audio.demoParada) { audio.demoSonava = false; if (sonava) engegaSoDemo(); } else audio.demoSonava = sonava;
}
const cua = { anterior: null, seguent: null, posicio: null };
function vesA(f) {
  const el = audio.element; if (cua.posicio && cua.posicio(f)) return;
  if (audio.font === 'DEMO') { const sonava = !!audio.node; aturaSoDemo(); audio.posicio = f * 180; if (sonava) engegaSoDemo(); } else if (el && el.duration && isFinite(el.duration)) el.currentTime = f * el.duration;
}
function ordena(id) {
  if (id.startsWith('escena')) return;
  const el = audio.element; if (cua[id]) return cua[id](); if (audio.font === 'DEMO') return ordenaDemo(id); if (!el) return;
  if (id === 'sona') { const p = el.play(); if (p) p.catch(() => {}); } else if (id === 'pausa') el.pause();
  else if (id === 'anterior') el.currentTime = 0;
  else if (id === 'enrere' || id === 'endavant') el.currentTime = limita(el.currentTime + (id === 'enrere' ? -10 : 10), 0, Math.max(0, (el.duration || 1e9) - 1));
}
let caratulaSrc = '', caratulaImg = null;
function agafaCaratula(m) {
  const l = m && m.artwork, src = l && l.length ? l[l.length - 1].src : '';
  if (src !== caratulaSrc) {
    caratulaSrc = src; caratulaImg = null;
    if (src) { const i = new Image(); i.onload = () => { if (caratulaSrc === src) caratulaImg = i; }; i.src = src; }
  }
  return caratulaImg;
}
let greusMitjana = 0, ultimCop = 0;
function analitza(ara, dt) {
  const { esq, dre } = dades.ones;
  dades.t = ara / 1000; dades.font = audio.font;
  if (audio.font === 'DEMO') {
    dades.titol = TXT('Cançó de demostració'); dades.durada = 180; dades.sona = !audio.demoParada; dades.caratula = null;
    if (audio.node) audio.posicio = Math.max(0, audio.posInici + audio.ctx.currentTime - audio.ctxInici - (audio.ctx.outputLatency || 0));
    else if (dades.sona) audio.posicio += dt;
    dades.temps = audio.posicio;
    if (!dades.sona) { esq.fill(0); dre.fill(0); }
    else if (audio.canco) {
      const a = audio.canco.getChannelData(0), b = audio.canco.getChannelData(1), L = a.length;
      dades.mostreig = audio.canco.sampleRate; const [ge, gd] = guanysBalanc();
      let p = (Math.floor(audio.posicio * dades.mostreig) - N) % L; if (p < 0) p += L;
      for (let i = 0; i < N; i++) { esq[i] = a[p] * ge; dre[i] = b[p] * gd; if (++p === L) p = 0; }
    }
  } else {
    if (audio.font === TXT('MUSICA')) {
      const m = navigator.mediaSession && navigator.mediaSession.metadata;
      dades.temps = audio.element ? audio.element.currentTime || 0 : 0;
      dades.titol = !audio.element || !audio.element.currentSrc ? TXT('Posa música per començar') : m && m.title ? m.title + (m.artist ? ' - ' + m.artist : '') : TXT('Música');
      dades.durada = audio.element && isFinite(audio.element.duration) ? audio.element.duration : 0;
      dades.sona = !!audio.element && !audio.element.paused;
      dades.caratula = agafaCaratula(m);
    } else { dades.temps = (ara - audio.inici) / 1000; dades.titol = TXT("Entrada d'àudio"); dades.durada = 0; dades.sona = true; dades.caratula = null; }
    dades.mostreig = audio.mostreig;
    if (audio.analitzadors) { audio.analitzadors[0].getFloatTimeDomainData(esq); audio.analitzadors[1].getFloatTimeDomainData(dre); }
    else { esq.fill(0); dre.fill(0); }
    if (dre.every(v => v === 0)) dre.set(esq);
    let pic = 0; for (let i = 0; i < N; i++) pic = Math.max(pic, Math.abs(esq[i]), Math.abs(dre[i]));
    const ideal = limita(0.8 / (pic + 1e-5), 0.5, 40);
    audio.guany += (ideal - audio.guany) * Math.min(1, dt * (ideal < audio.guany ? 8 : pic > 0.002 ? 0.35 : 0));
  }
  const g = audio.guany * audio.sensibilitat;
  let se = 0, sd = 0;
  for (let i = 0; i < N; i++) {
    esq[i] *= g; dre[i] *= g;
    re[i] = esq[i] * HANN[i]; im[i] = dre[i] * HANN[i];
    if (i >= N / 2) { se += esq[i] * esq[i]; sd += dre[i] * dre[i]; }
  }
  fft(re, im);
  for (let i = 1; i < N / 2; i++) {
    const j = N - i, er = (re[i] + re[j]) / 2, ei = (im[i] - im[j]) / 2, dr = (im[i] + im[j]) / 2, di = (re[j] - re[i]) / 2;
    const q = audio.font === 'DEMO' ? corbaEq[i] : 1;
    mags.esq[i] = q * Math.hypot(er, ei) * 4 / N; mags.dre[i] = q * Math.hypot(dr, di) * 4 / N; mags.mono[i] = q * Math.hypot(er + dr, ei + di) * 2 / N;
  }
  for (const [k, s] of [['esq', se], ['dre', sd]]) {
    const v = limita((10 * Math.log10(s / (N / 2) + 1e-9) + 36) / 32, 0, 1);
    dades.nivell[k] = v > dades.nivell[k] ? v : Math.max(v, dades.nivell[k] - dt * 1.3);
  }
  let greus = 0; const hz = dades.mostreig / N;
  for (let k = Math.round(40 / hz); k <= 130 / hz; k++) greus = Math.max(greus, mags.mono[k]);
  dades.cop *= Math.exp(-dt / 0.16);
  if (greus > greusMitjana * 1.3 && greus > 0.06 && dades.t - ultimCop > 0.24) { dades.cop = 1; ultimCop = dades.t; }
  greusMitjana += (greus - greusMitjana) * Math.min(1, dt * 3);
}
function donaBandes(n, caiguda = 1.4, canal = 'mono') {
  const clau = n + '/' + caiguda + canal, mag = mags[canal];
  let e = memoria.get(clau);
  if (!e) memoria.set(clau, e = { t: -1, v: new Float32Array(n) });
  if (e.t === dades.t) return e.v;
  const dt = limita(dades.t - e.t, 0, 0.1); e.t = dades.t;
  const hz = dades.mostreig / N, rao = Math.log(FREQ_MAX / FREQ_MIN) / n;
  for (let i = 0; i < n; i++) {
    const a = FREQ_MIN * Math.exp(rao * i) / hz, b = FREQ_MIN * Math.exp(rao * (i + 1)) / hz;
    let m = 0;
    if (b - a < 2) { const c = (a + b) / 2, k = Math.floor(c); m = mag[k] + (mag[k + 1] - mag[k]) * (c - k); }
    else for (let k = Math.ceil(a); k < b; k++) if (mag[k] > m) m = mag[k];
    const dB = 20 * Math.log10(m + 1e-7) + 3.6 * Math.log2((a + b) / 2 * hz / 1000);
    const v = limita((dB + 58) / 46, 0, 1);
    e.v[i] = v > e.v[i] ? e.v[i] + (v - e.v[i]) * Math.min(1, dt * 35) : Math.max(v, e.v[i] - caiguda * dt);
  }
  return e.v;
}
const freqDeBanda = (i, n) => FREQ_MIN * Math.pow(FREQ_MAX / FREQ_MIN, (i + 0.5) / n);
const etiquetaFreq = f => f < 1000 ? String(f < 100 ? Math.round(f / 5) * 5 : Math.round(f / 10) * 10) : Math.round(f / 1000) + 'K';
const FREQS_EQ = [31, 62, 125, 250, 500, 1000, 2000, 4000, 8000, 16000], DB_EQ = 12;
const PRESETS_EQ = {
  Pla: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Més greus': [6, 5, 4, 2, 0, 0, 0, 0, 0, 0],
  'Més aguts': [0, 0, 0, 0, 0, 1, 2, 4, 5, 6],
  Rock: [4, 3, 2, 0, -1, -1, 1, 3, 4, 4],
  Pop: [-1, 0, 2, 3, 3, 2, 1, 0, 0, -1],
  Jazz: [3, 2, 1, 2, -1, -1, 0, 1, 2, 3],
  Clàssica: [3, 2, 1, 0, 0, 0, -1, 1, 2, 3],
  Veu: [-4, -3, -1, 1, 3, 4, 4, 3, 1, -1],
};
const ajustos = { actiu: true, greus: 0, aguts: 0, eq: PRESETS_EQ.Pla.slice(), balanc: 0, nit: false };
try {
  const a = JSON.parse(localStorage.getItem('pantalla-cotxe.so') || '{}');
  if (Array.isArray(a.eq) && a.eq.length === 10) ajustos.eq = a.eq.map(x => limita(+x || 0, -DB_EQ, DB_EQ));
  for (const k of ['greus', 'aguts']) ajustos[k] = limita(+a[k] || 0, -DB_EQ, DB_EQ);
  ajustos.actiu = a.actiu !== false; ajustos.balanc = limita(+a.balanc || 0, -1, 1); ajustos.nit = !!a.nit;
} catch (e) {}
const guanysFiltres = () => ajustos.actiu ? [ajustos.greus, ajustos.aguts, ...ajustos.eq] : Array(12).fill(0);
const ajustosNeutres = () => !ajustos.actiu || (guanysFiltres().every(x => !x) && !ajustos.balanc && !ajustos.nit);
const guanysBalanc = () => { const b = ajustos.actiu ? ajustos.balanc : 0; return [limita(1 - b, 0, 1), limita(1 + b, 0, 1)]; };
const creaFiltres = ctx => [['lowshelf', 180], ['highshelf', 4500], ...FREQS_EQ.map(f => ['peaking', f])].map(([tipus, f]) => { const n = ctx.createBiquadFilter(); n.type = tipus; n.frequency.value = Math.min(f, ctx.sampleRate * 0.45); n.Q.value = 1.41; return n; });
const cadenes = new Set();
function creaCadena(ctx) {
  const entrada = ctx.createGain(), filtres = creaFiltres(ctx), separa = ctx.createChannelSplitter(2), costats = [ctx.createGain(), ctx.createGain()], ajunta = ctx.createChannelMerger(2), comp = ctx.createDynamicsCompressor(), sortida = ctx.createGain();
  entrada.channelCount = 2; entrada.channelCountMode = 'explicit';
  filtres.reduce((a, f) => a.connect(f), entrada).connect(separa);
  costats.forEach((g, i) => { separa.connect(g, i); g.connect(ajunta, 0, i); });
  comp.threshold.value = -32; comp.ratio.value = 5; comp.knee.value = 20; comp.attack.value = 0.01; comp.release.value = 0.3;
  comp.connect(sortida); ajunta.connect(sortida);
  let nit = false;
  const cadena = {
    entrada, sortida,
    aplica(deCop) {
      const eq = guanysFiltres(), posa = (param, x) => { if (deCop) param.value = x; else param.setTargetAtTime(x, ctx.currentTime, 0.03); };
      posa(entrada.gain, 1 / Math.max(1, picCorba));
      filtres.forEach((f, i) => posa(f.gain, eq[i])); guanysBalanc().forEach((x, i) => posa(costats[i].gain, x));
      const vol = ajustos.actiu && ajustos.nit;
      if (vol !== nit) { ajunta.disconnect(); ajunta.connect(vol ? comp : sortida); nit = vol; }
    },
  };
  cadena.aplica(true); cadenes.add(cadena); return cadena;
}
const corbaEq = new Float32Array(N / 2).fill(1);
let filtresCorba = null, picCorba = 1;
function calculaCorba() {
  corbaEq.fill(1); picCorba = 1; if (ajustosNeutres()) return;
  if (!filtresCorba) filtresCorba = creaFiltres(new OfflineAudioContext(1, 1, 44100));
  const f = Float32Array.from(corbaEq, (_, i) => i * 44100 / N), m = new Float32Array(N / 2), fase = new Float32Array(N / 2);
  const guanys = guanysFiltres(); filtresCorba.forEach((n, i) => { n.gain.value = guanys[i]; n.getFrequencyResponse(f, m, fase); for (let k = 0; k < N / 2; k++) corbaEq[k] *= m[k]; });
  picCorba = corbaEq.reduce((a, b) => Math.max(a, b));
}
const enCanviarSo = new Set();
function aplicaAjustos() {
  const { greus, aguts, balanc, actiu, nit } = ajustos;
  comandaments.greus = greus / DB_EQ; comandaments.aguts = aguts / DB_EQ;
  Object.assign(comandaments, { balanc, actiu, nit });
  calculaCorba(); cadenes.forEach(c => c.aplica()); enCanviarSo.forEach(f => f());
  try { localStorage.setItem('pantalla-cotxe.so', JSON.stringify(ajustos)); } catch (e) {}
}
const volumActual = () => audio.element ? Math.cbrt(audio.element.volume) : audio.volum;
function canviaComandament(id, x) {
  const zero = v => Math.abs(v) < 0.06 ? 0 : limita(v, -1, 1);
  if (id === 'volum') { const v = limita((x + 1) / 2, 0, 1); if (audio.element) { audio.element.muted = false; audio.element.volume = v ** 3; } else { audio.volum = v; if (audio.guanyDemo) audio.guanyDemo.gain.value = v; } return; }
  if (id === 'actiu' || id === 'nit') ajustos[id] = !ajustos[id];
  else if (id === 'balanc') ajustos.balanc = zero(x);
  else if (id === 'zero') { ajustos.eq = PRESETS_EQ.Pla.slice(); ajustos.greus = ajustos.aguts = ajustos.balanc = 0; }
  else if (typeof id === 'number') ajustos.eq[id] = Math.round(zero(x) * DB_EQ);
  else ajustos[id] = Math.round(zero(x) * DB_EQ);
  aplicaAjustos();
}
const valorComandament = id => id === 'volum' ? volumActual() * 2 - 1 : typeof id === 'number' ? ajustos.eq[id] / DB_EQ : comandaments[id];
aplicaAjustos();
function estilFosfor(P, v = 1) {
  const BANDES = [12, 20, 32][v], FILES = 22;
  let ctx, W, H, p, capa, cc, fons, vidre, brilla, g;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      p = Math.max(0.5, Math.round(Math.min(W / 240, H / 160) * 2) / 2);
      const m = Math.round(Math.min(W, H) * 0.07);
      capa = nouLlenc(W, H); cc = capa.getContext('2d', { alpha: false });
      brilla = creaResplendor(W, H);
      const dalt = m + p * 26, baix = H - m - p * 38;
      g = { m, dalt, baix, x0: m + p * 20, ample: W - 2 * m - p * 20 };
      g.pas = g.ample / BANDES; g.fila = (baix - dalt) / FILES;
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d'), gr = f.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) * 0.55);
      gr.addColorStop(0, P.fons[0]); gr.addColorStop(1, P.fons[1]);
      f.fillStyle = gr; f.fillRect(0, 0, W, H);
      f.fillStyle = P.mig; f.fillRect(m, m + p * 20, W - 2 * m, Math.max(1, p * 0.6));
      [['0', 0], ['-12', 0.27], ['-24', 0.53], ['-36', 0.8]].forEach(([t, k]) => {
        const y = dalt + (baix - dalt) * k;
        escriuPunts(f, t, g.x0 - p * 4 - ampleText(t) * p * 0.8, y - p * 2.8, p * 0.8, P.fix);
        f.fillStyle = P.tenue; f.fillRect(g.x0, y, g.ample, Math.max(1, p * 0.4));
      });
      for (let i = 1; i < BANDES; i += Math.round(BANDES / 7)) {
        const t = etiquetaFreq(freqDeBanda(i, BANDES));
        escriuPunts(f, t, g.x0 + g.pas * (i + 0.37) - ampleText(t) * p * 0.4, baix + p * 4, p * 0.8, P.fix);
      }
      escriuPunts(f, TXT('ESQ'), m, H - m - p * 18, p, P.fix); escriuPunts(f, TXT('DRE'), m, H - m - p * 7, p, P.fix);
      vidre = nouLlenc(W, H);
      const v = vidre.getContext('2d'), salt = Math.max(2, Math.round(H / 300));
      v.fillStyle = `rgba(0,0,0,${P.paper ? 0.12 : 0.34})`;
      for (let y = 0; y < H; y += salt) v.fillRect(0, y, W, salt / 2);
      if (!P.paper) {
        const vo = v.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.4, W / 2, H / 2, Math.hypot(W, H) * 0.54);
        vo.addColorStop(0, 'rgba(0,0,0,0)'); vo.addColorStop(1, 'rgba(0,0,0,.72)');
        v.fillStyle = vo; v.fillRect(0, 0, W, H);
      }
    },
    draw(d) {
      cc.fillStyle = `rgba(0,0,0,${1 - Math.exp(-d.dt / 0.17)})`; cc.fillRect(0, 0, W, H);
      const b = d.bandes(BANDES, 6), ample = g.pas * 0.74, alt = g.fila * 0.66;
      cc.fillStyle = P.mig; cc.beginPath();
      for (let i = 0; i < BANDES; i++) for (let k = 0, n = Math.round(b[i] * FILES); k < n - 1; k++) cc.rect(g.x0 + i * g.pas, g.baix - (k + 1) * g.fila, ample, alt);
      cc.fill();
      cc.fillStyle = P.viu; cc.beginPath();
      for (let i = 0; i < BANDES; i++) cc.rect(g.x0 + i * g.pas, g.baix - Math.max(1, Math.round(b[i] * FILES)) * g.fila, ample, alt);
      cc.fill();
      const x0 = g.m + p * 22, n = Math.floor((W - g.m - x0) / (p * 4));
      cc.fillStyle = P.fix; cc.beginPath();
      [d.nivell.esq, d.nivell.dre].forEach((v, c) => { for (let k = 0; k < Math.round(v * n); k++) cc.rect(x0 + k * p * 4, H - g.m - p * (c ? 7 : 18), p * 3, p * 7); });
      cc.fill();
      ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(fons, 0, 0);
      const hora = horaActual();
      escriuPunts(ctx, textCorrent(d.titol, (W - 2 * g.m) / (p * 6) - 7, d.t), g.m, g.m, p, P.viu);
      escriuPunts(ctx, hora, W - g.m - ampleText(hora) * p, g.m, p, P.viu);
      escriuPunts(ctx, d.font + '  ' + minutsSegons(d.temps), g.m, g.m + p * 10.5, p, P.fix);
      ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(capa, 0, 0);
      if (!P.paper) {
        brilla(ctx, capa, 0.5);
        ctx.fillStyle = P.c(60, 1, 0.025); ctx.fillRect(0, (d.t * 0.16 % 1.3 - 0.15) * H, W, H * 0.14);
      }
      ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(vidre, 0, 0);
    },
    destroy() { capa = fons = vidre = brilla = null; },
  };
}
function estilLcd(P, v = 1) {
  const BANDES = [12, 24, 40][v], APAGAT = P.paper ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.2)';
  let ctx, W, H, capa, cc, fons, ratlles, brilla, pics, g, degBarra, degReflex;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const m = Math.min(W, H) * 0.07, dreta = W >= H;
      const hd = Math.min(H * 0.15, W * 0.105);
      g = { m, hd, terra: H * 0.83, dalt: m + hd * (dreta ? 1.95 : 3.1), pas: (W - 2 * m) / BANDES, dreta };
      g.alt = g.terra - g.dalt;
      capa = nouLlenc(W, H); cc = capa.getContext('2d');
      brilla = creaResplendor(W, H); pics = creaPics(BANDES);
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d');
      f.fillStyle = P.focusFosc; f.fillRect(0, 0, W, H);
      if (!P.paper) for (const [x, y, r] of [[0.24, 0.6, 0.62], [0.8, 0.5, 0.58]]) {
        const gr = f.createRadialGradient(W * x, H * y, 0, W * x, H * y, W * r);
        gr.addColorStop(0, P.focus); gr.addColorStop(1, P.c(20, 0.95, 0));
        f.globalAlpha = 0.6; f.fillStyle = gr; f.fillRect(0, 0, W, H);
      }
      f.globalAlpha = 1;
      const yc = g.dalt - hd * 0.42;
      f.strokeStyle = P.c(85, 1, 0.55); f.lineWidth = Math.max(1, H / 420);
      f.beginPath(); f.moveTo(0, yc); f.lineTo(W * 0.52, yc); f.bezierCurveTo(W * 0.6, yc, W * 0.6, yc - hd * 0.3, W * 0.68, yc - hd * 0.3); f.lineTo(W, yc - hd * 0.3); f.stroke();
      f.fillStyle = APAGAT;
      segmentsDe(f, '88:88', m, m, hd);
      for (let i = 0; i < BANDES; i++) f.fillRect(m + i * g.pas, g.dalt, g.pas * 0.76, g.alt);
      degBarra = cc.createLinearGradient(0, g.terra, 0, g.dalt);
      [[0, P.c(60)], [0.45, P.c(72)], [0.8, P.c(89)], [1, '#fff']].forEach(a => degBarra.addColorStop(...a));
      degReflex = ctx.createLinearGradient(0, g.terra, 0, H);
      degReflex.addColorStop(0, P.c(76, 1, 0.38)); degReflex.addColorStop(0.85, P.c(70, 1, 0));
      ratlles = nouLlenc(W, g.alt);
      const r = ratlles.getContext('2d'), salt = Math.max(3, Math.round(g.alt / 44));
      r.fillStyle = P.paper ? '#000' : P.c(24, 0.95, 0.62);
      for (let y = Math.round(g.alt) - salt; y > 0; y -= salt) r.fillRect(0, y, W, Math.max(1, salt * 0.22));
    },
    draw(d) {
      const b = d.bandes(BANDES, 1.5), ample = g.pas * 0.76;
      ctx.drawImage(fons, 0, 0);
      cc.clearRect(0, 0, W, H);
      cc.fillStyle = degBarra; cc.beginPath();
      for (let i = 0; i < BANDES; i++) cc.rect(g.m + i * g.pas, g.terra - b[i] * g.alt, ample, b[i] * g.alt);
      cc.fill();
      cc.globalCompositeOperation = 'source-atop'; cc.drawImage(ratlles, 0, g.terra - ratlles.height); cc.globalCompositeOperation = 'source-over';
      const gp = Math.max(2, g.alt * 0.013);
      cc.fillStyle = '#fff'; cc.beginPath();
      pics(b, d.t, d.dt).forEach((q, i) => cc.rect(g.m + i * g.pas, g.terra - q.v * g.alt - gp * 1.6, ample, gp));
      cc.fill();
      cc.fillStyle = P.clar;
      segmentsDe(cc, horaActual(), g.m, g.m, g.hd);
      const temps = minutsSegons(d.temps), ht = g.hd * 0.56, xt = W - g.m - ampleSegments(temps, ht);
      segmentsDe(cc, temps, xt, g.m, ht);
      const xi = g.dreta ? g.m + g.hd * 3.75 : g.m, yi = g.dreta ? g.m : g.m + g.hd * 1.35, q = g.hd / 15;
      const lliure = (g.dreta ? xt - g.hd * 0.4 : W - g.m) - xi, trams = Math.floor(lliure / (q * 2.9));
      escriuPunts(cc, textCorrent(d.titol, lliure / (q * 6), d.t), xi, yi, q, P.clar);
      [d.nivell.esq, d.nivell.dre].forEach((v, c) => {
        const y = yi + q * (10 + c * 3.4);
        for (let k = 0; k < trams; k++) { cc.fillStyle = k < Math.round(v * trams) ? P.clar : APAGAT; cc.fillRect(xi + k * q * 2.9, y, q * 2.2, q * 2); }
      });
      if (!P.paper) {
        ctx.fillStyle = degReflex; ctx.beginPath();
        for (let i = 0; i < BANDES; i++) ctx.rect(g.m + i * g.pas, g.terra + H * 0.008, ample, b[i] * g.alt * 0.42);
        ctx.fill();
      }
      ctx.drawImage(capa, 0, 0);
      if (!P.paper) brilla(ctx, capa, 0.2);
    },
    destroy() { capa = fons = ratlles = brilla = null; },
  };
}
function estilPixels(P) {
  let ctx, W, H, cel, cols, files, ox, oy, encesos, estat, petit, cp, imatge, capa, cc, reixa, fons, pics, nb, dret, altB;
  const punt = (x, y) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < cols && y < files) encesos[y * cols + x] = 1; };
  const bloc = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) punt(x + i, y + j); };
  const text = (t, x, y, e = 1) => puntsDelText(t, (a, b) => bloc(x + a * e, y + b * e, e, e));
  let tinta, comptat = 0, proxim = 0;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      dret = H > W;
      cel = Math.max(2, Math.floor(dret ? Math.min(W / 72, H / 104) : Math.min(W / 118, H / 72)));
      cols = Math.floor(W * 0.95 / cel); files = Math.floor(H * 0.94 / cel);
      ox = Math.round((W - cols * cel) / 2); oy = Math.round((H - files * cel) / 2);
      encesos = new Uint8Array(cols * files); estat = new Float32Array(cols * files);
      petit = nouLlenc(cols, files); cp = petit.getContext('2d');
      cp.fillStyle = P.tinta; cp.fillRect(0, 0, 1, 1); tinta = cp.getImageData(0, 0, 1, 1).data;
      imatge = cp.createImageData(cols, files);
      capa = nouLlenc(cols * cel, files * cel); cc = capa.getContext('2d'); cc.imageSmoothingEnabled = false;
      altB = dret ? files - 46 : files - 22;
      nb = Math.max(1, Math.floor(((dret ? cols : cols - 42) + 1) / 5)); pics = creaPics(nb, 0.5, 1.2);
      const gruix = Math.max(1, Math.round(cel * 0.13));
      reixa = nouLlenc(capa.width, capa.height);
      const r = reixa.getContext('2d');
      for (let x = 0; x <= cols; x++) r.fillRect(x * cel - gruix, 0, gruix, reixa.height);
      for (let y = 0; y <= files; y++) r.fillRect(0, y * cel - gruix, reixa.width, gruix);
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d'), gr = f.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, Math.hypot(W, H) * 0.56);
      gr.addColorStop(0, P.llum[0]); gr.addColorStop(0.6, P.llum[1]); gr.addColorStop(1, P.llum[2]);
      f.fillStyle = gr; f.fillRect(0, 0, W, H);
      const ap = nouLlenc(capa.width, capa.height), a = ap.getContext('2d');
      a.fillStyle = `rgba(0,0,0,${P.paper ? 0.035 : 0.09})`; a.fillRect(0, 0, ap.width, ap.height);
      a.globalCompositeOperation = 'destination-out'; a.drawImage(reixa, 0, 0);
      f.drawImage(ap, ox, oy);
    },
    draw(d) {
      encesos.fill(0);
      const hora = horaActual();
      text(textCorrent(d.titol, (cols - 34) / 6, d.t), 0, 0); text(hora, cols - ampleText(hora), 0);
      bloc(0, 9, cols, 1);
      const b = d.bandes(nb, 1.6), terra = 12 + altB, n = Math.floor(altB / 3), q = pics(b, d.t, d.dt);
      let total = 0;
      for (let i = 0; i < nb; i++) {
        const k = Math.round(b[i] * n); total += k;
        for (let j = 0; j < k; j++) bloc(i * 5, terra - (j + 1) * 3 + 1, 4, 2);
        bloc(i * 5, terra - Math.max(1, Math.round(q[i].v * n)) * 3 + 1, 4, 1);
      }
      if (d.t > proxim) { comptat = total; proxim = d.t + 0.2; }
      const yt = files - 7 - (dret ? 25 : 0);
      text(TXT('GREUS'), 0, yt); text(TXT('AGUTS'), nb * 5 - 1 - 29, yt);
      const x = dret ? 0 : cols - 36, y = dret ? files - 21 : 13;
      text(TXT('BLOCS'), x, y); text(String(comptat).padStart(3, '0'), x, y + 10, dret ? 1 : 2);
      const x2 = dret ? cols - 29 : x, y2 = dret ? files - 21 : files - 28;
      if (dret || y2 > y + 26) {
        text(minutsSegons(d.temps), x2, y2);
        [d.nivell.esq, d.nivell.dre].forEach((v, c) => { for (let k = 0; k < 10; k++) { const on = k < Math.round(v * 10); bloc(x2 + k * 3, y2 + 11 + c * 6 + (on ? 0 : 3), 2, on ? 4 : 1); } });
      }
      const puja = 1 - Math.exp(-d.dt / 0.025), baixa = 1 - Math.exp(-d.dt / (P.paper ? 0.16 : 0.075)), px = imatge.data;
      for (let i = 0; i < estat.length; i++) {
        estat[i] += (encesos[i] - estat[i]) * (encesos[i] ? puja : baixa);
        px[i * 4] = tinta[0]; px[i * 4 + 1] = tinta[1]; px[i * 4 + 2] = tinta[2]; px[i * 4 + 3] = estat[i] * 240;
      }
      cp.putImageData(imatge, 0, 0);
      cc.globalCompositeOperation = 'copy'; cc.drawImage(petit, 0, 0, capa.width, capa.height);
      cc.globalCompositeOperation = 'destination-out'; cc.drawImage(reixa, 0, 0);
      ctx.drawImage(fons, 0, 0);
      if (!P.paper) {
        const o = Math.max(1, cel * 0.22);
        ctx.globalAlpha = 0.2; ctx.drawImage(capa, ox + o, oy + o * 1.4); ctx.globalAlpha = 1;
      }
      ctx.drawImage(capa, ox, oy);
    },
    destroy() { capa = fons = reixa = petit = imatge = encesos = estat = null; },
  };
}
function estilAgulles(P) {
  const A0 = -0.7, A1 = 0.7;
  const DB = [-20, -10, -7, -5, -3, -1, 0, 1, 2, 3], lloc = dB => Math.pow(10, (dB - 3) / 20 * 0.8);
  let ctx, W, H, fons, caixes, agulles, mida;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const m = Math.min(W, H) * 0.06, horitzontal = W >= H, peu = Math.min(W, H) * 0.1;
      mida = Math.min(W, H) * 0.036;
      const w = horitzontal ? (W - 3 * m) / 2 : W - 2 * m, h = Math.min(w * 0.78, horitzontal ? H - 2 * m - peu : (H - 3 * m - peu) / 2);
      const y0 = (H - peu - (horitzontal ? h : 2 * h + m)) / 2;
      caixes = [0, 1].map(i => ({ x: horitzontal ? m + i * (w + m) : m, y: horitzontal ? y0 : y0 + i * (h + m), w, h }));
      agulles = [0, 1].map(() => ({ a: 0, v: 0, pic: 0 }));
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d');
      f.fillStyle = P.paper ? PAPER : '#0b0b0c'; f.fillRect(0, 0, W, H);
      caixes.forEach((c, i) => {
        const gr = f.createRadialGradient(c.x + w / 2, c.y + h * 0.95, 0, c.x + w / 2, c.y + h * 0.95, w * 0.85);
        gr.addColorStop(0, P.paper ? PAPER : P.c(88)); gr.addColorStop(0.45, P.paper ? PAPER : P.c(74)); gr.addColorStop(1, P.paper ? PAPER : P.c(40));
        f.fillStyle = gr; f.fillRect(c.x, c.y, w, h);
        c.cx = c.x + w / 2; c.cy = c.y + h * 1.04; c.R = Math.min(h * 0.8, w * 0.62);
        const tinta = P.paper ? TINTA : P.c(9, 0.6), roig = P.paper ? TINTA : '#a3160c';
        const arc = (a, b, r, g, color) => { f.strokeStyle = color; f.lineWidth = g; f.beginPath(); f.arc(c.cx, c.cy, r, a - Math.PI / 2, b - Math.PI / 2); f.stroke(); };
        const ang = v => A0 + (A1 - A0) * v, zero = ang(lloc(0));
        arc(A0, zero, c.R, h * 0.006, tinta); arc(zero, A1, c.R, h * 0.026, roig);
        f.textAlign = 'center'; f.textBaseline = 'middle';
        for (const dB of DB) {
          const a = ang(lloc(dB)), s = Math.sin(a), k = -Math.cos(a), r1 = c.R, r2 = c.R * 1.07, r3 = c.R * 1.15;
          f.strokeStyle = f.fillStyle = dB > 0 ? roig : tinta; f.lineWidth = h * 0.009;
          f.beginPath(); f.moveTo(c.cx + s * r1, c.cy + k * r1); f.lineTo(c.cx + s * r2, c.cy + k * r2); f.stroke();
          f.font = `600 ${h * 0.058}px ${LLETRA}`; f.fillText(dB > 0 ? '+' + dB : String(Math.abs(dB)), c.cx + s * r3, c.cy + k * r3);
        }
        f.fillStyle = tinta; f.font = `600 ${h * 0.1}px ${LLETRA}`; f.fillText('VU', c.cx, c.cy - c.R * 0.55);
        f.font = `${h * 0.055}px ${LLETRA}`; f.textAlign = 'left'; f.fillText(i ? TXT('Dret') : TXT('Esquerre'), c.x + w * 0.05, c.y + h * 0.92);
        f.textAlign = 'right'; f.fillText(TXT('Pic'), c.x + w * 0.9, c.y + h * 0.92);
        f.strokeStyle = P.paper ? TINTA : '#000'; f.lineWidth = Math.max(1, h * 0.012); f.strokeRect(c.x, c.y, w, h);
      });
      f.textAlign = 'left';
    },
    draw(d) {
      ctx.drawImage(fons, 0, 0);
      caixes.forEach((c, i) => {
        const s = agulles[i], nivell = i ? d.nivell.dre : d.nivell.esq;
        const desti = Math.pow(nivell, 1.7) * 1.02;
        for (let t = d.dt; t > 0; t -= 0.004) { const p = Math.min(t, 0.004); s.v += ((desti - s.a) * 260 - s.v * 24) * p; s.a += s.v * p; }
        s.a = limita(s.a, -0.02, 1.04);
        s.pic = s.a > lloc(0) ? 1 : s.pic * Math.exp(-d.dt / 0.2);
        const a = A0 + (A1 - A0) * s.a, dx = Math.sin(a), dy = -Math.cos(a), R = c.R * 1.04;
        ctx.save();
        ctx.beginPath(); ctx.rect(c.x, c.y, c.w, c.h); ctx.clip();
        ctx.lineCap = 'round';
        if (!P.paper) { ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = c.h * 0.012; ctx.beginPath(); ctx.moveTo(c.cx + c.h * 0.02, c.cy); ctx.lineTo(c.cx + dx * R + c.h * 0.02, c.cy + dy * R + c.h * 0.02); ctx.stroke(); }
        ctx.strokeStyle = P.paper ? TINTA : '#120a08'; ctx.lineWidth = c.h * 0.01;
        ctx.beginPath(); ctx.moveTo(c.cx, c.cy); ctx.lineTo(c.cx + dx * R, c.cy + dy * R); ctx.stroke();
        ctx.fillStyle = P.paper ? TINTA : '#15100e'; ctx.beginPath(); ctx.arc(c.cx, c.cy, c.h * 0.13, 0, 7); ctx.fill();
        const lx = c.x + c.w * 0.94, ly = c.y + c.h * 0.915, r = c.h * 0.022;
        ctx.fillStyle = P.paper ? PAPER : '#3a0905'; ctx.beginPath(); ctx.arc(lx, ly, r, 0, 7); ctx.fill();
        ctx.globalAlpha = s.pic; ctx.fillStyle = P.paper ? TINTA : '#ff2a17'; ctx.fill();
        if (!P.paper) { ctx.globalAlpha = s.pic * 0.3; ctx.beginPath(); ctx.arc(lx, ly, r * 2.4, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1;
        if (P.paper) { ctx.strokeStyle = TINTA; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(lx, ly, r, 0, 7); ctx.stroke(); }
        ctx.restore();
      });
      const m = caixes[0].x;
      escriuPeu(ctx, d, m, H - mida * 2.3, W - 2 * m, mida, P.paper ? TINTA : P.c(78, 0.7));
    },
    destroy() { fons = caixes = agulles = null; },
  };
}
function estilFluorescent(P, v = 1) {
  const NB = [9, 15, 24][v], FILES = 30, ALTES = 8;
  const ON = P.serie ? '#8dfbee' : P.viu, DALT = P.serie ? '#ff6038' : P.clar, OFF = P.serie ? 'rgba(120,235,225,.055)' : P.c(75, 1, 0.06);
  let ctx, W, H, capa, cc, fons, malla, brilla, pics, g;
  const tram = (c, i, k) => {
    const x = g.x + i * g.pas, y = g.baix - (k + 1) * g.fila, w = g.pas * 0.8, t = w * 0.06;
    c.rect(x, y, w / 2 - t, g.fila * 0.62); c.rect(x + w / 2 + t, y, w / 2 - t, g.fila * 0.62);
  };
  const falca = (c, costat, k) => {
    const w = g.mig / g.trams, h = g.hn * (0.22 + 0.78 * k / g.trams), x = costat < 0 ? W / 2 - g.buit - (k + 1) * w : W / 2 + g.buit + k * w;
    c.rect(x + w * 0.12, g.yn + g.hn - h, w * 0.72, h);
  };
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), m = S * 0.065, p = Math.min(S / 150, W / 190), ht = p * 13;
      g = { m, p, ht, hn: S * 0.075, yn: H - m - S * 0.075, trams: 22, buit: S * 0.055 };
      g.mig = W / 2 - m - g.buit;
      g.x = m + p * 15; g.dalt = m + ht + S * 0.075; g.baix = g.yn - S * 0.125; g.pas = (W - 2 * m - p * 15) / NB; g.fila = (g.baix - g.dalt) / FILES;
      capa = nouLlenc(W, H); cc = capa.getContext('2d'); brilla = creaResplendor(W, H); pics = creaPics(NB, 0.6, 1.2);
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d');
      f.fillStyle = P.paper ? '#000' : degradat(f, 0, 0, 0, H, [P.c(4, 0.4), P.c(2, 0.4), P.c(5, 0.4)]); f.fillRect(0, 0, W, H);
      f.fillStyle = OFF; f.beginPath();
      for (let i = 0; i < NB; i++) for (let k = 0; k < FILES; k++) tram(f, i, k);
      for (let k = 0; k < g.trams; k++) { falca(f, -1, k); falca(f, 1, k); }
      f.fill();
      f.fillStyle = P.c(62, 0.5); f.textBaseline = 'middle'; f.textAlign = 'right'; f.font = `${p * 6}px ${LLETRA}`;
      [['+3', 0], ['0', 8], ['-10', 15], ['-20', 22], ['-30', 29]].forEach(([t, k]) => f.fillText(t, g.x - p * 4, g.dalt + g.fila * (k + 0.7)));
      f.textAlign = 'center';
      for (let i = 0, salt = Math.ceil(NB / 12); i < NB; i += salt) f.fillText(etiquetaFreq(freqDeBanda(i, NB)), g.x + g.pas * (i + 0.4), g.baix + p * 6.5);
      f.fillText(TXT('E - D'), W / 2, g.yn + g.hn - p * 3);
      f.strokeStyle = P.c(62, 0.5, 0.45); f.lineWidth = Math.max(1, p * 0.5);
      f.beginPath(); f.moveTo(m, g.dalt - p * 6); f.lineTo(W - m, g.dalt - p * 6); f.moveTo(m, g.baix + p * 12.5); f.lineTo(W - m, g.baix + p * 12.5); f.stroke();
      malla = nouLlenc(W, H);
      const a = malla.getContext('2d'), q = Math.max(3, Math.round(S / 190));
      a.strokeStyle = `rgba(0,0,0,${P.paper ? 0 : 0.3})`; a.lineWidth = Math.max(0.6, q * 0.2); a.beginPath();
      for (let x = -H; x < W; x += q) { a.moveTo(x, 0); a.lineTo(x + H, H); a.moveTo(x + H, 0); a.lineTo(x, H); }
      a.stroke();
      if (!P.paper) { a.fillStyle = degradat(a, 0, 0, W * 0.6, H, [[0, 'rgba(255,255,255,.05)'], [0.45, 'rgba(255,255,255,.015)'], [0.46, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); a.fillRect(0, 0, W, H); }
    },
    draw(d) {
      cc.clearRect(0, 0, W, H);
      const b = d.bandes(NB, 1.7), q = pics(b, d.t, d.dt);
      for (const [color, des, fins] of [[ON, 0, FILES - ALTES], [DALT, FILES - ALTES, FILES]]) {
        cc.fillStyle = color; cc.beginPath();
        for (let i = 0; i < NB; i++) {
          for (let k = des, n = Math.min(fins, Math.round(b[i] * FILES)); k < n; k++) tram(cc, i, k);
          const k = limita(Math.round(q[i].v * FILES), 1, FILES) - 1; if (k >= des && k < fins) tram(cc, i, k);
        }
        [d.nivell.esq, d.nivell.dre].forEach((n, c) => { for (let k = 0; k < Math.round(n * g.trams); k++) if ((k >= g.trams - 5) === (des > 0)) falca(cc, c ? 1 : -1, k); });
        cc.fill();
      }
      cc.fillStyle = ON;
      const temps = minutsSegons(d.temps), xt = W - g.m - ampleSegments(temps, g.ht);
      segmentsDe(cc, temps, xt, g.m, g.ht);
      cc.beginPath();
      if (d.sona) { cc.moveTo(g.m, g.m); cc.lineTo(g.m + g.ht * 0.8, g.m + g.ht / 2); cc.lineTo(g.m, g.m + g.ht); } else { cc.rect(g.m, g.m, g.ht * 0.25, g.ht); cc.rect(g.m + g.ht * 0.45, g.m, g.ht * 0.25, g.ht); }
      cc.fill();
      const x = g.m + g.ht * 1.3, pt = g.ht / 8;
      escriuPunts(cc, textCorrent(d.titol, (xt - g.ht * 0.6 - x) / (pt * 6), d.t), x, g.m + pt * 0.5, pt, ON);
      ctx.drawImage(fons, 0, 0); ctx.drawImage(capa, 0, 0);
      if (!P.paper) brilla(ctx, capa, 0.5);
      ctx.drawImage(malla, 0, 0);
    },
    destroy() { capa = fons = malla = brilla = null; },
  };
}
function estilLeds(P, v = 1, { senseEq = false } = {}) {
  const NB = [10, 16, 24][v], FILES = [18, 22, 28][v];
  const COLORS = P.serie ? ['#39ff5a', '#ffd21f', '#ff2d1c'] : [P.c(52), P.c(66), P.c(84)];
  let ctx, W, H, fons, leds, pics, g, lent, boto;
  const quin = k => k >= FILES * 0.84 ? 2 : k >= FILES * 0.66 ? 1 : 0;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), m = S * 0.08, lletra = S * 0.032;
      g = { m, lletra, x: m * 1.5, dalt: m + lletra * 2.6, pas: (W - 3 * m) / NB, hc: senseEq ? 0 : H * 0.17 };
      g.yc = H - m - lletra * 1.6 - g.hc; g.baix = g.yc - lletra * (senseEq ? 0.9 : 2.2); g.fila = (g.baix - g.dalt) / FILES;
      const lw = Math.min(g.pas * 0.68, g.fila * 4), lh = Math.min(g.fila * 0.62, lw * 0.7); Object.assign(g, { lw, lh });
      pics = creaPics(NB, 0.5, 1.4); lent = new Float32Array(NB).fill(0.5);
      const marge = lh * 1.6;
      leds = COLORS.map(color => [0, 1].map(ences => {
        const c = nouLlenc(lw + 2 * marge, lh + 2 * marge), x = c.getContext('2d');
        if (ences) { x.shadowColor = color; x.shadowBlur = P.paper ? 0 : marge * 0.9; }
        x.fillStyle = color; x.globalAlpha = ences ? 1 : P.paper ? 0.12 : 0.13; arrodonit(x, marge, marge, lw, lh, lh * 0.22); x.fill();
        x.shadowBlur = 0; x.globalAlpha = P.paper ? 0 : ences ? 0.75 : 0.16;
        x.fillStyle = degradat(x, 0, marge, 0, marge + lh, ['#fff', 'rgba(255,255,255,0)']); arrodonit(x, marge + lw * 0.06, marge + lh * 0.1, lw * 0.88, lh * 0.5, lh * 0.18); x.fill();
        return c;
      }));
      g.marge = marge;
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d');
      f.fillStyle = P.paper ? '#000' : degradat(f, 0, 0, 0, H, ['#2b2c2e', '#1b1c1d', '#242526']); f.fillRect(0, 0, W, H);
      if (!P.paper) raspalla(f, 0, 0, W, H, 0.07);
      f.fillStyle = P.paper ? '#000' : '#0a0a0b'; arrodonit(f, m, g.dalt - lletra * 0.7, W - 2 * m, g.baix - g.dalt + lletra * 1.4, S * 0.012); f.fill();
      f.strokeStyle = 'rgba(255,255,255,.12)'; f.lineWidth = Math.max(1, S / 600); f.stroke();
      for (const [x, y, r] of [[0.45, 0.45, 0.3], [0.45, -0.45, 1.1], [-0.45, 0.45, 0.8], [-0.45, -0.45, 0.1]]) cargol(f, x > 0 ? m * x : W + m * x, y > 0 ? m * y : H + m * y, S * 0.013, r);
      f.fillStyle = '#d5d6d7'; f.textBaseline = 'top'; f.textAlign = 'center'; f.font = `${lletra * 0.82}px ${LLETRA}`;
      for (let i = 0; i < NB; i++) {
        const cx = g.x + g.pas * (i + 0.5);
        f.fillStyle = '#d5d6d7'; f.fillText(etiquetaFreq(freqDeBanda(i, NB)), cx, H - m - lletra * 0.7);
        if (!senseEq) {
        f.fillStyle = P.paper ? '#555' : '#050505'; arrodonit(f, cx - S * 0.004, g.yc, S * 0.008, g.hc, S * 0.004); f.fill();
        f.fillStyle = 'rgba(255,255,255,.28)'; for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) f.fillRect(cx + s * g.pas * 0.2 - g.pas * 0.06, g.yc + g.hc * k / 6, g.pas * 0.12, Math.max(1, S / 700));
        }
        for (let k = 0; k < FILES; k++) f.drawImage(leds[quin(k)][0], cx - lw / 2 - marge, g.baix - (k + 0.5) * g.fila - lh / 2 - marge);
      }
      const bw = Math.min(g.pas * 0.5, S * 0.06), bh = S * 0.03;
      boto = nouLlenc(bw, bh); const x = boto.getContext('2d');
      x.fillStyle = degradat(x, 0, 0, 0, bh, ['#f0f0ef', '#8b8d8f', '#5d5f61', '#b4b6b8']); arrodonit(x, 0, 0, bw, bh, bh * 0.18); x.fill();
      x.fillStyle = P.paper ? '#000' : COLORS[2]; x.fillRect(0, bh * 0.43, bw, bh * 0.14);
    },
    draw(d) {
      ctx.drawImage(fons, 0, 0);
      const b = d.bandes(NB, 1.6), q = pics(b, d.t, d.dt);
      for (let i = 0; i < NB; i++) {
        const cx = g.x + g.pas * (i + 0.5), n = Math.round(b[i] * FILES), kp = limita(Math.round(q[i].v * FILES), 1, FILES) - 1;
        for (let k = 0; k < FILES; k++) if (k < n || k === kp) ctx.drawImage(leds[quin(k)][1], cx - g.lw / 2 - g.marge, g.baix - (k + 0.5) * g.fila - g.lh / 2 - g.marge);
        lent[i] += (b[i] - lent[i]) * Math.min(1, d.dt * 0.9);
        if (!senseEq) ctx.drawImage(boto, cx - boto.width / 2, g.yc + g.hc * (1 - limita(lent[i] * 1.25, 0.05, 0.95)) - boto.height / 2);
      }
      escriuPeu(ctx, d, g.m, g.m * 0.95, W - 2 * g.m, g.lletra * 1.15, '#e6e7e8');
    },
    destroy() { fons = leds = boto = lent = null; },
  };
}
function estilTubs(P, v = 1) {
  const NB = [7, 11, 18][v];
  let ctx, W, H, capa, cc, fons, vidre, brilla, g, suau, deg, pics;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), m = S * 0.07, mida = S * 0.036;
      g = { m, mida, pas: (W - 2 * m) / NB, dalt: m + mida * 2.4, baix: H - m - mida * 1.8 - S * 0.07 };
      g.w = Math.min(g.pas * 0.66, S * 0.085); g.alt = g.baix - g.dalt - g.w * 0.9; suau = new Float32Array(NB); pics = creaPics(NB, 0.5, 0.7);
      capa = nouLlenc(W, H); cc = capa.getContext('2d'); brilla = creaResplendor(W, H);
      deg = degradat(cc, -g.w * 0.3, 0, g.w * 0.3, 0, [P.c(44, 1, 0.5), P.c(54), P.c(74), P.c(54), P.c(44, 1, 0.5)]);
      fons = nouLlenc(W, H); vidre = nouLlenc(W, H);
      const f = fons.getContext('2d'), z = vidre.getContext('2d');
      f.fillStyle = P.paper ? '#000' : degradat(f, 0, 0, 0, H, ['#0d0a09', '#15100d', '#1d1511']); f.fillRect(0, 0, W, H);
      if (!P.paper) { f.fillStyle = degradat(f, 0, g.baix + S * 0.03, 0, H, ['#3a2a1e', '#1a120d']); f.fillRect(0, g.baix + S * 0.045, W, H); }
      f.textAlign = 'center'; f.textBaseline = 'top'; f.font = `${mida * 0.85}px ${LLETRA}`;
      for (let i = 0; i < NB; i++) {
        const x = m + g.pas * (i + 0.5), w = g.w, y = g.dalt, h = g.baix - g.dalt;
        f.fillStyle = P.paper ? '#222' : 'rgba(255,240,225,.045)'; arrodonit(f, x - w / 2, y, w, h, w / 2); f.fill();
        f.strokeStyle = P.paper ? '#777' : 'rgba(255,225,200,.10)'; f.lineWidth = Math.max(1, w * 0.02);
        f.beginPath(); f.moveTo(x, y + w * 0.5); f.lineTo(x, g.baix); for (let k = 1; k < 9; k++) { f.moveTo(x - w * 0.16, y + w * 0.5 + (h - w) * k / 9); f.lineTo(x + w * 0.16, y + w * 0.5 + (h - w) * k / 9); } f.stroke();
        f.fillStyle = P.paper ? '#999' : degradat(f, x - w * 0.56, 0, x + w * 0.56, 0, ['#4b3410', '#d8ab55', '#fbe3a4', '#a87b2c', '#3d2a0c']); arrodonit(f, x - w * 0.56, g.baix - w * 0.22, w * 1.12, S * 0.055 + w * 0.22, w * 0.08); f.fill();
        f.fillStyle = 'rgba(0,0,0,.35)'; for (const k of [0.3, 0.55]) f.fillRect(x - w * 0.56, g.baix + S * 0.055 * k, w * 1.12, Math.max(1, S * 0.004));
        f.fillStyle = P.c(72, 0.4); f.fillText(etiquetaFreq(freqDeBanda(i, NB)), x, H - m - mida * 0.75);
        z.strokeStyle = P.paper ? 'rgba(255,255,255,.6)' : 'rgba(255,245,235,.22)'; z.lineWidth = Math.max(1, w * 0.025); arrodonit(z, x - w / 2, y, w, h - w * 0.2, w / 2); z.stroke();
        if (!P.paper) { z.fillStyle = 'rgba(255,255,255,.17)'; arrodonit(z, x - w * 0.36, y + w * 0.4, w * 0.09, h - w * 1.1, w * 0.05); z.fill(); z.fillStyle = 'rgba(255,255,255,.07)'; arrodonit(z, x + w * 0.26, y + w * 0.5, w * 0.05, h - w * 1.4, w * 0.03); z.fill(); }
      }
    },
    draw(d) {
      cc.clearRect(0, 0, W, H);
      const b = d.bandes(NB, 2), q = pics(b, d.t, d.dt);
      for (let i = 0; i < NB; i++) {
        suau[i] += (b[i] - suau[i]) * Math.min(1, d.dt * 16);
        const x = g.m + g.pas * (i + 0.5), w = g.w, tremola = 1 + Math.sin(d.t * 47 + i * 5) * 0.006, h = Math.max(w * 0.5, suau[i] * g.alt * tremola);
        cc.save(); cc.translate(x, 0); cc.fillStyle = deg; arrodonit(cc, -w * 0.3, g.baix - h, w * 0.6, h, w * 0.3); cc.fill();
        const yp = g.baix - Math.max(h + w * 0.2, q[i].v * g.alt + w * 0.2); cc.fillStyle = P.c(72); arrodonit(cc, -w * 0.24, yp, w * 0.48, w * 0.1, w * 0.05); cc.fill();
        for (let k = 0; k < 4; k++) { const u = (d.t * (0.5 + k * 0.17) + atzar(i * 9 + k)) % 1; cc.globalAlpha = (1 - u) * 0.8; cc.beginPath(); cc.arc((atzar(i + k * 5) - 0.5) * w * 0.4, g.baix - h - u * w * 1.6, w * 0.035, 0, 7); cc.fill(); }
        cc.restore();
      }
      ctx.drawImage(fons, 0, 0); ctx.drawImage(capa, 0, 0);
      if (!P.paper) brilla(ctx, capa, 0.42 + d.cop * 0.25);
      ctx.drawImage(vidre, 0, 0);
      escriuPeu(ctx, d, g.m, g.m * 0.9, W - 2 * g.m, g.mida, P.c(82, 0.6));
    },
    destroy() { capa = fons = vidre = brilla = suau = null; },
  };
}
function estilLamines(P, v = 1) {
  const AMPLE = [4, 3, 1][v], PASSOS = 8;
  let ctx, W, H, cel, cols, files, ox, oy, capa, cc, sprites, fase, desti, rellotge;
  const posa = (x, y) => { if (x >= 0 && y >= 0 && x < cols && y < files) desti[y * cols + x] = 1; };
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      cel = Math.max(3, Math.floor(W >= H ? Math.min(W / 92, H / 56) : Math.min(W / 62, H / 90)));
      cols = Math.floor(W * 0.95 / cel); files = Math.floor(H * 0.94 / cel); ox = Math.round((W - cols * cel) / 2); oy = Math.round((H - files * cel) / 2);
      fase = new Float32Array(cols * files).fill(0.01); desti = new Uint8Array(cols * files); rellotge = 0;
      sprites = Array.from({ length: PASSOS + 1 }, (_, i) => {
        const c = nouLlenc(cel, cel), x = c.getContext('2d'), k = Math.cos(i / PASSOS * Math.PI), r = cel * 0.44;
        x.fillStyle = P.paper ? '#000' : '#0c0c0d'; x.fillRect(0, 0, cel, cel);
        x.translate(cel / 2, cel / 2); x.rotate(-Math.PI / 4);
        x.fillStyle = k > 0 ? (P.paper ? '#1c1c1c' : '#1d1e20') : P.paper ? '#fff' : degradat(x, -r, -r, r, r, P.serie ? ['#fff04a', '#e6c400'] : [P.c(72), P.c(54)]);
        x.beginPath(); x.ellipse(0, 0, r, Math.max(r * 0.08, r * Math.abs(k)), 0, 0, 7); x.fill();
        return c;
      });
      capa = nouLlenc(cols * cel, files * cel); cc = capa.getContext('2d', { alpha: false });
    },
    draw(d) {
      rellotge -= d.dt;
      if (rellotge <= 0) {
        rellotge = 0.06; desti.fill(0);
        const hora = horaActual(), nb = Math.floor((cols + 1) / (AMPLE + 1)), b = d.bandes(nb, 1.5), x0 = Math.floor((cols - nb * (AMPLE + 1) + 1) / 2), alt = files - 11;
        puntsDelText(textCorrent(d.titol, (cols - 35) / 6, d.t), (x, y) => posa(x, y)); puntsDelText(hora, (x, y) => posa(cols - ampleText(hora) + x, y));
        for (let i = 0; i < nb; i++) for (let k = 0, n = Math.max(1, Math.round(b[i] * alt)); k < n; k++) for (let a = 0; a < AMPLE; a++) posa(x0 + i * (AMPLE + 1) + a, files - 1 - k);
      }
      for (let i = 0; i < fase.length; i++) {
        if (fase[i] === desti[i]) continue;
        fase[i] = desti[i] ? Math.min(1, fase[i] + d.dt / 0.11) : Math.max(0, fase[i] - d.dt / 0.11);
        cc.drawImage(sprites[Math.round(fase[i] * PASSOS)], i % cols * cel, Math.floor(i / cols) * cel);
      }
      ctx.fillStyle = P.paper ? '#000' : '#141516'; ctx.fillRect(0, 0, W, H); ctx.drawImage(capa, ox, oy);
    },
    destroy() { capa = sprites = fase = desti = null; },
  };
}
function estilBlocs(P, v = 1) {
  const NB = [8, 12, 20][v], FONS = 4;
  let ctx, W, H, g, fons, historia, compte, colors;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), m = S * 0.065, mida = S * 0.036, dx = Math.min(W * 0.05, S * 0.075), dy = dx * 0.62;
      g = { m, mida, dx, dy, x: m, y: H - m - mida * 1.8, pas: (W - 2 * m - dx * FONS) / NB };
      g.alt = g.y - dy * FONS - m - mida * 3; historia = Array.from({ length: FONS }, () => new Float32Array(NB)); compte = 0;
      colors = historia.map((_, z) => {
        const gir = P.serie ? [0, 150, -155, 100][z] : 0, l = P.serie ? 0 : z * 5;
        return P.paper ? ['#777', '#444', '#ddd'] : [P.c(52 - l, 1, 1, gir), P.c(30 - l, 1, 1, gir), P.c(76 - l, 1, 1, gir)];
      });
      fons = nouLlenc(W, H);
      const f = fons.getContext('2d'), X = g.x + dx * FONS, Y = g.y - dy * FONS, w = g.pas * NB;
      f.fillStyle = P.paper ? '#000' : degradat(f, 0, 0, 0, H, [P.c(9, 0.6), P.c(17, 0.55)]); f.fillRect(0, 0, W, H);
      f.fillStyle = P.c(88, 0.4, 0.05); f.fillRect(X, Y - g.alt, w, g.alt);
      f.strokeStyle = P.c(85, 0.5, 0.28); f.lineWidth = Math.max(1, S / 600); f.beginPath();
      for (let k = 0; k <= 5; k++) { const y = -g.alt * k / 5; f.moveTo(g.x, g.y + y); f.lineTo(X, Y + y); f.lineTo(X + w, Y + y); }
      for (let i = 0; i <= NB; i++) { f.moveTo(g.x + i * g.pas, g.y); f.lineTo(X + i * g.pas, Y); }
      for (let z = 0; z <= FONS; z++) { f.moveTo(g.x + z * dx, g.y - z * dy); f.lineTo(g.x + z * dx + w, g.y - z * dy); f.moveTo(g.x + z * dx, g.y - z * dy); f.lineTo(g.x + z * dx, g.y - z * dy - g.alt); }
      f.stroke();
      f.fillStyle = P.c(84, 0.5); f.font = `${mida * 0.85}px ${LLETRA}`; f.textAlign = 'center'; f.textBaseline = 'top';
      for (let i = 0, s = Math.ceil(NB / 12); i < NB; i += s) f.fillText(etiquetaFreq(freqDeBanda(i, NB)), g.x + g.pas * (i + 0.45), g.y + mida * 0.6);
    },
    draw(d) {
      const b = d.bandes(NB, 1.5);
      compte += d.dt; if (compte > 0.11) { compte = 0; historia.unshift(historia.pop()); historia[0].set(b); }
      for (let i = 0; i < NB; i++) { historia[0][i] = b[i]; for (let z = 1; z < FONS; z++) historia[z][i] = Math.max(0, historia[z][i] - d.dt * 0.35); }
      ctx.drawImage(fons, 0, 0);
      ctx.fillStyle = P.c(65, 1, d.cop * 0.22); ctx.beginPath(); ctx.moveTo(g.x, g.y); ctx.lineTo(g.x + g.dx * FONS, g.y - g.dy * FONS); ctx.lineTo(g.x + g.dx * FONS + g.pas * NB, g.y - g.dy * FONS); ctx.lineTo(g.x + g.pas * NB, g.y); ctx.fill();
      const w = g.pas * 0.66, px = g.dx * 0.62, py = g.dy * 0.62;
      for (let z = FONS - 1; z >= 0; z--) {
        const [davant, costat, tapa] = colors[z], x0 = g.x + g.dx * (z + 0.15), y0 = g.y - g.dy * (z + 0.15), h = historia[z].map(n => Math.max(g.dy * 0.15, n * g.alt));
        ctx.fillStyle = costat; ctx.beginPath(); for (let i = 0; i < NB; i++) { const x = x0 + i * g.pas + w; ctx.moveTo(x, y0); ctx.lineTo(x + px, y0 - py); ctx.lineTo(x + px, y0 - py - h[i]); ctx.lineTo(x, y0 - h[i]); ctx.closePath(); } ctx.fill();
        ctx.fillStyle = tapa; ctx.beginPath(); for (let i = 0; i < NB; i++) { const x = x0 + i * g.pas, y = y0 - h[i]; ctx.moveTo(x, y); ctx.lineTo(x + px, y - py); ctx.lineTo(x + px + w, y - py); ctx.lineTo(x + w, y); ctx.closePath(); } ctx.fill();
        ctx.fillStyle = davant; ctx.beginPath(); for (let i = 0; i < NB; i++) ctx.rect(x0 + i * g.pas, y0 - h[i], w, h[i]); ctx.fill();
      }
      escriuPeu(ctx, d, g.m, g.m * 0.9, W - 2 * g.m, g.mida, P.c(93, 0.5));
    },
    destroy() { fons = historia = null; },
  };
}
function pantallaPetita(canvas, ample, alt) {
  const ctx = canvas.getContext('2d', { alpha: false }), W = canvas.width, H = canvas.height;
  const e = Math.max(1, Math.floor(W >= H ? Math.min(W / ample, H / alt) : Math.min(W / alt, H / ample))), petit = nouLlenc(Math.ceil(W / e), Math.ceil(H / e)), c = petit.getContext('2d', { alpha: false });
  return { c, e, w: petit.width, h: petit.height, mostra() { ctx.imageSmoothingEnabled = false; ctx.drawImage(petit, 0, 0, petit.width * e, petit.height * e); } };
}
const puntsPetits = (c, text, x, y, color) => { c.fillStyle = color; puntsDelText(text, (a, b) => c.fillRect(x + a, y + b, 1, 1)); };
function estil8bits(P, v = 1) {
  const BW = [13, 9, 5][v], RAMPA = P.paper || !P.serie ? [0.2, 0.36, 0.52, 0.68, 0.84, 1].map(k => P.c(k * 88)) : ['#352879', '#6c5eb5', '#8b3f96', '#cb5a5a', '#e8a050', '#ffee77'];
  let z, estrelles, pics, nb;
  return {
    init(canvas) {
      z = pantallaPetita(canvas, 192, 120); nb = Math.floor((z.w - 16) / (BW + 2)); pics = creaPics(nb, 0.3, 1.5);
      estrelles = Array.from({ length: 46 }, (_, i) => ({ x: atzar(i) * z.w, y: atzar(i + 60) * z.h, v: 1 + Math.floor(atzar(i + 99) * 3) }));
    },
    draw(d) {
      const { c, w, h } = z, b = d.bandes(nb, 1.6), q = pics(b, d.t, d.dt), terra = h - 25, alt = terra - 24, x0 = Math.floor((w - nb * (BW + 2) + 2) / 2);
      c.fillStyle = P.paper ? '#000' : P.serie ? '#0b0722' : P.c(4); c.fillRect(0, 0, w, h);
      for (const e of estrelles) { e.x -= e.v * 9 * d.dt; if (e.x < 0) e.x += w; c.fillStyle = RAMPA[e.v]; c.fillRect(Math.floor(e.x), Math.floor(e.y), 1, 1); }
      for (let i = 0; i < nb; i++) {
        const x = x0 + i * (BW + 2), n = Math.round(b[i] * alt);
        for (let k = 0; k < n; k++) {
          const p = k / alt * (RAMPA.length - 1), a = Math.floor(p), f = p - a, y = terra - 1 - k;
          c.fillStyle = RAMPA[a]; c.fillRect(x, y, BW, 1);
          if (f > 0.5) { c.fillStyle = RAMPA[a + 1]; for (let j = k & 1; j < BW; j += f > 0.8 && k % 2 ? 1 : 2) c.fillRect(x + j, y, 1, 1); }
        }
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(x, terra - n, 1, n); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(x + BW - 1, terra - n, 1, n);
        c.fillStyle = '#fff'; c.fillRect(x, terra - 2 - Math.round(q[i].v * alt), BW, 1);
      }
      c.fillStyle = RAMPA[3]; c.fillRect(0, terra + 1, w, 1); c.fillStyle = RAMPA[1]; c.fillRect(0, terra + 3, w, 1);
      const text = textPunts(d.titol) + '     ', llarg = text.length * 6, des = Math.floor(d.t * 34) % llarg;
      for (let i = 0; i < Math.ceil(w / 6) + 2; i++) { const j = Math.floor(des / 6) + i; puntsPetits(c, text[j % text.length], i * 6 - des % 6, h - 15 + Math.round(Math.sin(d.t * 4 + i * 0.45) * 3), RAMPA[4 + (i >> 1 & 1)]); }
      puntsPetits(c, horaActual(), 8, 8, '#fff'); const t = minutsSegons(d.temps); puntsPetits(c, t, w - 8 - ampleText(t), 8, RAMPA[5]);
      z.mostra();
    },
    destroy() { z = estrelles = null; },
  };
}
function estilEscriptori(P, v = 1, { senseEq = false } = {}) {
  const BW = [9, 5, 2][v];
  const C = P.paper ? { cos: '#222', clar: '#888', fosc: '#000', vidre: '#000', on: '#fff', off: '#1c1c1c' }
    : { cos: P.serie ? '#3c4250' : P.c(27, 0.3), clar: P.serie ? '#737c90' : P.c(50, 0.3), fosc: P.serie ? '#15181f' : P.c(9, 0.4), vidre: '#050807', on: P.serie ? '#43f06a' : P.viu, off: P.serie ? '#0c2415' : P.c(10, 0.6) };
  let z, pics, nb, g, eq, rampa;
  const relleu = (x, y, w, h, enfonsat, ple = C.cos) => {
    const { c } = z; c.fillStyle = ple; c.fillRect(x, y, w, h);
    c.fillStyle = enfonsat ? C.fosc : C.clar; c.fillRect(x, y, w, 1); c.fillRect(x, y, 1, h);
    c.fillStyle = enfonsat ? C.clar : C.fosc; c.fillRect(x, y + h - 1, w, 1); c.fillRect(x + w - 1, y, 1, h);
  };
  return {
    init(canvas) {
      z = pantallaPetita(canvas, 300, 190); const { w, h } = z, ye = h - 27 - (senseEq ? -2 : 78);
      g = { x: 8, y: 62, w: w - 16, h: ye - 62 - 4 };
      const pas = Math.floor((w - 16) / 13.6), gran = Math.floor(pas * 1.8); eq = { y: ye, pas, l: senseEq ? [] : ['greus', 'aguts', ...FREQS_EQ.keys()].map((id, i) => i < 2 ? { id, x: 8 + i * gran, w: gran } : { id, x: w - 8 - (12 - i) * pas, w: pas }) }; nb = Math.floor((g.w - 6) / (BW + 1)); pics = creaPics(nb, 0.35, 1.5);
      rampa = Array.from({ length: g.h }, (_, i) => { const k = i / g.h; return P.paper ? '#fff' : P.serie ? `hsl(${limita(135 - k * 140, 0, 135)},90%,${46 + k * 8}%)` : P.c(38 + k * 45); });
    },
    draw(d) {
      const { c, w, h } = z;
      relleu(0, 0, w, h); relleu(3, 3, w - 6, 11);
      for (let k = 0; k < 3; k++) { c.fillStyle = C.clar; c.fillRect(7, 5 + k * 3, w - 34, 1); }
      const nom = TXT('MUSICA'), xn = Math.floor((w - 20 - ampleText(nom)) / 2); c.fillStyle = C.cos; c.fillRect(xn - 4, 4, ampleText(nom) + 8, 9); puntsPetits(c, nom, xn, 5, P.paper ? '#fff' : '#e8ebf2');
      for (const k of [0, 1]) relleu(w - 23 + k * 10, 4, 8, 8); c.fillStyle = P.paper ? '#fff' : '#e8ebf2'; c.fillRect(w - 21, 9, 4, 1); c.fillRect(w - 11, 6, 4, 4);
      relleu(8, 18, 68, 38, true, C.vidre);
      const t = minutsSegons(d.temps);
      c.fillStyle = C.off; segmentsDe(c, '88:88', 14, 27, 19); c.fillStyle = C.on; segmentsDe(c, t, 14, 27, 19);
      const x = 82, ample = w - 8 - x; relleu(x, 18, ample, 13, true, C.vidre);
      puntsPetits(c, textCorrent(d.titol, (ample - 6) / 6, d.t), x + 4, 21, C.on);
      puntsPetits(c, Math.round(d.mostreig / 1000) + ' KHZ', x + 2, 36, P.paper ? '#fff' : '#c9cfdd'); if (ample > 110) puntsPetits(c, TXT('ESTEREO'), x + ample - 43, 36, C.on);
      relleu(x, 48, ample, 8, true, C.fosc); const pos = d.durada ? limita(d.temps % d.durada / d.durada, 0, 1) : 0; relleu(x + 1 + Math.round(pos * (ample - 20)), 48, 18, 8);
      relleu(g.x, g.y, g.w, g.h, true, C.vidre);
      c.fillStyle = C.off; for (let y = g.y + 5; y < g.y + g.h - 2; y += 4) for (let i = g.x + 4; i < g.x + g.w - 2; i += 4) c.fillRect(i, y, 1, 1);
      const b = d.bandes(nb, 1.8), q = pics(b, d.t, d.dt), alt = g.h - 6, terra = g.y + g.h - 2, x0 = g.x + Math.floor((g.w - nb * (BW + 1) + 1) / 2);
      for (let k = 0; k < alt; k++) { if (k % 3 === 2 && BW > 2) continue; c.fillStyle = rampa[k]; for (let i = 0; i < nb; i++) if (b[i] * alt > k) c.fillRect(x0 + i * (BW + 1), terra - 1 - k, BW, 1); }
      c.fillStyle = P.paper ? '#fff' : '#cfd6e4'; for (let i = 0; i < nb; i++) c.fillRect(x0 + i * (BW + 1), terra - 2 - Math.round(q[i].v * alt), BW, 1);
      const k = d.comandaments, y0 = eq.y, text = P.paper ? '#fff' : '#c9cfdd';
      if (!senseEq) {
      relleu(3, y0, w - 6, 76);
      puntsPetits(c, w > 260 ? TXT('EQUALITZADOR') : 'EQ', 9, y0 + 5, text);
      [['EQ', k.actiu, 'actiu'], [TXT('NIT'), k.nit, 'nit'], [TXT('ZERO'), false, 'zero']].forEach(([t, ences], i) => { const x = w - 8 - [92, 66, 34][i], a = [22, 28, 34][i]; relleu(x, y0 + 2, a, 12, ences); puntsPetits(c, t, x + Math.floor((a - ampleText(t)) / 2) + 1, y0 + 5, ences ? C.on : text); });
      for (const l of eq.l) {
        const v = valorComandament(l.id), xm = l.x + Math.floor(l.w / 2), yz = y0 + 40, yv = yz - Math.round(v * 20), q = k.actiu ? rampa[Math.round((v + 1) / 2 * (g.h - 1))] : C.clar, gran = typeof l.id === 'string';
        relleu(xm - 2, yz - 23, 5, 47, true, C.fosc); c.fillStyle = C.clar; for (const s of [-20, 0, 20]) { c.fillRect(xm - 6, yz + s, 3, 1); c.fillRect(xm + 4, yz + s, 3, 1); }
        c.fillStyle = q; c.fillRect(xm - 1, Math.min(yz, yv), 3, Math.abs(yv - yz) + 1); const a = gran ? 15 : 11; relleu(xm - (a >> 1), yv - 3, a, 7); c.fillStyle = q; c.fillRect(xm - (a >> 1) + 2, yv, a - 4, 1);
        const t = gran ? (l.w > 34 ? (l.id === 'greus' ? TXT('GREUS') : TXT('AGUTS')) : l.id[0].toUpperCase()) : eq.pas > 18 ? (FREQS_EQ[l.id] < 1000 ? String(FREQS_EQ[l.id]) : FREQS_EQ[l.id] / 1000 + 'K') : ''; puntsPetits(c, t, xm - (ampleText(t) >> 1), y0 + 67, text);
      }
      }
      [d.nivell.esq, d.nivell.dre].forEach((n, k) => {
        const y = h - 21 + k * 9, tot = Math.floor((g.w - 16) / 4); puntsPetits(c, k ? 'D' : 'E', 9, y, P.paper ? '#fff' : '#c9cfdd');
        for (let i = 0; i < tot; i++) { c.fillStyle = i < n * tot ? rampa[Math.floor(i / tot * g.h)] : C.fosc; c.fillRect(19 + i * 4, y, 3, 7); }
      });
      z.mostra();
    },
    zones() {
      if (senseEq) return [];
      const e = z.e, { w } = z, f = (id, tipus, x, y, a, h) => ({ id, tipus, x: x * e, y: y * e, w: a * e, h: h * e, marge: 4 * e });
      return [...['actiu', 'nit', 'zero'].map((id, i) => f(id, 'boto', w - 8 - [92, 66, 34][i], eq.y, [22, 28, 34][i], 15)), ...eq.l.map(l => f(l.id, 'vertical', l.x, eq.y + 16, l.w, 48))];
    },
    destroy() { z = rampa = null; },
  };
}
const suau = q => q * q * (3 - 2 * q);
const passada = t => t < 0.45 ? suau(t / 0.45) : suau(limita(1 - (t - 0.45) / 0.5, 0, 1));
const pintaGrups = (c, o, grups) => { for (const [color, l] of [[o.mut, grups[0]], [o.on, grups[1]], [o.alt, grups[2]]]) { c.fillStyle = color; c.beginPath(); for (const p of l) { c.moveTo(p[0], p[1]); c.lineTo(p[2], p[3]); c.lineTo(p[4], p[5]); c.lineTo(p[6], p[7]); c.closePath(); } c.fill(); } };
const capsa = (x, y, w, h) => [x, y, x + w, y, x + w, y + h, x, y + h];
const ESCENES = [
  { nom: 'Espectre',  pinta(c, x, y, w, h, d, k, o) {
    const z = o.z * 0.82, hh = h - z * 1.15, lat = Math.max(z * 3.4, w * 0.075), wa = w - lat - z * 1.6, N = limita(Math.round(wa / (hh * 0.17)), 16, 34), F = limita(Math.round(hh / (z * 0.62)), 10, 18), pas = wa / N, fi = hh / F, hs = fi * 0.66, ROIG = F - Math.max(2, Math.round(F * 0.18)), pu = passada(o.des), G = [[], [], []];
    if (!k.p || k.n !== N) { k.n = N; k.p = creaPics(N, 0.55, 0.9); k.q = creaPics(2, 0.8, 0.7); }
    const col = (X, A, v, pic) => { const n = Math.round(Math.max(v, pu) * F), p = Math.round(pic * F) - 1; for (let r = 0; r < F; r++) { const Y = y + hh - (r + 1) * fi + (fi - hs) / 2, e = r < n || (r === p && p > 0); G[e ? r >= ROIG ? 2 : 1 : 0].push(capsa(X, Y, A, hs)); } };
    const b = d.bandes(N, 1.9), pc = k.p(b, d.t, d.dt); for (let n = 0; n < N; n++) col(x + n * pas, pas * 0.8, b[n], pc[n].v);
    const nv = [d.nivell.esq, d.nivell.dre], pn = k.q(nv, d.t, d.dt), xl = x + w - lat, al = lat * 0.42; nv.forEach((v, n) => col(xl + n * (lat - al), al, v, pn[n].v)); pintaGrups(c, o, G);
    c.fillStyle = o.on; c.font = `${z}px ${LLETRA_LCD}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; const yt = y + h; let ult = -1e9; for (const hz of [63, 125, 250, 500, 1000, 2000, 4000, 8000, 16000]) { const X = x + Math.log(hz / FREQ_MIN) / Math.log(FREQ_MAX / FREQ_MIN) * wa, t = hz < 1000 ? String(hz) : hz / 1000 + 'K', m = c.measureText(t).width; if (X - m / 2 < Math.max(x - z * 0.3, ult + z * 0.5) || X + m / 2 > x + wa + z * 0.4) continue; c.fillText(t, X, yt); ult = X + m / 2; }
    c.fillText('L', xl + al / 2, yt); c.fillText('R', xl + lat - al / 2, yt);
  } },
  { nom: 'Potència',  pinta(c, x, y, w, h, d, k, o) {
    const z = o.z * 0.82, cx = x + w / 2, mig = Math.max(h * 0.62, z * 4.2), wm = (w - mig) / 2, S = limita(Math.round(wm / (h * 0.135)), 13, 32), pas = wm / S, y1 = y + h - z * 1.35, H = y1 - y, pu = passada(o.des), G = [[], [], []], lloc = db => (db + 27) / 32; k.q = k.q || creaPics(2, 0.9, 0.6);
    const nv = [d.nivell.esq, d.nivell.dre], pn = k.q(nv, d.t, d.dt), alt = q => H * (0.14 + 0.86 * q * q * (1.6 - 0.6 * q)), inc = H * 0.1;
    for (const m of [0, 1]) { const o1 = m ? 1 : -1, x0 = cx + o1 * mig / 2, n = Math.round(Math.max(nv[m], pu) * S), p = Math.round(pn[m].v * S) - 1;
      for (let i = 0; i < S; i++) { const q0 = i / S, q1 = (i + 0.74) / S, a = x0 + o1 * i * pas, e = x0 + o1 * (i + 0.74) * pas, h0 = alt(q0), h1 = alt(q1), g = i < n || (i === p && p > 0) ? (i + 0.5) / S > lloc(0) ? 2 : 1 : 0; G[g].push([a, y1, e, y1, e + o1 * inc * h1 / H, y1 - h1, a + o1 * inc * h0 / H, y1 - h0]); } }
    pintaGrups(c, o, G); c.font = `${z}px ${LLETRA_LCD}`; c.textBaseline = 'alphabetic'; c.textAlign = 'center';
    for (const o1 of [-1, 1]) { let ult = -1e9; for (const db of [-20, -10, -5, 0, 3]) { const X = lloc(db) * wm, t = db > 0 ? '+' + db : String(db), m = c.measureText(t).width; if (X - m / 2 < ult + z * 0.35 || X + m / 2 > wm + z * 0.3) continue; c.fillStyle = db >= 0 ? o.alt : o.on; c.fillText(t, cx + o1 * (mig / 2 + X), y + h); ult = X + m / 2; } }
    c.fillStyle = o.on; const vol = String(Math.round(limita(volumActual(), 0, 1) * 40)).padStart(2, '0'), Z = Math.min(mig * 0.6, H * 0.78); c.font = `${Z}px ${LLETRA_LCD}`; c.fillStyle = o.mut; c.fillText('\ue000\ue000', cx, y1 - (H - Z * 0.72) * 0.3); c.fillStyle = o.on; c.fillText(vol, cx, y1 - (H - Z * 0.72) * 0.3);
  } },
  { nom: 'Mirall', pinta(c, x, y, w, h, d, k, o) {
    const cx = x + w / 2, cy = y + h / 2, N = limita(Math.round(w / 2 / (h * 0.135)), 10, 26), F = limita(Math.round(h / 2 / (o.z * 0.6)), 5, 9), pas = w / 2 / N, fi = (h / 2 - o.p) / F, pu = passada(o.des), G = [[], [], []]; if (!k.p || k.n !== N) { k.n = N; k.p = [creaPics(N, 0.45, 1), creaPics(N, 0.45, 1)]; }
    ['esq', 'dre'].forEach((canal, m) => { const b = d.bandes(N, 2, canal), pc = k.p[m](b, d.t, d.dt); for (let i = 0; i < N; i++) { const X = m ? cx + i * pas + pas * 0.1 : cx - (i + 1) * pas + pas * 0.1, n = Math.round(Math.max(b[i], pu) * F), p = Math.round(pc[i].v * F) - 1; G[1].push(capsa(X, cy - o.p * 0.35, pas * 0.8, o.p * 0.7)); for (let r = 0; r < F; r++) { const g = r < n || (r === p && p > 0) ? r >= F - 2 ? 2 : 1 : 0, q = o.p * 0.9 + r * fi; G[g].push(capsa(X, cy - q - fi * 0.68, pas * 0.8, fi * 0.68), capsa(X, cy + q, pas * 0.8, fi * 0.68)); } } });
    pintaGrups(c, o, G);
  } },
  { nom: 'Nivells', pinta(c, x, y, w, h, d, k, o) {
    const z = o.z * 0.82, x0 = x + z * 1.5, wm = w - z * 1.5, S = limita(Math.round(wm / (o.p * 3.2)), 28, 64), pas = wm / S, hb = (h - z * 1.7) / 2, pu = passada(o.des), G = [[], [], []], lloc = db => (db + 27) / 32, nv = [d.nivell.esq, d.nivell.dre]; k.q = k.q || creaPics(2, 1, 0.5); const pn = k.q(nv, d.t, d.dt);
    nv.forEach((v, m) => { const Y = m ? y + h - hb : y, n = Math.round(Math.max(v, pu) * S), p = Math.round(pn[m].v * S) - 1; for (let i = 0; i < S; i++) G[i < n || (i === p && p > 0) ? (i + 0.5) / S > lloc(0) ? 2 : 1 : 0].push(capsa(x0 + i * pas, Y, pas * 0.74, hb)); });
    pintaGrups(c, o, G); c.font = `${z}px ${LLETRA_LCD}`; c.textBaseline = 'middle'; c.textAlign = 'left'; c.fillStyle = o.on; c.fillText('L', x, y + hb / 2); c.fillText('R', x, y + h - hb / 2); c.textAlign = 'center';
    for (const db of [-20, -15, -10, -5, 0, 3]) { c.fillStyle = db >= 0 ? o.alt : o.on; c.fillText(db > 0 ? '+' + db : String(db), x0 + lloc(db) * wm, y + h / 2); }
  } },
  { nom: 'Ona', pinta(c, x, y, w, h, d, k, o) {
    const N = limita(Math.round(w / (o.p * 2.3)), 36, 110), F = limita(Math.round(h / (o.p * 1.9)), 11, 21) | 1, pw = w / N, ph = h / F, mig = (F - 1) / 2, e = d.ones.esq, r = d.ones.dre, so = i => (e[i] + r[i]) / 2, G = [[], [], []], pu = passada(o.des), pas = Math.max(1, Math.round(d.mostreig * 0.022 / N));
    let i0 = 1; const fi = e.length - N * pas - 2; while (i0 < fi && !(so(i0 - 1) < 0 && so(i0) >= 0)) i0++; if (i0 >= fi) i0 = 1;
    let dalt = 0; for (let i = 0; i < N * pas; i += 2) dalt = Math.max(dalt, Math.abs(so(i0 + i))); k.z = Math.max(0.25, dalt, (k.z || 0.5) - d.dt * 0.25);
    for (let i = 0; i < N; i++) { let a = 1e9, b = -1e9; for (let j = 0; j <= pas; j++) { const v = so(i0 + i * pas + j) / k.z; a = Math.min(a, v); b = Math.max(b, v); } const r0 = Math.round(mig - b * mig * 0.96), r1 = Math.round(mig - a * mig * 0.96), q = Math.round(pu * mig); for (let n = 0; n < F; n++) { const viu = (n >= r0 && n <= r1) || (q && Math.abs(n - mig) <= q); G[viu ? n === 0 || n === F - 1 ? 2 : 1 : 0].push(capsa(x + i * pw, y + n * ph, pw * 0.8, ph * 0.74)); } }
    pintaGrups(c, o, G);
  } },
  { nom: 'Cascada', pinta(c, x, y, w, h, d, k, o) {
    const N = w / h > 4 ? 30 : 18, D = 8, cx = x + w / 2, b = d.bandes(N, 2.4); if (!k.f || k.n !== N) { k.n = N; k.f = Array.from({ length: D + 1 }, () => new Float32Array(N)); k.t = 0; } if (d.sona) k.t += d.dt / 0.085; while (k.t >= 1) { k.t -= 1; k.f.pop(); k.f.unshift(Float32Array.from(b)); } const pu = passada(o.des);
    for (let j = D; j >= 0; j--) { const q = j ? (j - 1 + k.t) / D : 0, e = 1 - 0.42 * q, y0 = y + h - h * 0.5 * Math.pow(q, 0.85), A = w * e / N, H = h * 0.56 * e, fila = k.f[Math.max(0, j - 1)], llum = j ? 0.75 * Math.pow(1 - q, 1.3) + 0.1 : 1;
      for (let i = 0; i < N; i++) { const v = Math.max(j ? fila[i] : b[i], pu), X = cx + (i - N / 2) * A + A * 0.1, al = Math.max(o.p * 0.7, v * H), a = A * 0.8; c.globalCompositeOperation = 'destination-out'; c.globalAlpha = 1; c.fillStyle = '#000'; c.fillRect(X - A * 0.1, y0 - al - o.p * 0.5, A, al + o.p * 0.5); c.globalCompositeOperation = 'source-over'; c.globalAlpha = llum * (j ? 0.5 : 0.8); c.fillStyle = v > 0.82 ? o.alt : o.on; c.fillRect(X, y0 - al, a, al); c.globalAlpha = llum; c.fillRect(X, y0 - al, a, Math.min(al, o.p * 0.9)); } } c.globalAlpha = 1;
  } },
];
function creaTorn() {
  let quina = 0, des = 0, memoria = {}, ultima = ''; const tria = i => { quina = i % ESCENES.length; des = 0; memoria = {}; };
  return { get quina() { return quina; }, get des() { return des; }, get memoria() { return memoria; }, mou(d) { if (d.tecla !== ultima) { ultima = d.tecla; const m = /^escena(\d?)$/.exec(d.tecla || ''); if (m) tria(m[1] ? +m[1] - 1 : quina + 1); } des += d.dt; if (des > 24 && d.sona) tria(quina + 1); } };
}
const GRIS_COTXE = '#7d817c';
const BLANC_COTXE = '#eceee6';
function pintaPomGoma(c, x, y, r) {
  const P2 = Math.PI * 2, n = 36, LLUM = -2.2; c.fillStyle = '#050506'; cercle(c, x, y, r); c.fill();
  c.fillStyle = degradat(c, x - r * 0.7, y - r * 0.8, x + r * 0.6, y + r * 0.9, ['#1d1e20', '#0c0d0e', '#050506']); c.beginPath(); for (let i = 0; i <= 180; i++) { const a = i / 180 * P2, q = r * (0.975 + 0.02 * Math.cos(a * n)); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.fill();
  c.lineWidth = Math.max(0.6, r * 0.028); for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * P2, l = Math.max(0, Math.cos(a - LLUM)), s = Math.sin(a), k = Math.cos(a); c.strokeStyle = 'rgba(0,0,0,.75)'; c.beginPath(); c.moveTo(x + k * r * 0.83, y + s * r * 0.83); c.lineTo(x + k * r * 0.96, y + s * r * 0.96); c.stroke(); const b = a + 0.05; c.strokeStyle = `rgba(255,255,255,${0.025 + l * 0.11})`; c.beginPath(); c.moveTo(x + Math.cos(b) * r * 0.83, y + Math.sin(b) * r * 0.83); c.lineTo(x + Math.cos(b) * r * 0.95, y + Math.sin(b) * r * 0.95); c.stroke(); }
  c.fillStyle = degradat(c, x - r * 0.5, y - r * 0.6, x + r * 0.5, y + r * 0.6, ['#232427', '#0e0f10', '#070708']); cercle(c, x, y, r * 0.82); c.fill(); c.fillStyle = degradat(c, x - r * 0.5, y - r * 0.55, x + r * 0.45, y + r * 0.6, ['#060607', '#0a0b0c', '#131416']); cercle(c, x, y, r * 0.74); c.fill();
  const q = c.createRadialGradient(x - r * 0.15, y - r * 0.2, 0, x, y, r * 0.74); q.addColorStop(0, 'rgba(255,255,255,.025)'); q.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = q; cercle(c, x, y, r * 0.74); c.fill();
}
function pintaPomAnell(c, x, y, r, llum, pla, gruix = 1) {
  c.save();
  c.fillStyle = 'rgba(255,255,255,.2)'; cercle(c, x, y + Math.max(1, r * 0.02), r * 1.1); c.fill(); c.fillStyle = '#030404'; cercle(c, x, y, r * 1.1); c.fill();
  c.strokeStyle = llum; c.lineWidth = r * 0.046 * gruix; if (!pla) { c.globalAlpha = 0.62; c.shadowColor = llum; c.shadowBlur = r * 0.08; } cercle(c, x, y, r * 1.012); c.stroke(); c.shadowBlur = 0; c.globalAlpha = 1;
  pintaPomGoma(c, x, y, r * 0.985); c.restore();
}
const LLETRA_COTXE = '"Bahnschrift SemiBold Condensed", "Bahnschrift Condensed", "Avenir Next Condensed", "Roboto Condensed", "Arial Narrow", sans-serif';
function escriuLcd(c, text, x, y, z, n, t, llum, mut) {
  const pas = z * 0.64, net = [...text], llarg = net.length > n, tot = llarg ? [...net, ' ', ' ', ' '] : net, d = llarg ? Math.floor(Math.max(0, t) * 2.6) % tot.length : 0; c.font = `${z}px ${LLETRA_LCD}`; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  for (let i = 0; i < n; i++) { c.fillStyle = mut; c.fillText('\ue000', x + i * pas, y); const l = llarg ? tot[(i + d) % tot.length] : tot[i]; if (l && l !== ' ') { c.fillStyle = llum; c.fillText(l, x + i * pas, y); } }
}
function estilRadioCotxe(P) {
  const LCD = !!P.lcd; if (LCD) P = creaPaleta(112, 88, { serie: true });
  const ON = LCD ? '#a2ff4d' : P.paper ? '#fff' : P.viu, ALT = LCD ? '#ff5a3a' : P.paper ? '#fff' : P.c(90);
  const torn = creaTorn(), ICONES = ['anterior', 'sona', 'seguent', 'treu'];
  let ctx, W, H, g, fons, raspall, capa, cc, vidre, brilla, vol = 0, prem = {};
  function icona(c, id, x, y, s, sona) {
    const tri = (b, q) => { c.moveTo(b - q * s * 0.7, y - s); c.lineTo(b + q * s * 0.9, y); c.lineTo(b - q * s * 0.7, y + s); c.closePath(); }; c.beginPath();
    if (id === 'anterior') { tri(x - s * 0.65, -1); tri(x + s * 0.75, -1); } else if (id === 'seguent') { tri(x - s * 0.75, 1); tri(x + s * 0.65, 1); }
    else if (id === 'sona') { if (sona) { c.rect(x - s * 0.75, y - s, s * 0.5, s * 2); c.rect(x + s * 0.25, y - s, s * 0.5, s * 2); } else tri(x, 1); } else { c.moveTo(x - s, y + s * 0.2); c.lineTo(x, y - s); c.lineTo(x + s, y + s * 0.2); c.closePath(); c.rect(x - s, y + s * 0.5, s * 2, s * 0.45); }
    c.fill();
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), aj = W > H * 1.05, m = S * 0.05, hb = aj ? H * 0.3 : Math.min(H * 0.33, W * 0.5), hr = S * 0.066;
      const dx = m, dy = m * 0.8 + hr + m * 0.75, dw = W - 2 * m, dh = H - dy - hb - m * 1.75;
      const q = dw * 0.028, p = Math.min(dw / 190, dh / 122), ht = p * 13, my = q + ht + p * 7;
      const kr = Math.min(hb * 0.435, W * 0.157), ky = H - m - hb / 2, bx = m + kr * 2.4 + m * 0.5, bw = W - m - bx;
      g = { S, m, dx, dy, dw, dh, q, p, ht, my, kx: m * 0.8 + kr * 1.2, ky, kr, tecles: [] };
      const una = bw / 10 > hb * 0.5, sg = m * 0.5, n = una ? 10 : 5, kw = (bw - sg) / n, al = una ? Math.min(hb * 0.88, kw * 0.98) : Math.min(hb * 0.46, kw), salt = al + m * 0.2, yk = ky - (una ? al : salt + al) / 2;
      for (let i = 0; i < 6; i++) g.tecles.push({ id: 'escena' + (i + 1), x: bx + (una ? i : i % 3) * kw, y: yk + (una || i < 3 ? 0 : salt), w: kw - m * 0.2, h: al, num: i + 1 });
      ICONES.forEach((id, i) => g.tecles.push({ id, x: bx + sg + (una ? 6 + i : 3 + i % 2) * kw, y: yk + (una || i < 2 ? 0 : salt), w: kw - m * 0.2, h: al }));
      fons = nouLlenc(W, H); const f = fons.getContext('2d');
      f.fillStyle = degradat(f, 0, 0, W * 0.1, H, ['#2b2c2f', '#17181a', '#1e1f22', '#0d0e0f']); f.fillRect(0, 0, W, H);
      const vora = Math.max(2, S * 0.012); for (const [x0, y0, x1, y1, t] of [[0, 0, 0, vora, 'rgba(255,255,255,.4)'], [0, H, 0, H - vora * 1.5, 'rgba(0,0,0,.6)'], [0, 0, vora, 0, 'rgba(255,255,255,.16)'], [W, 0, W - vora, 0, 'rgba(0,0,0,.4)']]) { f.fillStyle = degradat(f, x0, y0, x1, y1, [t, 'rgba(0,0,0,0)']); f.fillRect(0, 0, W, H); }
      const rx = W * (aj ? 0.14 : 0.2), rw = W - 2 * rx, ry = m * 0.8; f.fillStyle = degradat(f, 0, ry - hr * 0.2, 0, ry + hr * 1.2, ['#000', '#5a5d61']); arrodonit(f, rx - hr * 0.2, ry - hr * 0.2, rw + hr * 0.4, hr * 1.4, hr * 0.7); f.fill();
      g.boca = [rx, ry, rw, hr]; const r = hr * 0.42, pa = hr * 1.1; f.save(); arrodonit(f, rx, ry, rw, hr, r); f.clip(); f.fillStyle = degradat(f, 0, ry, 0, ry + hr, ['#0c0d0f', '#34383c', '#4a4f54', '#25282b']); f.fillRect(rx, ry, rw, hr);
      f.fillStyle = degradat(f, 0, ry + hr * 0.2, 0, ry + hr * 0.72, ['#08090a', '#1d2023']); f.fillRect(rx + pa, ry + hr * 0.2, rw - 2 * pa, hr * 0.52); for (const [a, b, t] of [[rx, rx + pa, ['#5b6065', '#23262a']], [rx + rw, rx + rw - pa, ['#3d4145', '#1b1d20']]]) { f.fillStyle = degradat(f, a, 0, b, 0, t); f.beginPath(); f.moveTo(a, ry); f.lineTo(b, ry + hr * 0.2); f.lineTo(b, ry + hr * 0.72); f.lineTo(a, ry + hr); f.fill(); }
      const nc = aj ? 6 : 4, wc = (rw - 2 * pa) / nc; for (let i = 0; i < nc; i++) { const X = rx + pa + i * wc + wc * 0.07, w = wc * 0.86; f.fillStyle = degradat(f, 0, ry + hr * 0.06, 0, ry + hr * 0.36, ['#131416', '#7c8288', '#34383c', '#0c0d0e']); arrodonit(f, X, ry + hr * 0.06, w, hr * 0.3, hr * 0.06); f.fill(); f.fillStyle = 'rgba(0,0,0,.45)'; for (let k = 1; k < 9; k++) f.fillRect(X + k * w / 9, ry + hr * 0.06, Math.max(0.7, hr * 0.025), hr * 0.3); }
      const te = f.createRadialGradient(rx + rw / 2, ry + hr, 0, rx + rw / 2, ry + hr, rw * 0.5); te.addColorStop(0, P.paper ? 'rgba(255,255,255,.35)' : P.c(70, 1, 0.3)); te.addColorStop(1, 'rgba(0,0,0,0)'); f.fillStyle = te; f.fillRect(rx, ry + hr * 0.45, rw, hr * 0.55);
      f.fillStyle = degradat(f, 0, ry, 0, ry + hr, ['rgba(2,3,3,.93)', 'rgba(2,3,3,.74)', 'rgba(2,3,3,.7)']); f.fillRect(rx, ry, rw, hr); f.restore();
      raspall = nouLlenc(rw, hr); const z0 = raspall.getContext('2d'); arrodonit(z0, 0, 0, rw, hr, r); z0.clip(); z0.lineWidth = Math.max(0.8, hr * 0.035); for (let X = 0; X < rw; X += hr * 0.055) { const k = atzar(Math.round(X * 7)); z0.strokeStyle = k > 0.6 ? '#1b1d1f' : k > 0.3 ? '#0e0f10' : '#060707'; z0.beginPath(); z0.moveTo(X, hr); z0.lineTo(X + (k - 0.5) * hr * 0.08, hr * (0.8 + k * 0.06)); z0.stroke(); }
      z0.strokeStyle = 'rgba(255,255,255,.1)'; z0.lineWidth = Math.max(1, hr * 0.04); arrodonit(z0, 0, 0, rw, hr, r); z0.stroke();
      { const e = Math.max(2, S * 0.011), X = dx - e, Y = dy - e, A = dw + 2 * e, L = dh + 2 * e, fi = Math.max(0.8, S / 480);
        f.fillStyle = 'rgba(255,255,255,.17)'; arrodonit(f, X - fi * 2, Y - fi, A + fi * 4, L + fi * 4, e); f.fill(); f.fillStyle = '#020303'; arrodonit(f, X - fi * 2, Y - fi * 2, A + fi * 4, L + fi * 4, e); f.fill(); f.save(); arrodonit(f, X, Y, A, L, e * 0.7); f.clip();
        for (const [t, ...q] of [[['#0b0c0d', '#1a1c1e'], [X, Y], [X + A, Y], [X + A - e, Y + e], [X + e, Y + e]], [['#3d4145', '#63686d'], [X, Y + L], [X + A, Y + L], [X + A - e, Y + L - e], [X + e, Y + L - e]], [['#141517', '#26292b'], [X, Y], [X + e, Y + e], [X + e, Y + L - e], [X, Y + L]], [['#2b2e31', '#1a1c1e'], [X + A, Y], [X + A - e, Y + e], [X + A - e, Y + L - e], [X + A, Y + L]]]) { f.fillStyle = degradat(f, q[0][0], q[0][1], q[0][0] + (q[1][1] === q[0][1] ? 0 : e), q[0][1] + (q[1][1] === q[0][1] ? Math.sign(q[2][1] - q[0][1]) * e : 0), t); f.beginPath(); q.forEach(p => f.lineTo(p[0], p[1])); f.closePath(); f.fill(); }
        f.restore(); f.strokeStyle = 'rgba(255,255,255,.2)'; f.lineWidth = fi; f.beginPath(); f.moveTo(X + e, Y + L - fi * 0.6); f.lineTo(X + A - e, Y + L - fi * 0.6); f.stroke(); f.fillStyle = '#000'; arrodonit(f, dx - fi, dy - fi, dw + 2 * fi, dh + 2 * fi, S * 0.007); f.fill(); }
      f.fillStyle = P.paper ? '#000' : LCD ? degradat(f, dx, dy, dx + dw * 0.3, dy + dh, ['#1d5648', '#12453b', '#0b332d']) : degradat(f, 0, dy, 0, dy + dh, [P.c(3, 0.5), P.c(2, 0.5)]); arrodonit(f, dx, dy, dw, dh, S * 0.006); f.fill();
      if (LCD) { f.save(); arrodonit(f, dx, dy, dw, dh, S * 0.006); f.clip(); for (const [X, Y, R, t] of [[dx, dy + dh, dw * 0.55, 'rgba(70,235,130,.36)'], [dx + dw, dy + dh * 0.9, dw * 0.4, 'rgba(60,210,130,.22)'], [dx + dw * 0.5, dy, dw * 0.5, 'rgba(120,190,160,.14)']]) { const l = f.createRadialGradient(X, Y, 0, X, Y, R); l.addColorStop(0, t); l.addColorStop(1, 'rgba(0,0,0,0)'); f.fillStyle = l; f.fillRect(dx, dy, dw, dh); } f.restore(); }
      for (const [x0, y0, x1, y1, t] of [[0, dy, 0, dy + S * 0.035, 0.62], [dx, 0, dx + S * 0.022, 0, 0.42], [dx + dw, 0, dx + dw - S * 0.012, 0, 0.25]]) { f.fillStyle = degradat(f, x0, y0, x1, y1, [`rgba(0,0,0,${t})`, 'rgba(0,0,0,0)']); f.fillRect(dx, dy, dw, dh); }
      pintaPomAnell(f, g.kx, ky, kr, ON, P.paper);
      capa = nouLlenc(dw, dh); cc = capa.getContext('2d'); brilla = creaResplendor(dw, dh);
      vidre = nouLlenc(dw, dh); const z = vidre.getContext('2d');
      if (!P.paper) { arrodonit(z, 0, 0, dw, dh, S * 0.006); z.clip(); z.fillStyle = degradat(z, 0, 0, dw * 0.55, dh, [[0, 'rgba(255,255,255,.10)'], [0.36, 'rgba(255,255,255,.03)'], [0.363, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); z.fillRect(0, 0, dw, dh); }
    },
    draw(d) {
      const { dx, dy, dw, q, p, ht, my, m } = g; torn.mou(d); const escena = ESCENES[torn.quina]; cc.clearRect(0, 0, dw, g.dh);
      const t = minutsSegons(d.temps), xt = dw - q - ampleSegments(t, ht); cc.fillStyle = ON; if (LCD) { cc.save(); cc.transform(1, 0, -0.1, 1, (q + ht) * 0.1, 0); } segmentsDe(cc, t, xt, q, ht); if (LCD) cc.restore();
      icona(cc, 'sona', q + ht * 0.5, q + ht / 2, ht * 0.42, !d.sona);
      const z = p * 8.4, zt = p * 11.4, x = q + ht * 1.5; escriuLcd(cc, d.titol, x, q + ht / 2 + zt * 0.36, zt, Math.max(4, Math.floor((xt - x - p * 7) / (zt * 0.64))), d.t, ON, P.paper ? 'rgba(255,255,255,.07)' : LCD ? 'rgba(2,26,20,.2)' : P.c(75, 1, 0.06));
      cc.save(); escena.pinta(cc, q, my, dw - 2 * q, g.dh - q - my, d, torn.memoria, { on: ON, alt: ALT, mut: LCD ? 'rgba(2,26,20,.3)' : P.paper ? 'rgba(255,255,255,.1)' : P.c(75, 1, 0.08), des: torn.des, z, p }); cc.restore();
      ctx.drawImage(fons, 0, 0); ctx.drawImage(capa, dx, dy);
      ctx.save(); ctx.beginPath(); ctx.rect(dx, dy, dw, g.dh); ctx.clip(); ctx.translate(dx, dy); ctx.drawImage(vidre, 0, 0); if (!P.paper) brilla(ctx, capa, 0.2); ctx.restore();
      for (const k of g.tecles) {
        const activa = k.num ? k.num - 1 === torn.quina : false, e = prem[k.id] = (prem[k.id] || 0) + ((d.tecla === k.id || (k.id === 'sona' && d.tecla === 'pausa') ? 1 : 0) - (prem[k.id] || 0)) * Math.min(1, d.dt * 20), y = k.y + e * k.h * 0.04, r = Math.max(1.5, g.S * 0.005);
        ctx.fillStyle = '#000'; arrodonit(ctx, k.x - m * 0.05, k.y - m * 0.05, k.w + m * 0.1, k.h + m * 0.12, r * 1.2); ctx.fill();
        ctx.fillStyle = degradat(ctx, 0, y, 0, y + k.h, e > 0.5 ? ['#141517', '#232527'] : ['#3c3f42', '#232527', '#151618']); arrodonit(ctx, k.x, y, k.w, k.h, r); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.2 - e * 0.15})`; ctx.fillRect(k.x + r, y + 1, k.w - 2 * r, Math.max(1, k.h * 0.025));
        if (k.num && !P.paper) {
          const llum = (l, s = 1) => LCD ? `hsl(146,${92 * s}%,${l}%)` : P.c(l, s), X = k.x + k.w / 2, Y = y + k.h * 0.48, R = Math.max(k.w, k.h) * 0.62, q = e > 0.5 ? -14 : 0, l = ctx.createRadialGradient(X, Y, 0, X, Y, R);
          for (const [on, to] of activa ? [[0, '#ffffff'], [0.45, llum(94 + q / 2)], [1, llum(76 + q)]] : [[0, llum(47 + q, 0.5)], [0.5, llum(39 + q, 0.55)], [1, llum(23 + q, 0.62)]]) l.addColorStop(on, to);
          ctx.save(); if (activa) { ctx.shadowColor = llum(62); ctx.shadowBlur = k.h * 0.4; } ctx.fillStyle = l; arrodonit(ctx, k.x, y, k.w, k.h, r); ctx.fill(); ctx.shadowBlur = 0; ctx.clip();
          ctx.fillStyle = degradat(ctx, 0, y, 0, y + k.h, [[0, 'rgba(255,255,255,.5)'], [0.1, 'rgba(255,255,255,.14)'], [0.3, 'rgba(255,255,255,0)'], [0.8, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.26)']]); ctx.fillRect(k.x, y, k.w, k.h); ctx.restore();
        }
        const cx = k.x + k.w / 2, cy = y + k.h / 2; ctx.fillStyle = k.num && !P.paper ? activa ? LCD ? '#00a63c' : P.c(36) : LCD ? '#d9ffae' : P.c(93) : P.paper ? '#ccc' : GRIS_COTXE;
        if (activa && P.paper) { ctx.fillRect(k.x + k.w * 0.28, y + k.h * 0.84, k.w * 0.44, Math.max(2, k.h * 0.05)); }
        if (k.num) { const z = k.h * 0.3, X = k.x + k.w - k.h * 0.13, Y = y + k.h * 0.13 + z * 0.72; ctx.textAlign = 'right'; ctx.textBaseline = 'alphabetic'; ctx.font = `${z}px ${LLETRA_COTXE}`; if (!P.paper) { ctx.shadowColor = activa ? (LCD ? '#4dff6a' : P.c(66)) : ON; ctx.shadowBlur = z * 0.4; } ctx.fillText(k.num, X, Y); ctx.shadowBlur = 0; ctx.fillText(k.num, X, Y); } else icona(ctx, k.id, cx, cy, Math.min(k.h * 0.19, k.w * 0.17), d.sona);
      }
      vol += (volumActual() * 2 - 1 - vol) * Math.min(1, d.dt * 18); ctx.save(); ctx.translate(g.kx, g.ky); ctx.rotate(vol * 2.35); ctx.fillStyle = GRIS_COTXE; arrodonit(ctx, -g.kr * 0.024, -g.kr * 0.9, g.kr * 0.048, g.kr * 0.28, g.kr * 0.024); ctx.fill(); ctx.restore(); this.sonant = d.sona;
      ctx.drawImage(raspall, g.boca[0], g.boca[1]);
    },
    zones() {
      return [{ id: 'volum', tipus: 'pom', x: g.kx - g.kr * 1.1, y: g.ky - g.kr * 1.1, w: g.kr * 2.2, h: g.kr * 2.2 }, ...g.tecles.map(k => ({ id: k.id === 'sona' && this.sonant ? 'pausa' : k.id, tipus: 'tecla', x: k.x, y: k.y, w: k.w, h: k.h })),
        { id: 'escena', tipus: 'tecla', x: g.dx, y: g.dy, w: g.dw, h: g.dh }];
    },
    destroy() { fons = capa = vidre = brilla = raspall = null; },
  };
}
function creaPantalleta(P, base) {
  const nb = Math.round(base * 1.6);
  const ON = P.paper ? '#000' : P.c(66), OFF = P.paper ? 'rgba(0,0,0,.07)' : P.c(70, 1, 0.07), PIC = P.paper ? '#000' : P.c(86), FILES = 24;
  let x0, y0, w, h, fons, vidre, capa, cc, brilla, pics, g, n;
  const tram = (c, i, k) => c.rect(g.x + i * g.pas, g.baix - (k + 1) * g.fila, g.pas * 0.76, g.fila * 0.64);
  return {
    init(x, y, ample, alt) {
      x0 = x; y0 = y; w = ample; h = alt;
      const ajagut = w > h * 2, m = Math.min(w, h) * (ajagut ? 0.14 : 0.07);
      const wt = ajagut ? w * 0.4 : w - 2 * m, p = ajagut ? Math.min(wt / 104, h / 30) : w / 112;
      g = { m, p, wt, ht: ajagut ? Math.min(p * 13, h - 2 * m - p * 11) : p * 20, ajagut };
      g.x = ajagut ? m + wt + m * 1.2 : m; g.dalt = ajagut ? m : m + p * 10 + g.ht + p * 8; g.baix = h - m; n = nb;
      g.pas = (w - m - g.x) / n; g.fila = (g.baix - g.dalt) / FILES; pics = creaPics(n, 0.5, 1.3);
      fons = nouLlenc(w, h); capa = nouLlenc(w, h); cc = capa.getContext('2d'); brilla = creaResplendor(w, h);
      const f = fons.getContext('2d'), r = Math.min(w, h) * 0.035;
      f.fillStyle = P.paper ? '#fff' : degradat(f, 0, 0, 0, h, [P.c(3, 0.5), P.c(6, 0.5)]); arrodonit(f, 1, 1, w - 2, h - 2, r); f.fill();
      f.strokeStyle = P.paper ? '#000' : 'rgba(255,255,255,.16)'; f.lineWidth = Math.max(1, r * 0.1); f.stroke();
      f.fillStyle = OFF; f.beginPath(); for (let i = 0; i < n; i++) for (let k = 0; k < FILES; k++) tram(f, i, k); f.fill();
      f.fillStyle = P.paper ? '#000' : P.c(62, 0.6, 0.55); for (let k = 0; k <= 6; k++) f.fillRect(g.x - g.p * (k % 3 ? 2.2 : 3.4), g.baix - k / 6 * FILES * g.fila, g.p * (k % 3 ? 1.2 : 2.4), Math.max(1, g.p * 0.35));
      if (ajagut) f.fillRect(g.x - m * 0.9, m, Math.max(1, g.p * 0.3), h - 2 * m);
      vidre = nouLlenc(w, h); const z = vidre.getContext('2d'); arrodonit(z, 1, 1, w - 2, h - 2, r); z.clip();
      if (!P.paper) { z.fillStyle = degradat(z, 0, 0, w * 0.5, h, [[0, 'rgba(255,255,255,.10)'], [0.4, 'rgba(255,255,255,.025)'], [0.404, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); z.fillRect(0, 0, w, h); z.fillStyle = degradat(z, 0, 0, 0, h * 0.14, ['rgba(0,0,0,.6)', 'rgba(0,0,0,0)']); z.fillRect(0, 0, w, h * 0.14); }
    },
    draw(ctx, d) {
      cc.clearRect(0, 0, w, h);
      escriuPunts(cc, textCorrent(d.titol, g.wt / (g.p * 6), d.t), g.m, g.m, g.p, ON);
      cc.fillStyle = ON; segmentsDe(cc, minutsSegons(d.temps), g.m + g.p, g.ajagut ? h - g.m - g.ht - g.p : g.m + g.p * 11, g.ht);
      const b = d.bandes(n, 1.6), q = pics(b, d.t, d.dt);
      cc.beginPath();
      for (let i = 0; i < n; i++) { for (let k = 0, t = Math.round(b[i] * FILES); k < t; k++) tram(cc, i, k); }
      cc.fill(); cc.fillStyle = PIC; cc.beginPath(); for (let i = 0; i < n; i++) tram(cc, i, limita(Math.round(q[i].v * FILES), 1, FILES) - 1); cc.fill();
      ctx.drawImage(fons, x0, y0); ctx.drawImage(capa, x0, y0);
      if (!P.paper) { ctx.save(); ctx.translate(x0, y0); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip(); brilla(ctx, capa, 0.28); ctx.restore(); ctx.drawImage(vidre, x0, y0); }
    },
  };
}
const creaMotor = () => { let vel = 0; return d => { vel += ((d.sona ? 1 : 0) - vel) * Math.min(1, d.dt * 2.5); return vel * d.dt; }; };
const creaEntrada = () => { let titol = null, k = 0; return d => { if (d.titol !== titol) { titol = d.titol; k = 0; } k = Math.min(1, k + d.dt / 1.5); return 1 - Math.pow(1 - k, 3); }; };
const camiAnell = (c, r0, r1) => { c.beginPath(); c.arc(0, 0, r1, 0, Math.PI * 2); c.closePath(); c.moveTo(r0, 0); c.arc(0, 0, r0, 0, Math.PI * 2, true); c.closePath(); };
const avanc = d => limita(d.durada ? d.temps % d.durada / d.durada : d.temps % 1800 / 1800, 0, 1);
function textDins(ctx, t, x, y, ample) {
  while (t.length > 2 && ctx.measureText(t).width > ample) t = t.slice(0, -2).trimEnd() + '…';
  ctx.fillText(t, x, y);
}
const partsTitol = d => { const i = d.titol.indexOf(' - '); return i < 0 ? [d.titol, ''] : [d.titol.slice(0, i), d.titol.slice(i + 3)]; };
function llocDisc(W, H, extra) {
  const S = Math.min(W, H), m = S * 0.055;
  if (W >= H) { const R = Math.min((H - 2 * m) / 2.1, (W - 2 * m) * 0.27); return { S, m, R, cx: m + R * 1.05, cy: H / 2, px: m + R * (2.05 + extra), py: H / 2 - R * 1.05, pw: W - 2 * m - R * (2.05 + extra), ph: R * 2.1 }; }
  const R = Math.min((W - 2 * m) / (2.1 + extra), (H - 3 * m) * (H < W * 1.35 ? 0.36 : 0.27)), y = m * 2 + R * 2.1;
  return { S, m, R, cx: (W - R * extra) / 2, cy: m + R * 1.05, px: m, py: y, pw: W - 2 * m, ph: Math.min(H - m - y, W * 0.95) };
}
function etiquetaRodona(c, P, d, r, cd) {
  c.save(); c.beginPath(); c.arc(0, 0, r, 0, 7); c.clip();
  const im = d.caratula;
  if (im && im.width) { const e = 2 * r / Math.min(im.width, im.height); c.drawImage(im, -im.width * e / 2, -im.height * e / 2, im.width * e, im.height * e); }
  else {
    const [a, b, t] = P.paper ? ['#eee', '#777', '#000'] : P.serie ? ['#f3e6c8', cd ? '#1c7f94' : '#d9541e', '#2a1a10'] : [P.c(88, 0.5), P.c(46), P.c(12)];
    c.fillStyle = a; c.fillRect(-r, -r, 2 * r, 2 * r); c.fillStyle = b; c.fillRect(-r, -r, 2 * r, r * 0.85);
    c.strokeStyle = b; c.lineWidth = r * 0.05; for (const k of [0.3, 0.42, 0.54]) { c.beginPath(); c.moveTo(-r, r * (k - 0.35)); c.lineTo(r, r * (k - 0.35)); c.stroke(); }
    const [titol, artista] = partsTitol(d); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = a; c.font = `600 ${r * 0.17}px ${LLETRA}`; textDins(c, titol, 0, -r * 0.48, r * 1.5);
    c.fillStyle = t; c.font = `${r * 0.13}px ${LLETRA}`; textDins(c, artista || (cd ? TXT('So digital') : TXT('Cara A')), 0, r * 0.45, r * 1.3); c.fillText(cd ? TXT('Estèreo') : '33 rpm', 0, r * 0.65);
  }
  c.restore();
}
const VINILS = [
  { metall: ['#a98246', '#fff4d8', '#c9a05a', '#f0d9a2', '#7d5c28', '#e2c583', '#a98246'], cilindre: ['#8a6630', '#fff3d2', '#d2aa62', '#5d4219'], placa: ['#e9d3a0', '#b48f50', '#d6b777', '#94723a'], tinta: '#33230c', tub: ['#85898d', '#ffffff', '#cfd2d5', '#5a5d61'], capcal: ['#3a2a20', '#1d1410', '#120c09'], to: '#ffc27a', alt: '#ff7d45', fosc: ['#0c0805', '#17100a'], essa: true },
  { metall: ['#2a2c2f', '#85898d', '#1d1f21', '#5d6165', '#0e0f10', '#4b4f53', '#2a2c2f'], cilindre: ['#1b1d1f', '#8b9095', '#34373a', '#08090a'], placa: ['#3b3e42', '#1b1d1f', '#2c2f32', '#111213'], tinta: '#dfe2e4', tub: ['#17181a', '#7d8286', '#2d3033', '#060607'], capcal: ['#e9ebec', '#b3b7ba', '#85898d'], to: '#eef2f3', alt: '#ff4f3d', fosc: ['#060708', '#0f1113'] },
  { metall: ['#a8683f', '#ffe6d0', '#c9865b', '#f2bd98', '#7c4323', '#e0a27a', '#a8683f'], cilindre: ['#8d5230', '#ffe2ca', '#d18f64', '#673618'], placa: ['#f1c6a4', '#b87850', '#dda17a', '#9a5d38'], tinta: '#3a1c0c', tub: ['#b9b5aa', '#ffffff', '#ece9e0', '#8f8b80'], capcal: ['#d99468', '#b0693f', '#85482a'], to: '#ffb98a', alt: '#ff8a52', fosc: ['#120b07', '#1d120c'] },
];
function creaPanellVinil(P, M) {
  const TO = P.paper ? '#000' : P.serie ? M.to : P.c(72, 0.9), ALT = P.paper ? '#000' : P.serie ? M.alt : P.c(88), N = 30;
  let x0, y0, w, h, g, fons, capa, cc, text, tc, brilla, pics, escrit;
  const tram = (c, i, k) => c.rect(g.bx + i * g.pas, g.by - (k + 1) * g.fila, g.pas * 0.68, g.fila * 0.5);
  return {
    get guia() { return { x: x0 + g.gx, y: y0 + g.gy - g.u * 5, w: g.gw, h: g.u * 10 }; },
    init(x, y, ample, alt) {
      x0 = Math.round(x); y0 = Math.round(y); w = Math.round(ample); h = Math.round(alt); escrit = null; pics = creaPics(N, 0.5, 1);
      const tira = w > h * 5, ajagut = !tira && w > h * 2.1, u = tira ? h / 19 : ajagut ? Math.min(h / 30, w / 95) : Math.min(w / 62, h / 60), m = u * (tira ? 2.4 : ajagut ? 3.2 : 4);
      g = tira ? { u, m, tw: w * 0.48 - m, st: u * 5.6, sa: u * 4, ty: m * 0.8, gx: m, gw: w * 0.48 - m, gy: h - m * 1.15, bx: w * 0.52, by: h - m, dalt: m, ht: u * 7.6 } : ajagut ? { u, m, tw: w * 0.43 - m, st: u * 5.6, sa: u * 4.4, ty: m, gx: m, gw: w * 0.43 - m, gy: h - m - u, bx: w * 0.5, by: h - m, dalt: m, ht: Math.min(u * 6.4, h - 2 * m - u * 16) }
        : { u, m, tw: w - 2 * m, st: u * 5.4, sa: u * 3.7, ty: m, gx: m, gw: w - 2 * m, gy: m + u * 17, bx: m, by: h - m, dalt: m + u * 22, ht: u * 8.2 };
      g.ajagut = ajagut; g.files = Math.max(6, Math.min(26, Math.floor((g.by - g.dalt) / (u * 1.15)))); g.fila = (g.by - g.dalt) / g.files; g.pas = (w - m - g.bx) / N;
      fons = nouLlenc(w, h); const f = fons.getContext('2d'), r = u * 1.6;
      f.fillStyle = P.paper ? '#fff' : degradat(f, 0, 0, 0, h, P.serie ? M.fosc : [P.c(2, 0.5), P.c(5, 0.5)]); arrodonit(f, 0, 0, w, h, r); f.fill(); if (P.paper) { f.strokeStyle = '#000'; f.lineWidth = 2; f.stroke(); }
      f.globalAlpha = P.paper ? 0.1 : 0.075; f.fillStyle = TO; f.beginPath(); for (let i = 0; i < N; i++) for (let k = 0; k < g.files; k++) tram(f, i, k); f.fill(); f.globalAlpha = 1;
      if (!P.paper) {
        f.save(); arrodonit(f, 0, 0, w, h, r); f.clip(); for (const [a, b, c, d, q] of [[0, 0, 0, u * 3, 'rgba(0,0,0,.75)'], [0, 0, u * 1.6, 0, 'rgba(0,0,0,.5)']]) { f.fillStyle = degradat(f, a, b, c, d, [q, 'rgba(0,0,0,0)']); f.fillRect(0, 0, w, h); }
        f.fillStyle = 'rgba(255,255,255,.045)'; f.beginPath(); f.moveTo(w * 0.58, 0); f.lineTo(w * 0.82, 0); f.lineTo(w * 0.5, h); f.lineTo(w * 0.26, h); f.fill(); f.restore();
      }
      capa = nouLlenc(w, h); cc = capa.getContext('2d'); text = nouLlenc(w, h); tc = text.getContext('2d'); brilla = creaResplendor(w, h);
    },
    marc(f) {
      if (P.paper) return; const b = g.u * 0.9;
      f.fillStyle = degradat(f, x0, y0 - b, x0 + w * 0.3, y0 + h + b, [M.cilindre[0], M.cilindre[1], M.cilindre[2], M.cilindre[0]]); arrodonit(f, x0 - b, y0 - b, w + 2 * b, h + 2 * b, g.u * 2.3); f.fill();
      f.fillStyle = '#050505'; arrodonit(f, x0 - b * 0.35, y0 - b * 0.35, w + b * 0.7, h + b * 0.7, g.u * 1.8); f.fill();
    },
    draw(ctx, d) {
      const { u, m } = g;
      if (escrit !== d.titol) {
        escrit = d.titol; const [t, a] = partsTitol(d), lliure = g.ajagut ? g.tw : g.tw - ampleSegments('00:00', g.ht) - u * 3;
        tc.clearRect(0, 0, w, h); tc.fillStyle = TO; tc.textBaseline = 'top'; tc.font = `600 ${g.st}px ${LLETRA}`; textDins(tc, t, m, g.ty, lliure);
        tc.globalAlpha = 0.62; tc.font = `${g.sa}px ${LLETRA}`; textDins(tc, a, m, g.ty + g.st * 1.25, lliure); tc.globalAlpha = 1;
      }
      cc.clearRect(0, 0, w, h); cc.drawImage(text, 0, 0); cc.fillStyle = TO; const t = minutsSegons(d.temps);
      if (g.ajagut) segmentsDe(cc, t, m + u * 0.5, g.gy - g.ht - u * 2.4, g.ht); else segmentsDe(cc, t, g.gx + g.gw - ampleSegments(t, g.ht), g.ty + u * 0.4, g.ht);
      const a = avanc(d), gr = Math.max(1, u * 0.3);
      cc.globalAlpha = 0.25; cc.fillRect(g.gx, g.gy - gr / 2, g.gw, gr); cc.globalAlpha = 1; cc.fillRect(g.gx, g.gy - gr, g.gw * a, gr * 2); cc.fillRect(g.gx + g.gw * a - gr, g.gy - u * 1.1, gr * 2, u * 2.2);
      const b = d.bandes(N, 1.6), q = pics(b, d.t, d.dt), tall = Math.round(g.files * 0.78);
      for (const [c, k0, k1] of [[TO, 0, tall], [ALT, tall, g.files]]) {
        cc.fillStyle = c; cc.beginPath();
        for (let i = 0; i < N; i++) { for (let k = k0, n = Math.min(k1, Math.round(b[i] * g.files)); k < n; k++) tram(cc, i, k); const k = limita(Math.round(q[i].v * g.files), 1, g.files) - 1; if (k >= k0 && k < k1) tram(cc, i, k); }
        cc.fill();
      }
      ctx.drawImage(fons, x0, y0); ctx.drawImage(capa, x0, y0); if (!P.paper) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.translate(x0, y0); brilla(ctx, capa, 0.2); ctx.restore(); }
    },
  };
}
function estilVinil(P, v = 0) {
  const M = VINILS[v], panell = creaPanellVinil(P, M), motor = creaMotor(), entrada = creaEntrada(), COLOR = v === 2, TINTA_M = P.paper ? '#000' : M.tinta;
  let ctx, W, H, g, fons, disc, llum, plat, vora, paperet, forma, gir = 0, brac = -1, alcat = 0, encesa = 0, prem = 0, vol = 0.5, sonant = false;
  const rodo = (f, x, y, r, tons) => { f.fillStyle = degradat(f, x - r * 0.7, y - r * 0.7, x + r * 0.7, y + r * 0.7, tons); cercle(f, x, y, r); f.fill(); };
  function pintaMoble(f) {
    if (P.paper) { f.fillStyle = '#fff'; f.fillRect(0, 0, W, H); return; }
    const { S } = g, b = Math.max(3, S * 0.014);
    if (v === 0) { fusta(f, W, H); f.fillStyle = degradat(f, 0, 0, W, H, [[0, 'rgba(255,226,186,.22)'], [0.3, 'rgba(255,226,186,.03)'], [0.55, 'rgba(30,10,0,.10)'], [1, 'rgba(20,6,0,.5)']]); f.fillRect(0, 0, W, H); }
    else if (v === 1) { f.fillStyle = degradat(f, 0, 0, W, H, ['#34363a', '#1b1c1f', '#101113']); f.fillRect(0, 0, W, H); raspalla(f, 0, 0, W, H, 0.035); }
    else { f.fillStyle = degradat(f, 0, 0, W * 0.8, H, ['#fbf7ec', '#ebe5d5', '#d3ccba']); f.fillRect(0, 0, W, H); f.fillStyle = 'rgba(255,255,255,.35)'; f.beginPath(); f.moveTo(W * 0.1, 0); f.lineTo(W * 0.34, 0); f.lineTo(W * 0.1, H); f.lineTo(-W * 0.14, H); f.fill(); }
    const q = v === 2 ? ['rgba(255,255,255,.9)', 'rgba(90,70,40,.55)'] : ['rgba(255,240,215,.45)', 'rgba(0,0,0,.7)'];
    for (const [x0, y0, x1, y1, t] of [[0, 0, 0, b, q[0]], [0, 0, b, 0, q[0]], [0, H, 0, H - b * 1.6, q[1]], [W, 0, W - b * 1.3, 0, q[1]]]) { f.fillStyle = degradat(f, x0, y0, x1, y1, [t, 'rgba(0,0,0,0)']); f.fillRect(0, 0, W, H); }
    const o = S * 0.022, l = Math.max(1, S * 0.0035);
    for (const [k, c] of [[0, v === 2 ? 'rgba(120,70,35,.7)' : 'rgba(0,0,0,.6)'], [l, v === 1 ? 'rgba(255,255,255,.14)' : M.metall[2]]]) { f.strokeStyle = c; f.lineWidth = l; arrodonit(f, o + k, o + k, W - 2 * (o + k), H - 2 * (o + k), S * 0.018); f.stroke(); }
    f.save(); f.shadowColor = `rgba(0,0,0,${v === 2 ? 0.55 : 0.85})`; f.shadowBlur = g.R * 0.16; f.shadowOffsetX = g.R * 0.035; f.shadowOffsetY = g.R * 0.07; f.fillStyle = '#111'; cercle(f, g.cx, g.cy, g.R * 1.03); f.fill(); f.restore();
  }
  function pintaPlaca(f) {
    const { R, cx, cy, ex, ey, vx: px, v0: y0, v1: y1 } = g, x = cx + R * 1.09, w = R * 0.3, y = cy - R, h = R * 2, c = R * 0.035;
    ambOmbra(f, R * 0.05, R * 0.02, 'rgba(0,0,0,.6)', () => { f.fillStyle = P.paper ? '#e4e4e4' : degradat(f, x, y, x + w * 0.6, y + h, M.placa); arrodonit(f, x, y, w, h, c); f.fill(); });
    if (!P.paper) { f.save(); arrodonit(f, x, y, w, h, c); f.clip(); raspalla(f, x, y, w, h, v === 1 ? 0.06 : 0.13); f.restore(); f.strokeStyle = `rgba(255,255,255,${v === 1 ? 0.2 : 0.45})`; f.lineWidth = Math.max(1, R * 0.006); arrodonit(f, x + R * 0.006, y + R * 0.006, w - R * 0.012, h - R * 0.012, c); f.stroke(); }
    for (const xx of [x + R * 0.045, x + w - R * 0.045]) cargol(f, xx, y + h - R * 0.045, R * 0.018, xx);
    f.fillStyle = P.paper ? '#000' : degradat(f, px - R * 0.02, 0, px + R * 0.02, 0, ['#000', '#1a1b1c', '#57595c']); arrodonit(f, px - R * 0.016, y0 - R * 0.02, R * 0.032, y1 - y0 + R * 0.04, R * 0.016); f.fill();
    f.fillStyle = TINTA_M; f.textBaseline = 'middle'; f.textAlign = 'center';
    for (let i = 0; i <= 10; i++) { const q = i % 5 ? 0.022 : 0.04, yy = y1 + (y0 - y1) * i / 10; f.fillRect(px - R * (0.072 + q), yy, R * q, Math.max(1, R * 0.005)); f.fillRect(px + R * 0.072, yy, R * q, Math.max(1, R * 0.005)); }
    let s = R * 0.048; const t = TXT('VOLUM'); f.font = `600 ${s}px ${LLETRA}`; const mw = f.measureText(t).width; if (mw > w * 0.86) f.font = `600 ${s * w * 0.86 / mw}px ${LLETRA}`; f.fillText(t, px, y1 + R * 0.105);
    ambOmbra(f, R * 0.06, R * 0.03, 'rgba(0,0,0,.6)', () => { f.fillStyle = M.cilindre[3]; cercle(f, ex, ey, R * 0.152); f.fill(); }); f.fillStyle = P.paper ? '#ddd' : voltant(f, ex, ey, 0.5, M.metall); cercle(f, ex, ey, R * 0.146); f.fill();
    for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2; f.fillStyle = i % 2 ? 'rgba(0,0,0,.45)' : 'rgba(255,255,255,.25)'; f.beginPath(); f.arc(ex, ey, R * 0.146, a, a + 0.052); f.arc(ex, ey, R * 0.13, a + 0.052, a, true); f.fill(); }
    rodo(f, ex, ey, R * 0.115, ['#0b0b0c', '#4d5054']); rodo(f, ex, ey, R * 0.105, [M.cilindre[1], M.cilindre[2], M.cilindre[0]]);
    const a = g.descans; f.save(); f.translate(ex + Math.cos(a) * g.L * 0.5, ey + Math.sin(a) * g.L * 0.5); f.rotate(a);
    ambOmbra(f, R * 0.02, R * 0.012, 'rgba(0,0,0,.6)', () => { f.fillStyle = degradat(f, 0, -R * 0.05, 0, R * 0.05, ['#4a4d51', '#17181a', '#0a0a0b']); arrodonit(f, -R * 0.02, -R * 0.05, R * 0.04, R * 0.1, R * 0.012); f.fill(); }); f.fillStyle = '#000'; f.fillRect(-R * 0.02, -R * 0.018, R * 0.04, R * 0.036); f.restore();
    rodo(f, g.bx, g.by, R * 0.124, v === 2 ? ['#8b7a5d', '#fffdf6'] : ['#050505', '#8a8a88']); rodo(f, g.bx, g.by, R * 0.115, ['#020202', '#1c1d1f']);
    rodo(f, g.lx, g.ly, R * 0.062, [M.cilindre[1], M.cilindre[0]]); rodo(f, g.lx, g.ly, R * 0.046, ['#1a0503', '#5c170c']);
  }
  function pintaBoto(c) {
    const { R, bx, by } = g, r = R * (0.104 - prem * 0.005), s = R * 0.03;
    c.fillStyle = P.paper ? '#ddd' : voltant(c, bx, by, 0.6, M.metall); cercle(c, bx, by, r); c.fill(); rodo(c, bx, by, r * 0.84, P.paper ? ['#eee', '#ddd'] : v === 1 ? ['#4b4f53', '#232528'] : [M.cilindre[2], M.cilindre[1], M.cilindre[2]]); if (prem > 0.02) { c.fillStyle = `rgba(0,0,0,${prem * 0.3})`; cercle(c, bx, by, r); c.fill(); }
    if (encesa > 0.02 && !P.paper) { c.globalAlpha = encesa; c.strokeStyle = P.serie ? M.alt : P.viu; c.lineWidth = R * 0.01; cercle(c, bx, by, R * 0.109); c.stroke(); c.globalAlpha = 1; }
    c.fillStyle = TINTA_M; c.beginPath(); c.moveTo(bx - s * 1.5, by - s); c.lineTo(bx - s * 0.1, by); c.lineTo(bx - s * 1.5, by + s); c.closePath(); c.rect(bx + s * 0.3, by - s, s * 0.45, s * 2); c.rect(bx + s * 1.1, by - s, s * 0.45, s * 2); c.fill();
  }
  function pintaVolum(c) {
    const { R, vx, v0, v1 } = g, y = v1 + (v0 - v1) * vol, w = R * 0.125, h = R * 0.088;
    ambOmbra(c, R * 0.03, R * 0.018, 'rgba(0,0,0,.7)', () => { c.fillStyle = P.paper ? '#ccc' : degradat(c, 0, y - h / 2, 0, y + h / 2, [M.cilindre[1], M.cilindre[2], M.cilindre[0], M.cilindre[3], M.cilindre[2]]); arrodonit(c, vx - w / 2, y - h / 2, w, h, R * 0.012); c.fill(); });
    c.fillStyle = 'rgba(0,0,0,.28)'; for (let i = -3; i <= 3; i++) if (i) c.fillRect(vx - w * 0.42, y + i * h * 0.12, w * 0.84, Math.max(1, R * 0.004));
    c.fillStyle = P.paper ? '#000' : v === 1 ? M.alt : '#fff'; c.fillRect(vx - w * 0.46, y - R * 0.004, w * 0.92, R * 0.008);
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; g = llocDisc(W, H, 0.42);
      const { R, cx, cy } = g; panell.init(g.px, g.py, g.pw, g.ph);
      Object.assign(g, { ex: cx + R * 1.24, ey: cy - R * 0.8, L: R * 1.32, vx: cx + R * 1.24, v0: cy + R * 0.2, v1: cy + R * 0.8, bx: cx - R * 0.9, by: cy + R * 0.9, lx: cx + R * 0.79, ly: cy + R * 0.79 });
      g.dp = Math.hypot(g.ex - cx, g.ey - cy); g.dir = Math.atan2(cy - g.ey, cx - g.ex); g.angle = r => g.dir - Math.acos(limita((g.dp ** 2 + g.L ** 2 - r * r) / (2 * g.dp * g.L), -1, 1)); g.descans = g.angle(R * 1.16);
      fons = nouLlenc(W, H); const f = fons.getContext('2d'); pintaMoble(f); panell.marc(f); pintaPlaca(f);
      const mida = Math.ceil(R * 2.1), nou = () => { const c = nouLlenc(mida, mida), x = c.getContext('2d'); x.translate(mida / 2, mida / 2); return [c, x]; };
      let c; [plat, c] = nou();
      c.fillStyle = v === 1 ? '#1b1c1e' : '#3b3d40'; c.beginPath(); c.arc(0, 0, R * 1.042, 0, 7); c.fill(); c.fillStyle = v === 1 ? '#54585c' : '#b9bcbf'; c.beginPath(); c.arc(0, 0, R * 1.035, 0, 7); c.fill();
      for (const [r, n, t] of [[1.023, 150, 0.0075], [1.003, 136, 0.006]]) for (let i = 0; i < n; i++) { c.rotate(Math.PI * 2 / n); c.fillStyle = 'rgba(20,21,23,.8)'; cercle(c, R * r, 0, R * t); c.fill(); c.fillStyle = '#f4f5f6'; cercle(c, R * r + R * 0.0015, R * 0.0015, R * t * 0.62); c.fill(); }
      c.fillStyle = P.paper ? '#777' : degradat(c, -R, -R, R, R, ['#2c2d2f', '#161718', '#0e0f10']); cercle(c, 0, 0, R * 0.985); c.fill(); c.strokeStyle = 'rgba(0,0,0,.5)'; c.lineWidth = R * 0.012; for (const r of [0.9, 0.64, 0.37]) { cercle(c, 0, 0, R * r); c.stroke(); }
      [vora, c] = nou(); if (!P.paper) { c.fillStyle = voltant(c, 0, 0, -2.6, ['rgba(255,255,255,.1)', 'rgba(255,255,255,.75)', 'rgba(0,0,0,.12)', 'rgba(0,0,0,.45)', 'rgba(255,255,255,.35)', 'rgba(0,0,0,.5)', 'rgba(0,0,0,.2)', 'rgba(255,255,255,.1)']); camiAnell(c, R * 0.99, R * 1.04); c.fill(); c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = R * 0.012; c.beginPath(); c.arc(R * 0.003, R * 0.006, R * 0.996, 0, 7); c.stroke(); }
      const fi = Math.min(mida, 1300), esc = R * 2 / (mida / 2 * 2), SOLC = 420, TALLS = [0.52, 0.645, 0.79], forca = r => 0.35 + 0.65 * soroll2(r * 26, 4.4);
      const rgb = q => { const t = nouLlenc(1, 1).getContext('2d'); t.fillStyle = q; t.fillRect(0, 0, 1, 1); return t.getImageData(0, 0, 1, 1).data; }, T1 = rgb(P.c(P.paper ? 45 : 40)), T2 = rgb(P.c(P.paper ? 80 : 68));
      [disc, c] = nou();
      c.drawImage(puntPerPunt(fi, (x, y) => {
        const r = Math.hypot(x, y) / esc; if (r > 0.995) return null;
        const vora = r > 0.968, buit = r < 0.4 || vora || TALLS.some(t => Math.abs(r - t) < 0.004), gra = buit ? 0 : atzar(Math.floor(r * SOLC)) - 0.5, llavi = vora ? Math.max(0, 1 - Math.abs(r - 0.982) / 0.012) : 0, alfa = limita((0.993 - r) * fi * 0.5, 0, 1) * 255;
        if (P.paper && !COLOR) { const l = 62 + gra * 22 - (buit ? 22 : 0); return [l, l, l, alfa]; }
        if (!COLOR) { const l = (buit ? 11 : 14 + forca(r) * 7) + gra * 5 + llavi * 30; return [l, l, l * 1.05, alfa]; }
        const s = limita((r - 0.34) * 0.3 + (vora ? 0.35 : 0) + (buit && !vora ? 0.2 : 0), 0, 1), k = 0.93 - forca(r) * 0.1 + gra * 0.07 + llavi * 0.35, A = T1, B = T2;
        return [(A[0] + (B[0] - A[0]) * s) * k, (A[1] + (B[1] - A[1]) * s) * k, (A[2] + (B[2] - A[2]) * s) * k, alfa];
      }), -mida / 2, -mida / 2, mida, mida);
      c.fillStyle = COLOR ? 'rgba(0,0,0,.4)' : 'rgba(255,255,255,.2)'; c.font = `${R * 0.021}px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; [...'JF-3301 · A1'].forEach((t, i) => { c.save(); c.rotate(i * 0.05 + 0.6); c.fillText(t, 0, -R * 0.374); c.restore(); });
      [llum, c] = nou();
      if (c.createConicGradient && !P.paper) {
        const lobul = (t, centre, ample) => { let q = t - centre; q -= Math.round(q / 6.28318) * 6.28318; return q / ample; }, camp = q => Math.exp(-q * q);
        c.drawImage(puntPerPunt(Math.min(mida, 1000), (x, y) => {
          const r = Math.hypot(x, y) / esc; if (r < 0.345 || r > 0.99) return null;
          const tall = TALLS.some(t => Math.abs(r - t) < 0.0045), llis = r < 0.4 || r > 0.968 || tall, t = Math.atan2(y, x) + (llis ? 0 : (forca(r) - 0.67) * 0.2), a = lobul(t, -2.25, 0.2), b = lobul(t, 0.9, 0.2), e = lobul(t, -0.75, 0.09), o = lobul(t, 2.35, 0.1);
          const viu = camp(a) * 0.5 + camp(b) * 0.4 + (camp(a / 3) + camp(b / 3)) * 0.09 + camp(e) * 0.13 + camp(o) * 0.1, l = viu * (llis ? 0.45 : 0.62 + 0.38 * forca(r) + (atzar(Math.floor(r * SOLC)) - 0.5) * 0.34), to = limita((Math.abs(a) < Math.abs(b) ? a : b) * 0.6, -1, 1);
          return [250 - to * 14, 246 - Math.abs(to) * 4, 240 + to * 15, limita(l, 0, 1) * 255 * (COLOR ? 0.85 : 0.78)];
        }), -mida / 2, -mida / 2, mida, mida);
      }
      const L = g.L, s = R * 0.075; forma = new Path2D(); forma.moveTo(-R * 0.2, 0);
      if (M.essa) { forma.lineTo(L * 0.3, 0); forma.bezierCurveTo(L * 0.44, 0, L * 0.44, -s, L * 0.57, -s); forma.bezierCurveTo(L * 0.71, -s, L * 0.71, 0, L * 0.85, 0); } else forma.lineTo(L * 0.85, 0);
      const re = R * 0.345; paperet = nouLlenc(re * 2, re * 2); c = paperet.getContext('2d'); cercle(c, re, re, re); c.clip(); c.save(); c.scale(Math.max(0.6, re / 220), Math.max(0.6, re / 220)); c.fillStyle = c.createPattern(texturaPaper(), 'repeat'); c.fillRect(0, 0, 2000, 2000); c.restore();
      for (const [k, q, w] of [[0.5, 'rgba(0,0,0,.26)', 0.014], [0.516, 'rgba(255,255,255,.4)', 0.012], [0.985, 'rgba(0,0,0,.35)', 0.03]]) { c.strokeStyle = q; c.lineWidth = re * w; cercle(c, re, re, re * k); c.stroke(); }
    },
    zones: () => [{ id: sonant ? 'pausa' : 'sona', tipus: 'tecla', x: g.bx - g.R * 0.13, y: g.by - g.R * 0.13, w: g.R * 0.26, h: g.R * 0.26 }, { id: 'volum', tipus: 'vertical', marge: g.R * 0.08, x: g.cx + g.R * 1.09, y: g.v0 - g.R * 0.08, w: g.R * 0.3, h: g.v1 - g.v0 + g.R * 0.16 },
      { id: 'posicio', tipus: 'cerca', ...panell.guia, valor: (x, y, z) => (x - z.x) / z.w },
      { id: 'posicio', tipus: 'cerca', x: g.cx - g.R, y: g.cy - g.R, w: g.R * 2, h: g.R * 2, valor: (x, y) => { const r = Math.hypot(x - g.cx, y - g.cy) / g.R; return r > 1 || r < 0.36 ? null : (0.95 - r) / 0.52; } }],
    draw(d) {
      const { R, cx, cy } = g, posa = (c, a) => { ctx.save(); ctx.translate(cx, cy); ctx.rotate(a); ctx.drawImage(c, -c.width / 2, -c.height / 2); ctx.restore(); };
      gir = (gir + motor(d) * 1.9) % (Math.PI * 2);
      const e = entrada(d), dx = -(1 - e) * (cx + R * 1.2);
      ctx.drawImage(fons, 0, 0); posa(plat, gir); posa(vora, 0); sonant = d.sona;
      encesa += ((d.sona ? 1 : 0) - encesa) * Math.min(1, d.dt * 4); prem += ((d.tecla === 'sona' || d.tecla === 'pausa' ? 1 : 0) - prem) * Math.min(1, d.dt * 18); vol += (volumActual() - vol) * Math.min(1, d.dt * 20);
      if (!P.paper) {
        ctx.save(); ctx.globalCompositeOperation = v === 2 ? 'source-over' : 'lighter'; const q = ctx.createRadialGradient(g.lx, g.ly, 0, g.lx, g.ly, R * 0.22), k = encesa * (v === 2 ? 0.6 : 1);
        q.addColorStop(0, `rgba(255,90,45,${0.8 * k})`); q.addColorStop(0.25, `rgba(255,55,22,${0.24 * k})`); q.addColorStop(1, 'rgba(255,40,10,0)'); ctx.fillStyle = q; ctx.fillRect(g.lx - R * 0.22, g.ly - R * 0.22, R * 0.44, R * 0.44); ctx.restore();
      }
      pintaBoto(ctx); pintaVolum(ctx);
      const eix = () => { rodo(ctx, cx + R * 0.004, cy + R * 0.008, R * 0.027, ['rgba(0,0,0,.5)', 'rgba(0,0,0,.5)']); rodo(ctx, cx, cy, R * 0.022, ['#fff', '#b9bcbf', '#55585b']); }, posat = e > 0.995; if (!posat) eix();
      ctx.save(); ctx.translate(dx, 0); posa(disc, gir); posa(llum, Math.sin(gir) * 0.035); ctx.restore();
      ctx.save(); ctx.translate(cx + dx, cy); ctx.rotate(gir); etiquetaRodona(ctx, P, d, R * 0.345, false); if (!P.paper) ctx.drawImage(paperet, -paperet.width / 2, -paperet.height / 2); ctx.restore();
      if (posat) eix(); else rodo(ctx, cx + dx, cy, R * 0.024, ['#050505', '#2a2b2c']);
      const angle = e < 0.97 ? g.descans : g.angle(R * (0.95 - 0.52 * avanc(d))); if (brac === -1) brac = angle;
      const lluny = Math.abs(angle - brac) > 0.012; alcat += ((lluny ? 1 : 0) - alcat) * Math.min(1, d.dt * 9); brac += (angle - brac) * Math.min(1, d.dt * (e < 0.97 ? 8 : 3)) * (lluny ? limita(alcat * 1.4, 0.05, 1) : 1);
      const pinta = (ox, oy, ombra) => {
        const fosc = `rgba(0,0,0,${0.32 - alcat * 0.1})`, NEGRE = ['#17181a', '#75797d', '#2b2d2f', '#0b0b0c'], MET = P.paper ? ['#999', '#fff', '#bbb', '#666'] : M.cilindre, B = M.tub;
        const peca = (x, w, h, tons, r = 0.012) => { ctx.fillStyle = ombra ? fosc : degradat(ctx, 0, -h / 2, 0, h / 2, tons); arrodonit(ctx, x, -h / 2, w, h, R * r); ctx.fill(); };
        ctx.save(); ctx.translate(g.ex + ox, g.ey + oy); ctx.rotate(brac); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        if (ombra) { ctx.strokeStyle = fosc; ctx.lineWidth = R * 0.03; ctx.stroke(forma); }
        else for (const [q, w, y] of [[B[3], 0.032, 0], [B[0], 0.027, -0.001], [B[2], 0.018, -0.003], [B[1], 0.007, -0.006]]) { ctx.save(); ctx.translate(0, R * y); ctx.strokeStyle = q; ctx.lineWidth = R * w; ctx.stroke(forma); ctx.restore(); }
        ctx.lineCap = 'butt'; peca(-R * 0.235, R * 0.06, R * 0.05, NEGRE); peca(-R * 0.36, R * 0.13, R * 0.135, MET, 0.018); peca(-R * 0.225, R * 0.032, R * 0.12, NEGRE, 0.008);
        if (!ombra) {
          for (let i = 0; i < 12; i++) { ctx.fillStyle = i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.32)'; ctx.fillRect(-R * 0.345 + i * R * 0.0065, -R * 0.0665, R * 0.0045, R * 0.133); }
          ctx.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 8; i++) ctx.fillRect(-R * 0.223, -R * 0.052 + i * R * 0.0145, R * (i % 3 ? 0.009 : 0.018), R * 0.003);
        }
        peca(-R * 0.055, R * 0.11, R * 0.15, MET, 0.02);
        if (!ombra) { for (const y of [-0.056, 0.056]) { rodo(ctx, 0, R * y, R * 0.015, ['#fff', '#4d5053']); ctx.fillStyle = 'rgba(0,0,0,.7)'; ctx.fillRect(-R * 0.011, R * y - R * 0.002, R * 0.022, R * 0.004); } rodo(ctx, 0, 0, R * 0.036, ['#101112', '#5a5d61']); rodo(ctx, 0, 0, R * 0.026, [M.cilindre[1], M.cilindre[0]]); }
        peca(R * 0.11, R * 0.045, R * 0.044, NEGRE); peca(g.L * 0.785, R * 0.07, R * 0.048, MET, 0.01); if (!ombra) { ctx.fillStyle = 'rgba(0,0,0,.4)'; for (let i = 0; i < 4; i++) ctx.fillRect(g.L * 0.785 + R * (0.016 + i * 0.011), -R * 0.023, R * 0.004, R * 0.046); }
        ctx.translate(g.L * 0.835, 0); ctx.rotate(0.36);
        ctx.strokeStyle = ombra ? fosc : MET[2]; ctx.lineWidth = R * 0.012; ctx.beginPath(); ctx.moveTo(R * 0.12, R * 0.035); ctx.bezierCurveTo(R * 0.13, R * 0.09, R * 0.16, R * 0.105, R * 0.215, R * 0.1); ctx.stroke();
        ctx.fillStyle = ombra ? fosc : degradat(ctx, 0, -R * 0.044, 0, R * 0.044, M.capcal); ctx.beginPath(); ctx.moveTo(0, -R * 0.026); ctx.lineTo(R * 0.045, -R * 0.044); ctx.lineTo(R * 0.2, -R * 0.04); ctx.quadraticCurveTo(R * 0.212, 0, R * 0.2, R * 0.04); ctx.lineTo(R * 0.045, R * 0.044); ctx.lineTo(0, R * 0.026); ctx.closePath(); ctx.fill();
        if (!ombra) {
          ctx.strokeStyle = 'rgba(255,255,255,.3)'; ctx.lineWidth = Math.max(0.7, R * 0.004); ctx.beginPath(); ctx.moveTo(R * 0.01, -R * 0.027); ctx.lineTo(R * 0.046, -R * 0.041); ctx.lineTo(R * 0.198, -R * 0.037); ctx.stroke();
          for (const y of [-0.021, 0.021]) { ctx.fillStyle = 'rgba(0,0,0,.65)'; arrodonit(ctx, R * 0.06, R * y - R * 0.0065, R * 0.06, R * 0.013, R * 0.006); ctx.fill(); rodo(ctx, R * 0.09, R * y, R * 0.01, ['#fff', '#6a6d70']); }
          ctx.fillStyle = P.paper ? '#444' : P.serie ? M.alt : P.c(55); arrodonit(ctx, R * 0.155, -R * 0.03, R * 0.05, R * 0.06, R * 0.008); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(R * 0.16, -R * 0.025, R * 0.04, R * 0.007); ctx.fillStyle = '#fff'; ctx.fillRect(R * 0.178, -R * 0.002, R * 0.027, R * 0.004);
        }
        ctx.restore();
      };
      pinta(R * (0.018 + alcat * 0.02), R * (0.03 + alcat * 0.035), true); pinta(0, -R * 0.006 * alcat, false);
      panell.draw(ctx, d);
    },
    destroy() { fons = disc = llum = plat = vora = paperet = null; },
  };
}
function colorDOna(nm) {
  const p = (c, e, d) => { const q = (nm - c) / (nm < c ? e : d); return Math.exp(-0.5 * q * q); };
  return [p(605, 38, 42) + 0.28 * p(440, 18, 22), p(545, 38, 40), 1.1 * p(455, 24, 30)];
}
function reflexDisc(mida, r0, r1, forca) {
  const LLUMS = [[-1.5, -2.1, 2.4, 1], [1.9, 1.5, 2.2, 0.75], [2.3, -1.7, 3, 0.4]], ULL = 3.6, SOLC = 1600, ones = Array.from({ length: 400 }, (_, i) => colorDOna(380 + i));
  return puntPerPunt(mida, (x, y) => {
    const r = Math.hypot(x, y) * 1.02; if (r < r0 || r > r1) return null; const ux = x * 1.02 / r, uy = y * 1.02 / r, ve = Math.hypot(r, ULL); let R = 0, G = 0, B = 0;
    for (const [lx, ly, lz, f] of LLUMS) {
      const dx = lx - x, dy = ly - y, l = Math.hypot(dx, dy, lz), sr = (dx * ux + dy * uy) / l - r / ve, st = (-dx * uy + dy * ux) / l, viu = f * (Math.exp(-((st / 0.11) ** 2)) + 0.2 * Math.exp(-((st / 0.3) ** 2)));
      for (let m = 1; m < 4; m++) { const nm = SOLC * Math.abs(sr) / m; if (nm > 380 && nm < 779) { const q = ones[Math.floor(nm - 380)], k = viu * 1.15 / m; R += q[0] * k; G += q[1] * k; B += q[2] * k; } }
      const net = f * Math.exp(-((st / 0.05) ** 2)) * Math.exp(-((sr / 0.12) ** 2)) * 1.4; R += net; G += net; B += net;
    }
    const M = Math.max(R, G, B); if (M < 0.004) return null; const a = 1 - Math.exp(-M * 1.5 * forca), blanc = Math.max(0, a - 0.75) * 0.5; return [R, G, B].map(q => 255 * Math.pow(q / M * (1 - blanc) + blanc, 0.6)).concat(a * 255);
  });
}
const CDS = [
  { moble: ['#e6e8ea', '#b3b6ba', '#cfd2d5', '#9a9ea2'], ratlles: 0.08, anell: ['#6b6f73', '#fdfdfe'], anell2: ['#f4f5f6', '#8f9397'], filet: 'rgba(255,255,255,.75)', filetOmbra: 'rgba(0,0,0,.35)', to: '#a9f4ee', alt: '#ffffff', fosc: ['#02090a', '#071314'] },
  { moble: ['#35373b', '#1a1b1e', '#232529', '#0e0f11'], ratlles: 0.035, anell: ['#050506', '#6d7175'], anell2: ['#f0f1f2', '#6e7276'], filet: 'rgba(255,255,255,.16)', filetOmbra: 'rgba(0,0,0,.7)', to: '#ffcf7d', alt: '#fff1cf', fosc: ['#080603', '#120d06'] },
  { moble: ['#ffffff', '#eef0f1', '#f7f8f8', '#d6d9db'], ratlles: 0, anell: ['#b4b8bb', '#ffffff'], anell2: ['#ffffff', '#b9bdc0'], filet: 'rgba(255,255,255,1)', filetOmbra: 'rgba(70,80,90,.3)', to: '#9fd0ff', alt: '#ffffff', fosc: ['#03060b', '#0a1119'] },
];
function creaPanellCd(P, M) {
  const TO = P.paper ? '#000' : P.serie ? M.to : P.c(74, 0.9), ALT = P.paper ? '#000' : P.serie ? M.alt : P.c(90), N = 40, K = 44;
  let x0, y0, w, h, g, fons, capa, cc, text, tc, brilla, pics, escrit;
  const canal = (c, j, n) => { for (let i = 0; i < n; i++) c.rect(g.cx + i * g.cw / K, g.cy + j * g.u * 3.1, g.cw / K * 0.66, g.u * 1.5); };
  return {
    init(x, y, ample, alt) {
      x0 = Math.round(x); y0 = Math.round(y); w = Math.round(ample); h = Math.round(alt); escrit = null; pics = creaPics(N, 0.5, 1);
      const ajagut = w > h * 2.1, u = ajagut ? Math.min(h / 30, w / 95) : Math.min(w / 62, h / 60), m = u * (ajagut ? 3.2 : 4);
      g = { u, m, ajagut, r: u * 1.6, st: u * 5.2, sa: u * 3.8, ht: u * (ajagut ? 8 : 11.5), tw: ajagut ? w * 0.43 - m : w - 2 * m };
      g.ht = Math.min(g.ht, (g.tw - u * 3) / 4.75);
      g.ty = ajagut ? h - m - g.ht - u * 2.6 : m + u * 13.5; g.gy = ajagut ? h - m : g.ty + g.ht + u * 3.6;
      g.cx = (ajagut ? w * 0.5 : m) + u * 3.4; g.cw = w - m - g.cx; g.cy = h - m - u * 4.6; g.bx = ajagut ? w * 0.5 : m; g.by = g.cy - u * 2.6; g.dalt = ajagut ? m : g.gy + u * 4; g.pas = (w - m - g.bx) / N;
      fons = nouLlenc(w, h); const f = fons.getContext('2d');
      f.fillStyle = P.paper ? '#fff' : degradat(f, 0, 0, 0, h, P.serie ? M.fosc : [P.c(2, 0.5), P.c(5, 0.5)]); arrodonit(f, 0, 0, w, h, g.r); f.fill(); if (P.paper) { f.strokeStyle = '#000'; f.lineWidth = 2; f.stroke(); }
      f.fillStyle = TO; f.globalAlpha = 0.1; f.beginPath(); canal(f, 0, K); canal(f, 1, K); f.fill(); f.fillRect(g.bx, g.by, w - m - g.bx, Math.max(1, u * 0.25)); f.globalAlpha = P.paper ? 0.05 : 0.055; segmentsDe(f, '88:88', m + u * 0.5, g.ty, g.ht);
      f.globalAlpha = 0.7; f.font = `600 ${u * 2.5}px ${LLETRA}`; f.textBaseline = 'middle'; ['L', 'R'].forEach((q, j) => f.fillText(q, g.cx - u * 3.4, g.cy + u * (0.85 + j * 3.1))); f.globalAlpha = 1;
      if (!P.paper) {
        f.save(); arrodonit(f, 0, 0, w, h, g.r); f.clip(); f.fillStyle = degradat(f, 0, 0, 0, u * 3, ['rgba(0,0,0,.75)', 'rgba(0,0,0,0)']); f.fillRect(0, 0, w, h);
        f.fillStyle = 'rgba(255,255,255,.04)'; f.beginPath(); f.moveTo(w * 0.62, 0); f.lineTo(w, 0); f.lineTo(w, h * 0.3); f.lineTo(w * 0.3, h); f.lineTo(w * 0.12, h); f.fill(); f.restore();
      }
      capa = nouLlenc(w, h); cc = capa.getContext('2d'); text = nouLlenc(w, h); tc = text.getContext('2d'); brilla = creaResplendor(w, h);
    },
    marc(f) {
      if (P.paper) return; const b = g.u * 0.8;
      f.fillStyle = degradat(f, 0, y0 - b, 0, y0 + h + b, M.anell); arrodonit(f, x0 - b, y0 - b, w + 2 * b, h + 2 * b, g.r + b); f.fill(); f.fillStyle = '#040405'; arrodonit(f, x0 - b * 0.5, y0 - b * 0.5, w + b, h + b, g.r + b * 0.5); f.fill();
    },
    draw(ctx, d) {
      const { u, m } = g;
      if (escrit !== d.titol) {
        escrit = d.titol; const [t, a] = partsTitol(d); tc.clearRect(0, 0, w, h); tc.fillStyle = TO; tc.textBaseline = 'top'; tc.font = `600 ${g.st}px ${LLETRA}`; textDins(tc, t, m, m, g.tw);
        tc.globalAlpha = 0.65; tc.font = `${g.sa}px ${LLETRA}`; textDins(tc, a, m, m + g.st * 1.22, g.tw); tc.globalAlpha = 1;
      }
      cc.clearRect(0, 0, w, h); cc.drawImage(text, 0, 0); cc.fillStyle = TO; segmentsDe(cc, minutsSegons(d.temps), m + u * 0.5, g.ty, g.ht);
      if (d.durada > 0) { const q = minutsSegons(Math.max(0, d.durada - d.temps)), hq = g.ht * 0.46, x = m + g.tw - ampleSegments(q, hq), y = g.ty + g.ht - hq; cc.globalAlpha = 0.7; segmentsDe(cc, q, x, y, hq); cc.fillRect(x - hq * 0.62, y + hq * 0.46, hq * 0.36, hq * 0.1); cc.globalAlpha = 1; }
      const a = avanc(d), gr = Math.max(1, u * 0.35); cc.globalAlpha = 0.22; cc.fillRect(m, g.gy - gr, g.tw, gr); cc.globalAlpha = 1; cc.fillRect(m, g.gy - gr, g.tw * a, gr);
      const b = d.bandes(N, 1.6), q = pics(b, d.t, d.dt), alt = g.by - g.dalt, gw = Math.max(1, g.pas * 0.5);
      cc.fillStyle = P.paper ? '#000' : degradat(cc, 0, g.dalt, 0, g.by, [ALT, TO, P.serie ? TO + '66' : P.c(40)]); for (let i = 0; i < N; i++) cc.fillRect(g.bx + i * g.pas, g.by - b[i] * alt, gw, b[i] * alt);
      cc.fillStyle = ALT; for (let i = 0; i < N; i++) cc.fillRect(g.bx + i * g.pas, g.by - q[i].v * alt - gr * 2, gw, gr);
      cc.fillStyle = TO; cc.beginPath(); canal(cc, 0, Math.round(d.nivell.esq * K)); canal(cc, 1, Math.round(d.nivell.dre * K)); cc.fill();
      ctx.drawImage(fons, x0, y0); ctx.drawImage(capa, x0, y0); if (!P.paper) { ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip(); ctx.translate(x0, y0); brilla(ctx, capa, 0.22); ctx.restore(); }
    },
  };
}
function estilCd(P, v = 0) {
  const M = CDS[v], pantalleta = creaPanellCd(P, M), motor = creaMotor(), entrada = creaEntrada(), TECLES = ['sona', 'treu', 'anterior', 'seguent'];
  let ctx, W, H, g, fons, disc, llum, pinca, gir = 0, encesa = 0, prem = {}, sonant = false, tanca = 0;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; g = llocDisc(W, H, 0.14);
      const { R, cx, cy, S } = g; pantalleta.init(g.px, g.py, g.pw, g.ph);
      g.tecles = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => ({ id: TECLES[i], x: cx + a * R * 0.9, y: cy + b * R * 0.9, r: R * 0.105 }));
      fons = nouLlenc(W, H); const f = fons.getContext('2d');
      f.fillStyle = P.paper ? '#fff' : degradat(f, 0, 0, W * 0.3, H, M.moble); f.fillRect(0, 0, W, H); if (!P.paper && M.ratlles) raspalla(f, 0, 0, W, H, M.ratlles);
      if (!P.paper) { const l = Math.max(1, S * 0.004), o = S * 0.02; for (const [k, q] of [[0, M.filetOmbra], [l, M.filet]]) { f.strokeStyle = q; f.lineWidth = l; arrodonit(f, o + k, o + k, W - 2 * (o + k), H - 2 * (o + k), S * 0.02); f.stroke(); } pantalleta.marc(f); }
      const rodo = (r, tons) => { f.fillStyle = degradat(f, cx - r * 0.5, cy - r, cx + r * 0.5, cy + r, tons); cercle(f, cx, cy, r); f.fill(); };
      rodo(R * 1.095, P.paper ? ['#888', '#eee'] : M.anell); rodo(R * 1.083, P.paper ? ['#eee', '#aaa'] : M.anell2); rodo(R * 1.056, P.paper ? ['#999', '#ccc'] : ['#17181a', '#6f7377']); rodo(R * 1.044, ['#050506', '#1d1f21']);
      for (const q of [0.7, 0.4]) { f.strokeStyle = 'rgba(255,255,255,.05)'; f.lineWidth = R * 0.006; cercle(f, cx, cy, R * q); f.stroke(); }
      f.save(); f.translate(cx, cy); f.rotate(0.5); f.fillStyle = '#000'; arrodonit(f, R * 0.2, -R * 0.07, R * 0.78, R * 0.14, R * 0.05); f.fill(); f.fillStyle = '#8b8f93'; for (const y of [-0.045, 0.035]) f.fillRect(R * 0.24, R * y, R * 0.7, R * 0.01); f.restore();
      for (const t of g.tecles) { f.fillStyle = degradat(f, 0, t.y - t.r * 1.15, 0, t.y + t.r * 1.15, ['#5e6266', '#ffffff']); cercle(f, t.x, t.y, t.r * 1.13); f.fill(); f.fillStyle = '#141517'; cercle(f, t.x, t.y, t.r * 1.07); f.fill(); }
      const mida = Math.ceil(R * 2.04), nou = () => { const c = nouLlenc(mida, mida), x = c.getContext('2d'); x.translate(mida / 2, mida / 2); return [c, x]; };
      const anell = (c, r0, r1) => { camiAnell(c, R * r0, R * r1); c.fill(); }, ratlla = (c, r, q, w) => { c.strokeStyle = q; c.lineWidth = Math.max(0.6, R * w); cercle(c, 0, 0, R * r); c.stroke(); };
      let c; [disc, c] = nou(); const OR = v === 1;
      c.fillStyle = P.paper ? '#d6d6d6' : OR ? '#b98a2c' : '#a9aeb4'; anell(c, 0.31, 0.975);
      c.fillStyle = P.paper ? '#bcbcbc' : OR ? '#a67720' : '#959ba2'; anell(c, 0.385, 0.865);
      for (let r = 0.39; r < 0.965; r += 0.006) ratlla(c, r, `rgba(${atzar(r * 91) > 0.5 ? '255,255,255' : '0,0,0'},${atzar(r * 57) * 0.045})`, 0.003);
      ratlla(c, 0.865, 'rgba(255,255,255,.35)', 0.003); ratlla(c, 0.385, 'rgba(0,0,0,.3)', 0.003);
      if (v !== 2) {
        c.fillStyle = 'rgba(20,22,26,.6)'; c.font = `600 ${R * 0.024}px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; [...'VISUAL-01  DIGITAL  1 · A'].forEach((t, i) => { c.save(); c.rotate(i * 0.057 - 0.6); c.fillText(t, 0, -R * 0.349); c.restore(); });
        c.save(); c.rotate(2.4); for (let i = 0; i < 46; i++) { c.rotate(0.02); if (atzar(i + 2) > 0.4) c.fillRect(R * 0.333, 0, R * 0.03, R * (0.002 + atzar(i) * 0.004)); } c.restore();
      }
      c.fillStyle = P.paper ? 'rgba(255,255,255,.75)' : 'rgba(205,218,226,.34)'; anell(c, 0.125, 0.31); anell(c, 0.975, 1);
      c.fillStyle = 'rgba(255,255,255,.16)'; anell(c, 0.125, 0.205); ratlla(c, 0.283, 'rgba(0,0,0,.4)', 0.008); ratlla(c, 0.276, 'rgba(255,255,255,.65)', 0.005); ratlla(c, 0.205, 'rgba(255,255,255,.4)', 0.004); ratlla(c, 0.31, 'rgba(0,0,0,.35)', 0.003); ratlla(c, 0.129, 'rgba(255,255,255,.7)', 0.006); ratlla(c, 0.996, 'rgba(255,255,255,.65)', 0.005);
      [llum, c] = nou();
      if (c.createConicGradient && !P.paper) {
        const t = (a, k) => [a, `rgba(${k > 0 ? '255,255,255' : '0,0,0'},${Math.abs(k) * (v === 2 ? 0.45 : 1)})`]; c.fillStyle = voltant(c, 0, 0, 0.2, [t(0, 0.12), t(0.1, -0.3), t(0.2, 0.05), t(0.32, 0.34), t(0.42, -0.24), t(0.52, 0.08), t(0.62, -0.36), t(0.74, 0.12), t(0.85, 0.3), t(0.94, -0.12), t(1, 0.12)]); anell(c, 0.31, 0.975);
        c.drawImage(reflexDisc(Math.min(mida, 900), 0.385, 0.975, v === 2 ? 0.28 : 1), -mida / 2, -mida / 2, mida, mida);
        if (OR) { c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(255,190,70,.16)'; anell(c, 0.31, 0.975); }
      } else if (c.createConicGradient) { const k = a => `rgba(255,255,255,${a})`; c.fillStyle = voltant(c, 0, 0, 0.35, [k(0), k(0.8), k(0), k(0), k(0.5), k(0), k(0), k(0.8), k(0), k(0)]); anell(c, 0.31, 0.975); }
      const n = Math.ceil(R * 0.44); pinca = nouLlenc(n, n); c = pinca.getContext('2d'); c.translate(n / 2, n / 2);
      c.fillStyle = voltant(c, 0, 0, 0.4, ['#8d9195', '#fcfcfd', '#a2a6aa', '#e4e6e7', '#777b7f', '#d8dadc', '#8d9195']); cercle(c, 0, 0, R * 0.165); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(1, R * 0.004); c.stroke(); ratlla(c, 0.157, 'rgba(255,255,255,.8)', 0.004); ratlla(c, 0.118, 'rgba(0,0,0,.45)', 0.006); ratlla(c, 0.112, 'rgba(255,255,255,.7)', 0.004);
      c.fillStyle = degradat(c, -R * 0.06, -R * 0.06, R * 0.06, R * 0.06, ['#0b0b0c', '#4a4d51']); cercle(c, 0, 0, R * 0.052); c.fill(); for (let i = 0; i < 3; i++) { c.rotate(Math.PI * 2 / 3); c.fillStyle = '#3c3f42'; cercle(c, R * 0.084, 0, R * 0.017); c.fill(); c.fillStyle = '#f4f5f6'; cercle(c, R * 0.081, -R * 0.003, R * 0.01); c.fill(); }
    },
    zones: () => g.tecles.map(t => ({ id: t.id === 'sona' && sonant ? 'pausa' : t.id, tipus: 'tecla', x: t.x - t.r * 1.15, y: t.y - t.r * 1.15, w: t.r * 2.3, h: t.r * 2.3 })),
    draw(d) {
      const { R, cx, cy } = g, posa = (c, a) => { ctx.save(); ctx.rotate(a); ctx.drawImage(c, -c.width / 2, -c.height / 2); ctx.restore(); }; gir = (gir + motor(d) * 3.2) % (Math.PI * 2); sonant = d.sona;
      const e = entrada(d); ctx.drawImage(fons, 0, 0);
      for (const t of g.tecles) {
        const q = prem[t.id] = (prem[t.id] || 0) + ((d.tecla === t.id || (t.id === 'sona' && d.tecla === 'pausa') ? 1 : 0) - (prem[t.id] || 0)) * Math.min(1, d.dt * 20), r = t.r * (1 - q * 0.04), s = r * 0.3, w = t.id === 'anterior' ? -1 : 1;
        ctx.fillStyle = P.paper ? '#ddd' : voltant(ctx, t.x, t.y, 0.6, ['#a9acaf', '#ffffff', '#b4b7ba', '#e8e9ea', '#85888b', '#dcdedf', '#a9acaf']); cercle(ctx, t.x, t.y, r); ctx.fill(); if (q > 0.02) { ctx.fillStyle = `rgba(0,0,0,${q * 0.25})`; cercle(ctx, t.x, t.y, r); ctx.fill(); }
        ctx.fillStyle = '#26282a'; ctx.beginPath(); const tri = b => { ctx.moveTo(b - w * s * 0.8, t.y - s); ctx.lineTo(b + w * s * 0.8, t.y); ctx.lineTo(b - w * s * 0.8, t.y + s); ctx.closePath(); };
        if (t.id === 'treu') { ctx.moveTo(t.x - s * 1.1, t.y + s * 0.2); ctx.lineTo(t.x, t.y - s); ctx.lineTo(t.x + s * 1.1, t.y + s * 0.2); ctx.closePath(); ctx.rect(t.x - s * 1.1, t.y + s * 0.5, s * 2.2, s * 0.45); } else if (t.id !== 'sona') { tri(t.x - w * s * 0.3); ctx.rect(t.x + w * s * 0.75 - s * 0.2, t.y - s, s * 0.4, s * 2); } else if (d.sona) { ctx.rect(t.x - s * 0.85, t.y - s, s * 0.55, s * 2); ctx.rect(t.x + s * 0.3, t.y - s, s * 0.55, s * 2); } else tri(t.x + s * 0.1); ctx.fill();
      }
      encesa += ((d.sona ? 1 : 0) - encesa) * Math.min(1, d.dt * 3); if (!P.paper && encesa > 0.02) { const q = P.serie ? M.to : P.viu; ctx.strokeStyle = q; for (const [w, k] of [[0.045, 0.16], [0.012, 0.85]]) { ctx.globalAlpha = encesa * k; ctx.lineWidth = R * w; cercle(ctx, cx, cy, R * 1.026); ctx.stroke(); } ctx.globalAlpha = 1; }
      const a = 0.4 + 0.5 * avanc(d); ctx.save(); ctx.translate(cx, cy); ctx.save(); ctx.rotate(0.5); ctx.fillStyle = '#34373a'; arrodonit(ctx, R * (a - 0.06), -R * 0.06, R * 0.12, R * 0.12, R * 0.015); ctx.fill(); ctx.fillStyle = d.sona ? '#ff3b30' : '#5f1612'; cercle(ctx, R * a, 0, R * 0.018); ctx.fill(); ctx.restore();
      if (e > 0.97) { ctx.fillStyle = 'rgba(0,0,0,.4)'; cercle(ctx, R * 0.012, R * 0.022, R * 1.005); ctx.fill(); }
      ctx.save(); ctx.translate(-(1 - e) * (cx + R * 1.2), 0); posa(disc, gir + (1 - e) * 9);
      if (v === 2) { ctx.save(); ctx.rotate(gir + (1 - e) * 9); camiAnell(ctx, R * 0.385, R * 0.965); ctx.clip(); etiquetaRodona(ctx, P, d, R * 0.965, true); ctx.restore(); }
      posa(llum, Math.sin(gir) * 0.05 + Math.sin(d.t * 0.35) * 0.12); ctx.restore();
      tanca = e < 0.998 ? 0 : Math.min(1, tanca + d.dt * 3.2); if (tanca > 0) { const q = 1 - Math.pow(1 - tanca, 3); ctx.save(); ctx.globalAlpha = Math.min(1, tanca * 2.5); ctx.scale(1.45 - 0.45 * q, 1.45 - 0.45 * q); posa(pinca, gir); ctx.restore(); }
      ctx.restore(); pantalleta.draw(ctx, d);
    },
    destroy() { fons = disc = llum = pinca = null; },
  };
}
let rajolaGra = null;
function granulat(c, x, y, w, h, forca) {
  if (!rajolaGra) {
    rajolaGra = nouLlenc(160, 160); const r = rajolaGra.getContext('2d'), im = r.createImageData(160, 160);
    for (let i = 0; i < 25600; i++) { const a = atzar(i + 1); im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = a > 0.5 ? 255 : 0; im.data[i * 4 + 3] = Math.abs(a - 0.5) * 2 * 255; }
    r.putImageData(im, 0, 0);
  }
  c.save(); c.globalAlpha = forca; c.beginPath(); c.rect(x, y, w, h); c.clip(); c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = c.createPattern(rajolaGra, 'repeat'); c.fillRect(0, 0, c.canvas.width, c.canvas.height); c.restore();
}
function voltant(c, x, y, angle, colors) {
  const parades = colors.map((k, i) => Array.isArray(k) ? k : [i / (colors.length - 1), k]);
  if (!c.createConicGradient) return degradat(c, x - 50, y - 50, x + 50, y + 50, parades);
  const g = c.createConicGradient(angle, x, y); parades.forEach(p => g.addColorStop(...p)); return g;
}
const cercle = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); };
function ambOmbra(c, mida, dy, color, fes) { c.save(); c.shadowColor = color; c.shadowBlur = mida; c.shadowOffsetY = dy; fes(); c.restore(); }
function comptador(ctx, x, y, w, h, valor) {
  const dw = w / 3, u = valor % 1;
  for (let i = 0; i < 3; i++) {
    const p = Math.pow(10, 2 - i), n = Math.floor(valor / p) % 10, mou = i === 2 || Math.floor(valor) % p === p - 1 ? u : 0, xx = x + i * dw;
    ctx.save(); ctx.beginPath(); ctx.rect(xx + dw * 0.04, y, dw * 0.92, h); ctx.clip();
    ctx.fillStyle = degradat(ctx, 0, y, 0, y + h, ['#050505', '#3b3b3d', '#4a4a4c', '#333335', '#050505']); ctx.fillRect(xx, y, dw, h);
    ctx.fillStyle = '#f3f0e6'; ctx.font = `600 ${h * 0.74}px ${LLETRA}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(n, xx + dw / 2, y + h * (0.54 - mou)); ctx.fillText((n + 1) % 10, xx + dw / 2, y + h * (1.54 - mou));
    ctx.fillStyle = degradat(ctx, 0, y, 0, y + h, ['rgba(0,0,0,.75)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.75)']); ctx.fillRect(xx, y, dw, h); ctx.restore();
  }
}
function cargolCasset(c, x, y, r, gir, forat) {
  c.fillStyle = forat; cercle(c, x, y, r * 1.45); c.fill(); c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = r * 0.12; c.beginPath(); c.arc(x, y, r * 1.45, 0.2, 2.4); c.stroke();
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, 0, x, y, r); g.addColorStop(0, '#fff'); g.addColorStop(0.45, '#c3c6c9'); g.addColorStop(1, '#63676b'); c.fillStyle = g; cercle(c, x, y, r); c.fill();
  c.save(); c.translate(x, y); c.rotate(gir); for (const [o, q] of [[r * 0.08, 'rgba(255,255,255,.7)'], [0, '#1d1f21']]) { c.fillStyle = q; for (let k = 0; k < 2; k++) { c.rotate(Math.PI / 2); c.fillRect(-r * 0.62 + o, -r * 0.14 + o, r * 1.24, r * 0.28); } } c.restore();
}
function pintaPortaOberta(ctx, tapa, mx, my, pw, ph, m, ob) {
  const N = 48, cau = ph * 0.2 * ob, alt = ph - cau; for (let i = 0; i < N; i++) { const t0 = i / N, f = 1 + 0.07 * ob * (1 - t0), y0 = my + cau + alt * t0; ctx.drawImage(tapa, 0, tapa.height * t0, tapa.width, tapa.height / N, mx + pw / 2 - pw * f / 2, y0, pw * f, alt / N + (i < N - 1 ? 0.5 : 0)); }
  ctx.fillStyle = degradat(ctx, 0, my + cau, 0, my + cau + m * 0.3, ['rgba(255,255,255,.5)', 'rgba(255,255,255,0)']); ctx.fillRect(mx - pw * 0.035 * ob, my + cau, pw * (1 + 0.07 * ob), m * 0.3);
}
const TRIANGLE = (c, color, ...p) => { c.fillStyle = color; c.beginPath(); for (let i = 0; i < 6; i += 2) c.lineTo(p[i], p[i + 1]); c.fill(); };
const CASSETS = [
  { nom: 'Ratlles', escrit: ['', 4.2, '"Segoe Print", "Bradley Hand", cursive'], cos: ['#48494c', '#2d2e30', '#1d1e20'], peca: ['#3f4043', '#242527'], franges: ['#c7361d', '#e8761f', '#f2b134', '#2f6f73'] },
  { nom: 'Crom', escrit: ['300', 5, 'Bahnschrift, "Avenir Next", "Segoe UI Light", sans-serif', true], clar: true, ampla: true, cos: ['#d9dbdd', '#b3b6b9', '#8d9195'], peca: ['#c9ccce', '#9b9fa3'], paper: '#16171a', tinta: '#efe6cf', peu: '#d9b45e', lletra: LLETRA, ratlles: 'rgba(217,180,94,.35)', franges: ['#d9b45e'],
    art(c, [or]) { c.fillStyle = or; for (const [y, h] of [[19, 0.35], [41.4, 0.35]]) c.fillRect(6, y, 88, h); for (let k = 0; k < 14; k++) { c.globalAlpha = 1 - k / 15; c.fillRect(6, 21 + k * 1.4, 88, 0.5); } c.globalAlpha = 1; } },
  { nom: 'Geomètrica', escrit: ['italic 900', 4.9, '"Arial Black", "Avenir Next Heavy", Impact, sans-serif'], clar: true, cos: ['#fafaf8', '#e9e9e6', '#cfcfcb'], peca: ['#f4f4f1', '#d6d6d2'], paper: '#fbf7ee', franges: ['#ef3e7a', '#16b5c4', '#ffcf33', '#3a2f8f'],
    art(c, [a, b, g, d]) { c.fillStyle = b; c.fillRect(6, 19, 88, 22.4); TRIANGLE(c, a, 6, 41.4, 6, 19, 24, 41.4); TRIANGLE(c, g, 94, 19, 94, 41.4, 72, 41.4); TRIANGLE(c, d, 60, 19, 94, 19, 82, 33); c.fillStyle = g; cercle(c, 15, 25, 3.4); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 0.5; c.beginPath(); for (let k = 0; k < 5; k++) { c.moveTo(80 + k * 2.6, 41); c.lineTo(88 + k * 2.6, 33); } c.stroke(); } },
  { nom: 'Transparent', escrit: ['', 5, '"Ink Free", "Marker Felt", "Segoe Print", cursive'], transp: true, franges: ['#c7361d', '#e8761f', '#f2b134', '#2f6f73'] },
  { nom: 'Bobines', escrit: ['', 4.3, 'Consolas, "SF Mono", "DejaVu Sans Mono", monospace', true], transp: true, rodet: true, paper: '#1b1c1f', tinta: '#eceae4', ratlles: 'rgba(255,255,255,.18)', lletra: LLETRA, franges: ['#d23b2a', '#d9d9d6'] },
  { nom: 'Crema', escrit: ['italic', 5, 'Georgia, "Noto Serif", serif'], clar: true, cos: ['#f3ebd9', '#e4d9c1', '#d2c5a8'], peca: ['#f0e7d3', '#d8ccb2'], franges: ['#6b4a35', '#b5763f', '#d9b36a', '#7d8a5c'],
    art(c, f) { f.forEach((k, i) => { c.fillStyle = k; c.beginPath(); c.arc(6, 41.4, 22.4 - i * 4.2, -Math.PI / 2, 0); c.lineTo(6, 41.4); c.fill(); c.beginPath(); c.arc(94, 41.4, 22.4 - i * 4.2, Math.PI, Math.PI * 1.5); c.lineTo(94, 41.4); c.fill(); }); } },
  { nom: 'Maqueta', escrit: ['', 4.8, '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive'], cos: ['#3a4a63', '#26334a', '#172132'], peca: ['#33425a', '#1b2638'], paper: '#fdfcf7', franges: ['#d8392b'],
    art(c, [a]) { c.strokeStyle = 'rgba(70,110,180,.4)'; c.lineWidth = 0.16; c.beginPath(); for (let y = 23.2; y < 42; y += 5.8) { c.moveTo(6, y); c.lineTo(94, y); } c.stroke(); c.strokeStyle = a; c.lineWidth = 0.25; c.beginPath(); c.moveTo(13.4, 5); c.lineTo(13.4, 42); c.stroke(); } },
];
const TECLES_NEGRA = ['sona', 'pausa', 'treu', 'anterior', 'enrere', 'endavant', 'seguent'];
const estilPlatinaNegra = (P, v) => creaPlatina(P, v, creaMobleNegre);
const estilPlatinaBlava = (P, v) => creaPlatina(P, v, creaMobleBlau);
const estilCasset = (P, v) => creaPlatina(P, v, creaMobleAlumini);
function creaPlatina(P, v = 0, creaMoble) {
  const DIS = CASSETS[v] || CASSETS[0];
  const motor = creaMotor(), entrada = creaEntrada(), CLAR = !!DIS.clar, TRANSP = !!DIS.transp;
  const E = [28.7, 30], D = [71.3, 30], FIN = DIS.ampla ? [15.5, 20.6, 69, 19.2] : [37.6, 23.6, 24.8, 12.8];
  const moble = creaMoble(P);
  let ctx, W, H, g, fons, carcassa, rotlle, rodet, girE = 0, girD = 0, bobina = 0;
  function pintaCarcassa(c) {
    const fils = DIS.rodet ? ['#e0483a', '#a32418'] : ['#37b36a', '#12763c'];
    const cos = () => arrodonit(c, 0.3, 0.3, 99.4, 62.9, 2.4);
    c.fillStyle = TRANSP ? degradat(c, 0, 0, 100, 63, ['rgba(232,243,250,.36)', 'rgba(190,212,224,.16)', 'rgba(225,240,248,.30)']) : degradat(c, 0, 0, 12, 63, DIS.cos);
    cos(); c.fill(); if (!TRANSP) { c.save(); cos(); c.clip(); granulat(c, 0, 0, 100, 64, 0.015);
      c.fillStyle = degradat(c, 0, 0, 78, 63, [[0, 'rgba(255,255,255,.13)'], [0.35, 'rgba(255,255,255,.03)'], [0.55, 'rgba(255,255,255,.07)'], [0.75, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.16)']]); c.fillRect(0, 0, 100, 64); c.restore(); }
    const solc = (cami, gruix = 0.3) => {
      c.lineWidth = gruix; c.strokeStyle = CLAR ? 'rgba(90,70,40,.45)' : 'rgba(0,0,0,.7)'; cami(); c.stroke();
      c.save(); c.translate(0.15, gruix); c.strokeStyle = CLAR ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.17)'; cami(); c.stroke(); c.restore();
    };
    c.save(); cos(); c.clip(); c.lineWidth = 1.1; c.strokeStyle = CLAR ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,.28)'; c.beginPath(); c.moveTo(0.4, 63); c.lineTo(0.4, 0.4); c.lineTo(100, 0.4); c.stroke();
    c.strokeStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.moveTo(99.6, 0); c.lineTo(99.6, 62.9); c.lineTo(0, 62.9); c.stroke(); c.restore();
    solc(() => arrodonit(c, 4.6, 3.6, 90.8, 45, 2)); solc(() => arrodonit(c, 1.9, 1.7, 96.2, 59.9, 1.6), 0.18);
    if (!TRANSP) {
      const relleu = (t, x, y, mida) => { c.font = `600 ${mida}px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [o, k] of [[0.14, CLAR ? 'rgba(255,255,255,.55)' : 'rgba(255,255,255,.14)'], [0, CLAR ? 'rgba(70,55,35,.3)' : 'rgba(0,0,0,.55)']]) { c.fillStyle = k; c.fillText(t, x + o, y + o); } };
      relleu('A', 10.5, 55.6, 4); relleu('◀', 89.4, 55.6, 2.6);
    }
    for (const x of [13.5, 86.5]) {
      if (TRANSP) { c.fillStyle = degradat(c, 0, 0.5, 0, 4, [fils[0], fils[1]]); arrodonit(c, x - 3, 0.5, 6, 3.3, 0.4); c.fill(); c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 0.2; arrodonit(c, x - 1.6, 1.1, 3.2, 2, 0.3); c.stroke(); }
      else solc(() => { c.beginPath(); c.moveTo(x - 3, 0.3); c.lineTo(x - 3, 2.1); c.lineTo(x + 3, 2.1); c.lineTo(x + 3, 0.3); }, 0.2);
    }
    const trapezi = () => { c.beginPath(); c.moveTo(16.5, 63.3); c.lineTo(20.5, 51); c.lineTo(79.5, 51); c.lineTo(83.5, 63.3); c.closePath(); };
    c.fillStyle = TRANSP ? 'rgba(225,240,248,.22)' : degradat(c, 0, 51, 0, 63, DIS.peca); trapezi(); c.fill(); solc(trapezi); solc(() => { c.beginPath(); c.moveTo(18.2, 62.9); c.lineTo(21.4, 52); c.lineTo(78.6, 52); c.lineTo(81.8, 62.9); }, 0.16);
    if (TRANSP) {
      c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 0.3; c.beginPath(); for (const x of [24, 33, 67, 76]) { c.moveTo(x, 53); c.lineTo(x, 62); } c.stroke();
      c.fillStyle = degradat(c, 0, 58.4, 0, 60, ['#f3dfa0', '#a67c2c', '#e2c474']); arrodonit(c, 41, 58.6, 18, 1, 0.3); c.fill(); for (const x of [41, 57.6]) { arrodonit(c, x, 57.6, 1.4, 3, 0.3); c.fill(); }
      c.fillStyle = degradat(c, 47, 0, 53, 0, ['#6d4630', '#93674a', '#5c3926']); arrodonit(c, 47.2, 59.5, 5.6, 2.3, 0.25); c.fill();
    }
    for (const [x, y, r, q] of [[28, 58.2, 1.9], [72, 58.2, 1.9], [38.5, 59.4, 1.2, 1], [61.5, 59.4, 1.2, 1]]) {
      c.fillStyle = TRANSP ? 'rgba(10,14,18,.7)' : '#08080a'; if (q) { arrodonit(c, x - r, y - r, 2 * r, 2 * r, 0.3); c.fill(); } else { cercle(c, x, y, r); c.fill(); }
      if (!q) { c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 0.2; c.beginPath(); c.arc(x, y, r + 0.15, 0.2, 2.9); c.stroke(); }
    }
    for (const [a, b, r] of [[3, 3, 0.4], [97, 3, 1.2], [3, 60.4, 0.9], [97, 60.4, 0.2], [50, 56.2, 0.7]]) cargolCasset(c, a, b, 1.25, r, TRANSP ? 'rgba(0,0,0,.25)' : CLAR ? 'rgba(0,0,0,.3)' : 'rgba(0,0,0,.6)');
    const PAPER_C = DIS.paper || '#f3ecdb', PEU = DIS.peu || (DIS.paper && !CLAR && TRANSP ? '#fff' : '#2b2622');
    const he = TRANSP ? 13.5 : 42, paper = () => arrodonit(c, 6.2, 5.2, 87.6, he, 1.5);
    ambOmbra(c, g.u * 0.7, g.u * 0.2, 'rgba(0,0,0,.45)', () => { c.fillStyle = PAPER_C; paper(); c.fill(); });
    c.save(); paper(); c.clip(); c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    const fr = P.serie ? DIS.franges : [P.c(32), P.c(47), P.c(64), P.c(22)];
    if (!TRANSP) {
      if (DIS.art) DIS.art(c, fr); else [[19.6, 13.4, 0], [33, 4.2, 1], [37.2, 2.6, 2], [39.8, 1.4, 3]].forEach(([y, h, k]) => { c.fillStyle = fr[k]; c.fillRect(6, y, 88, h + 0.05); });
      c.fillStyle = PEU; arrodonit(c, 8.6, 42.2, 4.2, 4, 0.5); c.fill(); c.fillStyle = PAPER_C; c.font = `700 3.6px ${LLETRA}`; c.textAlign = 'center'; c.fillText('A', 10.7, 45.5);
      c.fillStyle = PEU; c.textAlign = 'left'; c.font = `600 2.5px ${LLETRA}`; c.fillText(TXT('ESTÈREO'), 15, 45.1); c.textAlign = 'right'; c.font = `700 3.6px ${LLETRA}`; c.fillText('60', 91.2, 45.5); c.font = `2.2px ${LLETRA}`; c.fillText('2 × 30 min', 85.4, 45.1);
    } else fr.forEach((k, i) => { c.fillStyle = k; c.fillRect(6 + i * 1.3, 5, 1.35, 14); });
    if (!TRANSP) {
      c.fillStyle = DIS.tinta || PEU; c.globalAlpha = 0.75; c.textAlign = 'right'; c.font = `1.75px ${LLETRA}`; c.fillText(TXT('TIPUS I · POSICIÓ NORMAL'), 91, 8); c.textAlign = 'left'; c.fillText(TXT('RED. SOROLL'), 44, 45); c.strokeStyle = c.fillStyle; c.lineWidth = 0.16; for (const [k, t] of [[56, TXT('SÍ')], [62.5, TXT('NO')]]) { c.strokeRect(k, 43.5, 1.6, 1.6); c.fillText(t, k + 2.2, 45); } c.globalAlpha = 1;
    }
    c.strokeStyle = DIS.ratlles || 'rgba(60,80,120,.4)'; c.lineWidth = 0.14; c.beginPath(); for (const k of [11.6, 17.4]) { c.moveTo(TRANSP ? 13 : 9, k); c.lineTo(91, k); } c.stroke();
    granulat(c, 6, 5, 88, he, 0.012);
    c.fillStyle = degradat(c, 6, 5, 94, 5 + he, ['rgba(255,255,255,.12)', 'rgba(255,255,255,0)', 'rgba(60,30,0,.14)']); c.fillRect(6, 5, 88, he); c.restore();
    if (!TRANSP) { c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 0.16; paper(); c.stroke(); }
    if (!TRANSP) {
      if (!DIS.ampla) {
      ambOmbra(c, g.u, g.u * 0.3, 'rgba(0,0,0,.6)', () => { c.fillStyle = degradat(c, 0, 21, 0, 39, [DIS.cos[0], DIS.cos[2]]); arrodonit(c, 19, 21, 62, 18, 9); c.fill(); });
      c.strokeStyle = CLAR ? 'rgba(255,255,255,.8)' : 'rgba(255,255,255,.2)'; c.lineWidth = 0.25; arrodonit(c, 19.3, 21.3, 61.4, 17.4, 8.7); c.stroke();
      }
      solc(() => arrodonit(c, FIN[0] - 0.5, FIN[1] - 0.5, FIN[2] + 1, FIN[3] + 1, 1.4), 0.25);
      c.globalCompositeOperation = 'destination-out'; arrodonit(c, ...FIN, DIS.ampla ? 2.4 : 1); c.fill();
    }
    c.globalCompositeOperation = 'destination-out'; for (const p of [E, D]) { cercle(c, ...p, 5.7); c.fill(); } c.globalCompositeOperation = 'source-over';
    for (const p of [E, D]) { c.lineWidth = 0.7; c.strokeStyle = degradat(c, p[0] - 6, p[1] - 6, p[0] + 6, p[1] + 6, CLAR ? ['#b9ab8d', '#fffaf0'] : ['#0b0b0c', '#77797d']); cercle(c, ...p, 6); c.stroke(); }
    if (!TRANSP) {
      const [x, y, w, h] = FIN; c.fillStyle = 'rgba(200,215,225,.07)'; c.fillRect(x, y, w, h); c.fillStyle = degradat(c, x, y, x + w * 0.7, y + h, [[0, 'rgba(255,255,255,.30)'], [0.42, 'rgba(255,255,255,.07)'], [0.43, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(x, y, w, h);
      c.strokeStyle = c.fillStyle = 'rgba(255,255,255,.75)'; c.lineWidth = 0.16; c.beginPath(); for (let k = 0; k <= 10; k++) { const a = 40 + k * 2; c.moveTo(a, y + h); c.lineTo(a, y + h - (k % 5 ? 1 : 1.9)); } c.stroke(); c.font = `1.7px ${LLETRA}`; c.textAlign = 'center'; [0, 50, 100].forEach((n, i) => c.fillText(n, 40 + i * 10, y + h - 2.5));
    } else { c.fillStyle = degradat(c, 0, 18, 62, 63, [[0, 'rgba(255,255,255,.2)'], [0.4, 'rgba(255,255,255,.04)'], [0.41, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); arrodonit(c, 0.5, 0.5, 99, 62.4, 2.2); c.fill(); }
  }
  function pintaPeces() {
    const { u } = g;
    rotlle = nouLlenc(u * 48, u * 48); let c = rotlle.getContext('2d'); c.translate(rotlle.width / 2, rotlle.height / 2); c.scale(u, u);
    c.fillStyle = '#2b1c17'; cercle(c, 0, 0, 23.6); c.fill();
    for (let r = 9; r < 23.6; r += 0.14) { const a = atzar(Math.round(r * 50)) * (Math.round(r * 7) % 9 ? 0.5 : 1) + (Math.round(r * 7) % 9 ? 0.25 : 0); c.strokeStyle = `rgba(${a > 0.5 ? '255,205,170' : '0,0,0'},${Math.abs(a - 0.5) * 0.2})`; c.lineWidth = 0.12; cercle(c, 0, 0, r); c.stroke(); }
    const q = (p, a) => [p, `rgba(255,225,200,${a})`]; c.fillStyle = voltant(c, 0, 0, 0.5, [q(0, 0), q(0.08, 0.3), q(0.17, 0), q(0.5, 0), q(0.58, 0.34), q(0.67, 0), q(1, 0)]); cercle(c, 0, 0, 23.6); c.fill();
    if (DIS.rodet) {
      rodet = nouLlenc(u * 42, u * 42); c = rodet.getContext('2d'); c.translate(rodet.width / 2, rodet.height / 2); c.scale(u, u);
      c.fillStyle = voltant(c, 0, 0, 0.4, ['#f4f5f5', '#9fa4a8', '#e6e8e9', '#8d9296', '#f4f5f5', '#9fa4a8', '#e6e8e9', '#8d9296', '#f4f5f5']); cercle(c, 0, 0, 20.4); c.fill();
      for (let r = 6; r < 20; r += 0.5) { c.strokeStyle = `rgba(0,0,0,${0.03 + atzar(r * 7) * 0.07})`; c.lineWidth = 0.12; cercle(c, 0, 0, r); c.stroke(); }
      for (let k = 0; k < 3; k++) { c.rotate(Math.PI * 2 / 3); const cami = () => { c.beginPath(); c.arc(0, 0, 18.4, -0.74, 0.74); c.arc(0, 0, 9.2, 0.56, -0.56, true); c.closePath(); }; c.globalCompositeOperation = 'destination-out'; cami(); c.fill(); c.globalCompositeOperation = 'source-over'; c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 0.3; cami(); c.stroke(); }
      c.strokeStyle = 'rgba(0,0,0,.4)'; c.lineWidth = 0.25; cercle(c, 0, 0, 20.3); c.stroke();
    }
    carcassa = nouLlenc(100 * u, 63.6 * u); c = carcassa.getContext('2d'); c.scale(u, u); pintaCarcassa(c);
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      fons = nouLlenc(W, H); g = moble.init(fons.getContext('2d'), W, H);
      pintaPeces();
    },
    draw(d) {
      const { u, x, y, m, mx, my, pw, ph } = g, a = avanc(d), radi = f => DIS.rodet ? Math.sqrt(81 + (18.6 * 18.6 - 81) * f) : Math.sqrt(121 + (23.3 * 23.3 - 121) * f), rE = radi(1 - a), rD = radi(a), gira = motor(d) * 22 + bobina * d.dt * 22, e = entrada(d), P2 = Math.PI * 2;
      girE = (girE - gira / rE + P2) % P2; girD = (girD - gira / rD + P2) % P2;
      ctx.drawImage(fons, 0, 0);
      ctx.save(); arrodonit(ctx, mx, my, pw, ph, m * 0.45); ctx.clip();
      const eix = (p, an) => {
        ctx.save(); ctx.translate(x + p[0] * u, y + p[1] * u); ctx.rotate(an); ctx.scale(u, u);
        ctx.fillStyle = '#8f9397'; for (let k = 0; k < 3; k++) { ctx.rotate(P2 / 3); arrodonit(ctx, 0, -0.55, 2.9, 1.1, 0.3); ctx.fill(); }
        ctx.fillStyle = '#d9dbdd'; cercle(ctx, 0, 0, 1.75); ctx.fill(); ctx.fillStyle = '#55585b'; cercle(ctx, 0, 0, 0.8); ctx.fill(); ctx.restore();
      };
      if (e <= 0.98) { eix(E, girE); eix(D, girD); }
      const cau = -(1 - e) * (ph + 4 * m); ctx.save(); ctx.translate(x, y + cau); ctx.scale(u, u);
      ctx.fillStyle = 'rgba(0,0,0,.5)'; arrodonit(ctx, 0.8, 1.4, 100, 63.5, 3); ctx.fill();
      if (!TRANSP) { ctx.fillStyle = '#0c0c0d'; ctx.fillRect(15, 20, 70, 20); }
      if (moble.llum) moble.llum(ctx);
      ctx.save(); ctx.beginPath(); ctx.rect(0.5, TRANSP ? 1 : 20, 99, TRANSP ? 61.5 : 20); ctx.clip();
      for (const [p, r, an] of [[E, rE, girE], [D, rD, girD]]) {
        ctx.save(); ctx.translate(...p); cercle(ctx, 0, 0, r); ctx.clip(); ctx.drawImage(rotlle, -rotlle.width / 2 / u, -rotlle.height / 2 / u, rotlle.width / u, rotlle.height / u); ctx.restore();
        if (rodet) { ctx.save(); ctx.translate(...p); ctx.rotate(an); ctx.drawImage(rodet, -rodet.width / 2 / u, -rodet.height / 2 / u, rodet.width / u, rodet.height / u); ctx.restore(); }
        ctx.save(); ctx.translate(...p); ctx.fillStyle = rodet ? '#d5d8da' : '#ece8df'; cercle(ctx, 0, 0, rodet ? 7 : TRANSP ? 10.6 : 8.6); ctx.fill(); ctx.rotate(an);
        if (!rodet) {
          const R = TRANSP ? 10.6 : 8.6; ctx.strokeStyle = 'rgba(0,0,0,.16)'; ctx.lineWidth = 0.2; for (const k of [R - 0.5, 7, 6.2]) { cercle(ctx, 0, 0, k); ctx.stroke(); }
          ctx.fillStyle = TRANSP && p === D ? '#cf2f38' : '#cfc9bc'; ctx.beginPath(); ctx.arc(0, 0, R, 0.1, 0.75); ctx.arc(0, 0, R - 2.6, 0.75, 0.1, true); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.4)'; ctx.lineWidth = 0.16; ctx.stroke();
        }
        ctx.fillStyle = '#b9b4a8'; cercle(ctx, 0, 0, 5.15); ctx.fill(); ctx.fillStyle = '#0a0a0b'; cercle(ctx, 0, 0, 4.85); ctx.fill();
        for (let k = 0; k < 6; k++) { ctx.rotate(P2 / 6); ctx.fillStyle = '#f5f2ea'; arrodonit(ctx, 3.45, -0.55, 1.75, 1.1, 0.18); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(3.5, 0.3, 1.5, 0.25); }
        ctx.restore();
      }
      if (TRANSP) {
        ctx.strokeStyle = '#5b3424'; ctx.lineWidth = 0.45; ctx.beginPath(); ctx.moveTo(E[0] - rE, E[1]); ctx.lineTo(5, 57.6); ctx.lineTo(7.5, 60.8); ctx.lineTo(92.5, 60.8); ctx.lineTo(95, 57.6); ctx.lineTo(D[0] + rD, D[1]); ctx.stroke();
        for (const k of [6.6, 93.4]) { ctx.fillStyle = '#dcd8ce'; cercle(ctx, k, 58.6, 1.9); ctx.fill(); ctx.fillStyle = '#77736b'; cercle(ctx, k, 58.6, 0.6); ctx.fill(); }
      }
      ctx.restore(); ctx.restore();
      if (e > 0.98) { eix(E, girE); eix(D, girD); }
      ctx.drawImage(carcassa, x, y + cau);
      const [titol, artista] = partsTitol(d), tx = x + u * (TRANSP || v === 6 ? 15 : 10);
      ctx.fillStyle = DIS.tinta || '#22355f'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.font = `${DIS.escrit[0]} ${u * DIS.escrit[1]}px ${DIS.escrit[2]}`; const maj = t => DIS.escrit[3] ? t.toUpperCase() : t;
      textDins(ctx, maj(titol), tx, y + cau + u * 10.7, u * 76); if (artista) textDins(ctx, maj(artista), tx, y + cau + u * 16.5, u * 76);
      ctx.restore();
      d.porta = e < 0.97 || d.tecla === 'treu'; moble.draw(ctx, d); const ara = d.tecla || ''; bobina += ((ara === 'endavant' ? 9 : ara === 'enrere' ? -9 : 0) - bobina) * Math.min(1, d.dt * 9);
    },
    zones: () => [{ id: 'disseny', tipus: 'disseny', x: g.mx, y: g.my, w: g.pw, h: g.ph }, ...moble.zones()],
    destroy() { fons = carcassa = rotlle = rodet = null; },
  };
}
const PALANQUES = ['treu', 'anterior', 'enrere', 'sona', 'endavant', 'seguent', 'pausa'];
const gravaLletres = (c, t, x, y, mida, ample, al = 'center') => { c.textAlign = al; c.textBaseline = 'middle'; c.font = `600 ${mida}px ${LLETRA}`; const a = c.measureText(t).width; if (ample && a > ample) c.font = `600 ${mida * ample / a}px ${LLETRA}`; c.fillStyle = 'rgba(255,255,255,.75)'; c.fillText(t, x, y + Math.max(0.7, mida * 0.07)); c.fillStyle = '#2b2d30'; c.fillText(t, x, y); };
const xapaPlata = (c, x, y, w, h) => { c.fillStyle = degradat(c, x, y, x + w * 0.3, y + h, ['#eceeef', '#cfd2d4', '#dfe1e3', '#b9bcbf']); c.fillRect(x, y, w, h); raspalla(c, x, y, w, h, 0.1); };
function simbolTecla(c, id, X, Y, s) {
  const tri = (b, w) => { c.moveTo(b - w * s * 0.8, Y - s); c.lineTo(b + w * s * 0.8, Y); c.lineTo(b - w * s * 0.8, Y + s); c.closePath(); }; c.beginPath();
  if (id === 'sona') tri(X, 1); else if (id === 'pausa') { c.rect(X - s * 0.85, Y - s, s * 0.6, s * 2); c.rect(X + s * 0.25, Y - s, s * 0.6, s * 2); } else if (id === 'treu') { c.moveTo(X - s * 1.1, Y + s * 0.2); c.lineTo(X, Y - s); c.lineTo(X + s * 1.1, Y + s * 0.2); c.closePath(); c.rect(X - s * 1.1, Y + s * 0.5, s * 2.2, s * 0.5); }
  else { const w = id === 'anterior' || id === 'enrere' ? -1 : 1; if (id === 'anterior' || id === 'seguent') { tri(X - w * s * 0.3, w); c.rect(X + w * s * 0.75 - s * 0.2, Y - s, s * 0.4, s * 2); } else { tri(X - s * 0.8, w); tri(X + s * 0.8, w); } } c.fill();
}
function creaMobleAlumini(P) {
  const TO = '#2b2d30', VERMELL = P.paper ? '#555' : P.serie ? '#e23a1e' : P.c(52);
  const CREMA = P.serie ? creaPaleta(42, 46, { serie: true }) : P;
  let g, tapa, vus, poms, tecles, palanca, oberta = 0, prem = {}, estat = [0, 0, 0];
  function pintaTapa({ pw, ph, S, x, y, u }) {
    const l = nouLlenc(pw, ph), c = l.getContext('2d'), r = S * 0.012, fi = Math.max(1, S * 0.003), v = { x: x + 4 * u, y: y + 3.4 * u, w: 92 * u, h: 44.6 * u }, b = S * 0.014, forat = () => arrodonit(c, v.x, v.y, v.w, v.h, r * 0.8);
    c.save(); arrodonit(c, 0, 0, pw, ph, r); c.clip(); xapaPlata(c, 0, 0, pw, ph);
    const llum = c.createRadialGradient(pw * 0.25, 0, 0, pw * 0.25, 0, pw * 0.8); llum.addColorStop(0, 'rgba(255,255,255,.45)'); llum.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = llum; c.fillRect(0, 0, pw, ph);
    c.fillStyle = '#fff'; c.fillRect(0, 0, pw, fi); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, ph - fi, pw, fi); c.restore();
    c.strokeStyle = '#1d1e20'; c.lineWidth = fi * 1.2; const q = S * 0.016; arrodonit(c, q, q, pw - 2 * q, ph - 2 * q, r * 0.5); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = fi * 0.7; arrodonit(c, q + fi, q + fi, pw - 2 * q - 2 * fi, ph - 2 * q - 2 * fi, r * 0.5); c.stroke();
    c.fillStyle = degradat(c, 0, v.y - b, 0, v.y + v.h + b, ['#6d7073', '#b4b7ba', '#ffffff']); arrodonit(c, v.x - b, v.y - b, v.w + 2 * b, v.h + 2 * b, r * 1.4); c.fill(); c.fillStyle = degradat(c, 0, v.y - b, 0, v.y + v.h + b, ['#050506', '#191a1c', '#36383b']); arrodonit(c, v.x - b * 0.7, v.y - b * 0.7, v.w + 1.4 * b, v.h + 1.4 * b, r * 1.2); c.fill();
    c.save(); c.globalCompositeOperation = 'destination-out'; forat(); c.fill(); c.restore();
    c.save(); forat(); c.clip(); c.fillStyle = P.paper ? 'rgba(0,0,0,.08)' : 'rgba(10,10,14,.2)'; c.fillRect(v.x, v.y, v.w, v.h);
    for (const [x0, y0, x1, y1, t] of [[0, v.y, 0, v.y + v.h * 0.13, 'rgba(0,0,0,.7)'], [v.x, 0, v.x + v.w * 0.035, 0, 'rgba(0,0,0,.55)'], [v.x + v.w, 0, v.x + v.w * 0.975, 0, 'rgba(0,0,0,.35)']]) { c.fillStyle = degradat(c, x0, y0, x1, y1, [t, 'rgba(0,0,0,0)']); c.fillRect(v.x, v.y, v.w, v.h); }
    if (!P.paper) for (const [a, w, t] of [[0.66, 0.16, 0.14], [0.85, 0.03, 0.1]]) { c.fillStyle = degradat(c, 0, v.y, 0, v.y + v.h, [`rgba(255,255,255,${t})`, 'rgba(255,255,255,.02)']); c.beginPath(); c.moveTo(v.x + v.w * (a + 0.14), v.y); c.lineTo(v.x + v.w * (a + w + 0.14), v.y); c.lineTo(v.x + v.w * (a + w), v.y + v.h); c.lineTo(v.x + v.w * a, v.y + v.h); c.fill(); } c.restore();
    const y0 = v.y + v.h + b, peu = ph - q - y0, t = Math.min(peu * 0.3, pw * 0.042); gravaLletres(c, TXT('PLATINA ESTÈREO'), pw / 2, y0 + peu * 0.36, t, pw * 0.7); gravaLletres(c, TXT('TRES CAPÇALS'), pw / 2, y0 + peu * 0.72, t * 0.66, pw * 0.5);
    return l;
  }
  function pintaPalanca(w, h) {
    const l = nouLlenc(w, h), c = l.getContext('2d'), k = h * 0.46; c.fillStyle = degradat(c, 0, 0, 0, k, ['#ffffff', '#e3e5e7', '#b1b5b8', '#8d9195']); arrodonit(c, 0, 0, w, k, w * 0.04); c.fill(); for (let i = 0; i < 4; i++) { const y = k * (0.28 + i * 0.16); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(w * 0.08, y, w * 0.84, Math.max(0.7, k * 0.04)); c.fillStyle = 'rgba(255,255,255,.8)'; c.fillRect(w * 0.08, y + Math.max(0.7, k * 0.04), w * 0.84, Math.max(0.6, k * 0.03)); }
    c.fillStyle = degradat(c, 0, k, 0, h, ['#4a4d50', '#9a9ea2', '#c6c9cc', '#85898d']); arrodonit(c, w * 0.03, k, w * 0.94, h - k, w * 0.04); c.fill(); c.fillStyle = degradat(c, 0, 0, w, 0, ['rgba(255,255,255,.35)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0)', 'rgba(0,0,0,.3)']); c.fillRect(w * 0.03, 0, w * 0.94, h); return l;
  }
  return {
    init(f, W, H) {
      const S = Math.min(W, H), aj = W >= H * 1.25, m = S * 0.05, fi = Math.max(1, S * 0.0025);
      const ht = aj ? H * 0.2 : Math.min(H * 0.15, W * 0.15), j = m * 0.7;
      const pw = aj ? Math.min((H - 2 * m - j - ht) * 1.5, W * 0.5) : Math.min(W - 2 * m, (H * 0.56) * 1.42), ph = aj ? H - 2 * m - j - ht : Math.min(pw * 0.7, H * 0.56);
      const lat = aj && W > H * 2.15 ? W * 0.075 : 0, mx = aj ? m + lat : (W - pw) / 2, my = m, q = S * 0.016, peu = ph * 0.15, u = Math.min((pw - 2 * q) * 0.92 / 92, (ph - peu - 2 * q) * 0.95 / 44.6), x = mx + pw / 2 - 50 * u, y = my + q + (ph - peu - 2 * q - 44.6 * u) * 0.6 - 3.4 * u;
      xapaPlata(f, 0, 0, W, H); f.fillStyle = degradat(f, 0, 0, W, 0, ['rgba(255,255,255,.2)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.35)', 'rgba(0,0,0,.08)']); f.fillRect(0, 0, W, H); f.fillStyle = '#fff'; f.fillRect(0, 0, W, fi * 1.5); f.fillStyle = 'rgba(0,0,0,.35)'; f.fillRect(0, H - fi * 1.5, W, fi * 1.5);
      f.fillStyle = degradat(f, 0, my, 0, my + ph, ['#54575a', '#ffffff']); arrodonit(f, mx - fi * 2, my - fi * 2, pw + fi * 4, ph + fi * 4, S * 0.016); f.fill(); f.fillStyle = degradat(f, 0, my, 0, my + ph, ['#040405', '#17181a', '#0c0d0e']); arrodonit(f, mx, my, pw, ph, S * 0.013); f.fill();
      g = { S, m, u, x, y, mx, my, pw, ph }; tapa = pintaTapa({ pw, ph, S, x: x - mx, y: y - my, u });
      const ty = my + ph + j, n = PALANQUES.length, tw = pw / n, kw = tw * 0.96, kh = ht * 0.7; tecles = PALANQUES.map((id, i) => ({ id, x: mx + i * tw, y: ty, w: tw, h: ht, kx: mx + (i + 0.5) * tw - kw / 2, ky: ty + ht - kh, kw, kh })); palanca = pintaPalanca(kw * 0.96, kh * 0.9);
      { const k0 = tecles[0], x1 = tecles[n - 1].kx + kw; f.fillStyle = degradat(f, 0, k0.ky, 0, k0.ky + kh, ['#55585b', '#fff']); arrodonit(f, k0.kx - fi * 2, k0.ky - fi * 2, x1 - k0.kx + fi * 4, kh + fi * 4, kw * 0.05); f.fill(); f.fillStyle = degradat(f, 0, k0.ky, 0, k0.ky + kh, ['#030303', '#1c1d1f']); arrodonit(f, k0.kx, k0.ky, x1 - k0.kx, kh, kw * 0.04); f.fill(); }
      for (const k of tecles) { f.fillStyle = TO; simbolTecla(f, k.id, k.kx + kw / 2, ty + (ht - kh) * 0.38, Math.min(ht * 0.075, kw * 0.14)); }
      if (lat) {
        const X = m * 0.55 + lat / 2, r = lat * 0.17, a = my + ph * 0.24, b = ty + ht - kh / 2; gravaLletres(f, TXT('ENGEGADA'), X, a - r * 2.1, S * 0.027, lat * 1.15); pintaPom(f, X, a, r, false, undefined, true); gravaLletres(f, TXT('AURICULARS'), X, b - r * 2, S * 0.027, lat * 1.15);
        f.fillStyle = voltant(f, X, b, 0.5, ['#8d9195', '#fff', '#7c8084', '#e4e6e7', '#6d7175', '#fff', '#8d9195']); cercle(f, X, b, r); f.fill(); f.fillStyle = '#111'; cercle(f, X, b, r * 0.62); f.fill(); f.strokeStyle = '#c9a24e'; f.lineWidth = r * 0.08; cercle(f, X, b, r * 0.42); f.stroke(); f.fillStyle = '#000'; cercle(f, X, b, r * 0.36); f.fill();
      }
      const cx = aj ? mx + pw + m * 1.1 : m, cw = W - m - cx, cy = aj ? my : ty + ht + j, ch = H - m - cy, mida = S * 0.027;
      const baix = !aj && ch < W * 0.42, vw = baix ? Math.min(cw * 0.27, ch / 0.72) : aj ? Math.min(cw * 0.36, ch * 0.43 / 0.68) : Math.min(cw * 0.33, ch * 0.5 / 0.68), vh = vw * 0.68, vx = baix ? cx : cx + cw - 2 * vw - m * 0.4, vy = baix ? cy + (ch - vh) / 2 : cy;
      vus = [0, 1].map(i => creaVu(CREMA, vx + i * (vw + m * 0.4), vy, vw, vh, i ? TXT('D') : TXT('E'))); vus.forEach(q => q.pinta(f));
      const cww = baix ? 0 : Math.min((vx - cx - m * 0.5) * 0.94, vh * 1.1), chh = cww * 0.36; g.comp = cww > 10 && { x: cx + fi * 3, y: cy + vh * 0.36, w: cww, h: chh };
      if (g.comp) { const k = g.comp, e = fi * 2.4; gravaLletres(f, TXT('COMPTADOR'), k.x + k.w / 2, k.y - chh * 0.62, mida, k.w); f.fillStyle = degradat(f, 0, k.y - e, 0, k.y + k.h + e, ['#55585b', '#fff']); arrodonit(f, k.x - e, k.y - e, k.w + 2 * e, k.h + 2 * e, chh * 0.12); f.fill(); g.llum = { x: k.x + k.w / 2, y: k.y + chh * 1.9, r: chh * 0.17 }; }
      const py0 = baix ? cy : cy + vh + m * 0.5, lh = cy + ch - py0, gran = Math.min(lh * (baix ? 0.3 : 0.34), cw * 0.135), petit = gran * 0.62, yc = py0 + lh * 0.46, x0 = baix ? vx + 2 * vw + m : cx, w0 = cx + cw - x0;
      poms = baix ? [['volum', TXT('VOLUM'), x0 + w0 / 2, gran]] : [['greus', TXT('GREUS'), cx + cw * 0.14, petit], ['aguts', TXT('AGUTS'), cx + cw * 0.42, petit], ['volum', TXT('VOLUM'), cx + cw * 0.79, gran]]; poms = poms.map(([id, nom, X, r]) => ({ id, nom, x: X, y: yc, r }));
      for (const o of poms) { f.strokeStyle = TO; f.lineWidth = fi; const N = o.r === gran ? 20 : 10; for (let i = 0; i <= N; i++) { const a = -2.35 + i * 4.7 / N, k0 = o.r * 1.16, k1 = o.r * (i % (N / 2) ? 1.26 : 1.36); f.beginPath(); f.moveTo(o.x + Math.sin(a) * k0, o.y - Math.cos(a) * k0); f.lineTo(o.x + Math.sin(a) * k1, o.y - Math.cos(a) * k1); f.stroke(); } pintaPom(f, o.x, o.y, o.r, false); gravaLletres(f, o.nom, o.x, yc + gran * 1.45 + mida * 0.6, mida); }
      return g;
    },
    llum(c) { const t = c.createRadialGradient(50, 30, 1, 50, 30, 15); t.addColorStop(0, VERMELL); t.addColorStop(1, 'rgba(0,0,0,0)'); c.globalAlpha = 0.45; c.fillStyle = t; c.fillRect(35, 20, 30, 20); c.globalAlpha = 1; c.fillStyle = degradat(c, 0, 24, 0, 36, P.paper ? ['#777', '#555'] : P.serie ? ['#ff5a36', '#e02c12'] : [P.c(62), P.c(46)]); arrodonit(c, 39.5, 24.2, 21, 11.6, 0.5); c.fill(); },
    draw(ctx, d) {
      const { mx, my, pw, ph, m, S, comp, llum } = g; oberta += ((d.porta ? 1 : 0) - oberta) * Math.min(1, d.dt * (d.porta ? 14 : 6));
      if (oberta < 0.004) ctx.drawImage(tapa, mx, my); else pintaPortaOberta(ctx, tapa, mx, my, pw, ph, m, oberta);
      if (comp) { comptador(ctx, comp.x, comp.y, comp.w, comp.h, d.temps * 0.45 % 1000); ctx.fillStyle = d.sona ? 'rgba(255,60,30,.25)' : 'rgba(0,0,0,0)'; cercle(ctx, llum.x, llum.y, llum.r * 2.2); ctx.fill(); ctx.fillStyle = d.sona ? '#ff4a2c' : '#5a1b12'; cercle(ctx, llum.x, llum.y, llum.r); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.6)'; cercle(ctx, llum.x - llum.r * 0.3, llum.y - llum.r * 0.3, llum.r * 0.28); ctx.fill(); }
      for (const k of tecles) {
        const avall = d.tecla === k.id || (k.id === 'sona' ? d.sona : k.id === 'pausa' && !d.sona), o = prem[k.id] = (prem[k.id] || 0) + ((avall ? 1 : 0) - (prem[k.id] || 0)) * Math.min(1, d.dt * 18), X = k.kx + k.kw * 0.02, y = k.ky + k.kh * (0.03 + 0.1 * o), w = k.kw * 0.96, h = k.kh * 0.9;
        ctx.fillStyle = 'rgba(0,0,0,.55)'; ctx.fillRect(X, y + h * (0.1 - 0.04 * o), w * 1.04, h * 0.96); ctx.drawImage(palanca, X, y, w, h); if (o > 0.01) { ctx.fillStyle = `rgba(0,0,0,${0.2 * o})`; ctx.fillRect(X, y, w, h); }
        if (k.id === 'sona') { ctx.fillStyle = VERMELL; ctx.fillRect(X + w * 0.08, y + h * 0.05, w * 0.84, h * 0.07); }
      }
      vus[0].mou(ctx, d, d.nivell.esq); vus[1].mou(ctx, d, d.nivell.dre); const val = { greus: d.comandaments.greus, aguts: d.comandaments.aguts, volum: volumActual() * 2 - 1 };
      poms.forEach((o, i) => { estat[i] += (val[o.id] - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, o.x, o.y, o.r, estat[i] * 2.35, '#2b2d30'); });
    },
    zones: () => [...tecles.map(k => ({ id: k.id, tipus: 'tecla', x: k.x, y: k.y, w: k.w, h: k.h })), ...poms.map(o => ({ id: o.id, tipus: 'pom', x: o.x - o.r * 1.2, y: o.y - o.r * 1.2, w: o.r * 2.4, h: o.r * 2.4 }))],
  };
}
function creaMobleBlau(P) {
  const N = 46, DB = [['-40', 0.02], ['-20', 0.2], ['-10', 0.4], ['-5', 0.55], ['0', 0.72], ['+3', 0.85], ['+6', 0.98]], ON = P.paper ? '#fff' : P.serie ? '#8ff4ff' : P.c(80), BLAU = P.paper ? '#ccc' : P.serie ? '#35b4ff' : P.c(62), ALT = P.paper ? '#fff' : P.serie ? '#ff6a3c' : P.c(92);
  let g, tapa, vidre, capa, cc, brilla, tecles, poms, oberta = 0, prem = {}, pics = [[0, 0], [0, 0]], estat = [0, 0, 0];
  function pintaBarres({ pw, ph, S, dalt, baix }) {
    const l = nouLlenc(pw, ph), c = l.getContext('2d'), fi = Math.max(1, S * 0.0028), r = S * 0.01;
    const barra = (y, h, cap) => {
      c.save(); c.beginPath(); c.rect(0, cap ? y : y - h * 0.3, pw, h * 1.3); c.clip(); ambOmbra(c, S * 0.025, cap ? S * 0.016 : 0, 'rgba(0,0,0,.8)', () => { c.fillStyle = '#999'; arrodonit(c, 0, y, pw, h, r); c.fill(); }); c.restore();
      const q = h * 0.3; c.save(); arrodonit(c, 0, y, pw, h, r); c.clip(); c.fillStyle = degradat(c, 0, y, 0, y + q, ['#b9bdc0', '#f4f6f7']); c.fillRect(0, y, pw, q); c.fillStyle = degradat(c, 0, y + q, pw * 0.08, y + h, ['#eceef0', '#d5d8da', '#b2b6b9']); c.fillRect(0, y + q, pw, h - q); raspalla(c, 0, y, pw, h, 0.06);
      c.fillStyle = degradat(c, 0, 0, pw, 0, ['rgba(255,255,255,0)', 'rgba(255,255,255,.55)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.3)', 'rgba(0,0,0,.1)']); c.fillRect(0, y, pw, h); c.fillStyle = 'rgba(255,255,255,.95)'; c.fillRect(0, y + q, pw, fi); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, y + q - fi, pw, fi); c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(0, y + h - fi, pw, fi); c.restore(); return y + q + (h - q) / 2;
    };
    const y1 = barra(0, dalt, true), y2 = barra(ph - baix, baix, false), t = Math.min(baix * 0.26, pw * 0.036); gravaLletres(c, TXT('PLATINA ESTÈREO'), pw / 2, y2, t, pw * 0.6);
    c.fillStyle = degradat(c, 0, y1 - dalt * 0.08, 0, y1 + dalt * 0.08, ['#5b5f63', '#ffffff']); arrodonit(c, pw * 0.4, y1 - dalt * 0.08, pw * 0.2, dalt * 0.16, dalt * 0.08); c.fill();
    return l;
  }
  return {
    init(f, W, H) {
      const S = Math.min(W, H), aj = W >= H * 1.25, m = S * 0.05, j = m * 0.6, fi = Math.max(1, S * 0.0025), ht = aj ? H * 0.15 : Math.min(H * 0.11, W * 0.12);
      const ph = aj ? H - 2 * m - j - ht : Math.min(H * 0.5, (W - 2 * m) * 0.68), pw = aj ? Math.min(ph * 1.5, W * 0.46) : W - 2 * m, mx = m, my = m, dalt = ph * 0.13, baix = ph * 0.19, u = Math.min((ph - dalt - baix) / 51.5, pw * 0.93 / 100), x = mx + (pw - 100 * u) / 2, y = my + dalt + (ph - dalt - baix - 51.5 * u) / 2 + 0.6 * u;
      xapaPlata(f, 0, 0, W, H); f.fillStyle = degradat(f, 0, 0, W, 0, ['rgba(255,255,255,.2)', 'rgba(255,255,255,0)', 'rgba(255,255,255,.35)', 'rgba(0,0,0,.08)']); f.fillRect(0, 0, W, H); f.fillStyle = '#fff'; f.fillRect(0, 0, W, fi * 1.5); f.fillStyle = 'rgba(0,0,0,.35)'; f.fillRect(0, H - fi * 1.5, W, fi * 1.5);
      f.fillStyle = degradat(f, 0, my, 0, my + ph, ['#54575a', '#ffffff']); arrodonit(f, mx - fi * 2, my - fi * 2, pw + fi * 4, ph + fi * 4, S * 0.014); f.fill(); f.fillStyle = degradat(f, 0, my, 0, my + ph, ['#0b0c0e', '#26292c', '#15171a']); arrodonit(f, mx, my, pw, ph, S * 0.011); f.fill();
      const ll = f.createRadialGradient(mx + pw / 2, my + dalt, 0, mx + pw / 2, my + dalt, pw * 0.6); ll.addColorStop(0, P.paper ? 'rgba(255,255,255,.2)' : P.serie ? 'rgba(90,200,255,.38)' : P.c(60, 1, 0.38)); ll.addColorStop(1, 'rgba(0,0,0,0)'); f.fillStyle = ll; f.fillRect(mx, my, pw, ph);
      for (const s of [0, 1]) { const X = s ? x + 100 * u : mx, w = x - mx; if (w > fi * 4) { f.fillStyle = degradat(f, X, 0, X + w, 0, ['#2b2e31', '#6f7478', '#2b2e31']); f.fillRect(X + w * 0.3, my, w * 0.4, ph); } }
      g = { S, m, u, x, y, mx, my, pw, ph }; tapa = pintaBarres({ pw, ph, S, dalt, baix });
      const ty = my + ph + j, n = PALANQUES.length, e = ht * 0.1, tw = (pw - e) / n; f.fillStyle = degradat(f, 0, ty, 0, ty + ht, ['#6d7174', '#fafbfb']); arrodonit(f, mx, ty, pw, ht, ht * 0.1); f.fill(); f.fillStyle = degradat(f, 0, ty, 0, ty + ht, ['#8b8f93', '#a9adb0']); arrodonit(f, mx + fi, ty + fi, pw - 2 * fi, ht - 2 * fi, ht * 0.09); f.fill();
      tecles = PALANQUES.map((id, i) => ({ id, x: mx + e / 2 + i * tw + e * 0.3, y: ty + e, w: tw - e * 0.6, h: ht - 2 * e }));
      const cx = aj ? mx + pw + m : m, cy = aj ? my : ty + ht + j * 1.4, cw = W - m - cx, ch = H - m - cy, amb = aj || ch > W * 0.55, kw = aj ? Math.min(cw * 0.3, ch * 0.62) : 0, dw = aj ? cw - kw - m : cw, dh = aj ? ch * 0.84 : amb ? ch * 0.55 : ch, p = Math.min(dw / 118, dh / 64), v = dh / 64; g.d = { x: cx, y: cy, w: dw, h: dh, p, v };
      f.fillStyle = degradat(f, 0, cy - fi * 3, 0, cy + dh + fi * 3, ['#4a4d50', '#ffffff']); arrodonit(f, cx - fi * 3, cy - fi * 3, dw + fi * 6, dh + fi * 6, S * 0.012); f.fill(); f.fillStyle = P.paper ? '#000' : degradat(f, 0, cy, dw * 0.1, cy + dh, P.serie ? ['#03141f', '#020a11', '#041a27'] : [P.c(8), P.c(3), P.c(9)]); arrodonit(f, cx, cy, dw, dh, S * 0.008); f.fill();
      if (aj) { const yt = cy + dh + (ch - dh) * 0.6; gravaLletres(f, TXT('TRES CAPÇALS'), cx + dw * 0.5, yt, S * 0.034, dw * 0.5); f.fillStyle = 'rgba(0,0,0,.45)'; for (const X of [cx, cx + dw * 0.7]) f.fillRect(X, yt, dw * 0.3, fi); f.fillStyle = 'rgba(255,255,255,.8)'; for (const X of [cx, cx + dw * 0.7]) f.fillRect(X, yt + fi, dw * 0.3, fi); }
      capa = nouLlenc(dw, dh); cc = capa.getContext('2d'); brilla = creaResplendor(dw, dh); vidre = nouLlenc(dw, dh); const z = vidre.getContext('2d'), k = g.n = { x: p * 11, w: dw - p * 17, h: Math.min(v * 7.5, p * 10), y: [v * 17, v * 32] };
      const ghost = P.paper ? 'rgba(255,255,255,.13)' : 'rgba(120,200,235,.1)'; z.fillStyle = ghost; for (const yy of k.y) for (let i = 0; i < N; i++) z.fillRect(k.x + i * k.w / N, yy, k.w / N * 0.62, k.h);
      z.fillStyle = BLAU; z.globalAlpha = 0.9; z.font = `600 ${p * 4.2}px ${LLETRA}`; z.textAlign = 'center'; z.textBaseline = 'middle'; for (const [t, a] of DB) z.fillText(t, k.x + limita(a, 0.03, 0.97) * k.w, (k.y[0] + k.h + k.y[1]) / 2); z.font = `700 ${p * 5}px ${LLETRA}`; for (const i of [0, 1]) z.fillText(TXT(i ? 'D' : 'E'), p * 5.6, k.y[i] + k.h / 2); z.globalAlpha = 1;
      if (!P.paper) { z.fillStyle = 'rgba(0,0,0,.16)'; const pas = Math.max(3, Math.round(p * 1.1)); for (let X = 0; X < dw; X += pas) z.fillRect(X, 0, 1, dh); for (let Y = 0; Y < dh; Y += pas) z.fillRect(0, Y, dw, 1); arrodonit(z, 0, 0, dw, dh, S * 0.008); z.clip(); z.fillStyle = degradat(z, 0, 0, dw * 0.5, dh, [[0, 'rgba(190,230,255,.17)'], [0.3, 'rgba(190,230,255,.05)'], [0.304, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); z.fillRect(0, 0, dw, dh); z.fillStyle = degradat(z, 0, 0, 0, dh * 0.09, ['rgba(0,0,0,.7)', 'rgba(0,0,0,0)']); z.fillRect(0, 0, dw, dh * 0.09); }
      const mida = S * 0.027, gran = aj ? Math.min(kw * 0.36, ch * 0.2) : Math.min((ch - dh) * 0.28, W * 0.09), petit = gran * 0.5, px = cx + dw + m + kw / 2, yb = cy + dh + (ch - dh) * 0.46;
      poms = !amb ? [] : aj ? [['volum', TXT('VOLUM'), px, cy + gran * 1.45, gran], ['greus', TXT('GREUS'), px - kw * 0.27, cy + ch - petit * 1.4 - mida * 1.9, petit], ['aguts', TXT('AGUTS'), px + kw * 0.27, cy + ch - petit * 1.4 - mida * 1.9, petit]] : [['greus', TXT('GREUS'), cx + cw * 0.2, yb, gran * 0.65], ['aguts', TXT('AGUTS'), cx + cw * 0.47, yb, gran * 0.65], ['volum', TXT('VOLUM'), cx + cw * 0.8, yb, gran]]; poms = poms.map(([id, nom, X, Y, r]) => ({ id, nom, x: X, y: Y, r }));
      for (const o of poms) { f.strokeStyle = '#2b2d30'; f.lineWidth = fi; const n = o.r === gran ? 20 : 10; for (let i = 0; i <= n; i++) { const a = -2.35 + i * 4.7 / n, k0 = o.r * 1.16, k1 = o.r * (i % (n / 2) ? 1.26 : 1.36); f.beginPath(); f.moveTo(o.x + Math.sin(a) * k0, o.y - Math.cos(a) * k0); f.lineTo(o.x + Math.sin(a) * k1, o.y - Math.cos(a) * k1); f.stroke(); } pintaPom(f, o.x, o.y, o.r, false); gravaLletres(f, o.nom, o.x, o.y + o.r * 1.4 + mida * 0.7, mida); }
      return g;
    },
    draw(ctx, d) {
      const { d: e, n: k, mx, my, pw, ph, m } = g, { p, v } = e; oberta += ((d.porta ? 1 : 0) - oberta) * Math.min(1, d.dt * (d.porta ? 14 : 6));
      if (oberta < 0.004) ctx.drawImage(tapa, mx, my); else { const c = ph * 0.11 * oberta; ctx.save(); ctx.beginPath(); ctx.rect(mx, my, pw, ph); ctx.clip(); ctx.drawImage(tapa, 0, 0, pw, ph * 0.4, mx, my - c, pw, ph * 0.4); ctx.drawImage(tapa, 0, ph * 0.6, pw, ph * 0.4, mx, my + ph * 0.6 + c * 0.6, pw, ph * 0.4); ctx.restore(); }
      cc.clearRect(0, 0, e.w, e.h); escriuPunts(cc, textCorrent(d.titol, (e.w - 12 * p) / (p * 0.66 * 6), d.t), 6 * p, 6.5 * v, p * 0.66, ON);
      [d.nivell.esq, d.nivell.dre].forEach((n0, i) => { const q = pics[i]; if (n0 >= q[0]) { q[0] = n0; q[1] = d.t + 0.9; } else if (d.t > q[1]) q[0] = Math.max(n0, q[0] - d.dt * 0.5); const n = Math.round(n0 * N), c = Math.round(q[0] * N) - 1; for (let s = 0; s < N; s++) if (s < n || s === c) { cc.fillStyle = s / N > 0.72 ? ALT : ON; cc.fillRect(k.x + s * k.w / N, k.y[i], k.w / N * 0.62, k.h); } });
      const hs = Math.min(v * 11.5, p * 14), ys = v * 44.5, t = minutsSegons(d.temps), num = String(Math.floor(d.temps * 0.45 % 10000)).padStart(4, '0'), h2 = hs * 0.72, xd = e.w - 6 * p - ampleSegments(num, h2); cc.fillStyle = ON; segmentsDe(cc, t, 6 * p, ys, hs); cc.fillStyle = BLAU; segmentsDe(cc, num, xd, ys + hs - h2, h2);
      cc.textBaseline = 'middle'; cc.textAlign = 'right'; cc.font = `600 ${p * 4}px ${LLETRA}`; cc.fillText(TXT('COMPTADOR'), xd - 3 * p, ys + hs - h2 / 2); const x0 = 6 * p + ampleSegments(t, hs) + 5 * p, yt = ys + hs * 0.5, lw = cc.measureText(TXT('COMPTADOR')).width, ample = xd - 3 * p - lw - 3 * p - x0;
      cc.textAlign = 'left'; cc.fillStyle = ON; if (ample > 14 * p) textDins(cc, d.sona ? TXT('REPRODUCCIÓ') : TXT('PAUSA'), x0, yt, ample);
      const a = avanc(d), M = 60, wb = e.w - 12 * p; for (let i = 0; i < M; i++) { cc.fillStyle = i / M <= a ? BLAU : P.paper ? 'rgba(255,255,255,.15)' : 'rgba(70,160,210,.16)'; cc.fillRect(6 * p + i * wb / M, v * 59.5, wb / M * 0.6, v * 1.6); }
      ctx.drawImage(capa, e.x, e.y); if (!P.paper) { ctx.save(); ctx.beginPath(); ctx.rect(e.x, e.y, e.w, e.h); ctx.clip(); ctx.translate(e.x, e.y); brilla(ctx, capa, 0.45); ctx.restore(); } ctx.drawImage(vidre, e.x, e.y);
      for (const q of tecles) {
        const activa = q.id === 'sona' ? d.sona : q.id === 'pausa' ? !d.sona : d.tecla === q.id, o = prem[q.id] = (prem[q.id] || 0) + ((d.tecla === q.id ? 1 : 0) - (prem[q.id] || 0)) * Math.min(1, d.dt * 20), r = q.h * 0.07; ctx.fillStyle = 'rgba(0,0,0,.5)'; arrodonit(ctx, q.x - 1, q.y - 1, q.w + 2, q.h + 2 + q.h * 0.05, r); ctx.fill();
        ctx.fillStyle = degradat(ctx, 0, q.y, 0, q.y + q.h, o > 0.4 ? ['#b7babd', '#cfd2d4'] : ['#fbfcfc', '#dfe2e4', '#c2c6c9']); arrodonit(ctx, q.x, q.y + o * q.h * 0.03, q.w, q.h, r); ctx.fill(); const lw2 = Math.min(q.w * 0.34, q.h * 0.6), X = q.x + q.w / 2, Y = q.y + q.h * 0.17;
        if (activa && !P.paper) { ctx.save(); ctx.shadowColor = BLAU; ctx.shadowBlur = q.h * 0.35; } ctx.fillStyle = activa ? P.paper ? '#000' : BLAU : 'rgba(40,50,58,.55)'; ctx.fillRect(X - lw2 / 2, Y, lw2, Math.max(2, q.h * 0.08)); if (activa && !P.paper) ctx.restore(); ctx.fillStyle = '#2b2d30'; simbolTecla(ctx, q.id, X, q.y + q.h * 0.62, Math.min(q.h * 0.17, q.w * 0.14));
      }
      const val = { greus: d.comandaments.greus, aguts: d.comandaments.aguts, volum: volumActual() * 2 - 1 }; poms.forEach((o, i) => { estat[i] += (val[o.id] - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, o.x, o.y, o.r, estat[i] * 2.35, '#2b2d30'); });
    },
    zones: () => [...tecles.map(q => ({ id: q.id, tipus: 'tecla', x: q.x, y: q.y, w: q.w, h: q.h })), ...poms.map(o => ({ id: o.id, tipus: 'pom', x: o.x - o.r * 1.2, y: o.y - o.r * 1.2, w: o.r * 2.4, h: o.r * 2.4 }))],
  };
}
function creaMobleNegre(P) {
  const OR = P.paper ? '#d8d8d8' : '#d8b978', ON = P.paper ? '#fff' : P.serie ? '#ffd9a0' : P.c(76), ALT = P.paper ? '#fff' : P.serie ? '#ff5a2c' : P.c(90), N = 38, DB = [['-30', 0], ['-20', 0.2], ['-10', 0.42], ['-5', 0.56], ['0', 0.73], ['+3', 0.85], ['+6', 1]];
  let g, capa, cc, vidre, tapa, oberta = 0, brilla, tecles, poms, prem = {}, pics = [[0, 0], [0, 0]], estat = [0, 0, 0], sonant = false;
  function pintaTapa({ pw, ph, S, x, y, u }) {
    const l = nouLlenc(pw, ph), c = l.getContext('2d'), r = S * 0.02, v = { x: x + 5.5 * u, y: y + 4 * u, w: 89 * u, h: 43.5 * u }, fi = Math.max(1, S * 0.003), forat = () => arrodonit(c, v.x, v.y, v.w, v.h, r * 0.9);
    c.save(); arrodonit(c, 0, 0, pw, ph, r); c.clip(); c.fillStyle = degradat(c, 0, 0, pw * 0.25, ph, ['#3f4246', '#25272a', '#2f3135', '#191a1c']); c.fillRect(0, 0, pw, ph); raspalla(c, 0, 0, pw, ph, 0.05);
    for (const [x0, y0, x1, y1, t] of [[0, 0, 0, r * 0.5, 'rgba(255,255,255,.5)'], [0, ph, 0, ph - r * 0.7, 'rgba(0,0,0,.75)'], [0, 0, r * 0.4, 0, 'rgba(255,255,255,.22)'], [pw, 0, pw - r * 0.5, 0, 'rgba(0,0,0,.5)']]) { c.fillStyle = degradat(c, x0, y0, x1, y1, [t, 'rgba(0,0,0,0)']); c.fillRect(0, 0, pw, ph); } c.restore();
    const b = r * 0.45; c.fillStyle = degradat(c, 0, v.y - b, 0, v.y + v.h + b, ['#050506', '#1a1b1d', '#7b7f84']); arrodonit(c, v.x - b, v.y - b, v.w + 2 * b, v.h + 2 * b, r * 1.2); c.fill(); c.strokeStyle = OR; c.lineWidth = fi; arrodonit(c, v.x - b * 1.9, v.y - b * 1.9, v.w + 3.8 * b, v.h + 3.8 * b, r * 1.5); c.stroke();
    c.save(); c.globalCompositeOperation = 'destination-out'; forat(); c.fill(); c.restore();
    c.save(); forat(); c.clip(); c.fillStyle = P.paper ? 'rgba(0,0,0,.12)' : 'rgba(14,9,4,.4)'; c.fillRect(v.x, v.y, v.w, v.h);
    for (const [x0, y0, x1, y1, t] of [[0, v.y, 0, v.y + v.h * 0.14, 'rgba(0,0,0,.7)'], [v.x, 0, v.x + v.w * 0.04, 0, 'rgba(0,0,0,.55)'], [v.x + v.w, 0, v.x + v.w * 0.97, 0, 'rgba(0,0,0,.4)']]) { c.fillStyle = degradat(c, x0, y0, x1, y1, [t, 'rgba(0,0,0,0)']); c.fillRect(v.x, v.y, v.w, v.h); }
    if (!P.paper) for (const [a, g, t] of [[0.06, 0.24, 0.13], [0.335, 0.05, 0.09]]) { c.fillStyle = degradat(c, 0, v.y, 0, v.y + v.h, [`rgba(255,255,255,${t})`, `rgba(255,255,255,${t * 0.25})`]); c.beginPath(); c.moveTo(v.x + v.w * (a + 0.16), v.y); c.lineTo(v.x + v.w * (a + g + 0.16), v.y); c.lineTo(v.x + v.w * (a + g), v.y + v.h); c.lineTo(v.x + v.w * a, v.y + v.h); c.fill(); } c.restore();
    const py = v.y + v.h + b * 2, pl = ph - py, t = Math.min(pl * 0.2, pw * 0.042), yt = py + pl * 0.5; c.textBaseline = 'middle'; c.fillStyle = OR; c.textAlign = 'left'; c.font = `600 ${t}px ${LLETRA}`; c.fillText(TXT('TRES CAPÇALS'), v.x, yt - t * 0.62); c.font = `${t * 0.74}px ${LLETRA}`; c.fillText(TXT('doble cabrestant · bucle tancat'), v.x, yt + t * 0.62);
    const gw = pw * 0.2, gh = Math.min(pl * 0.34, t * 1.8), gx = v.x + v.w - gw; c.fillStyle = degradat(c, 0, yt - gh / 2, 0, yt + gh / 2, ['#000', '#1d1f21', '#5f6367']); arrodonit(c, gx, yt - gh / 2, gw, gh, gh * 0.3); c.fill(); c.fillStyle = degradat(c, 0, yt - gh * 0.36, 0, yt + gh * 0.4, ['#0a0a0b', '#35383b']); arrodonit(c, gx + gh * 0.12, yt - gh * 0.38, gw - gh * 0.24, gh * 0.76, gh * 0.22); c.fill();
    return l;
  }
  return {
    init(f, W, H) {
      const S = Math.min(W, H), m = S * 0.045, aj = W >= H * 1.05, curt = !aj && H < W * 1.35, r = S * 0.012;
      const pw = aj ? Math.min((W - 3 * m) * 0.61, (H - 2 * m) * 1.5) : W - 2 * m, ph = aj ? Math.min(H - 2 * m, pw * 0.86) : pw * (curt ? 0.6 : 0.7), mx = W - m - pw, my = aj ? (H - ph) / 2 : m, peu = ph * 0.13;
      const u = Math.min(pw * 0.93 / 100, curt ? ph * 0.96 / 63.5 : (ph - peu) * 0.92 / 63.5), x = mx + (pw - 100 * u) / 2, y = my + (ph - (curt ? 0 : peu) - 63.5 * u) / 2;
      const cx = m, cy = aj ? my : 2 * m + ph, cw = aj ? W - 3 * m - pw : W - 2 * m, ch = aj ? ph : H - 3 * m - ph;
      f.fillStyle = degradat(f, 0, 0, W * 0.2, H, ['#303236', '#17181a', '#222326', '#0e0f10']); f.fillRect(0, 0, W, H); raspalla(f, 0, 0, W, H, 0.045);
      for (const yy of [m * 0.32, H - m * 0.32]) { f.fillStyle = degradat(f, 0, 0, W, 0, ['#6f5526', OR, '#8e6f38', OR, '#6f5526']); f.fillRect(m * 0.3, yy, W - m * 0.6, Math.max(1, S * 0.0025)); }
      f.fillStyle = degradat(f, 0, my, 0, my + ph, ['#000', '#5c5f63']); arrodonit(f, mx - r * 0.5, my - r * 0.5, pw + r, ph + r, r * 2); f.fill();
      const q = f.createRadialGradient(mx + pw / 2, my + (ph - peu) * 0.46, 0, mx + pw / 2, my + (ph - peu) * 0.46, pw * 0.62); if (P.paper) { q.addColorStop(0, '#555'); q.addColorStop(1, '#111'); } else { q.addColorStop(0, P.c(50, 0.75)); q.addColorStop(0.5, P.c(22, 0.7)); q.addColorStop(1, P.c(5, 0.5)); }
      f.fillStyle = q; arrodonit(f, mx, my, pw, ph, r * 1.7); f.fill();
      g = { S, m, u, x, y, mx, my, pw, ph, peu, aj };
      tapa = pintaTapa({ pw, ph, S, x: x - mx, y: y - my, u });
      const dh = ch * (aj ? 0.43 : curt ? 0.47 : 0.36), p = Math.min(cw / 112, dh / 66); g.d = { x: cx, y: cy, w: cw, h: dh, p };
      f.fillStyle = degradat(f, 0, cy - r, 0, cy + dh + r, ['#000', '#606367']); arrodonit(f, cx - r * 0.5, cy - r * 0.5, cw + r, dh + r, r * 1.5); f.fill(); f.fillStyle = P.paper ? '#000' : degradat(f, 0, cy, 0, cy + dh, ['#070605', '#0d0b09']); arrodonit(f, cx, cy, cw, dh, r * 1.2); f.fill();
      capa = nouLlenc(cw, dh); cc = capa.getContext('2d'); brilla = creaResplendor(cw, dh); vidre = nouLlenc(cw, dh); const z = vidre.getContext('2d'), k = g.n = { x: p * 13, w: cw - p * 20, h: p * 6.5, y: [dh - p * 29, dh - p * 13] };
      z.fillStyle = P.paper ? 'rgba(255,255,255,.14)' : 'rgba(255,215,160,.07)'; for (const yy of k.y) for (let i = 0; i < N; i++) z.fillRect(k.x + i * k.w / N, yy, k.w / N * 0.7, k.h);
      z.fillStyle = OR; z.font = `600 ${p * 4.6}px ${LLETRA}`; z.textBaseline = 'middle'; z.textAlign = 'center'; for (const [t, a] of DB) z.fillText(t, k.x + limita(a, 0.03, 0.97) * k.w, (k.y[0] + k.h + k.y[1]) / 2); z.textAlign = 'left'; z.fillText(TXT('E'), p * 6, k.y[0] + k.h / 2); z.fillText(TXT('D'), p * 6, k.y[1] + k.h / 2);
      if (!P.paper) { arrodonit(z, 0, 0, cw, dh, r * 1.2); z.clip(); z.fillStyle = degradat(z, 0, 0, cw * 0.6, dh, [[0, 'rgba(255,255,255,.11)'], [0.35, 'rgba(255,255,255,.03)'], [0.354, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); z.fillRect(0, 0, cw, dh); }
      const ty = cy + dh + m * (curt ? 0.4 : 0.75), j = m * 0.2, th = curt ? (cy + ch - ty - j) / 1.86 : ch * (aj ? 0.125 : 0.15), w3 = cw - 2 * j, w4 = (cw - 3 * j) / 4; let tx = cx; tecles = [];
      [0.5, 0.25, 0.25].forEach((a, i) => { tecles.push({ id: TECLES_NEGRA[i], x: tx, y: ty, w: w3 * a, h: th }); tx += w3 * a + j; }); for (let i = 0; i < 4; i++) tecles.push({ id: TECLES_NEGRA[3 + i], x: cx + i * (w4 + j), y: ty + th + j, w: w4, h: th * 0.86 });
      if (curt) { poms = []; return g; } const py0 = ty + th * 1.86 + j, lliure = cy + ch - py0, lletra = Math.min(S * 0.026, cw * 0.055), pr = Math.min(cw * 0.125, (lliure - lletra * 2) * 0.36), pv = pr * 1.3, py = py0 + (lliure - lletra * 1.3) / 2 + m * 0.1;
      poms = [['greus', TXT('GREUS'), 0.17, pr], ['aguts', TXT('AGUTS'), 0.48, pr], ['volum', TXT('VOLUM'), 0.82, pv]].map(([id, nom, a, R]) => ({ id, nom, x: cx + cw * a, y: py, r: R })); f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `600 ${lletra}px ${LLETRA}`;
      for (const o of poms) { f.strokeStyle = OR; f.lineWidth = Math.max(1, S / 650); for (let i = 0; i <= 10; i++) { const a = -2.35 + i * 0.47, k0 = o.r * 1.12, k1 = o.r * (i % 5 ? 1.2 : 1.28); f.beginPath(); f.moveTo(o.x + Math.sin(a) * k0, o.y - Math.cos(a) * k0); f.lineTo(o.x + Math.sin(a) * k1, o.y - Math.cos(a) * k1); f.stroke(); } pintaPom(f, o.x, o.y, o.r, true); f.fillStyle = OR; f.fillText(o.nom, o.x, py + pv * 1.12 + lletra * 0.75); }
      return g;
    },
    draw(ctx, d) {
      const { d: e, n: k, mx, my, pw, ph, peu, S, m } = g, p = e.p; sonant = d.sona;
      oberta += ((d.porta ? 1 : 0) - oberta) * Math.min(1, d.dt * (d.porta ? 14 : 6)); const ob = oberta < 0.004 ? 0 : oberta;
      if (!ob) ctx.drawImage(tapa, mx, my);
      else pintaPortaOberta(ctx, tapa, mx, my, pw, ph, m, ob);
      cc.clearRect(0, 0, e.w, e.h); escriuPunts(cc, textCorrent(d.titol, (e.w - 12 * p) / (p * 0.95 * 6), d.t), 6 * p, 5 * p, p * 0.95, ON); cc.fillStyle = ON; const hs = Math.min(p * 14, (k.y[0] - p * 14) * 0.8), ys = p * 12 + (k.y[0] - p * 12 - hs) / 2, t = minutsSegons(d.temps); segmentsDe(cc, t, e.w - 6 * p - ampleSegments(t, hs), ys, hs);
      cc.font = `600 ${p * 5.4}px ${LLETRA}`; cc.textBaseline = 'middle'; cc.textAlign = 'left'; cc.fillText(d.sona ? TXT('REPRODUCCIÓ') : TXT('PAUSA'), 6 * p, ys + hs * 0.22); cc.fillStyle = P.paper ? '#aaa' : P.c(60, 0.8, 0.75); cc.fillText(TXT('COMPTADOR') + ' ' + String(Math.floor(d.temps * 0.45 % 10000)).padStart(4, '0'), 6 * p, ys + hs * 0.82);
      [d.nivell.esq, d.nivell.dre].forEach((v, i) => { const q = pics[i]; if (v >= q[0]) { q[0] = v; q[1] = d.t + 0.9; } else if (d.t > q[1]) q[0] = Math.max(v, q[0] - d.dt * 0.5); const n = Math.round(v * N), c = Math.round(q[0] * N) - 1; for (let j = 0; j < N; j++) if (j < n || j === c) { cc.fillStyle = j / N > 0.72 ? ALT : ON; cc.fillRect(k.x + j * k.w / N, k.y[i], k.w / N * 0.7, k.h); } });
      ctx.drawImage(vidre, e.x, e.y); ctx.drawImage(capa, e.x, e.y); if (!P.paper) { ctx.save(); ctx.beginPath(); ctx.rect(e.x, e.y, e.w, e.h); ctx.clip(); ctx.translate(e.x, e.y); brilla(ctx, capa, 0.28); ctx.restore(); }
      for (const q of tecles) {
        const { id } = q, activa = id === 'sona' ? d.sona : id === 'pausa' ? !d.sona : d.tecla === id, o = prem[id] = (prem[id] || 0) + ((d.tecla === id ? 1 : 0) - (prem[id] || 0)) * Math.min(1, d.dt * 20), y = q.y + o * q.h * 0.04, r = q.h * 0.1;
        ctx.fillStyle = '#000'; arrodonit(ctx, q.x - m * 0.04, q.y - m * 0.04, q.w + m * 0.08, q.h + m * 0.11, r * 1.3); ctx.fill(); ctx.fillStyle = degradat(ctx, 0, y, 0, y + q.h, o > 0.5 ? ['#17181a', '#26282b'] : ['#4b4e52', '#303236', '#25272a']); arrodonit(ctx, q.x, y, q.w, q.h, r); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.fillRect(q.x + r, y + 1, q.w - 2 * r, Math.max(1, q.h * 0.02));
        const X = q.x + q.w / 2, Y = y + q.h * 0.58, s = q.h * 0.17, tri = (b, w) => { ctx.moveTo(b - w * s * 0.8, Y - s); ctx.lineTo(b + w * s * 0.8, Y); ctx.lineTo(b - w * s * 0.8, Y + s); ctx.closePath(); };
        const lw = Math.min(q.w * 0.3, q.h * 0.5); if (activa && !P.paper) { ctx.save(); ctx.shadowColor = P.viu; ctx.shadowBlur = q.h * 0.3; } ctx.fillStyle = activa ? ON : 'rgba(0,0,0,.6)'; ctx.fillRect(X - lw / 2, y + q.h * 0.17, lw, Math.max(2, q.h * 0.065)); if (activa && !P.paper) ctx.restore();
        ctx.fillStyle = OR; ctx.beginPath(); if (id === 'sona') tri(X, 1); else if (id === 'pausa') { ctx.rect(X - s * 0.85, Y - s, s * 0.6, s * 2); ctx.rect(X + s * 0.25, Y - s, s * 0.6, s * 2); } else if (id === 'treu') { ctx.moveTo(X - s * 1.1, Y + s * 0.2); ctx.lineTo(X, Y - s); ctx.lineTo(X + s * 1.1, Y + s * 0.2); ctx.closePath(); ctx.rect(X - s * 1.1, Y + s * 0.5, s * 2.2, s * 0.5); }
        else { const w = id === 'anterior' || id === 'enrere' ? -1 : 1; if (id === 'anterior' || id === 'seguent') { tri(X - w * s * 0.3, w); ctx.rect(X + w * s * 0.75 - s * 0.2, Y - s, s * 0.4, s * 2); } else { tri(X - s * 0.8, w); tri(X + s * 0.8, w); } } ctx.fill();
      }
      [d.comandaments.greus, d.comandaments.aguts, volumActual() * 2 - 1].forEach((v, i) => { if (!poms[i]) return; estat[i] += (v - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, poms[i].x, poms[i].y, poms[i].r, estat[i] * 2.35, OR); });
    },
    zones: () => [...tecles.map(q => ({ id: q.id, tipus: 'tecla', x: q.x, y: q.y, w: q.w, h: q.h })), ...poms.map(o => ({ id: o.id, tipus: 'pom', x: o.x - o.r * 1.2, y: o.y - o.r * 1.2, w: o.r * 2.4, h: o.r * 2.4 }))],
  };
}
const ALUMINI = ['#f2f3f4', '#85888c', '#d5d7d9', '#6e7175', '#f2f3f4', '#85888c', '#d5d7d9', '#6e7175', '#f2f3f4'];
const ACABATS_POM = {
  platejat: { nom: 'Platejats', c: ['#ffffff', '#92979c', '#dfe2e4', '#5f6468'], marca: '#17181a' },
  daurat: { nom: 'Daurats', c: ['#fff4c9', '#b08431', '#ecca74', '#6f4b12'], marca: '#271a04' },
  negre: { nom: 'Negres', c: ['#777b80', '#1a1b1d', '#3c3e42', '#08090a'], marca: '#f6f6f2' },
  grafit: { nom: 'Grafit', c: ['#c3c8cd', '#4d5156', '#858a90', '#26292c'], marca: '#ffffff' },
  coure: { nom: 'Coure', c: ['#ffdfc6', '#a3562f', '#dd946a', '#5c2712'], marca: '#220e06' },
  baquelita: { nom: 'Baquelita', c: ['#a8654a', '#37150b', '#5a2616', '#160603'], marca: '#f5e6c6', mat: true },
  crema: { nom: 'Crema', c: ['#fffdf5', '#cdc3ac', '#f0e9d8', '#978b72'], marca: '#2b2620', mat: true },
};
function pintaPom(c, x, y, r, fosc, acabat = (fosc ? 'negre' : 'platejat'), llis = false) {
  const { c: [clar, ombra, mig, negre], mat } = ACABATS_POM[acabat], LLUM = -2.2, P2 = Math.PI * 2;
  ambOmbra(c, r * 0.5, r * 0.22, 'rgba(0,0,0,.65)', () => { c.fillStyle = negre; cercle(c, x, y, r); c.fill(); });
  if (llis) {
    c.fillStyle = degradat(c, x - r * 0.7, y - r * 0.8, x + r * 0.7, y + r * 0.8, [clar, mig, ombra, negre]); cercle(c, x, y, r); c.fill();
    c.fillStyle = degradat(c, x - r * 0.6, y - r * 0.7, x + r * 0.6, y + r * 0.7, [ombra, mig, clar]); cercle(c, x, y, r * 0.9); c.fill();
    c.fillStyle = voltant(c, x, y, LLUM, [clar, mig, ombra, mig, clar, mig, ombra, mig, clar]); cercle(c, x, y, r * 0.865); c.fill();
    const v = c.createRadialGradient(x, y, 0, x, y, r * 0.865); v.addColorStop(0, 'rgba(255,255,255,.22)'); v.addColorStop(0.5, 'rgba(255,255,255,.05)'); v.addColorStop(1, 'rgba(0,0,0,.1)'); c.fillStyle = v; cercle(c, x, y, r * 0.865); c.fill(); return;
  }
  c.fillStyle = degradat(c, x - r, y - r, x + r, y + r, [clar, mig, ombra, negre]); cercle(c, x, y, r); c.fill(); c.fillStyle = negre; cercle(c, x, y, r * 0.95); c.fill();
  const n = mat ? 20 : 84, r1 = r * 0.93, r0 = r * (mat ? 0.74 : 0.8);
  for (let i = 0; i < n; i++) {
    const a = i / n * P2, pas = P2 / n, l = 0.5 + 0.5 * Math.cos(a - LLUM); c.fillStyle = mig; c.beginPath(); c.arc(x, y, r1, a, a + pas * (mat ? 0.72 : 0.6)); c.arc(x, y, r0, a + pas * (mat ? 0.72 : 0.6), a, true); c.fill();
    c.globalAlpha = l * 0.85; c.fillStyle = clar; c.beginPath(); c.arc(x, y, r1, a, a + pas * 0.3); c.arc(x, y, r0, a + pas * 0.3, a, true); c.fill(); c.globalAlpha = (1 - l) * 0.8; c.fillStyle = negre; c.beginPath(); c.arc(x, y, r1, a, a + pas * 0.6); c.arc(x, y, r0, a + pas * 0.6, a, true); c.fill(); c.globalAlpha = 1;
  }
  c.fillStyle = degradat(c, x - r * 0.6, y - r * 0.7, x + r * 0.6, y + r * 0.7, [clar, mig, ombra, negre]); cercle(c, x, y, r * 0.82); c.fill();
  const rc = r * 0.75; if (mat) { const g = c.createRadialGradient(x - rc * 0.4, y - rc * 0.5, 0, x, y, rc * 1.15); g.addColorStop(0, clar); g.addColorStop(0.35, mig); g.addColorStop(1, ombra); c.fillStyle = g; }
  else c.fillStyle = voltant(c, x, y, 0.55, [mig, clar, mig, ombra, mig, ombra, mig, clar, mig, ombra, mig, ombra, mig]);
  cercle(c, x, y, rc); c.fill();
  if (!mat) { c.lineWidth = Math.max(0.5, r * 0.008); for (let q = 0.1; q < 0.74; q += 0.05) { c.strokeStyle = `rgba(${atzar(q * 99) > 0.5 ? '255,255,255' : '0,0,0'},.06)`; cercle(c, x, y, r * q); c.stroke(); } }
  const g = c.createRadialGradient(x, y + rc * 0.25, rc * 0.1, x, y, rc); g.addColorStop(0, 'rgba(255,255,255,.10)'); g.addColorStop(0.7, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.28)'); c.fillStyle = g; cercle(c, x, y, rc); c.fill();
  c.lineCap = 'round'; c.lineWidth = Math.max(0.8, r * 0.022); c.strokeStyle = 'rgba(255,255,255,.7)'; c.beginPath(); c.arc(x, y, r * 0.785, LLUM - 0.75, LLUM + 0.75); c.stroke(); c.lineCap = 'butt';
}
function marcaPom(ctx, x, y, r, angle, color) { ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.fillStyle = 'rgba(255,255,255,.3)'; arrodonit(ctx, -r * 0.04, -r * 0.7, r * 0.11, r * 0.36, r * 0.04); ctx.fill(); ctx.fillStyle = color; arrodonit(ctx, -r * 0.045, -r * 0.71, r * 0.09, r * 0.36, r * 0.04); ctx.fill(); ctx.restore(); }
function creaVu(P, x, y, w, h, nom) {
  const A = 0.74, DB = [-20, -10, -7, -5, -3, -1, 0, 1, 2, 3], ang = dB => -A + 2 * A * Math.pow(10, (dB - 3) / 20 * 0.8), cx = x + w / 2, cy = y + h * 1.08, R = Math.min(h * 0.8, w * 0.6);
  let a = 0, v = 0, pic = 0;
  return {
    pinta(c) {
      c.fillStyle = degradat(c, 0, y - h * 0.03, 0, y + h * 1.03, ['#000', '#5b5d60']); arrodonit(c, x - h * 0.025, y - h * 0.025, w + h * 0.05, h * 1.05, h * 0.05); c.fill();
      c.save(); arrodonit(c, x, y, w, h, h * 0.035); c.clip();
      const q = c.createRadialGradient(cx, y + h * 0.75, 0, cx, y + h * 0.75, w * 0.72); q.addColorStop(0, P.c(93)); q.addColorStop(0.45, P.c(83)); q.addColorStop(1, P.c(48)); c.fillStyle = q; c.fillRect(x, y, w, h); granulat(c, x, y, w, h, 0.025);
      const tinta = '#191512', roig = '#b3200f', arc = (a0, a1, r, g, k) => { c.strokeStyle = k; c.lineWidth = g; c.beginPath(); c.arc(cx, cy, r, a0 - Math.PI / 2, a1 - Math.PI / 2); c.stroke(); };
      arc(-A, ang(0), R, h * 0.009, tinta); arc(ang(0), A, R + h * 0.012, h * 0.034, roig); arc(-A, A, R * 0.9, h * 0.004, tinta); c.textAlign = 'center'; c.textBaseline = 'middle';
      for (let i = 0; i <= 10; i++) { const t = -A + i / 10 * 2 * A, s = Math.sin(t), k = -Math.cos(t); c.strokeStyle = c.fillStyle = tinta; c.lineWidth = h * 0.005; c.beginPath(); c.moveTo(cx + s * R * 0.9, cy + k * R * 0.9); c.lineTo(cx + s * R * 0.875, cy + k * R * 0.875); c.stroke(); if (i % 2 === 0) { c.font = `${h * 0.042}px ${LLETRA}`; c.fillText(i * 10, cx + s * R * 0.835, cy + k * R * 0.835); } }
      for (const dB of DB) { const t = ang(dB), s = Math.sin(t), k = -Math.cos(t); c.strokeStyle = c.fillStyle = dB > 0 ? roig : tinta; c.lineWidth = h * 0.011; c.beginPath(); c.moveTo(cx + s * R, cy + k * R); c.lineTo(cx + s * R * 1.065, cy + k * R * 1.065); c.stroke(); c.font = `600 ${h * 0.066}px ${LLETRA}`; c.fillText(dB > 0 ? '+' + dB : Math.abs(dB), cx + s * R * 1.135, cy + k * R * 1.135); }
      c.strokeStyle = tinta; c.lineWidth = h * 0.005; for (const dB of [-15, -12, -9, -8, -6, -4, -2, 0.5, 1.5, 2.5]) { const t = ang(dB), s = Math.sin(t), k = -Math.cos(t); c.beginPath(); c.moveTo(cx + s * R, cy + k * R); c.lineTo(cx + s * R * 1.035, cy + k * R * 1.035); c.stroke(); }
      c.fillStyle = tinta; c.font = `italic ${h * 0.045}px ${LLETRA}`; c.fillText('dB', x + w * 0.09, y + h * 0.13); c.fillText('%', x + w * 0.91, y + h * 0.13);
      c.fillStyle = tinta; c.font = `700 ${h * 0.12}px ${LLETRA}`; c.fillText('VU', cx, cy - R * 0.64); c.font = `${h * 0.055}px ${LLETRA}`; c.fillText(nom, x + w * 0.13, y + h * 0.9);
      const f = h * 0.1; for (const [x0, y0, x1, y1, a] of [[x, 0, x + f, 0, 0.3], [x + w, 0, x + w - f, 0, 0.3], [0, y + h, 0, y + h - f, 0.35]]) { c.fillStyle = degradat(c, x0, y0, x1, y1, [`rgba(40,15,0,${a})`, 'rgba(40,15,0,0)']); c.fillRect(x, y, w, h); }
      c.restore();
    },
    mou(c, d, nivell) {
      const desti = Math.pow(nivell, 1.6); for (let t = d.dt; t > 0; t -= 0.004) { const p = Math.min(t, 0.004); v += ((desti - a) * 230 - v * 23) * p; a = limita(a + v * p, -0.02, 1.04); }
      pic = nivell > 0.93 ? 1 : pic * Math.exp(-d.dt * 5); const an = -A + a * 2 * A;
      c.save(); arrodonit(c, x, y, w, h, h * 0.035); c.clip(); c.lineCap = 'round';
      for (const [o, g, k] of [[h * 0.022, 0.014, 'rgba(40,20,0,.25)'], [0, 0.009, '#15110f']]) { c.strokeStyle = k; c.lineWidth = h * g; c.beginPath(); c.moveTo(cx + o, cy + o); c.lineTo(cx + o + Math.sin(an) * R * 1.04, cy + o - Math.cos(an) * R * 1.04); c.stroke(); }
      c.fillStyle = degradat(c, 0, y + h * 0.86, 0, y + h, ['#3a3b3e', '#0c0c0d']); cercle(c, cx, cy, h * 0.2); c.fill();
      c.fillStyle = pic > 0.1 ? `rgba(255,50,20,${0.3 + pic * 0.7})` : '#5a1d14'; cercle(c, x + w * 0.9, y + h * 0.9, h * 0.026); c.fill();
      c.fillStyle = degradat(c, x, y, x + w * 0.6, y + h, [[0, 'rgba(255,255,255,.34)'], [0.4, 'rgba(255,255,255,.08)'], [0.405, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,0)']]); c.fillRect(x, y, w, h);
      c.fillStyle = degradat(c, 0, y, 0, y + h * 0.16, ['rgba(0,0,0,.45)', 'rgba(0,0,0,0)']); c.fillRect(x, y, w, h * 0.16); c.restore();
    },
  };
}
function estilAmplificador(P, v = 0) {
  const pantalleta = creaPanellVinil(P, { to: P.c(66), alt: P.c(86), fosc: ['#040405', '#0d0e10'], cilindre: ['#55585c', '#b9bdc1', '#eef0f1'] }), FOSC = v === 2, METALL = [['#f1f2f3', '#c3c6c9', '#e2e4e6', '#a3a6aa'], ['#f6ead0', '#d3c097', '#e9dab6', '#b19d73'], ['#3d3e41', '#222326', '#313235', '#141516']][v];
  let ctx, W, H, fons, vus, poms, palanques, llum, estat;
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; estat = [0, 0, 0, 0, 0, 0];
      const S = Math.min(W, H), m = S * 0.05, aj = W >= H * 1.4, fx = m * 1.1, fy = m, fw = W - 2 * fx, fh = H * (aj ? 0.63 : 0.56), pad = S * 0.03, vw = (fw - 3 * pad) / 2;
      const hp = aj ? fh * 0.29 : fh * 0.42, vh = Math.min(fh - hp - 3 * pad, vw * 0.78), sobra = fh - hp - 3 * pad - vh;
      fons = nouLlenc(W, H); const f = fons.getContext('2d');
      f.fillStyle = degradat(f, 0, 0, W * 0.15, H, METALL); f.fillRect(0, 0, W, H); raspalla(f, 0, 0, W, H, FOSC ? 0.05 : 0.1);
      f.fillStyle = degradat(f, 0, 0, W, 0, ['rgba(255,255,255,0)', `rgba(255,255,255,${FOSC ? 0.08 : 0.4})`, 'rgba(255,255,255,0)', `rgba(255,255,255,${FOSC ? 0.04 : 0.22})`, 'rgba(0,0,0,.08)']); f.fillRect(0, 0, W, H);
      f.fillStyle = degradat(f, 0, fy - S * 0.008, 0, fy + fh + S * 0.008, FOSC ? ['#000', '#66686b'] : ['#77797c', '#ffffff']); arrodonit(f, fx - S * 0.009, fy - S * 0.009, fw + S * 0.018, fh + S * 0.018, S * 0.02); f.fill();
      f.fillStyle = degradat(f, 0, fy, 0, fy + fh, ['#020203', '#111214']); arrodonit(f, fx, fy, fw, fh, S * 0.014); f.fill();
      vus = [0, 1].map(i => creaVu(P, fx + pad + i * (vw + pad), fy + pad + sobra / 2, vw, vh, i ? TXT('Dret') : TXT('Esquerre'))); vus.forEach(q => q.pinta(f));
      pantalleta.init(fx + pad, fy + fh - pad * 0.8 - hp, fw - 2 * pad, hp);
      const alt = H - fy - fh, text = FOSC ? '#c9cbcd' : '#2a2b2d', mida = S * 0.033, R = aj ? Math.min(alt * 0.295, W * 0.088) : Math.min(alt * 0.16, W * 0.125), r = aj ? R * 0.58 : Math.min(alt * 0.085, W * 0.072);
      const y1 = aj ? fy + fh + alt * 0.46 : fy + fh + alt * 0.2, y2 = aj ? y1 : fy + fh + alt * 0.68;
      poms = [[aj ? 0.25 : 0.2, TXT('Greus')], [aj ? 0.38 : 0.5, TXT('Aguts')], [aj ? 0.51 : 0.8, TXT('Balanç')]].map(([x, nom]) => ({ x: W * x, y: y1, r, nom })); poms.push({ x: W * (aj ? 0.87 : 0.77), y: y2, r: R, nom: TXT('Volum') });
      palanques = [[aj ? 0.635 : 0.35, TXT('Equalitz.')], [aj ? 0.72 : 0.5, TXT('Nit')]].map(([x, nom]) => ({ x: W * x, y: y2, r: S * 0.05, nom })); llum = { x: W * (aj ? 0.11 : 0.15), y: y2, r: S * 0.05 };
      f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `600 ${mida}px ${LLETRA}`;
      for (const p of poms) {
        f.strokeStyle = text; f.lineWidth = Math.max(1, S / 600);
        for (let i = 0; i <= 10; i++) { const a = -2.35 + i * 0.47, k0 = p.r * 1.12, k1 = p.r * (i % 5 ? 1.2 : 1.28); f.beginPath(); f.moveTo(p.x + Math.sin(a) * k0, p.y - Math.cos(a) * k0); f.lineTo(p.x + Math.sin(a) * k1, p.y - Math.cos(a) * k1); f.stroke(); }
        pintaPom(f, p.x, p.y, p.r, false, 'negre', true); f.fillStyle = text;
      }
      const pv = poms[3]; f.font = `${mida * 0.66}px ${LLETRA}`; f.fillStyle = text; for (let i = 0; i <= 10; i++) { const a = -2.35 + i * 0.47; f.fillText(i, pv.x + Math.sin(a) * pv.r * 1.3, pv.y - Math.cos(a) * pv.r * 1.3); }
      if (aj) for (const x of [0.178, 0.575, 0.772]) { f.fillStyle = FOSC ? '#000' : 'rgba(0,0,0,.38)'; f.fillRect(W * x, fy + fh + alt * 0.16, Math.max(1, S / 600), alt * 0.68); f.fillStyle = `rgba(255,255,255,${FOSC ? 0.16 : 0.75})`; f.fillRect(W * x + Math.max(1, S / 600), fy + fh + alt * 0.16, Math.max(1, S / 600), alt * 0.68); }
      f.font = `600 ${mida}px ${LLETRA}`;
      for (const p of [{ ...llum, nom: TXT('Engegat') }, ...palanques]) { f.fillStyle = FOSC ? '#050506' : '#2b2d2f'; arrodonit(f, p.x - p.r * 1.1, p.y - p.r * 0.5, p.r * 2.2, p.r * 1.08, p.r * 0.2); f.fill(); f.fillStyle = text; f.fillText(p.nom, p.x, p.y + p.r * 0.6 + mida * 0.95); }
      for (const x of [m * 0.5, W - m * 0.5]) for (const y of [m * 0.5, H - m * 0.5]) cargol(f, x, y, S * 0.011, x + y);
    },
    draw(d) {
      ctx.drawImage(fons, 0, 0); vus[0].mou(ctx, d, d.nivell.esq); vus[1].mou(ctx, d, d.nivell.dre); pantalleta.draw(ctx, d);
      const k = d.comandaments;
      [k.greus, k.aguts, k.balanc, volumActual() * 2 - 1, k.actiu ? 1 : -1, k.nit ? 1 : -1].forEach((x, i) => { estat[i] += (x - estat[i]) * Math.min(1, d.dt * 18); });
      poms.forEach((p, i) => marcaPom(ctx, p.x, p.y, p.r, estat[i] * 2.35, '#9fa3a6'));
      [llum, ...palanques].forEach((p, i) => {
        const q = i ? limita((estat[3 + i] + 1) / 2, 0, 1) : 1, w = p.r, a = p.r * 0.88, y = p.y - p.r * 0.42 + q * p.r * 0.07;
        ctx.fillStyle = degradat(ctx, 0, y, 0, y + a, q > 0.5 ? ['#a4a8ab', '#cdd0d2', '#dfe1e3'] : ['#ffffff', '#dcdfe1', '#a9adb0']); arrodonit(ctx, p.x - w, y, 2 * w, a, w * 0.13); ctx.fill();
        ctx.fillStyle = `rgba(255,255,255,${0.75 - q * 0.45})`; ctx.fillRect(p.x - w * 0.88, y + a * 0.04, w * 1.76, Math.max(1, a * 0.04));
        const ly = p.y - p.r * 1.05, r = 3.5 * W / (ctx.canvas.clientWidth || W);
        const k = r / 3.5; ctx.fillStyle = '#5d6165'; cercle(ctx, p.x, ly, r + 2.2 * k); ctx.fill(); ctx.fillStyle = '#d9dcde'; cercle(ctx, p.x, ly, r + 1.8 * k); ctx.fill(); ctx.fillStyle = '#0a0a0a'; cercle(ctx, p.x, ly, r + 0.6 * k); ctx.fill();
        if (P.paper) { ctx.fillStyle = q > 0.5 ? '#000' : '#b9b5a8'; cercle(ctx, p.x, ly, r); ctx.fill(); }
        else {
          const off = ctx.createRadialGradient(p.x - r * 0.3, ly - r * 0.35, 0, p.x, ly, r); off.addColorStop(0, '#7a2a20'); off.addColorStop(0.6, '#3d0f0a'); off.addColorStop(1, '#1c0503'); ctx.fillStyle = off; cercle(ctx, p.x, ly, r); ctx.fill();
          if (q > 0.01) {
            ctx.globalAlpha = q; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(p.x, ly, r + 2.2 * k, 0, Math.PI * 2); ctx.clip('evenodd'); ctx.shadowColor = 'rgba(255,42,15,.5)'; ctx.shadowBlur = 8 * k; ctx.fillStyle = 'rgba(255,42,15,.5)'; cercle(ctx, p.x, ly, r + 4.2 * k); ctx.fill(); ctx.restore();
            const on = ctx.createRadialGradient(p.x, ly + r * 0.1, 0, p.x, ly + r * 0.1, r * 1.05); on.addColorStop(0, '#fff2d8'); on.addColorStop(0.25, '#ffb070'); on.addColorStop(0.6, '#ff3a14'); on.addColorStop(1, '#a80f00'); ctx.fillStyle = on; cercle(ctx, p.x, ly, r); ctx.fill();
          }
          ctx.globalAlpha = 1; ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.beginPath(); ctx.ellipse(p.x - r * 0.32, ly - r * 0.42, r * 0.38, r * 0.2, -0.5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1;
      });
    },
    zones: () => [...poms.map((p, i) => ({ id: ['greus', 'aguts', 'balanc', 'volum'][i], tipus: 'pom', x: p.x - p.r * 1.25, y: p.y - p.r * 1.25, w: p.r * 2.5, h: p.r * 2.5 })),
      ...palanques.map((p, i) => ({ id: ['actiu', 'nit'][i], tipus: 'boto', x: p.x - p.r * 1.2, y: p.y - p.r * 1.3, w: p.r * 2.4, h: p.r * 2.8 }))],
    destroy() { fons = vus = null; },
  };
}
function estilAltaveus(P, v = 0) {
  const pantalleta = creaPantalleta(P, 14), CON = P.serie ? ['#2a2a2d', '#c9962f', '#b4b8bc'][v] : v ? P.c(v === 1 ? 46 : 66, 0.8) : '#2a2a2d', CLAR = v > 0;
  let ctx, W, H, fons, unitats, cons;
  function pintaBase(f, x, y, R) {
    ambOmbra(f, R * 0.16, R * 0.05, 'rgba(0,0,0,.7)', () => { f.fillStyle = '#111'; cercle(f, x, y, R); f.fill(); });
    f.fillStyle = voltant(f, x, y, 0.7, ALUMINI); cercle(f, x, y, R); f.fill();
    f.strokeStyle = 'rgba(0,0,0,.35)'; f.lineWidth = R * 0.008; cercle(f, x, y, R * 0.885); f.stroke();
    f.fillStyle = '#060607'; cercle(f, x, y, R * 0.87); f.fill();
    for (let i = 0; i < 8; i++) { const a = (i + 0.5) * Math.PI / 4, X = x + Math.cos(a) * R * 0.94, Y = y + Math.sin(a) * R * 0.94; f.fillStyle = '#1a1b1c'; cercle(f, X, Y, R * 0.032); f.fill(); f.fillStyle = '#5c5f62'; f.beginPath(); for (let k = 0; k < 6; k++) f.lineTo(X + Math.cos(k * 1.047 + a) * R * 0.017, Y + Math.sin(k * 1.047 + a) * R * 0.017); f.fill(); }
    const q = f.createRadialGradient(x, y, R * 0.68, x, y, R * 0.86); [[0, '#050506'], [0.2, '#1a1a1c'], [0.5, '#47484c'], [0.72, '#252628'], [1, '#040405']].forEach(p => q.addColorStop(...p)); f.fillStyle = q; cercle(f, x, y, R * 0.86); f.fill();
    f.save(); f.translate(x, y); f.fillStyle = voltant(f, 0, 0, -2.36, [[0, 'rgba(255,255,255,.34)'], [0.14, 'rgba(255,255,255,0)'], [0.4, 'rgba(0,0,0,.4)'], [0.6, 'rgba(0,0,0,.4)'], [0.86, 'rgba(255,255,255,0)'], [1, 'rgba(255,255,255,.34)']]); camiAnell(f, R * 0.69, R * 0.86); f.fill(); f.restore();
  }
  function creaCon(R) {
    const fes = r => { const c = nouLlenc(r * 2 + 4, r * 2 + 4), x = c.getContext('2d'); x.translate(c.width / 2, c.height / 2); return [c, x]; };
    const r = R * 0.71, [con, c] = fes(r); c.fillStyle = CON; cercle(c, 0, 0, r); c.fill();
    c.save(); cercle(c, 0, 0, r); c.clip();
    for (let i = 0; i < 320; i++) { const a = atzar(i) * 6.283, l = atzar(i + 500); c.strokeStyle = `rgba(${l > 0.5 ? '255,255,255' : '0,0,0'},${0.03 + atzar(i + 90) * (CLAR ? 0.08 : 0.05)})`; c.lineWidth = r * (0.004 + l * 0.012); c.beginPath(); c.moveTo(Math.cos(a) * r * 0.25, Math.sin(a) * r * 0.25); c.lineTo(Math.cos(a) * r, Math.sin(a) * r); c.stroke(); }
    for (const k of [0.5, 0.64, 0.78, 0.9]) { c.lineWidth = r * 0.012; c.strokeStyle = 'rgba(0,0,0,.28)'; cercle(c, 0, 0, r * k); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.08)'; cercle(c, 0, 0, r * (k + 0.013)); c.stroke(); }
    const q = c.createRadialGradient(0, 0, r * 0.2, 0, 0, r); q.addColorStop(0, 'rgba(0,0,0,.72)'); q.addColorStop(0.55, 'rgba(0,0,0,.22)'); q.addColorStop(0.95, 'rgba(255,255,255,.05)'); q.addColorStop(1, 'rgba(0,0,0,.5)'); c.fillStyle = q; c.fillRect(-r, -r, 2 * r, 2 * r);
    c.fillStyle = voltant(c, 0, 0, 0.785, [[0, 'rgba(255,255,255,.36)'], [0.16, 'rgba(255,255,255,.04)'], [0.35, 'rgba(0,0,0,.3)'], [0.5, 'rgba(0,0,0,.5)'], [0.65, 'rgba(0,0,0,.3)'], [0.84, 'rgba(255,255,255,.04)'], [1, 'rgba(255,255,255,.36)']]); c.fillRect(-r, -r, 2 * r, 2 * r); c.restore();
    const s = R * 0.25, [tapa, t] = fes(s * 1.25); t.fillStyle = 'rgba(0,0,0,.4)'; cercle(t, s * 0.1, s * 0.13, s * 1.08); t.fill();
    const o = t.createRadialGradient(-s * 0.38, -s * 0.42, 0, 0, 0, s); (v === 2 ? ['#ffffff', '#c3c6ca', '#6a6d71'] : ['#8b8c90', '#313235', '#0d0d0e']).forEach((k, i) => o.addColorStop([0, 0.45, 1][i], k)); t.fillStyle = o; cercle(t, 0, 0, s); t.fill(); t.strokeStyle = 'rgba(0,0,0,.6)'; t.lineWidth = s * 0.04; t.stroke();
    return { con, tapa };
  }
  function pintaAgut(f, x, y, R) {
    ambOmbra(f, R * 0.2, R * 0.06, 'rgba(0,0,0,.7)', () => { f.fillStyle = '#222'; cercle(f, x, y, R); f.fill(); });
    f.fillStyle = voltant(f, x, y, 0.7, ALUMINI); cercle(f, x, y, R); f.fill(); for (let i = 0; i < 4; i++) { const a = (i + 0.5) * Math.PI / 2; f.fillStyle = '#1a1b1c'; cercle(f, x + Math.cos(a) * R * 0.87, y + Math.sin(a) * R * 0.87, R * 0.05); f.fill(); }
    const q = f.createRadialGradient(x, y, R * 0.3, x, y, R * 0.76); q.addColorStop(0, '#08080a'); q.addColorStop(0.75, '#2c2d30'); q.addColorStop(1, '#55575b'); f.fillStyle = q; cercle(f, x, y, R * 0.76); f.fill();
    const o = f.createRadialGradient(x - R * 0.13, y - R * 0.15, 0, x, y, R * 0.36); (v === 2 ? ['#fff', '#b9bcc0', '#57595c'] : ['#a3a5a9', '#34353a', '#0b0b0d']).forEach((k, i) => o.addColorStop(i / 2, k)); f.fillStyle = o; cercle(f, x, y, R * 0.34); f.fill(); f.strokeStyle = '#000'; f.lineWidth = R * 0.03; f.stroke();
  }
  function pintaCaixa(f, x, y, w, h, S) {
    ambOmbra(f, S * 0.06, S * 0.02, 'rgba(0,0,0,.85)', () => { f.fillStyle = '#1a0f08'; arrodonit(f, x, y, w, h, S * 0.008); f.fill(); });
    f.save(); arrodonit(f, x, y, w, h, S * 0.008); f.clip();
    if (v === 0) { const t = nouLlenc(h, w); fusta(t.getContext('2d'), h, w); f.save(); f.translate(x + w, y); f.rotate(Math.PI / 2); f.drawImage(t, 0, 0); f.restore(); }
    else { f.fillStyle = v === 1 ? degradat(f, x, y, x + w, y + h, ['#333437', '#1c1d1f', '#131415']) : degradat(f, x, y, x + w, y + h, ['#f5f4f0', '#dddbd5', '#c4c2bb']); f.fillRect(x, y, w, h); granulat(f, x, y, w, h, 0.035); }
    f.fillStyle = degradat(f, x, y, x + w, y + h, ['rgba(255,240,215,.20)', 'rgba(255,240,215,0)', 'rgba(0,0,0,.38)']); f.fillRect(x, y, w, h);
    const b = Math.max(2, S * 0.011); f.fillStyle = 'rgba(255,255,255,.2)'; f.fillRect(x, y, w, b * 0.6); f.fillRect(x, y, b * 0.6, h); f.fillStyle = 'rgba(0,0,0,.35)'; f.fillRect(x, y + h - b, w, b); f.fillRect(x + w - b, y, b, h); f.restore();
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), m = S * 0.05, aj = W >= H, terra = aj ? H - m * 1.3 : H * 0.64, h = terra - m, w = Math.min(aj ? W * 0.31 : (W - 3 * m) / 2, h * 0.6);
      fons = nouLlenc(W, H); const f = fons.getContext('2d');
      f.fillStyle = degradat(f, 0, 0, 0, terra, ['#17181b', '#26272b']); f.fillRect(0, 0, W, H);
      const xs = aj ? [m * 1.2, W - m * 1.2 - w] : [W / 4 - w / 2 + m * 0.25, W * 3 / 4 - w / 2 - m * 0.25];
      for (const x of xs) { const q = f.createRadialGradient(x + w / 2, 0, 0, x + w / 2, 0, h); q.addColorStop(0, 'rgba(255,215,160,.28)'); q.addColorStop(1, 'rgba(255,215,160,0)'); f.fillStyle = q; f.fillRect(0, 0, W, terra); }
      f.fillStyle = degradat(f, 0, terra, 0, H, ['#3c2a1d', '#1d130c']); f.fillRect(0, terra, W, H - terra); f.fillStyle = 'rgba(255,225,190,.25)'; f.fillRect(0, terra, W, Math.max(1, S / 500));
      unitats = [];
      xs.forEach((x, s) => {
        pintaCaixa(f, x, m, w, h, S); const c = x + w / 2, Rg = Math.min(w * 0.43, h * 0.215), Rm = Math.min(w * 0.27, h * 0.125), Ra = Math.min(w * 0.17, h * 0.075);
        const buit = (h - 2 * (Rg + Rm + Ra)) / 4, ya = m + buit + Ra, ym = ya + Ra + buit + Rm, yg = ym + Rm + buit + Rg;
        pintaAgut(f, c, ya, Ra); pintaBase(f, c, ym, Rm); pintaBase(f, c, yg, Rg); unitats.push({ s, x: c, y: yg, R: Rg, k: 0, a: 0 }, { s, x: c, y: ym, R: Rm, k: 1, a: 0 });
      });
      cons = [creaCon(unitats[0].R), creaCon(unitats[1].R)];
      const px = aj ? xs[0] + w + m : m, pw = W - 2 * px, ph = aj ? Math.min(h * 0.72, pw * 1.9) : H - terra - 2 * m, py = aj ? terra - ph - S * 0.02 : terra + m;
      ambOmbra(f, S * 0.04, S * 0.01, 'rgba(0,0,0,.8)', () => { f.fillStyle = degradat(f, 0, py, 0, py + ph, ['#e4e6e8', '#8d9094']); arrodonit(f, px - S * 0.012, py - S * 0.012, pw + S * 0.024, ph + S * 0.03, S * 0.016); f.fill(); }); pantalleta.init(px, py, pw, ph);
    },
    draw(d) {
      ctx.drawImage(fons, 0, 0); const b = [d.bandes(12, 4, 'esq'), d.bandes(12, 4, 'dre')];
      for (const u of unitats) {
        const q = b[u.s], n = u.k ? (q[5] + q[6] + q[7]) / 3 : (q[0] + q[1] + q[2]) / 3, desti = d.sona ? n * n + (u.k ? 0 : d.cop * 0.35) : 0; u.a += (desti - u.a) * Math.min(1, d.dt * 28);
        const x = u.a + Math.sin(d.t * (u.k ? 150 : 95) + u.s) * u.a * 0.12, { con, tapa } = cons[u.k], e = 0.975 + x * 0.045, t = 0.94 + x * 0.17;
        ctx.drawImage(con, u.x - con.width * e / 2, u.y - con.height * e / 2, con.width * e, con.height * e); if (x > 0.02) { ctx.globalAlpha = limita(x * 0.11, 0, 0.16); ctx.fillStyle = '#fff'; cercle(ctx, u.x, u.y, u.R * 0.7 * e); ctx.fill(); ctx.globalAlpha = 1; }
        ctx.drawImage(tapa, u.x - tapa.width * t / 2, u.y - tapa.height * t / 2, tapa.width * t, tapa.height * t);
      }
      pantalleta.draw(ctx, d);
    },
    destroy() { fons = cons = unitats = null; },
  };
}
const MODELS_VALVULES = [
  { nom: 'Xampany', pot: 2, pre: 2, cara: ['#f0e6c9', '#cfbd92', '#e4d6ad', '#a7966c'], tapa: ['#45484b', '#a5a9ad', '#d9dbdd'], ferro: ['#4a4c50', '#1d1e21', '#2c2e31', '#0d0e0f'], text: '#2d2617' },
  { nom: 'Negre', pot: 2, pre: 2, fosc: true, cara: ['#3a3c40', '#1b1c1f', '#2a2c2f', '#101113'], tapa: ['#0c0d0e', '#2b2d30', '#4b4e52'], ferro: ['#8d9195', '#4b4e52', '#6f7377', '#26282a'], text: '#e2d3a6' },
  { nom: 'Coure', pot: 2, pre: 2, cara: ['#f2f3f4', '#b6b9bd', '#dcdee0', '#8f9296'], tapa: ['#5b2c17', '#b96a41', '#f0b083'], ferro: ['#5a2d1a', '#2c130a', '#47210f', '#170904'], text: '#2a2b2d' },
];
function estilValvules(P, v = 0) {
  const MOD = MODELS_VALVULES[v] || MODELS_VALVULES[0], NB = MOD.pot * 2 + MOD.pre;
  let ctx, W, H, fons, vidre, capa, cc, brilla, g, llocs, suau, poms, vus, estat;
  const ampolla = (c, x, y, w, h, petita) => {
    const a = w / 2, q = petita ? 0.3 : 0.5, coll = petita ? 0.94 : 0.78, punta = petita ? 0.2 : 0.06;
    c.beginPath(); c.moveTo(x - a * coll, y); c.bezierCurveTo(x - a * coll, y - w * 0.14, x - a, y - w * 0.16, x - a, y - w * 0.36); c.lineTo(x - a, y - h + w * q);
    c.bezierCurveTo(x - a, y - h + w * 0.12, x - a * 0.42, y - h + w * 0.07, x - a * 0.12, y - h + w * 0.03); c.quadraticCurveTo(x, y - h - w * punta, x + a * 0.12, y - h + w * 0.03); c.bezierCurveTo(x + a * 0.42, y - h + w * 0.07, x + a, y - h + w * 0.12, x + a, y - h + w * q);
    c.lineTo(x + a, y - w * 0.36); c.bezierCurveTo(x + a, y - w * 0.16, x + a * coll, y - w * 0.14, x + a * coll, y); c.closePath();
  };
  function pintaValvula(f, z, { x, y, w, h, p0, p1, petita }) {
    const pa = w * 0.3, fi = Math.max(0.5, w * 0.012), el = (c, yy, r, k = 0.2) => { c.beginPath(); c.ellipse(x, yy, r, r * k, 0, 0, Math.PI * 2); };
    const ys = y + w * (petita ? 0.12 : 0.36); f.fillStyle = 'rgba(0,0,0,.5)'; el(f, ys + w * 0.07, w * 0.76); f.fill();
    f.fillStyle = degradat(f, x - w * 0.64, 0, x + w * 0.64, 0, ['#5c5f62', '#fafbfb', '#8d9194', '#e9ebec', '#6a6d70', '#c9cccf', '#4d5053']); el(f, ys, w * 0.64); f.fill(); f.fillStyle = '#e9e3d2'; el(f, ys - w * 0.025, w * 0.54); f.fill(); f.fillStyle = 'rgba(0,0,0,.55)'; el(f, ys - w * 0.03, w * 0.47); f.fill();
    for (const s of [-1, 1]) { f.fillStyle = '#3c3e40'; f.beginPath(); f.ellipse(x + s * w * 0.585, ys, w * 0.035, w * 0.02, 0, 0, 7); f.fill(); }
    if (!petita) {
      f.fillStyle = degradat(f, x - w * 0.45, 0, x + w * 0.45, 0, ['#0a0606', '#57413a', '#2a1c18', '#140c0b', '#35241f', '#070404']); f.beginPath(); f.moveTo(x - w * 0.44, y - w * 0.03); f.lineTo(x - w * 0.46, y + w * 0.32); f.ellipse(x, y + w * 0.32, w * 0.46, w * 0.09, 0, Math.PI, 0, true); f.lineTo(x + w * 0.44, y - w * 0.03); f.closePath(); f.fill();
      f.strokeStyle = degradat(f, x - w * 0.45, 0, x + w * 0.45, 0, ['#4d4f52', '#f1f2f3', '#85888b', '#d4d6d8', '#3c3e40']); f.lineWidth = w * 0.06; f.beginPath(); f.ellipse(x, y + w * 0.015, w * 0.44, w * 0.07, 0, 0, Math.PI); f.stroke();
      f.fillStyle = 'rgba(240,225,190,.85)'; f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `600 ${w * 0.15}px ${LLETRA}`; f.fillText('EL34', x, y + w * 0.25); f.fillStyle = '#1c1210'; el(f, y - w * 0.02, w * 0.44, 0.14); f.fill();
    } else {
      f.strokeStyle = '#b9bdc0'; f.lineWidth = Math.max(0.7, w * 0.03); f.beginPath(); for (let k = -4; k <= 4; k++) { f.moveTo(x + k * w * 0.085, y - w * 0.06); f.lineTo(x + k * w * 0.085, ys); } f.stroke();
    }
    f.save(); ampolla(f, x, y, w, h, petita); f.clip(); f.fillStyle = degradat(f, x - w / 2, 0, x + w / 2, 0, ['rgba(190,205,215,.2)', 'rgba(120,130,140,.04)', 'rgba(120,130,140,.04)', 'rgba(190,205,215,.16)']); f.fillRect(x - w, y - h * 1.1, 2 * w, h * 1.2);
    f.fillStyle = 'rgba(170,185,195,.22)'; f.beginPath(); f.moveTo(x - w * 0.3, y); f.lineTo(x - w * 0.2, y - w * 0.2); f.lineTo(x + w * 0.2, y - w * 0.2); f.lineTo(x + w * 0.3, y); f.fill();
    f.strokeStyle = '#a0a4a8'; f.lineWidth = Math.max(0.7, w * 0.016); f.beginPath(); for (const k of [-0.33, -0.22, -0.1, 0.1, 0.22, 0.33]) { f.moveTo(x + k * w * 0.6, y); f.lineTo(x + k * w, p1); if (Math.abs(k) > 0.2) { f.moveTo(x + k * w, p1); f.lineTo(x + k * w, p0 - w * 0.12); } } f.stroke();
    const mica = (yy, r) => {
      f.fillStyle = 'rgba(222,226,220,.5)'; el(f, yy, w * r, 0.16); f.fill(); f.strokeStyle = 'rgba(255,255,255,.55)'; f.lineWidth = fi; f.stroke();
      f.beginPath(); for (let k = 0; k < 9; k++) { const t = k / 8 * Math.PI; f.moveTo(x + Math.cos(t) * w * r, yy + Math.sin(t) * w * r * 0.16); f.lineTo(x + Math.cos(t) * w * (r + 0.045), yy + Math.sin(t) * w * (r + 0.045) * 0.16); } f.stroke();
    };
    mica(p1 + w * 0.03, 0.42); const L = p1 - p0, caixa = (a, b, ombra) => { f.fillStyle = degradat(f, a, 0, b, 0, ombra); f.fillRect(a, p0, b - a, L); };
    if (petita) {
      for (const s of [-1, 1]) { const a = s < 0 ? x - w * 0.36 : x + w * 0.09; caixa(a, a + w * 0.27, ['#17191b', '#63676b', '#a0a4a8', '#4b4f53', '#1a1c1e']); f.strokeStyle = 'rgba(0,0,0,.55)'; f.lineWidth = fi; f.beginPath(); for (let k = 1; k < 6; k++) { f.moveTo(a, p0 + L * k / 6); f.lineTo(a + w * 0.27, p0 + L * k / 6); } f.stroke(); }
    } else {
      caixa(x - w * 0.4, x - pa, ['#2b2e31', '#777b7f', '#33363a']); caixa(x + pa, x + w * 0.4, ['#2a2d30', '#6b6f73', '#191b1d']);
      caixa(x - pa, x + pa, [[0, '#16181a'], [0.1, '#5c6064'], [0.2, '#95999d'], [0.3, '#3a3d40'], [0.42, '#26282b'], [0.58, '#26282b'], [0.7, '#4f5357'], [0.82, '#868a8e'], [0.92, '#3b3e41'], [1, '#101113']]); granulat(f, x - w * 0.4, p0, w * 0.8, L, 0.05);
      f.strokeStyle = 'rgba(0,0,0,.5)'; f.lineWidth = fi; f.beginPath(); for (const k of [0.16, 0.5, 0.84]) { f.moveTo(x - w * 0.4, p0 + L * k); f.lineTo(x - pa * 0.34, p0 + L * k); f.moveTo(x + pa * 0.34, p0 + L * k); f.lineTo(x + w * 0.4, p0 + L * k); } f.stroke(); f.strokeStyle = 'rgba(255,255,255,.22)'; f.strokeRect(x - w * 0.4, p0, w * 0.8, L);
      for (const s of [-1, 1]) for (let k = 0; k < 6; k++) { f.fillStyle = 'rgba(0,0,0,.75)'; cercle(f, x + s * pa * 0.66, p0 + L * (0.08 + k * 0.168), w * 0.026); f.fill(); }
    }
    if (!petita) {
      for (const s of [-1, 1]) { f.fillStyle = degradat(f, x + s * w * 0.12, 0, x + s * w * 0.34, 0, ['#2c2f32', '#8a8e92', '#3a3d40']); f.fillRect(x + s * w * 0.23 - w * 0.1, p0 - w * 0.19, w * 0.2, w * 0.13); f.strokeStyle = '#c98a55'; f.lineWidth = Math.max(0.7, w * 0.022); f.beginPath(); f.moveTo(x + s * pa * 0.4, p0 - w * 0.16); f.lineTo(x + s * pa * 0.4, p1 + w * 0.12); f.stroke(); }
      for (const s of [-1, 1]) for (const k of [0.04, 0.33, 0.67, 0.96]) { f.fillStyle = '#c4c8cb'; cercle(f, x + s * w * 0.36, p0 + L * k, w * 0.018); f.fill(); }
      f.strokeStyle = '#8f9397'; f.lineWidth = fi; f.beginPath(); for (const k of [-0.33, -0.22, -0.1, 0.1, 0.22, 0.33]) { f.moveTo(x + k * w, p1 + w * 0.06); f.quadraticCurveTo(x + k * w * 1.1, p1 + w * 0.16, x + k * w * 0.55, y - w * 0.14); } f.stroke();
    }
    const fw = petita ? w * 0.07 : pa * 0.32; f.fillStyle = '#050505'; f.fillRect(x - fw, p0 + w * 0.04, fw * 2, L - w * 0.08); f.strokeStyle = 'rgba(200,205,210,.5)'; f.lineWidth = Math.max(0.5, w * 0.007); f.beginPath(); for (let yy = p0 + w * 0.06; yy < p1 - w * 0.05; yy += Math.max(2.5, w * 0.03)) { f.moveTo(x - fw, yy); f.lineTo(x + fw, yy); } f.stroke();
    mica(p0 - w * 0.03, 0.43); if (!petita) { f.fillStyle = '#6d7175'; f.fillRect(x - w * 0.3, p0 - w * 0.12, w * 0.6, w * 0.05); }
    f.strokeStyle = '#c2c6c9'; f.lineWidth = Math.max(0.8, w * 0.024); f.beginPath(); f.moveTo(x, p0 - w * 0.06); f.lineTo(x, p0 - w * 0.2); f.stroke(); el(f, p0 - w * 0.22, w * 0.15, 0.3); f.stroke(); f.restore();
    z.save(); ampolla(z, x, y, w, h, petita); z.clip(); const yc = y - h, hc = w * (petita ? 0.4 : 0.46);
    z.fillStyle = degradat(z, 0, yc, 0, yc + hc, [[0, 'rgba(70,74,80,.97)'], [0.6, 'rgba(105,110,118,.9)'], [0.82, 'rgba(70,60,50,.5)'], [1, 'rgba(60,45,30,0)']]); z.fillRect(x - w, yc - w * 0.2, 2 * w, hc + w * 0.2);
    z.globalCompositeOperation = 'source-atop'; z.fillStyle = degradat(z, x - w / 2, 0, x + w / 2, 0, [[0, 'rgba(0,0,0,.5)'], [0.2, 'rgba(255,255,255,.6)'], [0.32, 'rgba(255,255,255,0)'], [0.7, 'rgba(0,0,0,.4)'], [0.86, 'rgba(255,255,255,.35)'], [1, 'rgba(0,0,0,.5)']]); z.fillRect(x - w, yc - w * 0.2, 2 * w, hc + w * 0.2); z.globalCompositeOperation = 'source-over';
    z.fillStyle = degradat(z, x - w * 0.44, 0, x - w * 0.27, 0, ['rgba(255,255,255,0)', 'rgba(255,255,255,.42)', 'rgba(255,255,255,.04)']); arrodonit(z, x - w * 0.43, yc + w * 0.4, w * 0.12, h - w * 0.75, w * 0.06); z.fill(); z.fillStyle = 'rgba(255,255,255,.16)'; arrodonit(z, x + w * 0.39, yc + w * 0.46, w * 0.04, h - w * 0.9, w * 0.02); z.fill();
    if (petita) { z.fillStyle = 'rgba(245,240,225,.8)'; z.textAlign = 'center'; z.textBaseline = 'middle'; z.font = `600 ${w * 0.19}px ${LLETRA}`; z.fillText('ECC83', x, y - w * 0.28); }
    else {
      z.strokeStyle = 'rgba(245,240,225,.55)'; z.lineWidth = fi; z.beginPath(); z.ellipse(x, y - w * 0.2, w * 0.47, w * 0.07, 0, 0.35, Math.PI - 0.35); z.stroke();
      z.fillStyle = 'rgba(255,255,255,.3)'; for (const k of [0, 1]) { arrodonit(z, x - w * 0.34 + k * w * 0.11, yc + w * 0.2, w * 0.08, w * 0.2, w * 0.02); z.fill(); }
    }
    z.restore(); z.strokeStyle = degradat(z, x - w / 2, 0, x + w / 2, 0, ['rgba(255,255,255,.6)', 'rgba(255,255,255,.15)', 'rgba(255,255,255,.45)']); z.lineWidth = Math.max(0.8, w * 0.014); ampolla(z, x, y, w, h, petita); z.stroke();
  }
  function transformador(f, x, y, w, h) {
    const l = Math.max(0.7, w * 0.006), X = x - w / 2, Y = y - h; f.fillStyle = 'rgba(0,0,0,.5)'; f.beginPath(); f.ellipse(x, y, w * 0.6, w * 0.07, 0, 0, 7); f.fill();
    f.fillStyle = degradat(f, X, Y, X + w * 0.5, Y + h, MOD.ferro); arrodonit(f, X, Y, w, h, w * 0.09); f.fill(); granulat(f, X + w * 0.05, Y + w * 0.05, w * 0.9, h - w * 0.1, 0.04);
    f.fillStyle = degradat(f, 0, Y, 0, Y + h * 0.1, ['rgba(255,255,255,.4)', 'rgba(255,255,255,0)']); arrodonit(f, X + w * 0.02, Y + l, w * 0.96, h * 0.12, w * 0.08); f.fill(); f.strokeStyle = 'rgba(255,255,255,.16)'; f.lineWidth = l * 1.5; arrodonit(f, X + w * 0.1, Y + h * 0.13, w * 0.8, h * 0.5, w * 0.05); f.stroke();
    const yn = Y + h * 0.72, hn = h * 0.2; f.fillStyle = '#1b1a19'; f.fillRect(X - w * 0.03, yn, w * 1.06, hn); for (let k = 0; k < hn; k += Math.max(2, h * 0.016)) { f.fillStyle = `rgba(215,205,190,${0.16 + atzar(k * 3 + x) * 0.22})`; f.fillRect(X - w * 0.03, yn + k, w * 1.06, l); }
    for (const s of [-1, 1]) { cargol(f, x + s * w * 0.43, yn + hn / 2, w * 0.04, s); cargol(f, x + s * w * 0.4, Y + h * 0.075, w * 0.025, s * 2); }
    f.fillStyle = degradat(f, 0, Y + h * 0.28, 0, Y + h * 0.48, ['#e9d9a6', '#a88f50']); arrodonit(f, x - w * 0.24, Y + h * 0.28, w * 0.48, h * 0.2, w * 0.015); f.fill(); f.fillStyle = '#2b2312'; f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `600 ${h * 0.065}px ${LLETRA}`; f.fillText(TXT('SORTIDA'), x, Y + h * 0.345); f.font = `${h * 0.055}px ${LLETRA}`; f.fillText('8 Ω · 35 W', x, Y + h * 0.42);
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; estat = [0, 0, 0]; suau = new Float32Array(NB); llocs = [];
      const bw = W * 0.95, bh = Math.min(H * 0.95, bw * 0.86), x0 = (W - bw) / 2, yb = H * 0.975 - (H - bh) * 0.42, S = Math.min(bw, bh), l = Math.max(1, S / 500), ampla = bw / bh > 1.75;
      const peu = bh * 0.025, hf = bh * 0.29, hd = bh * 0.15, yf = yb - peu - hf, yt = yf - hd, sot = bw * 0.03, galta = bw * 0.018;
      fons = nouLlenc(W, H); vidre = nouLlenc(W, H); capa = nouLlenc(W, H); cc = capa.getContext('2d'); brilla = creaResplendor(W, H); const f = fons.getContext('2d'), z = vidre.getContext('2d');
      const q = f.createRadialGradient(W / 2, yt - bh * 0.15, 0, W / 2, yt, W * 0.62); q.addColorStop(0, '#3a2a20'); q.addColorStop(0.55, '#1b1411'); q.addColorStop(1, '#0a0807'); f.fillStyle = q; f.fillRect(0, 0, W, H); granulat(f, 0, 0, W, H, 0.03);
      const ym = yb - bh * 0.05; f.save(); f.beginPath(); f.rect(0, ym, W, H - ym); f.clip(); f.translate(0, ym); fusta(f, W, Math.max(H - ym, 40)); f.fillStyle = degradat(f, 0, 0, 0, H - ym, ['rgba(0,0,0,.65)', 'rgba(0,0,0,.25)']); f.fillRect(0, 0, W, H - ym); f.restore();
      for (const X of [0.08, 0.92]) { f.fillStyle = '#0c0c0d'; arrodonit(f, x0 + bw * X - bw * 0.03, yb - peu * 1.2, bw * 0.06, peu * 1.2, peu * 0.4); f.fill(); }
      const tapa = () => { f.beginPath(); f.moveTo(x0 + sot, yt); f.lineTo(x0 + bw - sot, yt); f.lineTo(x0 + bw, yf); f.lineTo(x0, yf); f.closePath(); };
      ambOmbra(f, bh * 0.06, bh * 0.02, 'rgba(0,0,0,.9)', () => { f.fillStyle = '#111'; f.fillRect(x0, yf, bw, hf); }); f.fillStyle = degradat(f, 0, yt, 0, yf, MOD.tapa); tapa(); f.fill(); f.save(); tapa(); f.clip(); raspalla(f, x0, yt, bw, hd, 0.07); f.fillStyle = degradat(f, x0, 0, x0 + bw, 0, ['rgba(0,0,0,.4)', 'rgba(255,255,255,.1)', 'rgba(0,0,0,.12)', 'rgba(255,255,255,.22)', 'rgba(0,0,0,.12)', 'rgba(255,255,255,.1)', 'rgba(0,0,0,.4)']); f.fillRect(x0, yt, bw, hd); f.restore();
      f.fillStyle = 'rgba(255,255,255,.5)'; f.fillRect(x0, yf - l, bw, l);
      const ht = Math.min(bh * 0.4, bw * 0.2), wt = ht * (ampla ? 0.98 : 1.1); for (const X of ampla ? [0.105, 0.895] : [0.2, 0.8]) transformador(f, x0 + bw * X, yt + hd * (ampla ? 0.6 : 0.2), wt, ht);
      const a0 = ampla ? 0.105 * bw + wt * 0.62 : bw * 0.035, util = bw - 2 * a0, pas = util / (MOD.pot * 2 + MOD.pre * 0.68), alt = yt - (H - H * 0.99), w = Math.min(pas * 0.6, (alt + hd * 0.3) / 4.1);
      if (ampla) for (let k = 0; k < 2; k++) { const X = W / 2 + (k ? 1 : -1) * w * 0.66, r = w * 0.5, y1 = yt + hd * 0.25, hc = w * 1.7; f.fillStyle = degradat(f, X - r, 0, X + r, 0, ['#4b4e51', '#f1f2f3', '#9ea1a4', '#d6d8da', '#3f4143']); f.fillRect(X - r, y1 - hc, 2 * r, hc); f.beginPath(); f.ellipse(X, y1, r, r * 0.18, 0, 0, 7); f.fill(); f.fillStyle = '#c9cccf'; f.beginPath(); f.ellipse(X, y1 - hc, r, r * 0.18, 0, 0, 7); f.fill(); f.fillStyle = '#1f3550'; f.fillRect(X - r, y1 - hc * 0.78, 2 * r, hc * 0.6); f.fillStyle = degradat(f, X - r, 0, X + r, 0, ['rgba(0,0,0,.5)', 'rgba(255,255,255,.3)', 'rgba(0,0,0,.1)', 'rgba(0,0,0,.5)']); f.fillRect(X - r, y1 - hc * 0.78, 2 * r, hc * 0.6); }
      let X = x0 + a0; for (let i = 0; i < NB; i++) {
        const petita = i >= MOD.pot && i < MOD.pot + MOD.pre, p = pas * (petita ? 0.68 : 1), ww = petita ? w * 0.74 : w, h = ww * (petita ? 1.85 : 3.2), y = yt + hd * (petita ? 0.74 : 0.46) - ww * (petita ? 0.12 : 0.36);
        llocs.push({ x: X + p / 2, y, w: ww, h, petita, p0: y - h + ww * (petita ? 0.56 : 0.86), p1: y - ww * (petita ? 0.36 : 0.4), terra: yt + hd * (petita ? 0.74 : 0.46) }); X += p;
      }
      for (const k of llocs.filter(k => !k.petita).concat(llocs.filter(k => k.petita))) pintaValvula(f, z, k);
      f.save(); arrodonit(f, x0, yf, bw, hf, S * 0.008); f.clip(); f.fillStyle = degradat(f, x0, yf, x0 + bw * 0.15, yf + hf, MOD.cara); f.fillRect(x0, yf, bw, hf); raspalla(f, x0, yf, bw, hf, MOD.fosc ? 0.06 : 0.1);
      f.fillStyle = degradat(f, x0, 0, x0 + bw, 0, ['rgba(255,255,255,0)', `rgba(255,255,255,${MOD.fosc ? 0.07 : 0.35})`, 'rgba(255,255,255,0)', `rgba(255,255,255,${MOD.fosc ? 0.04 : 0.2})`, 'rgba(0,0,0,.1)']); f.fillRect(x0, yf, bw, hf); f.fillStyle = `rgba(255,255,255,${MOD.fosc ? 0.35 : 0.9})`; f.fillRect(x0, yf, bw, l); f.fillStyle = 'rgba(0,0,0,.5)'; f.fillRect(x0, yf + hf - l, bw, l); f.restore();
      for (const s of [0, 1]) { const X = s ? x0 + bw - galta : x0; f.save(); f.beginPath(); f.rect(X, yf, galta, hf); f.clip(); f.translate(X, yf); fusta(f, galta, hf); f.fillStyle = degradat(f, 0, 0, galta, 0, ['rgba(255,220,180,.2)', 'rgba(0,0,0,.35)']); f.fillRect(0, 0, galta, hf); f.restore(); }
      for (const X of [x0 + galta + hf * 0.08, x0 + bw - galta - hf * 0.08]) for (const Y of ampla ? [yf + hf * 0.1, yf + hf * 0.9] : [yf + hf * 0.1]) cargol(f, X, Y, hf * 0.03, atzar(X + Y) * 3);
      const hv = Math.min(hf * 0.6, bw * 0.17 / 1.75), wv = hv * 1.75, yv = yf + hf * 0.09 + (hf * 0.6 - hv) / 2; vus = [0, 1].map(i => creaVu(P, W / 2 + (i ? wv * 0.06 : -wv * 1.06), yv, wv, hv, i ? TXT('Dret') : TXT('Esq.'))); vus.forEach(k => k.pinta(f));
      const pl = { x: W / 2 - wv * 1.06, y: yf + hf * 0.77, w: wv * 2.12, h: hf * 0.15 }; f.fillStyle = degradat(f, 0, pl.y, 0, pl.y + pl.h, MOD.fosc ? ['#000', '#5b5d60'] : ['#77797c', '#fff']); arrodonit(f, pl.x - l, pl.y - l, pl.w + 2 * l, pl.h + 2 * l, pl.h * 0.16); f.fill(); f.fillStyle = '#0b0a09'; arrodonit(f, pl.x, pl.y, pl.w, pl.h, pl.h * 0.14); f.fill();
      const R = Math.min(hf * 0.25, bw * 0.05), r = R * 0.68, yp = yf + hf * 0.45; poms = [[0.145, r, TXT('Greus')], [0.245, r, TXT('Aguts')], [0.83, R, TXT('Volum')]].map(([k, rr, nom]) => ({ x: x0 + bw * k, y: yp, r: rr, nom }));
      f.fillStyle = f.strokeStyle = MOD.text; f.textAlign = 'center'; f.textBaseline = 'middle'; f.lineWidth = Math.max(0.8, S / 600);
      for (const p of poms) { const gran = p.r === R; f.strokeStyle = MOD.text; for (let i = 0; i <= 20; i++) { const t = -2.35 + i * 0.235, k = p.r * (i % 2 ? 1.2 : 1.27); f.beginPath(); f.moveTo(p.x + Math.sin(t) * p.r * 1.12, p.y - Math.cos(t) * p.r * 1.12); f.lineTo(p.x + Math.sin(t) * k, p.y - Math.cos(t) * k); f.stroke(); if (gran && i % 2 === 0) { f.fillStyle = MOD.text; f.font = `${hf * 0.06}px ${LLETRA}`; f.fillText(i / 2, p.x + Math.sin(t) * p.r * 1.44, p.y - Math.cos(t) * p.r * 1.44); } } pintaPom(f, p.x, p.y, p.r, MOD.fosc); f.fillStyle = MOD.text; f.font = `600 ${hf * 0.09}px ${LLETRA}`; f.fillText(p.nom, p.x, yf + hf * 0.86); }
      const lp = { x: x0 + bw * 0.06, y: yp, r: Math.min(hf * 0.06, bw * 0.012) }; f.fillStyle = degradat(f, lp.x, lp.y - lp.r * 1.5, lp.x, lp.y + lp.r * 1.5, ['#fff', '#5d6063']); cercle(f, lp.x, lp.y, lp.r * 1.5); f.fill(); f.fillStyle = '#2a0d05'; cercle(f, lp.x, lp.y, lp.r); f.fill(); f.fillStyle = MOD.text; f.font = `600 ${hf * 0.09}px ${LLETRA}`; f.fillText(TXT('Engegat'), lp.x + bw * 0.006, yf + hf * 0.86);
      const ja = { x: x0 + bw * 0.935, y: yp, r: Math.min(hf * 0.085, bw * 0.017) }; f.fillStyle = degradat(f, ja.x - ja.r, ja.y - ja.r, ja.x + ja.r, ja.y + ja.r, ['#fff', '#6b6e71', '#d9dbdd']); cercle(f, ja.x, ja.y, ja.r); f.fill(); f.fillStyle = '#08080a'; cercle(f, ja.x, ja.y, ja.r * 0.55); f.fill(); f.fillStyle = MOD.text; f.fillText(TXT('Cascos'), ja.x - bw * 0.004, yf + hf * 0.86);
      g = { S, pl, lp, yt, yf, hd, x0, bw, bh };
    },
    draw(d) {
      cc.clearRect(0, 0, W, H); ctx.drawImage(fons, 0, 0); const b = d.bandes(NB, 1.8); let total = 0;
      llocs.forEach((k, i) => { suau[i] += (b[i] - suau[i]) * Math.min(1, d.dt * 13); total += suau[i] / NB; });
      ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = ctx.createRadialGradient(W / 2, g.yt - g.bh * 0.1, 0, W / 2, g.yt - g.bh * 0.1, g.bw * 0.5); a.addColorStop(0, P.c(50, 1, 0.05 + total * 0.16)); a.addColorStop(1, P.c(40, 1, 0)); ctx.fillStyle = a; ctx.fillRect(0, 0, W, g.yf); ctx.restore();
      llocs.forEach(({ x, w, p0, p1, y, h, petita, terra }, i) => {
        const s = suau[i], pa = petita ? w * 0.2 : w * 0.3, L = p1 - p0, puja = L * (0.1 + s * 0.88), viu = 0.5 + s * 0.5, tremola = 1 + Math.sin(d.t * 31 + i * 4) * 0.02;
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        ctx.save(); ctx.translate(x, terra + w * 0.1); ctx.scale(1, 0.34); const m = ctx.createRadialGradient(0, 0, w * 0.1, 0, 0, w * 1.05); m.addColorStop(0, P.c(56, 1, 0.16 + s * 0.45)); m.addColorStop(1, P.c(45, 1, 0)); ctx.fillStyle = m; ctx.fillRect(-w * 1.1, -w * 1.1, w * 2.2, w * 2.2); ctx.restore();
        const q = ctx.createRadialGradient(x, p1 - puja / 2, 0, x, p1 - puja / 2, w * (0.5 + s * 0.6)); q.addColorStop(0, P.c(55, 1, (0.22 + s * 0.5) * tremola)); q.addColorStop(1, P.c(45, 1, 0)); ampolla(ctx, x, y, w, h, petita); ctx.clip(); ctx.fillStyle = q; ctx.fillRect(x - w, y - h, 2 * w, h);
        if (P.serie && !petita && s > 0.35) { const k = (s - 0.35) * 0.6; ctx.fillStyle = degradat(ctx, x - w / 2, 0, x + w / 2, 0, ['rgba(70,90,255,0)', `rgba(70,90,255,${k})`, 'rgba(70,90,255,0)', 'rgba(70,90,255,0)', `rgba(70,90,255,${k})`, 'rgba(70,90,255,0)']); ctx.fillRect(x - w / 2, p0, w, L); }
        ctx.restore();
        cc.fillStyle = P.c(32, 1, 0.55); cc.fillRect(x - pa * 0.13, p0 + w * 0.05, pa * 0.26, L - w * 0.1);
        cc.fillStyle = degradat(cc, 0, p1, 0, p1 - puja, [P.c(60 + s * 16, 1, viu), P.c(54 + s * 12, 1, viu), P.c(48, 1, viu * 0.6)]); arrodonit(cc, x - pa * 0.26, p1 - w * 0.04 - puja * 0.96, pa * 0.52, puja * 0.96, pa * 0.12); cc.fill(); cc.fillStyle = P.c(84, 1, 0.35 + s * 0.6); arrodonit(cc, x - pa * 0.08, p1 - w * 0.05 - puja * 0.9, pa * 0.16, puja * 0.9, pa * 0.07); cc.fill();
        cc.strokeStyle = P.c(62 + s * 18, 1, 0.75 + s * 0.25); cc.lineWidth = Math.max(0.8, w * 0.02); cc.beginPath(); for (const k of petita ? [-0.22, 0.22] : [-0.1, 0, 0.1]) { cc.moveTo(x + (k - 0.035) * w, p0 - w * 0.02); cc.quadraticCurveTo(x + k * w, p0 - w * 0.13, x + (k + 0.035) * w, p0 - w * 0.02); cc.moveTo(x + (k - 0.035) * w, p1 + w * 0.02); cc.quadraticCurveTo(x + k * w, p1 + w * 0.12, x + (k + 0.035) * w, p1 + w * 0.02); } cc.stroke();
      });
      cc.fillStyle = P.c(58, 1, d.sona ? 1 : 0.35); cercle(cc, g.lp.x, g.lp.y, g.lp.r * 0.85); cc.fill();
      ctx.drawImage(capa, 0, 0); brilla(ctx, capa, 0.45 + d.cop * 0.2); ctx.drawImage(vidre, 0, 0);
      vus[0].mou(ctx, d, d.nivell.esq); vus[1].mou(ctx, d, d.nivell.dre); const p = g.pl; escriuPeu(ctx, d, p.x + p.h * 0.4, p.y + p.h * 0.2, p.w - p.h * 0.8, p.h * 0.64, P.c(74));
      const k = d.comandaments; [k.greus, k.aguts, volumActual() * 2 - 1].forEach((n, i) => { estat[i] += (n - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, poms[i].x, poms[i].y, poms[i].r, estat[i] * 2.35, MOD.fosc ? '#f3f4f4' : '#17181a'); });
    },
    zones: () => poms.map((p, i) => ({ id: ['greus', 'aguts', 'volum'][i], tipus: 'pom', x: p.x - p.r * 1.3, y: p.y - p.r * 1.3, w: p.r * 2.6, h: p.r * 2.6 })),
    destroy() { fons = vidre = capa = brilla = suau = null; },
  };
}
function estilRack(P, v = 0) {
  const CLAR = v === 1, NB = 31, FILES = 26, SEG = 44;
  const CABLES = v === 3, MODULS = [['#3b6f78', '#25505a', '#316570', '#193c45'], ['#4a4d52', '#2f3237', '#3d4045', '#212428'], ['#a5552f', '#7d3c1f', '#944a28', '#5f2c15'], ['#6d7350', '#4d5338', '#5f6546', '#3a3f29']];
  const FILS = P.serie ? ['#e2483a', '#f0b429', '#3fae6a', '#3d86d6', '#e9e4d6', '#d46fb0', '#f07f2e'] : [P.c(38), P.c(52), P.c(64), P.c(76), P.c(88)];
  let fils = [], jacks = [];
  const CARA = CABLES ? MODULS[1] : [['#36393c', '#232528', '#2b2e31', '#191b1d'], ['#eceeef', '#c2c5c8', '#dcdee0', '#a6aaad'], ['#2f4560', '#1f2f44', '#293d57', '#152233']][v];
  const TEXT = CLAR ? '#2a2d30' : CABLES ? '#f3eee0' : '#c8cdd1', TONS = P.serie ? ['#46f07a', '#ffc933', '#ff4630'] : [P.c(56), P.c(70), P.c(86)];
  const to = k => k > 0.84 ? 2 : k > 0.64 ? 1 : 0;
  let ctx, W, H, S, fons, capa, cc, brilla, pics, u, poms, estat;
  function cara(f, x, y, w, h, nom, dada, CARA_U = CARA) {
    const l = Math.max(1, S / 500), o = g.orella;
    ambOmbra(f, S * 0.014, S * 0.005, 'rgba(0,0,0,.8)', () => { f.fillStyle = CARA[1]; arrodonit(f, x, y, w, h, S * 0.005); f.fill(); });
    f.save(); arrodonit(f, x, y, w, h, S * 0.005); f.clip(); f.fillStyle = degradat(f, x, y, x + w * 0.12, y + h, CARA_U); f.fillRect(x, y, w, h); raspalla(f, x, y, w, h, CLAR ? 0.1 : 0.06);
    f.fillStyle = degradat(f, x, 0, x + w, 0, ['rgba(255,255,255,0)', `rgba(255,255,255,${CLAR ? 0.35 : 0.07})`, 'rgba(255,255,255,0)', `rgba(255,255,255,${CLAR ? 0.2 : 0.04})`, 'rgba(0,0,0,.12)']); f.fillRect(x, y, w, h);
    f.fillStyle = `rgba(255,255,255,${CLAR ? 0.85 : 0.28})`; f.fillRect(x, y, w, l); f.fillStyle = 'rgba(0,0,0,.55)'; f.fillRect(x, y + h - l, w, l); f.restore();
    for (const X of [x + o / 2, x + w - o / 2]) for (const Y of h > S * 0.13 ? [y + S * 0.036, y + h - S * 0.036] : [y + h / 2]) {
      f.fillStyle = 'rgba(0,0,0,.75)'; arrodonit(f, X - S * 0.024, Y - S * 0.0145, S * 0.048, S * 0.029, S * 0.0145); f.fill(); f.strokeStyle = `rgba(255,255,255,${CLAR ? 0.8 : 0.2})`; f.lineWidth = l * 0.8; f.beginPath(); f.arc(X + S * 0.0095, Y, S * 0.0145, -0.2, 1.6); f.lineTo(X - S * 0.0095, Y + S * 0.0145); f.stroke(); cargol(f, X, Y, S * 0.0165, atzar(X + Y) * 3);
    }
    f.fillStyle = TEXT; f.textBaseline = 'middle'; f.font = `600 ${S * 0.024}px ${LLETRA}`; f.textAlign = 'left'; if (nom) f.fillText(nom, x + o, y + S * 0.021); f.textAlign = 'right'; f.globalAlpha = 0.7; if (dada) f.fillText(dada, x + w - o, y + S * 0.021); f.globalAlpha = 1;
  }
  function finestra(f, x, y, w, h) {
    const b = S * 0.005; f.fillStyle = degradat(f, 0, y - b, 0, y + h + b, CLAR ? ['#6d7174', '#ffffff'] : ['#000', '#65696c']); arrodonit(f, x - b, y - b, w + 2 * b, h + 2 * b, S * 0.009); f.fill();
    f.fillStyle = degradat(f, 0, y, 0, y + h, ['#030404', '#0c0e0f']); arrodonit(f, x, y, w, h, S * 0.006); f.fill();
  }
  let g;
  function connexions(f, x, y, w, h, o) {
    cara(f, x, y, w, h, TXT('CONNEXIONS'), TXT('ENTRADES I SORTIDES'), MODULS[3]); const n = W >= H ? 16 : 10, pas = (w - 2 * o) / n, r = Math.min(pas * 0.24, h * 0.085); jacks = [];
    for (let s = 0; s < 2; s++) for (let i = 0; i < n; i++) {
      const X = x + o + (i + 0.5) * pas, Y = y + h * (s ? 0.66 : 0.34); jacks.push([X, Y]);
      f.fillStyle = degradat(f, X - r, Y - r, X + r, Y + r, ['#f4f4f2', '#8d9092', '#cfd1d2']); cercle(f, X, Y, r); f.fill(); f.fillStyle = '#17181a'; cercle(f, X, Y, r * 0.68); f.fill(); f.fillStyle = '#000'; cercle(f, X, Y, r * 0.4); f.fill();
      f.fillStyle = TEXT; f.textAlign = 'center'; f.font = `${S * 0.02}px ${LLETRA}`; if (!(i % 2)) f.fillText(i + 1 + s * n, X, Y + r + S * 0.015);
    }
    const N = W >= H ? 9 : 6; fils = Array.from({ length: N }, (_, k) => { const i = Math.floor((k + 0.5) * n / N), sal = (k % 2 ? -1 : 1) * (2 + Math.floor(atzar(k * 7 + 3) * 3)), j = i + sal < 0 || i + sal >= n ? i - sal : i + sal; return { i, j: n + j, color: FILS[k % FILS.length], cau: h * (0.12 + atzar(k + 11) * 0.2), r, x: 0, vel: 0 }; });
    for (let k = 1; k < N; k++) while (fils.slice(0, k).some(q => q.j === fils[k].j)) fils[k].j = n + (fils[k].j - n + 1) % n;
  }
  function pintaFils(d) {
    const b = d.bandes(fils.length, 1.2), dt = Math.min(d.dt, 0.04); ctx.lineCap = 'round';
    fils.forEach((q, k) => {
      q.vel += ((b[k] - (q.abans || 0)) * 9 * (k % 2 ? 1 : -1) - q.x * 26 - q.vel * 1.8) * dt; q.abans = b[k]; q.x = limita(q.x + q.vel * dt, -1, 1);
      const [ax, ay] = jacks[q.i], [bx, by] = jacks[q.j], mx = (ax + bx) / 2 + q.x * S * 0.09, my = Math.min(H * 1.04, Math.max(ay, by) + q.cau), g = Math.max(2, q.r * 0.5);
      const cami = (dx, dy) => { ctx.beginPath(); ctx.moveTo(ax + dx, ay + dy); ctx.bezierCurveTo(ax + (mx - ax) * 0.15 + dx, my + dy, mx + (bx - mx) * 0.5 + dx, my + dy, bx + dx, by + dy); ctx.stroke(); };
      ctx.strokeStyle = 'rgba(0,0,0,.38)'; ctx.lineWidth = g * 1.2; cami(g * 0.7, g * 1.1); ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = g * 1.25; cami(0, 0); ctx.strokeStyle = q.color; ctx.lineWidth = g; cami(0, 0); ctx.strokeStyle = 'rgba(255,255,255,.38)'; ctx.lineWidth = g * 0.22; cami(-g * 0.2, -g * 0.2);
      for (const [X, Y] of [[ax, ay], [bx, by]]) { ctx.fillStyle = '#1b1c1e'; cercle(ctx, X, Y, q.r * 0.78); ctx.fill(); ctx.fillStyle = q.color; cercle(ctx, X, Y, q.r * 0.56); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.2 + b[k] * 0.7})`; cercle(ctx, X - q.r * 0.12, Y - q.r * 0.12, q.r * 0.2); ctx.fill(); }
    }); ctx.lineCap = 'butt';
  }
  const led = (c, i, k) => c.rect(u.esp.x + i * u.esp.pas, u.esp.baix - (k + 1) * u.esp.fila, u.esp.pas * 0.74, u.esp.fila * 0.62);
  const tram = (c, s, k) => c.rect(u.niv.x + k * u.niv.pas, u.niv.y[s], u.niv.pas * 0.7, u.niv.h);
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; S = Math.min(W, H); estat = [0, 0, 0];
      const o = S * 0.066, x = S * 0.003, w = W - 2 * x, buit = S * 0.008, m = S * 0.014; g = { orella: o };
      const alts = CABLES ? (W >= H ? [0.15, 0.35, 0.22, 0.28] : [0.12, 0.4, 0.22, 0.26]) : W >= H ? [0.18, 0.5, 0.24, 0.08] : [0.13, 0.53, 0.25, 0.09], util = H - 2 * m - 3 * buit;
      fons = nouLlenc(W, H); const f = fons.getContext('2d'); f.fillStyle = '#070808'; f.fillRect(0, 0, W, H);
      let y = m; const ys = alts.map(a => { const q = { y, h: util * a }; y += q.h + buit; return q; }), cap = S * 0.042;
      const [a, b, c, d] = ys; cara(f, x, a.y, w, a.h, TXT('REPRODUCTOR'), TXT('ESTÈREO'), CABLES ? MODULS[0] : CARA);
      u = { txt: { x: x + o, y: a.y + cap, w: w - 2 * o, h: a.h - cap - S * 0.016 } }; finestra(f, u.txt.x, u.txt.y, u.txt.w, u.txt.h);
      cara(f, x, b.y, w, b.h, TXT('ANALITZADOR'), TXT('31 BANDES')); const ex = x + o, ey = b.y + cap, ew = w - 2 * o, eh = b.h - cap - S * 0.016, esc = S * 0.05; finestra(f, ex, ey, ew, eh);
      u.esp = { x: ex + esc, baix: ey + eh - S * 0.036, pas: (ew - esc - S * 0.018) / NB }; u.esp.fila = (u.esp.baix - ey - S * 0.016) / FILES;
      f.textAlign = 'right'; f.font = `${S * 0.019}px ${LLETRA}`; f.fillStyle = '#8b9296'; f.strokeStyle = 'rgba(200,215,220,.10)'; f.lineWidth = Math.max(1, S / 700);
      [['+6', 1], ['0', 0.84], ['-10', 0.64], ['-20', 0.43], ['-30', 0.22], ['-40', 0.02]].forEach(([t, k]) => { const Y = u.esp.baix - k * FILES * u.esp.fila; f.fillText(t, u.esp.x - S * 0.009, Y); f.beginPath(); f.moveTo(u.esp.x, Y); f.lineTo(u.esp.x + NB * u.esp.pas, Y); f.stroke(); });
      f.textAlign = 'center'; for (let i = 0, s = W >= H * 1.2 ? 2 : 5; i < NB; i += s) f.fillText(etiquetaFreq(freqDeBanda(i, NB)), u.esp.x + (i + 0.37) * u.esp.pas, u.esp.baix + S * 0.018);
      for (let k = 0; k < FILES; k++) { f.fillStyle = TONS[to(k / FILES)]; f.globalAlpha = 0.1; f.beginPath(); for (let i = 0; i < NB; i++) led(f, i, k); f.fill(); } f.globalAlpha = 1;
      cara(f, x, c.y, w, c.h, TXT('NIVELLS'), TXT('TO I VOLUM'), CABLES ? MODULS[2] : CARA); const pw = w - 2 * o, nw = pw * (W >= H ? 0.62 : 0.5), ny = c.y + cap, nh = c.h - cap - S * 0.016; finestra(f, x + o, ny, nw, nh);
      u.niv = { x: x + o + S * 0.036, pas: (nw - S * 0.05) / SEG, h: nh * 0.24, y: [ny + nh * 0.14, ny + nh * 0.62] };
      f.font = `600 ${S * 0.02}px ${LLETRA}`; f.fillStyle = '#b5bbbf'; ['E', 'D'].forEach((t, s) => f.fillText(t, x + o + S * 0.018, u.niv.y[s] + u.niv.h / 2)); f.font = `${S * 0.017}px ${LLETRA}`; f.fillStyle = '#8b9296';
      for (const [t, k] of W >= H ? [['-40', 0.02], ['-20', 0.36], ['-10', 0.6], ['-5', 0.74], ['0', 0.86], ['+6', 0.985]] : [['-40', 0.03], ['-10', 0.6], ['+6', 0.96]]) f.fillText(t, u.niv.x + k * SEG * u.niv.pas, ny + nh * 0.5);
      for (let k = 0; k < SEG; k++) { f.fillStyle = TONS[to(k / SEG)]; f.globalAlpha = 0.1; f.beginPath(); tram(f, 0, k); tram(f, 1, k); f.fill(); } f.globalAlpha = 1;
      const zx = x + o + nw, zw = pw - nw, r = Math.min(zw / 3 * 0.3, (c.h - cap) * 0.3), py = c.y + cap * 0.7 + (c.h - cap) * 0.42;
      poms = [TXT('Greus'), TXT('Aguts'), TXT('Volum')].map((nom, i) => ({ nom, x: zx + zw * (i + 0.6) / 3.1, y: py, r }));
      for (const p of poms) {
        f.strokeStyle = TEXT; f.lineWidth = Math.max(1, S / 700); for (let i = 0; i <= 10; i++) { const t = -2.35 + i * 0.47, k = p.r * (i % 5 ? 1.24 : 1.32); f.beginPath(); f.moveTo(p.x + Math.sin(t) * p.r * 1.14, p.y - Math.cos(t) * p.r * 1.14); f.lineTo(p.x + Math.sin(t) * k, p.y - Math.cos(t) * k); f.stroke(); }
        pintaPom(f, p.x, p.y, p.r, !CLAR); f.fillStyle = TEXT; f.textAlign = 'center'; f.font = `600 ${S * 0.019}px ${LLETRA}`; f.fillText(p.nom, p.x, Math.min(p.y + p.r * 1.2 + S * 0.02, c.y + c.h - S * 0.012));
      }
      if (CABLES) connexions(f, x, d.y, w, d.h, o); else {
      cara(f, x, d.y, w, d.h); const vx = x + o * 1.2, vw = w - 2.4 * o, n = Math.floor(vw / (S * 0.03));
      for (let i = 0; i < n; i++) { const X = vx + i * vw / n; f.fillStyle = '#050606'; arrodonit(f, X, d.y + d.h * 0.24, vw / n * 0.62, d.h * 0.52, S * 0.004); f.fill(); f.fillStyle = `rgba(255,255,255,${CLAR ? 0.7 : 0.16})`; f.fillRect(X + 1, d.y + d.h * 0.76, vw / n * 0.62 - 2, Math.max(1, S / 600)); }
      }
      capa = nouLlenc(W, H); cc = capa.getContext('2d'); brilla = creaResplendor(W, H); pics = creaPics(NB, 0.7, 1.1);
    },
    draw(d) {
      cc.clearRect(0, 0, W, H); const b = d.bandes(NB, 1.6), q = pics(b, d.t, d.dt), niv = [d.nivell.esq, d.nivell.dre];
      for (let t = 0; t < 3; t++) {
        cc.fillStyle = TONS[t]; cc.beginPath();
        for (let k = 0; k < FILES; k++) if (to(k / FILES) === t) for (let i = 0; i < NB; i++) if (k < Math.round(b[i] * FILES) || k === limita(Math.round(q[i].v * FILES), 1, FILES) - 1) led(cc, i, k);
        for (let k = 0; k < SEG; k++) if (to(k / SEG) === t) niv.forEach((n, s) => { if (k < n * SEG) tram(cc, s, k); });
        cc.fill();
      }
      const x = u.txt, p = Math.min(x.h * 0.5 / 7, x.w / 260), ON = TONS[0], temps = minutsSegons(d.temps), ht = x.h * 0.54, wt = ampleSegments(temps, ht), y = x.y + (x.h - p * 7) / 2;
      escriuPunts(cc, textCorrent(d.titol, (x.w - wt - S * 0.07) / (p * 6), d.t), x.x + S * 0.02, y, p, ON); cc.fillStyle = ON; segmentsDe(cc, temps, x.x + x.w - wt - S * 0.02, x.y + (x.h - ht) / 2, ht);
      ctx.drawImage(fons, 0, 0); ctx.drawImage(capa, 0, 0); if (!P.paper) brilla(ctx, capa, 0.4);
      const k = d.comandaments; [k.greus, k.aguts, volumActual() * 2 - 1].forEach((n, i) => { estat[i] += (n - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, poms[i].x, poms[i].y, poms[i].r, estat[i] * 2.35, CLAR ? '#17181a' : '#f3f4f4'); });
      if (CABLES) pintaFils(d);
    },
    zones: () => poms.map((p, i) => ({ id: ['greus', 'aguts', 'volum'][i], tipus: 'pom', x: p.x - p.r * 1.3, y: p.y - p.r * 1.3, w: p.r * 2.6, h: p.r * 2.6 })),
    destroy() { fons = capa = brilla = null; },
  };
}
const LLETRA_LLIBRE = 'Georgia, "Noto Serif", "Times New Roman", serif';
function estilPaper(P, v = 0) {
  const TALL = v === 1, NB = 30, propi = !P.serie && !P.paper;
  const FULL = P.paper ? PAPER : ['#e5e2d7', '#f0e6d2', '#1b1c1b'][v], TINT = P.paper ? TINTA : v === 2 ? (propi ? P.c(80) : '#d8d5c9') : propi ? P.c(20) : '#24241f';
  const CAPES = P.paper ? ['#2b2b29', '#6f6e69', '#aaa89f', '#cbc8be'] : propi ? [P.c(22), P.c(40), P.c(58), P.c(76)] : ['#24485a', '#d9583f', '#e9a63a', '#f3dcae'];
  const rgb = k => { const c = nouLlenc(1, 1).getContext('2d'); c.fillStyle = k; c.fillRect(0, 0, 1, 1); return c.getImageData(0, 0, 1, 1).data; };
  let ctx, W, H, S, fons, g, pics, gravat, gravatDe, quiet, q2;
  function fesGravat(im) {
    const n = TALL ? 220 : Math.max(90, Math.round(g.c / 2.2)), l = nouLlenc(n, n), c = l.getContext('2d', { willReadFrequently: true });
    if (im && im.width) { const e = n / Math.min(im.width, im.height); c.drawImage(im, (n - im.width * e) / 2, (n - im.height * e) / 2, im.width * e, im.height * e); }
    else { c.fillStyle = '#ddd'; c.fillRect(0, 0, n, n); c.fillStyle = '#555'; cercle(c, n * 0.5, n * 0.5, n * 0.36); c.fill(); c.fillStyle = '#eee'; cercle(c, n * 0.5, n * 0.5, n * 0.13); c.fill(); c.fillStyle = '#222'; cercle(c, n * 0.5, n * 0.5, n * 0.03); c.fill(); }
    let d; try { d = c.getImageData(0, 0, n, n); } catch (e) { return l; }
    const p = d.data, gris = Float32Array.from({ length: n * n }, (_, i) => (p[i * 4] * 0.3 + p[i * 4 + 1] * 0.59 + p[i * 4 + 2] * 0.11) / 255);
    let min = 1, max = 0; for (const x of gris) { min = Math.min(min, x); max = Math.max(max, x); } const ample = Math.max(0.2, max - min);
    const tons = (TALL ? CAPES : v === 2 ? [FULL, TINT] : [TINT, FULL]).map(rgb);
    for (let i = 0; i < n * n; i++) {
      const x = (gris[i] - min) / ample, k = limita(Math.round(x * (tons.length - 1)), 0, tons.length - 1);
      if (!TALL) { const er = (x - k) * ample, fi = i % n === n - 1, pr = i % n === 0; if (!fi) gris[i + 1] += er * 7 / 16; if (i + n < n * n) { if (!pr) gris[i + n - 1] += er * 3 / 16; gris[i + n] += er * 5 / 16; if (!fi) gris[i + n + 1] += er / 16; } }
      p[i * 4] = tons[k][0]; p[i * 4 + 1] = tons[k][1]; p[i * 4 + 2] = tons[k][2]; p[i * 4 + 3] = 255;
    }
    c.putImageData(d, 0, 0); return l;
  }
  function titol(c, t, x, y, ample, mida) {
    let m = mida, l; do { c.font = `${m}px ${LLETRA_LLIBRE}`; l = ['']; for (const p of t.split(' ')) { const i = l.length - 1, s = l[i] ? l[i] + ' ' + p : p; if (!l[i] || c.measureText(s).width <= ample) l[i] = s; else l.push(p); } m *= 0.92; } while (l.length > 2 && m > mida * 0.5);
    l.slice(0, 2).forEach((s, i) => textDins(c, s, x, y + i * m * 1.2, ample)); return y + (Math.min(l.length, 2) - 1) * m * 1.2;
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; S = Math.min(W, H); gravatDe = undefined; pics = creaPics(NB, 0.6, 0.9); quiet = new Float32Array(NB); q2 = new Float32Array(NB);
      const m = S * 0.07, aj = W >= H, c = aj ? Math.min(H - 2 * m, W * 0.36) : Math.min(W - 2 * m, H * 0.36), x = aj ? m + c + m : m;
      g = { m, c, cx: aj ? m : (W - c) / 2, cy: aj ? (H - c) / 2 : m, x, w: W - m - x, y: aj ? (H - c) / 2 : 1.6 * m + c, b: aj ? (H + c) / 2 : H - m };
      fons = nouLlenc(W, H); const f = fons.getContext('2d'); f.fillStyle = FULL; f.fillRect(0, 0, W, H); granulat(f, 0, 0, W, H, v === 2 ? 0.025 : 0.05);
      for (let i = 0; i < 160; i++) { const X = atzar(i) * W, Y = atzar(i + 300) * H, a = atzar(i + 600) * 6.3, l = S * (0.008 + atzar(i + 900) * 0.02); f.strokeStyle = v === 2 ? 'rgba(255,255,255,.035)' : `rgba(90,70,40,${0.05 + atzar(i + 40) * 0.06})`; f.lineWidth = Math.max(0.6, S / 900); f.beginPath(); f.moveTo(X, Y); f.quadraticCurveTo(X + Math.cos(a) * l, Y + Math.sin(a) * l, X + Math.cos(a + 0.8) * l * 1.6, Y + Math.sin(a + 0.8) * l * 1.6); f.stroke(); }
    },
    draw(d) {
      if (gravatDe !== d.caratula) { gravatDe = d.caratula; gravat = fesGravat(d.caratula); }
      const pas = d.dt, { c, cx, cy, x, w, y, b, m } = g, l = Math.max(1, S / 420), [nom, autor] = partsTitol(d);
      ctx.drawImage(fons, 0, 0); ctx.imageSmoothingEnabled = TALL;
      if (TALL) { ambOmbra(ctx, S * 0.03, S * 0.012, 'rgba(70,45,20,.45)', () => { ctx.fillStyle = '#fbf5e8'; ctx.fillRect(cx, cy, c, c); }); const q = c * 0.045; ctx.drawImage(gravat, cx + q, cy + q, c - 2 * q, c - 2 * q); }
      else { ctx.drawImage(gravat, cx, cy, c, c); ctx.strokeStyle = TINT; ctx.lineWidth = l * 1.5; ctx.strokeRect(cx, cy, c, c); }
      const mida = S * 0.034; ctx.fillStyle = TINT; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.font = `${mida}px ${LLETRA_LLIBRE}`; ctx.fillText(d.sona ? TXT('Ara sona') : TXT('En pausa'), x, y + mida * 0.8); ctx.textAlign = 'right'; ctx.fillText(horaActual(), x + w, y + mida * 0.8); ctx.textAlign = 'left'; ctx.fillRect(x, y + mida * 1.35, w, l);
      const yt = titol(ctx, nom, x, y + mida * 1.35 + S * 0.105, w, S * 0.092); ctx.font = `italic ${S * 0.045}px ${LLETRA_LLIBRE}`; if (autor) textDins(ctx, autor, x, yt + S * 0.065, w);
      const yp = b - mida * 1.5, a = avanc(d); ctx.fillRect(x, yp - l / 2, w, l); ctx.fillStyle = TALL ? CAPES[1] : TINT; ctx.fillRect(x, yp - l * 1.5, w * a, l * 3); cercle(ctx, x + w * a, yp, S * 0.011); ctx.fill();
      ctx.fillStyle = TINT; ctx.font = `${mida}px ${LLETRA_LLIBRE}`; ctx.fillText(minutsSegons(d.temps), x, b); ctx.textAlign = 'right'; if (d.durada) ctx.fillText(minutsSegons(d.durada), x + w, b);
      const terra = yp - S * 0.05, alt = Math.max(S * 0.08, terra - yt - S * 0.12), n = Math.min(NB, Math.floor(w / (S * 0.026))), bb = d.bandes(n, 1.5), q = pics(bb, d.t, pas), pw = w / n;
      for (let i = 0; i < n; i++) quiet[i] += (bb[i] - quiet[i]) * (1 - Math.exp(-pas * (bb[i] > quiet[i] ? 18 : 7)));
      if (TALL) {
        for (let i = 0; i < n; i++) { q2[i] += (bb[i] - q2[i]) * Math.min(1, pas * 2.2); }
        for (const [vals, k, gran, dx] of [[q2, 2, 1.12, pw * 0.26], [quiet, 1, 1, 0]]) ambOmbra(ctx, S * 0.014, S * 0.006, 'rgba(70,45,20,.42)', () => { ctx.fillStyle = CAPES[k]; ctx.beginPath(); for (let i = 0; i < n; i++) { const h = Math.max(pw * 0.6, Math.min(1, vals[i] * gran) * alt), X = x + i * pw + dx, A = pw * 0.6, r = A / 2; ctx.moveTo(X, terra); ctx.lineTo(X, terra - h + r); ctx.arc(X + r, terra - h + r, r, Math.PI, 0); ctx.lineTo(X + A, terra); ctx.closePath(); } ctx.fill(); });
      } else {
        const t = Math.max(3, S / 110), files = Math.floor(alt / t); ctx.beginPath();
        for (let i = 0; i < n; i++) { const X = x + i * pw, f = Math.max(1, quiet[i] * files); for (let k = 0; k < f; k++) { const e = t * (0.86 - 0.56 * k / files) * Math.min(1, f - k); ctx.rect(X, terra - k * t - e, pw * 0.72, e); } ctx.rect(X, terra - (Math.max(quiet[i], q[i].v) * files + 1.4) * t, pw * 0.72, l * 1.4); }
        ctx.fill(); ctx.fillRect(x, terra + l * 2, w, l);
      }
    },
    destroy() { fons = gravat = null; },
  };
}
const ACABATS_3D = [
  { planxa: ['#ece0c2', '#c0ae84', '#d8c9a0', '#a8966c'], vora: ['#fff4cf', '#a8843c'], poms: 'daurat', tapa: '#26272a', ferro: '#1a1b1d', text: '#2a2213' },
  { planxa: ['#3a3d41', '#1b1c1f', '#26282b', '#111214'], vora: ['#5a5e63', '#17181a'], poms: 'platejat', tapa: '#26272a', ferro: '#2b2d30', text: '#dfe2e4', fosc: true },
  { planxa: ['#3a3d41', '#1b1c1f', '#26282b', '#111214'], vora: ['#f0b48d', '#7a3f22'], poms: 'coure', tapa: '#26272a', ferro: '#42190d', text: '#f0c3a4', fosc: true },
];
function modelVidre(petita) {
  const F = FORMES, T = M4.lloc, R = petita ? 0.27 : 0.37, H = petita ? 1.12 : 1.85, b = petita ? 0.1 : 0.42, en = (g, x, y, z) => F.posa(g, T(x, y, z));
  const p0 = b + (petita ? 0.28 : 0.4), p1 = b + H - (petita ? 0.38 : 0.62), L = p1 - p0, mig = (p0 + p1) / 2;
  const cup = []; for (let k = 0; k <= 12; k++) { const a = k / 12 * Math.PI / 2; cup.push([Math.max(0.03, R * Math.cos(a)), b + H - R * 0.85 + R * 0.85 * Math.sin(a)]); }
  const vidre = F.torn([[R * 0.86, b - 0.02], [R * 0.9, b + 0.05], [R * 0.98, b + 0.14], [R, b + 0.24], ...cup, [0.028, b + H + 0.03], [0.014, b + H + (petita ? 0.11 : 0.07)], [0, b + H + (petita ? 0.12 : 0.08)]], 48);
  const ceramica = F.torn([[0, 0.02], [R * 1.28, 0.02], [R * 1.28, 0.07], [R * 1.2, 0.1], [R * 1.02, 0.1], [R, 0.06], [0, 0.06]], 40);
  const anella = F.uneix(F.torn([[R * 1.62, 0], [R * 1.62, 0.022], [R * 1.55, 0.035], [R * 1.28, 0.035]], 40), [-1, 1].map(s => en(F.torn([[0.045, 0.03], [0.045, 0.055], [0.03, 0.07], [0, 0.072]], 12), s * R * 1.45, 0, 0)));
  const base = petita ? null : F.torn([[R * 0.93, 0.07], [R * 0.95, 0.1], [R * 0.95, 0.37], [R * 0.9, 0.41], [0, 0.41]], 40), cercol = petita ? null : F.torn([[R * 0.965, 0.34], [R * 0.975, 0.35], [R * 0.975, 0.43], [R * 0.93, 0.45], [R * 0.88, 0.45]], 40);
  const plaques = [], fils = [], mica = [], coure = [], pw = petita ? 0.145 : 0.17, px = petita ? 0.125 : 0.155;
  for (const s of [-1, 1]) {
    if (petita) { plaques.push(en(F.torn([[0, 0], [pw * 0.62, 0], [pw * 0.62, L], [0, L]], 20), s * px, p0, 0)); for (let k = 1; k < 6; k++) plaques.push(en(F.torn([[pw * 0.62, 0], [pw * 0.7, 0.012], [pw * 0.62, 0.024]], 20), s * px, p0 + L * k / 6, 0)); }
    else {
      plaques.push(en(F.caixa(pw, L, 0.26, 0.05), s * px, mig, -0.01), en(F.caixa(0.1, L, 0.018, 0.005, 1), s * (px + 0.115), mig, 0));
      for (let k = 0; k < 7; k++) plaques.push(en(F.caixa(pw + 0.012, 0.022, 0.275, 0.008, 1), s * px, p0 + L * (k + 0.5) / 7, -0.01));
      plaques.push(en(F.caixa(0.15, 0.17, 0.016, 0.005, 1), s * 0.12, p1 + 0.15, 0)); coure.push(F.fil([[s * 0.055, p0 - 0.12, 0.07], [s * 0.055, p1 + 0.2, 0.07]], 0.009));
    }
    fils.push(F.fil([[s * R * 0.72, p0 - 0.1, 0], [s * R * 0.72, p1 + 0.1, 0]], 0.011));
  }
  plaques.push(en(F.caixa(petita ? 0.1 : 0.16, L, 0.02, 0.006, 1), 0, mig, petita ? -0.07 : -0.12));
  const volta = [], n = petita ? 14 : 34; for (let k = 0; k <= n * 10; k++) { const a = k / 10 * Math.PI * 2; volta.push([Math.cos(a) * (petita ? 0.042 : 0.066), p0 + 0.02 + (L - 0.04) * k / (n * 10), Math.sin(a) * 0.066 + (petita ? 0 : 0.02)]); } fils.push(F.fil(volta, petita ? 0.0032 : 0.004, 4));
  for (const [y, r] of [[p0 - 0.03, 0.9], [p1 + 0.02, 0.92]]) { mica.push(en(F.torn([[0, 0], [R * r, 0], [R * r, 0.014], [0, 0.014]], 36), 0, y, 0)); for (let k = 0; k < 10; k++) mica.push(F.posa(F.caixa(0.03, 0.012, 0.05, 0.002, 1), M4.mul(M4.girY(k / 10 * Math.PI * 2), T(0, y + 0.007, R * (r + 0.04))))); }
  const potes = petita ? 9 : 8; for (let k = 0; k < potes; k++) { const a = (k + 0.5) / potes * Math.PI * 2, x = Math.sin(a), z = Math.cos(a); fils.push(F.fil([[x * R * 0.5, petita ? 0.05 : b, z * R * 0.5], [x * R * 0.5, b + 0.08, z * R * 0.5], [x * R * 0.62, p0 - 0.09, z * R * 0.35], [x * R * 0.6, p0, z * R * 0.3]], 0.0105)); }
  const aro = [], ry = p1 + (petita ? 0.13 : 0.3); for (let k = 0; k <= 28; k++) { const a = k / 28 * Math.PI * 2; aro.push([Math.cos(a) * R * 0.34, ry, Math.sin(a) * R * 0.34]); } fils.push(F.fil(aro, 0.014), F.fil([[0, p1, -0.1], [0, ry, -R * 0.34]], 0.009));
  const premsa = petita ? null : F.torn([[R * 0.5, b], [R * 0.36, b + 0.1], [R * 0.3, b + 0.2], [0, b + 0.22]], 24), rc = petita ? 0.03 : 0.05;
  return { R, H, b, p0, p1, vidre, ceramica, anella, base, cercol, plaques: F.uneix(plaques), fils: F.uneix(fils), coure: coure.length ? F.uneix(coure) : null, mica: F.uneix(mica), premsa, catode: en(F.torn([[rc, 0], [rc, L]], 16), 0, p0, petita ? 0 : 0.02) };
}
function estilValvules3D(P, v = 0) {
  const AC = ACABATS_3D[v] || ACABATS_3D[0], DALT = 3.42, BAIX = -0.16, FRONT = 1.75, FONS = -2.5;
  let alt = null;
  let ctx, W, H, g, motor, NB, opacs, vidres, halos, tapa, llums, suau, front, poms, vus, cam, estat, pilot, tons;
  const barreja = (a, b, t) => a.map((k, i) => k + (b[i] - k) * t);
  function camera(LX) {
    const D = Math.max(13, LX * 1.35), ull = [0, 2.75, FRONT + D], b = BAIX - ull[1], t = DALT - ull[1], n = D * 0.6, f = D + 12;
    const proj = new Float32Array([2 * D / LX, 0, 0, 0, 0, 2 * D / (t - b), 0, 0, 0, (t + b) / (t - b), (n + f) / (n - f), -1, 0, 0, 2 * n * f / (n - f), 0]), V = M4.lloc(-ull[0], -ull[1], -ull[2]); return { ull, V, pv: M4.mul(proj, V) };
  }
  function interior() {
    const F = FORMES, T = M4.lloc, L = aLineal, m = motor.malla, I = T(0, 0, 0), LX = (DALT - BAIX) * g.w / g.h, ample = LX > 10.2; opacs = []; vidres = []; halos = []; llums = []; tons = { viu: L(P.c(62)), clar: L(P.c(84)) };
    const afegeix = (q, mat, M = I, extra = {}) => { const o = { malla: q.v ? q : m(q), mat, M, omb: true, ...extra }; opacs.push(o); return o; };
    const pinta = (w, h, fes) => { const c = nouLlenc(w, h); fes(c.getContext('2d'), w, h); return motor.textura(c); };
    const crom = { col: [0.78, 0.79, 0.8], met: 1, rug: 0.14 }, niquel = { col: [0.42, 0.43, 0.45], met: 1, rug: 0.3 }, ferro = { col: L(AC.ferro), rug: 0.38, met: 0.15 }, net = { omb: false };
    const ranures = pinta(2048, 1024, (c, w, h) => { const n = Math.round((LX + 4) * 2.4), a = w / n; for (let k = 0; k < n; k++) for (let j = 0; j < 3; j++) { const x = k * a + a * 0.3, y = h * (0.17 + j * 0.15); c.fillStyle = '#4a4c50'; arrodonit(c, x, y + 3, a * 0.4, h * 0.115, a * 0.2); c.fill(); c.fillStyle = '#020202'; arrodonit(c, x, y, a * 0.4, h * 0.115, a * 0.2); c.fill(); } });
    const planxaFosca = { col: [0.03, 0.031, 0.034], rug: 0.55, met: 0.3 }, PR = FRONT - FONS, zm = (FRONT + FONS) / 2;
    afegeix(F.pla(LX + 4, 6), { ...planxaFosca, tex: ranures }, T(0, 2, FONS), net); for (const s of [-1, 1]) afegeix(F.pla(PR, 6), planxaFosca, M4.mul(T(s * (LX / 2 + 0.02), 2, zm), M4.girY(-s * Math.PI / 2)), net);
    tapa = { malla: m(F.caixa(LX + 0.04, 0.06, PR, 0.02)), mat: { tip: 5, col: L(AC.tapa), met: 1, rug: 0.26, rasp: 0.06, alfa: 0.72 }, M: T(0, -0.03, zm) }; afegeix(F.caixa(LX + 0.04, 0.5, PR, 0.02), { col: L(AC.tapa).map(k => k * 0.4), met: 1, rug: 0.4 }, T(0, -0.31, zm - 0.01), net);
    const cargolat = m(F.torn([[0.075, 0], [0.075, 0.025], [0.05, 0.045], [0, 0.045]], 18)); for (let x = -LX / 2 + 0.4; x < LX / 2; x += 1.6) afegeix(cargolat, crom, T(x, 0, FRONT - 0.2));
    const xapes = pinta(256, 256, (c, w, h) => { for (let k = 0; k < h; k += 8) { c.fillStyle = `rgb(${70 + atzar(k) * 60},${64 + atzar(k) * 56},${58 + atzar(k) * 50})`; c.fillRect(0, k, w, 5); c.fillStyle = '#0b0a09'; c.fillRect(0, k + 5, w, 3); } });
    const etiqueta = t => pinta(512, 256, (c, w, h) => { c.fillStyle = degradat(c, 0, 0, w, h, ['#f0e0ae', '#b39a58', '#e2cf98']); c.fillRect(0, 0, w, h); c.strokeStyle = '#4a3a17'; c.lineWidth = 6; c.strokeRect(16, 16, w - 32, h - 32); c.fillStyle = '#2b2312'; c.textAlign = 'center'; c.font = `600 70px ${LLETRA}`; c.fillText(t, w / 2, 118); c.font = `48px ${LLETRA}`; c.fillText('8 Ω · 35 W', w / 2, 192); });
    const tw = 1.95, nucli = m(F.caixa(tw + 0.2, 0.52, 1.85, 0.03)), campana = m(F.caixa(tw, 1.35, 1.66, 0.24, 8)), vora = m(F.caixa(tw + 0.28, 0.05, 1.93, 0.02)), pern = m(F.torn([[0.1, 0], [0.1, 0.02], [0.075, 0.02], [0.075, 0.1], [0.06, 0.115], [0, 0.115]], 6)), plaq = m(F.caixa(0.95, 0.46, 0.02, 0.008));
    const esc = ample ? 1 : limita(LX / 8.6, 0.55, 0.9), xt = LX / 2 - (ample ? 1.42 : 1.2 * esc + 0.12), zt = ample ? -0.5 : -1.2;
    for (const s of [-1, 1]) {
      const x = 0, z = 0, T = (a, b, c) => M4.mul(M4.lloc(s * xt, 0, zt), M4.mul(M4.escala(esc, esc, esc), M4.lloc(a, b, c))); afegeix(nucli, { col: [0.05, 0.05, 0.05], rug: 0.55, met: 0.4, tex: xapes }, T(x, 0.3, z)); for (const y of [0.57, 0.03]) afegeix(vora, ferro, T(x, y, z)); afegeix(campana, ferro, T(x, 1.2, z));
      afegeix(plaq, { col: [0.6, 0.45, 0.2], met: 0.6, rug: 0.35, tex: etiqueta(TXT('SORTIDA')) }, T(x, 1.2, z + 0.84)); for (const a of [-1, 1]) for (const b of [-1, 1]) afegeix(pern, crom, T(x + a * (tw / 2 + 0.02), 0.6, z + b * 0.86));
    }
    const tipus = pinta(1024, 320, (c, w, h) => { c.fillStyle = '#efe2c0'; c.font = `600 66px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; for (let k = 0; k <= 4; k++) c.fillText('EL34', w * k / 4, h * 0.755); });
    const fes = petita => { const q = modelVidre(petita); for (const k in q) if (q[k] && q[k].p) q[k] = m(q[k]); return q; }, models = [fes(false), fes(true)], halo = m(F.pla(1, 1));
    const lliure = LX - (ample ? 5.5 : 2.5 * esc + 0.3), pre = lliure > 3.6 ? 2 : 1, pot = limita(Math.floor((lliure - pre * 0.85) / 2.3), 1, 4), pas = Math.min(ample ? 1.75 : 1.15, lliure / (pot * 2 + pre * 0.75)); NB = pot * 2 + pre; suau = new Float32Array(NB);
    for (let i = 0; i < NB; i++) {
      const petita = i >= pot && i < pot + pre, q = models[petita ? 1 : 0], j = petita ? i - pot : (i < pot ? i : i - pre), x = petita ? (j - (pre - 1) / 2) * pas * 2 : (j - (pot * 2 - 1) / 2) * pas, z = petita ? 0.95 : -0.55, M = T(x, 0, z);
      afegeix(q.anella, crom, M); afegeix(q.ceramica, { col: [0.72, 0.68, 0.58], rug: 0.4 }, M); if (q.base) { afegeix(q.base, { col: [0.022, 0.012, 0.009], rug: 0.28, tex: tipus }, M); afegeix(q.cercol, crom, M); }
      afegeix(q.plaques, { col: [0.11, 0.115, 0.125], met: 0.75, rug: 0.42 }, M); afegeix(q.fils, niquel, M); if (q.coure) afegeix(q.coure, { col: [0.8, 0.36, 0.16], met: 1, rug: 0.3 }, M); afegeix(q.mica, { col: [0.5, 0.5, 0.47], rug: 0.35 }, M); if (q.premsa) afegeix(q.premsa, { col: [0.12, 0.13, 0.14], rug: 0.15 }, M);
      const cat = afegeix(q.catode, { tip: 1 }, M, net); vidres.push({ malla: q.vidre, mat: { tip: 2, alt: q.b + q.H, niv: petita ? 0.36 : 0.56 }, M, z }); halos.push({ cat, petita, obj: { malla: halo, mat: { tip: 3 }, M: T(x, (q.p0 + q.p1) / 2, z + 0.1) } }); llums.push(x, (q.p0 + q.p1) / 2, z + 0.05, 0);
    }
    vidres.sort((a, b) => a.z - b.z); motor.ombres(opacs.filter(o => o.omb).concat(tapa), LX * 0.62); cam = camera(LX);
  }
  function planxa() {
    const { S, b, yp, hp, ample } = g, r = S * 0.03, FOSC = AC.fosc; front = nouLlenc(W, H); const f = front.getContext('2d');
    f.fillStyle = degradat(f, 0, 0, W * 0.15, H, AC.planxa); f.fillRect(0, 0, W, H); raspalla(f, 0, 0, W, H, FOSC ? 0.05 : 0.1);
    f.fillStyle = degradat(f, 0, 0, 0, S * 0.02, [`rgba(255,255,255,${FOSC ? 0.25 : 0.7})`, 'rgba(255,255,255,0)']); f.fillRect(0, 0, W, S * 0.02);
    const marc = (k, tons) => { f.fillStyle = degradat(f, 0, g.y - k, 0, g.y + g.h + k, tons); arrodonit(f, g.x - k, g.y - k, g.w + 2 * k, g.h + 2 * k, r + k); f.fill(); };
    marc(S * 0.02, FOSC ? ['#050506', '#63676b'] : ['#5d5f60', '#ffffff']); marc(S * 0.016, AC.vora); marc(S * 0.004, ['#050505', '#3a3c3e']);
    f.globalCompositeOperation = 'destination-out'; arrodonit(f, g.x, g.y, g.w, g.h, r); f.fill(); f.globalCompositeOperation = 'source-over';
    f.save(); arrodonit(f, g.x, g.y, g.w, g.h, r); f.clip(); for (const [x0, y0, x1, y1, a] of [[0, g.y, 0, g.y + g.h * 0.3, 0.8], [g.x, 0, g.x + g.h * 0.16, 0, 0.6], [g.x + g.w, 0, g.x + g.w - g.h * 0.16, 0, 0.6], [0, g.y + g.h, 0, g.y + g.h * 0.95, 0.5]]) { f.fillStyle = degradat(f, x0, y0, x1, y1, [`rgba(0,0,0,${a})`, 'rgba(0,0,0,0)']); f.fillRect(g.x, g.y, g.w, g.h); } f.restore();
    const hv = ample ? Math.min(hp * 0.66, W * 0.17 / 1.75) : Math.min(hp * 0.4, (W - 2 * b) / 3.8), wv = hv * 1.75, gap = hv * 0.1, xv = W / 2 - wv - gap / 2, ht = hv * 0.25, yv = ample ? yp + (hp - hv - gap - ht) / 2 - b * 0.15 : yp;
    vus = [0, 1].map(i => creaVu(P, xv + i * (wv + gap), yv, wv, hv, i ? TXT('Dret') : TXT('Esquerre'))); vus.forEach(k => k.pinta(f));
    g.pl = { x: xv, y: yv + hv + gap, w: wv * 2 + gap, h: ht }; f.fillStyle = degradat(f, 0, g.pl.y - hv * 0.025, 0, g.pl.y + ht + hv * 0.025, ['#000', '#7a7d80']); arrodonit(f, xv - hv * 0.025, g.pl.y - hv * 0.025, g.pl.w + hv * 0.05, ht + hv * 0.05, hv * 0.05); f.fill(); f.fillStyle = '#0a0908'; arrodonit(f, xv, g.pl.y, g.pl.w, ht, hv * 0.035); f.fill();
    const banda = xv - b, y = ample ? yp + hp * 0.4 : (g.pl.y + ht + H - b) / 2 - hp * 0.03, R = ample ? Math.min(hp * 0.27, banda * 0.2) : Math.min(hp * 0.14, W * 0.085), r1 = R * (ample ? 0.78 : 1), X = k => ample ? b + banda * k : W * k, Z = k => ample ? W - b - banda * k : W * k, mida = Math.max(R * 0.34, S * 0.02);
    poms = ample ? [[X(0.42), r1, TXT('Greus')], [X(0.78), r1, TXT('Aguts')], [Z(0.64), R, TXT('Volum')]] : [[X(0.27), r1, TXT('Greus')], [X(0.5), r1, TXT('Aguts')], [X(0.73), r1, TXT('Volum')]]; poms = poms.map(([x, r, nom]) => ({ x, y, r, nom }));
    const text = AC.text, retol = (t, x) => { f.fillStyle = text; f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `600 ${mida}px ${LLETRA}`; f.fillText(t, x, y + R * 1.25 + mida * 0.95); }, xp = ample ? X(0.1) : W * 0.1, xc = ample ? Z(0.16) : W * 0.9, rp = R * 0.2;
    f.strokeStyle = text; f.lineWidth = Math.max(1, R * 0.03); for (const p of poms) { for (let i = 0; i <= 20; i++) { const t = -2.35 + i * 0.235, s = Math.sin(t), k = -Math.cos(t), a = p.r * (i % 2 ? 1.2 : 1.27); f.beginPath(); f.moveTo(p.x + s * p.r * 1.12, p.y + k * p.r * 1.12); f.lineTo(p.x + s * a, p.y + k * a); f.stroke(); } pintaPom(f, p.x, p.y, p.r, false, AC.poms); retol(p.nom, p.x); }
    const tub = (x, q) => { f.fillStyle = degradat(f, x - q, y - q, x + q, y + q, ['#ffffff', '#8b8f93', '#45484b']); cercle(f, x, y, q); f.fill(); f.fillStyle = '#060606'; cercle(f, x, y, q * 0.68); f.fill(); }; tub(xp, rp); tub(xc, rp * 1.35); f.fillStyle = '#2b2d2f'; cercle(f, xc, y, rp * 0.5); f.fill(); f.fillStyle = '#000'; cercle(f, xc, y, rp * 0.4); f.fill(); pilot = { x: xp, y, r: rp * 0.62 };
    if (ample) { retol(TXT('Engegat'), xp); retol(TXT('Cascos'), xc); }
    const c = S * 0.028; for (const x of [c, W - c]) for (const q of [c, H - c]) cargol(f, x, q, S * 0.011, x + q);
  }
  return {
    init(canvas) {
      motor = creaMotor3D(); if (!motor) { alt = estilValvules(P, v); alt.init(canvas); return; }
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; estat = [0, 0, 0];
      const S = Math.min(W, H), b = S * 0.055, ample = W > H * 1.2, hp = H * (ample ? 0.34 : 0.4); g = { S, b, ample, hp, yp: H - hp - b * 0.4, x: Math.round(b), y: Math.round(b), w: Math.round(W - 2 * b), h: Math.round(H - hp - b * 2.1) };
      motor.llenc.width = g.w; motor.llenc.height = g.h; interior(); planxa();
    },
    draw(d) {
      if (alt) return alt.draw(d); const { gl, U } = motor; if (gl.isContextLost()) return;
      const b = d.bandes(NB, 1.8); halos.forEach((h, i) => {
        suau[i] += (b[i] - suau[i]) * Math.min(1, d.dt * 13); const s = suau[i], viu = (0.35 + s * 1.1) * (1 + Math.sin(d.t * 31 + i * 4) * 0.015); h.cat.niv = 0.06 + s * 0.94; h.cat.emi = barreja(tons.viu, tons.clar, s * 0.75).map(k => k * (0.6 + s * 1.1));
        h.obj.emi = tons.viu.map(k => Math.sqrt(k) * viu * 0.42); h.obj.mida = h.petita ? [0.95 + s * 0.4, 1.3 + s * 0.5] : [1.5 + s * 0.8, 2.7 + s * 0.7]; llums[i * 4 + 3] = (0.08 + s * 0.65) * (h.petita ? 0.4 : 1);
      });
      const V = cam.V; gl.viewport(0, 0, g.w, g.h); gl.clearColor(0.01, 0.006, 0.004, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(U('uPV'), false, cam.pv); gl.uniform3fv(U('uUll'), cam.ull); gl.uniform3fv(U('uLlum'), tons.viu.map(c => c * 2.4 + 0.02)); gl.uniform4fv(U('uLl'), new Float32Array(llums)); gl.uniform1i(U('uNL'), NB); gl.uniform3f(U('uDreta'), V[0], V[4], V[8]); gl.uniform3f(U('uAmunt'), V[1], V[5], V[9]);
      const gira = M4.escala(1, -1, 1); gl.uniform1f(U('uMirall'), 1); gl.disable(gl.BLEND); for (const o of opacs) if ((o.omb && o.M[13] >= 0) || o.mat.tip === 1) motor.pinta(o, M4.mul(gira, o.M)); gl.uniform1f(U('uMirall'), 0);
      gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); motor.pinta(tapa); gl.disable(gl.BLEND);
      for (const o of opacs) motor.pinta(o); gl.enable(gl.BLEND); gl.depthMask(false); gl.enable(gl.CULL_FACE); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      for (const o of vidres) { gl.cullFace(gl.FRONT); motor.pinta(o); gl.cullFace(gl.BACK); motor.pinta(o); } gl.disable(gl.CULL_FACE);
      gl.blendFunc(gl.ONE, gl.ONE); gl.disable(gl.DEPTH_TEST); for (const h of halos) motor.pinta(h.obj); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND);
      ctx.drawImage(motor.llenc, g.x, g.y); ctx.drawImage(front, 0, 0);
      vus[0].mou(ctx, d, d.nivell.esq); vus[1].mou(ctx, d, d.nivell.dre); const p = g.pl; escriuPeu(ctx, d, p.x + p.h * 0.4, p.y + p.h * 0.2, p.w - p.h * 0.8, p.h * 0.64, P.c(74));
      const k = d.comandaments; [k.greus, k.aguts, volumActual() * 2 - 1].forEach((n, i) => { estat[i] += (n - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, poms[i].x, poms[i].y, poms[i].r, estat[i] * 2.35, ACABATS_POM[AC.poms].marca); });
      const q = pilot; if (d.sona) { const l = ctx.createRadialGradient(q.x, q.y, 0, q.x, q.y, q.r * 4); l.addColorStop(0, P.c(60, 1, 0.5)); l.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = l; ctx.fillRect(q.x - q.r * 4, q.y - q.r * 4, q.r * 8, q.r * 8); } const l = ctx.createRadialGradient(q.x - q.r * 0.3, q.y - q.r * 0.3, 0, q.x, q.y, q.r); l.addColorStop(0, d.sona ? P.c(92) : P.c(30)); l.addColorStop(1, d.sona ? P.c(54) : P.c(12)); ctx.fillStyle = l; cercle(ctx, q.x, q.y, q.r); ctx.fill();
    },
    zones: () => alt ? alt.zones() : poms.map((p, i) => ({ id: ['greus', 'aguts', 'volum'][i], tipus: 'pom', x: p.x - p.r * 1.3, y: p.y - p.r * 1.3, w: p.r * 2.6, h: p.r * 2.6 })),
    destroy() { if (alt) alt.destroy(); else if (motor) motor.treu(); motor = alt = front = null; },
  };
}
function iconaTransport(c, id, x, y, s, sona) {
  const tri = (b, q) => { c.moveTo(b - q * s * 0.7, y - s); c.lineTo(b + q * s * 0.9, y); c.lineTo(b - q * s * 0.7, y + s); c.closePath(); }, barra = b => c.rect(b - s * 0.18, y - s, s * 0.36, s * 2); c.beginPath();
  if (id === 'enrere') { tri(x - s * 0.65, -1); tri(x + s * 0.75, -1); } else if (id === 'endavant') { tri(x - s * 0.75, 1); tri(x + s * 0.65, 1); }
  else if (id === 'anterior') { tri(x + s * 0.3, -1); barra(x - s * 0.95); } else if (id === 'seguent') { tri(x - s * 0.3, 1); barra(x + s * 0.95); }
  else if (id === 'sona') { if (sona) { c.rect(x - s * 0.75, y - s, s * 0.5, s * 2); c.rect(x + s * 0.25, y - s, s * 0.5, s * 2); } else tri(x, 1); } else { c.moveTo(x - s, y + s * 0.2); c.lineTo(x, y - s); c.lineTo(x + s, y + s * 0.2); c.closePath(); c.rect(x - s, y + s * 0.5, s * 2, s * 0.45); }
  c.fill();
}
const FRONTALS = { plata: ['#f1f2f3', '#c3c6c9', '#e2e4e6', '#a3a6aa'], negre: ['#3d3e41', '#222326', '#313235', '#141516'] };
function frontal(f, x, y, w, h, fosc) {
  f.save(); f.beginPath(); f.rect(x, y, w, h); f.clip(); f.fillStyle = degradat(f, x, y, x + w * 0.15, y + h, FRONTALS[fosc ? 'negre' : 'plata']); f.fillRect(x, y, w, h); raspalla(f, x, y, w, h, fosc ? 0.05 : 0.1);
  f.fillStyle = degradat(f, x, 0, x + w, 0, ['rgba(255,255,255,0)', `rgba(255,255,255,${fosc ? 0.08 : 0.4})`, 'rgba(255,255,255,0)', `rgba(255,255,255,${fosc ? 0.04 : 0.22})`, 'rgba(0,0,0,.08)']); f.fillRect(x, y, w, h); f.restore();
}
function finestraNegra(f, x, y, w, h, r, b, fosc) {
  f.fillStyle = degradat(f, 0, y - b, 0, y + h + b, fosc ? ['#000', '#66686b'] : ['#77797c', '#ffffff']); arrodonit(f, x - b, y - b, w + 2 * b, h + 2 * b, r + b); f.fill(); f.fillStyle = degradat(f, 0, y, 0, y + h, ['#020203', '#0d0e11']); arrodonit(f, x, y, w, h, r); f.fill();
}
function creaMandos(FOSC) {
  const TEXT = FOSC ? '#c9cbcd' : '#2a2b2d', estat = {}, prem = {}; let poms = [], tecles = [], sonant = false;
  const valor = (d, id) => id === 'volum' ? volumActual() * 2 - 1 : d.comandaments[id] || 0;
  return {
    init(f, p, t, mida) {
      poms = p; tecles = t; f.textAlign = 'center'; f.textBaseline = 'middle';
      for (const p of poms) {
        f.strokeStyle = f.fillStyle = TEXT; f.lineWidth = Math.max(1, mida * 0.06); for (let i = 0; i <= 10; i++) { const a = -2.35 + i * 0.47, k0 = p.r * 1.12, k1 = p.r * (i % 5 ? 1.2 : 1.28); f.beginPath(); f.moveTo(p.x + Math.sin(a) * k0, p.y - Math.cos(a) * k0); f.lineTo(p.x + Math.sin(a) * k1, p.y - Math.cos(a) * k1); f.stroke(); }
        pintaPom(f, p.x, p.y, p.r, false, 'platejat', true); f.fillStyle = TEXT; f.font = `600 ${mida}px ${LLETRA}`; if (p.nom) f.fillText(p.nom, p.x, p.y + p.r * 1.2 + mida * 0.9);
      }
      for (const k of tecles) { f.fillStyle = FOSC ? '#050506' : '#2b2d2f'; arrodonit(f, k.x - k.h * 0.05, k.y - k.h * 0.05, k.w + k.h * 0.1, k.h * 1.12, k.h * 0.14); f.fill(); }
    },
    draw(ctx, d) {
      sonant = d.sona;
      for (const p of poms) { estat[p.id] = (estat[p.id] || 0) + (valor(d, p.id) - (estat[p.id] || 0)) * Math.min(1, d.dt * 18); marcaPom(ctx, p.x, p.y, p.r, estat[p.id] * 2.35, '#1a1a1c'); }
      for (const k of tecles) {
        const avall = d.tecla === k.id || (k.id === 'sona' && (d.sona || d.tecla === 'pausa')), e = prem[k.id] = (prem[k.id] || 0) + ((avall ? 1 : 0) - (prem[k.id] || 0)) * Math.min(1, d.dt * 16), y = k.y + e * k.h * 0.05;
        ctx.fillStyle = degradat(ctx, 0, y, 0, y + k.h, e > 0.5 ? ['#a4a8ab', '#cdd0d2', '#dfe1e3'] : ['#ffffff', '#dcdfe1', '#a9adb0']); arrodonit(ctx, k.x, y, k.w, k.h * 0.97, k.h * 0.1); ctx.fill(); ctx.fillStyle = `rgba(255,255,255,${0.8 - e * 0.5})`; ctx.fillRect(k.x + k.h * 0.1, y + k.h * 0.03, k.w - k.h * 0.2, Math.max(1, k.h * 0.04));
        ctx.fillStyle = '#26282a'; iconaTransport(ctx, k.id, k.x + k.w / 2, y + k.h / 2, Math.min(k.h * 0.2, k.w * 0.16), d.sona);
      }
    },
    zones: () => [...poms.map(p => ({ id: p.id, tipus: 'pom', x: p.x - p.r * 1.25, y: p.y - p.r * 1.25, w: p.r * 2.5, h: p.r * 2.5 })), ...tecles.map(k => ({ id: k.id === 'sona' && sonant ? 'pausa' : k.id, tipus: 'tecla', x: k.x, y: k.y, w: k.w, h: k.h }))],
  };
}
const filaTecles = (ids, x, y, w, h, sep) => { const a = (w - sep * (ids.length - 1)) / ids.length; return ids.map((id, i) => ({ id, x: x + i * (a + sep), y, w: a, h })); };
const pilot = (c, x, y, r, q, paper) => { c.fillStyle = 'rgba(0,0,0,.55)'; cercle(c, x, y, r * 1.45); c.fill(); c.fillStyle = paper ? '#b9b5a8' : '#4a1410'; cercle(c, x, y, r); c.fill(); c.save(); c.globalAlpha = q; if (!paper) { const g = c.createRadialGradient(x, y, 0, x, y, r * 3.6); g.addColorStop(0, 'rgba(255,50,25,.65)'); g.addColorStop(1, 'rgba(255,50,25,0)'); c.fillStyle = g; cercle(c, x, y, r * 3.6); c.fill(); } c.fillStyle = paper ? '#000' : '#ff2a1a'; cercle(c, x, y, r); c.fill(); c.restore(); };
const creaAgulla = (k = 230, f = 23) => { let a = 0, v = 0; return (desti, dt) => { for (let t = dt; t > 0; t -= 0.004) { const p = Math.min(t, 0.004); v += ((desti - a) * k - v * f) * p; a += v * p; } return a; }; };
function estilBobines(P, v = 0) {
  const FOSC = v === 1, P2 = Math.PI * 2, mandos = creaMandos(FOSC), motor = creaMotor(), braE = creaAgulla(90, 9), braD = creaAgulla(90, 9);
  let ctx, W, H, g, fons, vus, plat, disc, mascara, ombra, gruix, cinta, boto, tapa, tmp, tc, dura = [0, 1.1], pitja = 0, eix = 0;
  const tangent = (gx, gy, cx, cy, r, s) => { const d = Math.hypot(gx - cx, gy - cy), a = Math.atan2(gy - cy, gx - cx) + s * Math.acos(limita(r / d, -1, 1)); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const lobul = (t, a, n) => Math.pow(Math.abs(Math.cos(t - a)), n);
  const TO = FOSC ? '#c9cbcd' : '#2d2f32';
  function pintaDisc(n) {
    const bony = (r, R0, a, nd) => { const t = (r - R0) / a; return Math.abs(t) < 1 ? nd * t * (1 - t * t) * 2.2 : 0; };
    return puntPerPunt(n, (x, y) => {
      const r = Math.hypot(x, y); if (r > 1) return null; const t = Math.atan2(y, x), nd = (-x * 0.6 - y * 0.8) / (r || 1);
      const br = lobul(t, 0.82, 16) * 0.42 + lobul(t, 2.2, 30) * 0.24 + lobul(t, -0.25, 46) * 0.14, solc = (soroll2(r * n * 0.46, 3.1) - 0.5) * 0.17 + (soroll2(r * 34, 8.2) - 0.5) * 0.07 + (soroll2(t * 4 + 20, r * 46) - 0.5) * 0.035;
      let l = 0.6 + br + solc - r * 0.05 + bony(r, 0.955, 0.04, nd) * 0.62 + bony(r, 0.335, 0.025, nd) * 0.5; if (r > 0.985) l *= 0.62;
      const q = FOSC ? 0.075 + (l - 0.5) * 0.5 + br * 0.22 : l * 0.97; return [limita(q * 248, 0, 255), limita(q * 251, 0, 255), limita(q * 255, 0, 255), limita((1 - r) * n / 2, 0, 1) * 255];
    });
  }
  const pintaCinta = n => puntPerPunt(n, (x, y) => {
    const r = Math.hypot(x, y); if (r > 1) return null; const t = Math.atan2(y, x), br = lobul(t, 0.82, 10) * 0.75 + lobul(t, 2.2, 22) * 0.3, volta = (soroll2(r * n * 0.5, 5.7) - 0.5) * 0.5 + (soroll2(r * 22, 1.4) - 0.5) * 0.34, l = 0.62 + volta + br * (0.9 + volta);
    return [limita(62 * l + br * 26, 0, 255), limita(40 * l + br * 15, 0, 255), limita(29 * l + br * 13, 0, 255), 255];
  });
  const pintaBoto = n => puntPerPunt(n, (x, y) => {
    const r = Math.hypot(x, y); if (r > 1) return null; const t = Math.atan2(y, x), nd = (-x * 0.6 - y * 0.8) / (r || 1), br = lobul(t, 0.82, 12) * 0.45 + lobul(t, 2.2, 24) * 0.25, a = limita((1 - r) * n / 2, 0, 1) * 255;
    if (r > 0.9) { const l = 0.5 + nd * 0.45; return [l * 225, l * 228, l * 232, a]; }
    if (r > 0.64) { const l = 0.58 + br + (soroll2(r * 70, 2) - 0.5) * 0.12; return [l * 236, l * 239, l * 243, a]; }
    if (r > 0.585) { const l = 0.66 + br - nd * 0.25; return P.paper ? [l * 190, l * 190, l * 186, a] : [l * 236, l * 186, l * 96, a]; }
    const l = 0.1 + br * 0.3 + (r > 0.53 ? nd * 0.16 : 0) + (soroll2(r * 60, 6) - 0.5) * 0.03; return [l * 235, l * 238, l * 245, a];
  });
  function corro(c, x, y, r, gir) {
    c.fillStyle = 'rgba(0,0,0,.42)'; cercle(c, x + r * 0.14, y + r * 0.26, r * 1.06); c.fill(); c.fillStyle = voltant(c, x, y, 0.5, ['#8d9195', '#fff', '#7c8084', '#e4e6e7', '#6d7175', '#fff', '#8d9195']); cercle(c, x, y, r); c.fill();
    c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = Math.max(0.5, r * 0.06); cercle(c, x, y, r * 0.72); c.stroke(); c.fillStyle = degradat(c, x - r, y - r, x + r, y + r, ['#f7f8f8', '#9da1a5']); cercle(c, x, y, r * 0.66); c.fill();
    c.save(); c.translate(x, y); c.rotate(gir); c.fillStyle = '#222427'; for (let k = 0; k < 3; k++) { c.rotate(P2 / 3); cercle(c, r * 0.4, 0, r * 0.1); c.fill(); } cercle(c, 0, 0, r * 0.16); c.fill(); c.restore();
  }
  const gravat = (f, t, x, y, mida, pes = 600) => { f.font = `${pes} ${mida}px ${LLETRA}`; f.textAlign = 'center'; f.textBaseline = 'middle'; f.fillStyle = FOSC ? 'rgba(0,0,0,.7)' : 'rgba(255,255,255,.85)'; f.fillText(t, x, y + Math.max(0.6, mida * 0.07)); f.fillStyle = TO; f.fillText(t, x, y); };
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; const S = Math.min(W, H), aj = W > H * 1.35, m = S * 0.05, R = aj ? Math.min(H * 0.375, W * 0.152) : Math.min(H * 0.265, W * 0.232), x1 = aj ? m + R * 1.02 : W / 2 - R * 1.06, x2 = x1 + R * 2.12, y = m * 0.8 + R, yh = y + R + (aj ? H - y - R : H * 0.12) * (aj ? 0.46 : 0.5), cx = (x1 + x2) / 2;
      fons = nouLlenc(W, H); const f = fons.getContext('2d'); frontal(f, 0, 0, W, H, FOSC);
      const px = aj ? x2 + R * 1.02 + m * 1.2 : m, pw = W - m - px, py = aj ? m : y + R + H * 0.125, ph = H - m - py;
      const bx = x1 - R * 1.06, bw = x2 - x1 + R * 2.12, by = y - R * 1.05, bh = (aj ? H - m * 0.35 : py - m * 0.3) - by, br = R * 0.07;
      ambOmbra(f, R * 0.05, R * 0.02, 'rgba(0,0,0,.5)', () => { f.fillStyle = FOSC ? '#1c1d1f' : '#9a9da1'; arrodonit(f, bx, by, bw, bh, br); f.fill(); });
      f.save(); arrodonit(f, bx, by, bw, bh, br); f.clip(); f.fillStyle = degradat(f, bx, by, bx + bw * 0.25, by + bh, FOSC ? ['#37393c', '#232527', '#2d2f32', '#17181a'] : ['#e4e6e8', '#bcc0c3', '#d3d6d8', '#a5a9ad']); f.fillRect(bx, by, bw, bh); raspalla(f, bx, by, bw, bh, FOSC ? 0.06 : 0.11);
      const llum = f.createRadialGradient(cx - R * 0.7, by, 0, cx - R * 0.7, by, bw * 0.8); llum.addColorStop(0, `rgba(255,255,255,${FOSC ? 0.1 : 0.4})`); llum.addColorStop(1, 'rgba(255,255,255,0)'); f.fillStyle = llum; f.fillRect(bx, by, bw, bh);
      f.lineWidth = Math.max(1, R * 0.014); f.strokeStyle = degradat(f, 0, by, 0, by + bh, [`rgba(255,255,255,${FOSC ? 0.4 : 0.95})`, 'rgba(255,255,255,.05)', 'rgba(0,0,0,.5)']); arrodonit(f, bx + f.lineWidth / 2, by + f.lineWidth / 2, bw - f.lineWidth, bh - f.lineWidth, br); f.stroke(); f.restore();
      for (const [X, Y, a] of [[bx + R * 0.09, by + R * 0.09, 0.3], [bx + bw - R * 0.09, by + R * 0.09, 1.2], [bx + R * 0.09, by + bh - R * 0.09, 0.8], [bx + bw - R * 0.09, by + bh - R * 0.09, 0.1]]) cargol(f, X, Y, R * 0.042, a);
      if (aj) { const jx = (bx + bw + px) / 2; f.fillStyle = 'rgba(0,0,0,.35)'; f.fillRect(jx, m * 0.5, Math.max(1, S * 0.003), H - m); f.fillStyle = `rgba(255,255,255,${FOSC ? 0.12 : 0.6})`; f.fillRect(jx + Math.max(1, S * 0.003), m * 0.5, Math.max(1, S * 0.002), H - m); }
      for (const x of [x1, x2]) { ambOmbra(f, R * 0.13, R * 0.07, 'rgba(0,0,0,.75)', () => { f.fillStyle = '#2b2d2f'; cercle(f, x, y, R * 0.975); f.fill(); }); f.fillStyle = voltant(f, x, y, 0.5, ['#2e3033', '#6b6f73', '#26282a', '#4b4f52', '#1e2022', '#5e6266', '#2e3033']); cercle(f, x, y, R * 0.965); f.fill(); }
      const kw = R * 0.36, kh = R * 0.125, kx = cx - kw / 2, ky = y - R * 0.97; f.fillStyle = degradat(f, 0, ky - kh * 0.2, 0, ky + kh * 1.2, FOSC ? ['#000', '#66696c'] : ['#6c7073', '#fff']); arrodonit(f, kx - kh * 0.16, ky - kh * 0.16, kw + kh * 0.32, kh * 1.32, kh * 0.14); f.fill();
      gravat(f, '19 cm/s', cx, y + R * 0.83, R * 0.058);
      const fw = R * 1.16, fx = cx - fw / 2, fy = yh - R * 0.15, fh = R * 0.33; f.fillStyle = degradat(f, 0, fy - R * 0.02, 0, fy + fh + R * 0.02, FOSC ? ['#000', '#606367'] : ['#63676a', '#fbfbfb']); arrodonit(f, fx - R * 0.018, fy - R * 0.018, fw + R * 0.036, fh + R * 0.036, R * 0.05); f.fill();
      f.fillStyle = degradat(f, 0, fy, 0, fy + fh, ['#08090a', '#232527', '#17181a']); arrodonit(f, fx, fy, fw, fh, R * 0.038); f.fill();
      const caps = [-0.37, -0.12, 0.13].map(q => cx + q * R);
      caps.forEach((X, i) => {
        const a = R * 0.083, y0 = yh + R * 0.006; f.fillStyle = degradat(f, X - a, 0, X + a, 0, i ? ['#50545a', '#c7cbcf', '#f5f6f7', '#9a9fa4', '#4a4e53'] : ['#6a5326', '#d8b667', '#f6e3ae', '#b08f46', '#5c4720']); f.beginPath(); f.moveTo(X - a, yh + R * 0.16); f.lineTo(X - a, y0 + R * 0.045); f.quadraticCurveTo(X - a * 0.75, y0, X, y0); f.quadraticCurveTo(X + a * 0.75, y0, X + a, y0 + R * 0.045); f.lineTo(X + a, yh + R * 0.16); f.fill();
        f.fillStyle = 'rgba(0,0,0,.75)'; f.fillRect(X - R * 0.0035, y0, R * 0.007, R * 0.07); f.fillStyle = 'rgba(0,0,0,.28)'; for (const q of [-0.5, 0.5]) f.fillRect(X + q * a, y0 + R * 0.03, R * 0.005, R * 0.1);
      });
      g = { S, R, x: [x1, x2], y, yh, cx, caps, k: [kx, ky, kw, kh], bra: [[cx - R * 1.08, yh + R * 0.13, -1], [cx + R * 1.08, yh + R * 0.13, 1]], cab: cx + R * 0.4 };
      const tw = R * 0.8, th = R * 0.15; g.tapa = [cx - R * 0.54, yh + R * 0.085, tw, th]; tapa = nouLlenc(tw + R * 0.1, th + R * 0.1); const z = tapa.getContext('2d'); z.translate(R * 0.05, R * 0.03);
      ambOmbra(z, R * 0.04, R * 0.015, 'rgba(0,0,0,.6)', () => { z.fillStyle = '#777'; arrodonit(z, 0, 0, tw, th, R * 0.03); z.fill(); }); z.save(); arrodonit(z, 0, 0, tw, th, R * 0.03); z.clip(); z.fillStyle = degradat(z, 0, 0, 0, th, FOSC ? ['#6a6e72', '#393c3f', '#232528'] : ['#ffffff', '#d2d5d8', '#9b9fa3']); z.fillRect(0, 0, tw, th); raspalla(z, 0, 0, tw, th, FOSC ? 0.08 : 0.12); z.fillStyle = `rgba(255,255,255,${FOSC ? 0.45 : 0.95})`; z.fillRect(0, 0, tw, Math.max(1, R * 0.009)); z.restore();
      ['ERASE', 'REC', 'PLAY'].forEach((t, i) => gravat(z, t, caps[i] - g.tapa[0], th * 0.55, R * 0.052));
      for (const [X, Y] of g.bra) { f.fillStyle = 'rgba(0,0,0,.3)'; cercle(f, X, Y + R * 0.012, R * 0.07); f.fill(); f.fillStyle = voltant(f, X, Y, 0.5, ['#7d8185', '#eef0f1', '#6f7377', '#d7dadc', '#7d8185']); cercle(f, X, Y, R * 0.06); f.fill(); }
      const mida = S * 0.032, sep = S * 0.014;
      if (aj) { const vw = (pw - m * 0.7) / 2, vh = Math.min(vw * 0.72, ph * 0.42); vus = [0, 1].map(i => creaVu(P, px + i * (vw + m * 0.7), py, vw, vh, i ? TXT('Dret') : TXT('Esquerre'))); const y0 = py + vh + m * 0.8, kh = ph * 0.17, r = Math.min(ph * 0.115, pw * 0.1); g.info = [px, y0, pw - r * 3.4, ph - vh - kh - m * 1.7]; mandos.init(f, [{ id: 'volum', nom: TXT('Volum'), x: px + pw - r * 1.4, y: y0 + r * 1.2, r }], filaTecles(['anterior', 'enrere', 'sona', 'endavant', 'seguent'], px, py + ph - kh, pw, kh, sep), mida); }
      else { const kh = ph * 0.3, vh = ph - kh - m * 0.7, vw = Math.min(vh * 1.4, pw * 0.27), r = Math.min(vh * 0.3, pw * 0.085); vus = [0, 1].map(i => creaVu(P, px + i * (vw + sep), py, vw, vh, i ? TXT('D') : TXT('E'))); const ix = px + 2 * vw + sep + m * 0.6; g.info = [ix, py, px + pw - ix - r * 2.9, vh]; mandos.init(f, [{ id: 'volum', nom: '', x: px + pw - r * 1.3, y: py + vh / 2, r }], filaTecles(['anterior', 'enrere', 'sona', 'endavant', 'seguent'], px, py + ph - kh, pw, kh, sep), mida); }
      vus.forEach(q => q.pinta(f)); const [ix, iy, iw, ih] = g.info; finestraNegra(f, ix, iy, iw, ih, S * 0.01, S * 0.006, FOSC);
      plat = new Path2D(); plat.arc(0, 0, R * 0.985, 0, 7);
      for (let i = 0; i < 3; i++) {
        const a = i * P2 / 3, q = 0.7, r0 = R * 0.385, r1 = R * 0.885, e = 0.075, b = a + Math.PI / 3;
        plat.moveTo(Math.cos(a - q + e) * r1, Math.sin(a - q + e) * r1); plat.arc(0, 0, r1, a - q + e, a + q - e); plat.quadraticCurveTo(Math.cos(a + q) * r1, Math.sin(a + q) * r1, Math.cos(a + q) * r1 * 0.92, Math.sin(a + q) * r1 * 0.92); plat.lineTo(Math.cos(a + 0.47) * r0 * 1.08, Math.sin(a + 0.47) * r0 * 1.08); plat.quadraticCurveTo(Math.cos(a + 0.45) * r0, Math.sin(a + 0.45) * r0, Math.cos(a + 0.36) * r0, Math.sin(a + 0.36) * r0); plat.arc(0, 0, r0, a + 0.36, a - 0.36, true); plat.quadraticCurveTo(Math.cos(a - 0.45) * r0, Math.sin(a - 0.45) * r0, Math.cos(a - 0.47) * r0 * 1.08, Math.sin(a - 0.47) * r0 * 1.08); plat.lineTo(Math.cos(a - q) * r1 * 0.92, Math.sin(a - q) * r1 * 0.92); plat.quadraticCurveTo(Math.cos(a - q) * r1, Math.sin(a - q) * r1, Math.cos(a - q + e) * r1, Math.sin(a - q + e) * r1); plat.closePath();
        const ox = Math.cos(b) * R * 0.8, oy = Math.sin(b) * R * 0.8; plat.moveTo(ox + R * 0.035, oy); plat.arc(ox, oy, R * 0.035, 0, 7);
      }
      const n = Math.ceil(R * 2), fet = color => { const l = nouLlenc(n, n), c = l.getContext('2d'); c.translate(n / 2, n / 2); c.fillStyle = color; c.fill(plat, 'evenodd'); return l; }, det = Math.min(n, 900);
      mascara = fet('#fff'); ombra = fet('#000'); gruix = fet(FOSC ? '#0b0c0d' : '#4d5155'); disc = pintaDisc(det); cinta = pintaCinta(det); boto = pintaBoto(Math.max(24, Math.min(400, Math.ceil(R * 0.46)))); tmp = nouLlenc(n, n); tc = tmp.getContext('2d');
    },
    draw(d) {
      const { R, x, y, yh, bra, cab, k, tapa: [tx, ty] } = g, a = avanc(d), w = motor(d), n = tmp.width, rs = [1 - a, a].map(q => R * Math.sqrt(0.17 + 0.6 * q)), fi = Math.max(0.7, R * 0.006); ctx.drawImage(fons, 0, 0); pitja += ((d.sona ? 1 : 0) - pitja) * Math.min(1, d.dt * 9); eix += w * 9;
      comptador(ctx, ...k, d.temps * 0.45 % 1000);
      x.forEach((X, i) => {
        dura[i] = (dura[i] - w * 0.95 * R / rs[i]) % P2; ctx.fillStyle = 'rgba(0,0,0,.5)'; cercle(ctx, X + R * 0.012, y + R * 0.022, rs[i] * 1.012); ctx.fill();
        ctx.save(); cercle(ctx, X, y, rs[i]); ctx.clip(); ctx.drawImage(cinta, X - R * 0.89, y - R * 0.89, R * 1.78, R * 1.78); ctx.translate(X, y); ctx.rotate(dura[i]); ctx.strokeStyle = 'rgba(255,214,180,.1)'; ctx.lineWidth = fi; for (const [q, l0, l1] of [[0.3, 0.42, 0.74], [1.9, 0.5, 0.87], [3.1, 0.42, 0.6], [4.6, 0.45, 0.8]]) { ctx.beginPath(); ctx.moveTo(Math.cos(q) * R * l0, Math.sin(q) * R * l0); ctx.lineTo(Math.cos(q + 0.05) * R * l1, Math.sin(q + 0.05) * R * l1); ctx.stroke(); } ctx.restore();
        ctx.strokeStyle = degradat(ctx, X - R, y - R, X + R, y + R, ['rgba(255,205,165,.55)', 'rgba(0,0,0,.5)']); ctx.lineWidth = fi; cercle(ctx, X, y, rs[i] - fi / 2); ctx.stroke();
      });
      const tremola = d.sona ? Math.sin(d.t * 7.3) * 0.012 + Math.sin(d.t * 2.1) * 0.02 : 0, ang = [braE(d.sona ? 0.42 + tremola : 0.72, d.dt), braD(d.sona ? 0.42 - tremola : 0.8, d.dt)], L = R * 0.29, punta = bra.map(([X, Y, s], i) => [X + s * Math.cos(ang[i]) * L, Y - Math.sin(ang[i]) * L]);
      const guies = [[g.cx - R * 0.72, yh - R * 0.052], [g.cx + R * 0.72, yh - R * 0.052]], rg = R * 0.052;
      const cami = [tangent(punta[0][0] - rg, punta[0][1], x[0], y, rs[0], 1), [punta[0][0] - rg * 0.9, punta[0][1]], [punta[0][0], punta[0][1] + rg], [guies[0][0], yh], [g.caps[0], yh + R * 0.004], [g.caps[2], yh + R * 0.004], [cab, yh], [guies[1][0], yh], [punta[1][0], punta[1][1] + rg], [punta[1][0] + rg * 0.9, punta[1][1]], tangent(punta[1][0] + rg, punta[1][1], x[1], y, rs[1], -1)];
      for (const [o, q, t] of [[R * 0.022, 0.026, 'rgba(0,0,0,.35)'], [0, 0.021, P.paper ? '#222' : '#39241a'], [-R * 0.005, 0.005, 'rgba(255,214,180,.6)']]) { ctx.strokeStyle = t; ctx.lineWidth = Math.max(0.6, R * q); ctx.lineJoin = 'round'; ctx.beginPath(); cami.forEach(p => ctx.lineTo(p[0], p[1] + o)); ctx.stroke(); }
      bra.forEach(([X, Y], i) => {
        const [A, B] = punta[i]; for (const [o, q, t] of [[R * 0.02, 0.036, 'rgba(0,0,0,.35)'], [0, 0.034, '#6f7377'], [-R * 0.005, 0.018, '#f2f3f4']]) { ctx.strokeStyle = t; ctx.lineWidth = R * q; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X, Y + o); ctx.lineTo(A, B + o); ctx.stroke(); } ctx.lineCap = 'butt';
        ctx.fillStyle = degradat(ctx, X - R * 0.04, Y - R * 0.04, X + R * 0.04, Y + R * 0.04, ['#ffffff', '#7b7f83']); cercle(ctx, X, Y, R * 0.036); ctx.fill(); corro(ctx, A, B, rg, -eix * 1.2);
      });
      guies.forEach(([X, Y]) => corro(ctx, X, Y, rg, eix * 1.2));
      const rc = R * 0.026, rp = R * 0.074, Yp = yh + R * 0.01 + rp + (1 - pitja) * R * 0.045; ctx.fillStyle = degradat(ctx, cab - rc, 0, cab + rc, 0, ['#5b5f63', '#ffffff', '#70747a']); cercle(ctx, cab, yh - R * 0.01 - rc, rc); ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,.6)'; cercle(ctx, cab + rp * 0.1, Yp + rp * 0.16, rp); ctx.fill(); ctx.fillStyle = voltant(ctx, cab, Yp, 0.5, ['#1b1c1e', '#4e5154', '#131415', '#37393c', '#0d0e0f', '#45484b', '#1b1c1e']); cercle(ctx, cab, Yp, rp); ctx.fill();
      ctx.fillStyle = voltant(ctx, cab, Yp, 0.5, ['#8d9195', '#fff', '#7c8084', '#e4e6e7', '#8d9195']); cercle(ctx, cab, Yp, rp * 0.5); ctx.fill(); ctx.save(); ctx.translate(cab, Yp); ctx.rotate(-eix * 0.8); ctx.fillStyle = '#26282a'; ctx.fillRect(-rp * 0.34, -rp * 0.06, rp * 0.68, rp * 0.12); ctx.restore();
      ctx.drawImage(tapa, tx - R * 0.05, ty - R * 0.03);
      x.forEach((X, i) => {
        const gira = (c, l, X, Y) => { c.save(); c.translate(X, Y); c.rotate(dura[i]); c.drawImage(l, -n / 2, -n / 2); c.restore(); };
        ctx.globalAlpha = 0.2; gira(ctx, ombra, X + R * 0.03, y + R * 0.055); ctx.globalAlpha = 0.34; gira(ctx, ombra, X + R * 0.02, y + R * 0.036); ctx.globalAlpha = 1; gira(ctx, gruix, X + R * 0.006, y + R * 0.012);
        tc.globalCompositeOperation = 'copy'; tc.drawImage(disc, 0, 0, n, n); tc.globalCompositeOperation = 'destination-in'; gira(tc, mascara, n / 2, n / 2); ctx.drawImage(tmp, X - n / 2, y - n / 2);
        ctx.save(); ctx.translate(X, y); const p = new Path2D(); p.addPath(plat, new DOMMatrix().rotate(dura[i] * 180 / Math.PI)); ctx.strokeStyle = degradat(ctx, -R * 0.8, -R * 0.8, R * 0.8, R * 0.8, FOSC ? ['rgba(255,255,255,.55)', 'rgba(255,255,255,.12)', 'rgba(255,255,255,.3)'] : ['#ffffff', 'rgba(255,255,255,.35)', 'rgba(255,255,255,.9)']); ctx.lineWidth = Math.max(0.8, R * 0.009); ctx.stroke(p);
        ctx.rotate(dura[i]); ctx.fillStyle = ctx.strokeStyle = FOSC ? 'rgba(225,227,229,.85)' : 'rgba(38,40,43,.8)'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let q = 0; q < 3; q++) {
          ctx.save(); ctx.rotate(q * P2 / 3 + Math.PI / 3 + Math.PI / 2); ctx.font = `700 ${R * 0.06}px ${LLETRA}`; ctx.fillText(['1800 ft', '26,5 cm', TXT('Estèreo')][q], 0, -R * 0.62); ctx.font = `${R * 0.04}px ${LLETRA}`; ctx.fillText(['550 m', 'NAB', '4 / 2'][q], 0, -R * 0.545);
          ctx.lineWidth = Math.max(0.5, R * 0.005); ctx.beginPath(); for (let j = 0; j <= 8; j++) { const b = (j - 4) * 0.045, r0 = R * 0.915, r1 = R * (j % 4 ? 0.9 : 0.885); ctx.moveTo(Math.sin(b) * r0, -Math.cos(b) * r0); ctx.lineTo(Math.sin(b) * r1, -Math.cos(b) * r1); } ctx.stroke();
          ctx.translate(0, -R * 0.29); ctx.rotate(-dura[i] - q * P2 / 3 - Math.PI * 5 / 6); ctx.fillStyle = 'rgba(0,0,0,.4)'; cercle(ctx, R * 0.004, R * 0.008, R * 0.026); ctx.fill(); ctx.fillStyle = degradat(ctx, -R * 0.02, -R * 0.02, R * 0.02, R * 0.02, ['#ffffff', '#7f8387']); cercle(ctx, 0, 0, R * 0.023); ctx.fill(); ctx.restore();
        }
        ctx.restore();
        const rb = R * 0.23; ctx.fillStyle = 'rgba(0,0,0,.45)'; cercle(ctx, X + R * 0.012, y + R * 0.024, rb * 1.02); ctx.fill(); ctx.drawImage(boto, X - rb, y - rb, rb * 2, rb * 2); ctx.save(); ctx.translate(X, y); ctx.rotate(dura[i]); ctx.strokeStyle = 'rgba(0,0,0,.42)'; ctx.lineWidth = Math.max(0.5, rb * 0.028); ctx.beginPath(); for (let j = 0; j < 48; j++) { const b = j * P2 / 48; ctx.moveTo(Math.cos(b) * rb * 0.91, Math.sin(b) * rb * 0.91); ctx.lineTo(Math.cos(b) * rb * 0.99, Math.sin(b) * rb * 0.99); } ctx.stroke();
        for (let q = 0; q < 3; q++) { ctx.rotate(P2 / 3); ctx.fillStyle = '#0a0b0c'; arrodonit(ctx, -rb * 0.1, -rb * 0.87, rb * 0.2, rb * 0.5, rb * 0.07); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = Math.max(0.4, rb * 0.018); ctx.stroke(); ctx.fillStyle = '#c9ccd0'; arrodonit(ctx, -rb * 0.045, -rb * 0.8, rb * 0.09, rb * 0.36, rb * 0.04); ctx.fill(); } ctx.restore();
        ctx.fillStyle = '#050505'; cercle(ctx, X, y, rb * 0.25); ctx.fill(); ctx.fillStyle = voltant(ctx, X, y, 0.5, ['#8d9195', '#fff', '#7c8084', '#e9ebec', '#6d7175', '#fff', '#8d9195']); cercle(ctx, X, y, rb * 0.2); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.9)'; cercle(ctx, X - rb * 0.05, y - rb * 0.07, rb * 0.05); ctx.fill();
      });
      vus[0].mou(ctx, d, d.nivell.esq); vus[1].mou(ctx, d, d.nivell.dre);
      const [ix, iy, iw, ih] = g.info, q = Math.min(ih * 0.2, iw * 0.13), ON = P.paper ? '#fff' : P.serie ? '#ffd9a0' : P.c(80), [t, ar] = partsTitol(d); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = ON; ctx.font = `600 ${q}px ${LLETRA}`; textDins(ctx, t, ix + q * 0.7, iy + ih * 0.22, iw - q * 1.4); ctx.globalAlpha = 0.65; ctx.font = `${q * 0.8}px ${LLETRA}`; textDins(ctx, ar, ix + q * 0.7, iy + ih * 0.46, iw - q * 1.4); ctx.globalAlpha = 1; segmentsDe(ctx, minutsSegons(d.temps), ix + q * 0.8, iy + ih * 0.66, Math.min(ih * 0.22, q * 1.3));
      mandos.draw(ctx, d);
    },
    zones: () => mandos.zones(), destroy() { fons = vus = plat = disc = mascara = ombra = gruix = cinta = boto = tapa = tmp = tc = null; },
  };
}
function estilMinicadena(P, v = 0) {
  const FOSC = v === 1, TO = FOSC ? '#d8b978' : '#453a28', N = 26, P2 = Math.PI * 2, TECLES = ['anterior', 'enrere', 'sona', 'endavant', 'seguent'], motor = creaMotor(), entrada = creaEntrada();
  const AMBRE = P.paper ? ['#f4f2ea', '#d9d6ca', '#b5b2a6'] : P.serie ? ['#ffd98c', '#ffae3d', '#e07a12'] : [P.c(88), P.c(70), P.c(48)], TINTA = P.paper ? '#1c1c18' : P.serie ? '#3a1703' : P.c(10), LLUM = P.paper ? '#fff' : P.serie ? '#ffb347' : P.viu;
  let ctx, W, H, g, fons, vidre, frontCalaix, poms, tecles, gir = 0, prem = {}, estat = [0, 0], pics = [[0, 0], [0, 0]];
  const grava = (c, t, x, y, mida, ample, al = 'center') => { c.textAlign = al; c.textBaseline = 'middle'; c.font = `600 ${mida}px ${LLETRA}`; const a = c.measureText(t).width; if (ample && a > ample) c.font = `600 ${mida * ample / a}px ${LLETRA}`; c.fillStyle = FOSC ? 'rgba(0,0,0,.7)' : 'rgba(255,255,255,.7)'; c.fillText(t, x, y + Math.max(0.7, mida * 0.07)); c.fillStyle = TO; c.fillText(t, x, y); };
  const xapa = (c, x, y, w, h) => { c.fillStyle = degradat(c, x, y, x + w * 0.25, y + h, FOSC ? ['#3a3b3d', '#1f2022', '#2a2b2d', '#151617'] : ['#f1e9d6', '#d6cab0', '#e6dcc5', '#bfb296']); c.fillRect(x, y, w, h); raspalla(c, x, y, w, h, FOSC ? 0.05 : 0.09); };
  function pintaDisc(c, x, y, rx, ry, a) {
    c.save(); c.translate(x, y); c.fillStyle = 'rgba(0,0,0,.5)'; c.beginPath(); c.ellipse(0, ry * 0.12 + 2, rx * 1.01, ry * 1.04, 0, 0, P2); c.fill(); c.fillStyle = degradat(c, -rx, 0, rx, 0, ['#8d9296', '#eef1f3', '#a5aaae', '#ffffff', '#8f9498']); c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, P2); c.fill(); c.clip(); c.scale(1, ry / rx);
    const tons = P.paper ? ['#fff', '#777', '#fff', '#777'] : ['hsla(190,90%,60%,.55)', 'hsla(290,80%,66%,.4)', 'hsla(48,95%,62%,.5)', 'hsla(130,70%,58%,.4)']; tons.forEach((t, i) => { for (const s of [0, Math.PI]) { const b = -0.5 + i * 0.62 + s + Math.sin(a + i) * 0.16; c.fillStyle = t; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, rx, b, b + 0.2); c.fill(); } });
    c.strokeStyle = 'rgba(40,50,58,.16)'; c.lineWidth = rx * 0.006; for (let r = 0.45; r < 0.97; r += 0.07) { cercle(c, 0, 0, rx * r); c.stroke(); }
    c.fillStyle = '#c9ced2'; cercle(c, 0, 0, rx * 0.34); c.fill(); c.rotate(a); c.fillStyle = 'rgba(30,36,42,.65)'; for (let i = 0; i < 3; i++) { c.rotate(P2 / 3); c.fillRect(rx * 0.2, -rx * 0.02, rx * 0.1, rx * 0.04); } c.fillStyle = '#131416'; cercle(c, 0, 0, rx * 0.12); c.fill(); c.restore();
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height; const S = Math.min(W, H), aj = W >= H * 1.35, m = S * 0.05, fi = Math.max(1, S * 0.0026), fw = Math.max(S * 0.06, Math.min(W * 0.035, S * 0.1)), X0 = fw, A = W - 2 * fw;
      fons = nouLlenc(W, H); const f = fons.getContext('2d'); xapa(f, X0, 0, A, H); const ll = f.createRadialGradient(W * 0.35, 0, 0, W * 0.35, 0, W * 0.6); ll.addColorStop(0, `rgba(255,255,255,${FOSC ? 0.1 : 0.4})`); ll.addColorStop(1, 'rgba(255,255,255,0)'); f.fillStyle = ll; f.fillRect(X0, 0, A, H);
      for (const x of [0, W - fw]) { const t = nouLlenc(H, fw); fusta(t.getContext('2d'), H, fw); f.save(); f.translate(x + fw, 0); f.rotate(Math.PI / 2); f.drawImage(t, 0, 0); f.restore(); f.fillStyle = degradat(f, x, 0, x + fw, 0, ['rgba(48,8,4,.74)', 'rgba(84,20,10,.5)', 'rgba(110,34,18,.4)', 'rgba(34,5,2,.78)']); f.fillRect(x, 0, fw, H); }
      f.fillStyle = 'rgba(0,0,0,.5)'; f.fillRect(X0 - fi, 0, fi * 1.5, H); f.fillRect(X0 + A - fi * 0.5, 0, fi * 1.5, H); f.fillStyle = `rgba(255,255,255,${FOSC ? 0.25 : 0.8})`; f.fillRect(X0 + fi, 0, A - 2 * fi, fi * 1.3); f.fillRect(X0 + fi, 0, fi, H);
      const ix = X0 + m, iw = A - 2 * m, h1 = aj ? H * 0.36 : H * 0.3, yl = m + h1 + m * 0.5;
      f.fillStyle = 'rgba(0,0,0,.55)'; f.fillRect(X0, yl, A, fi * 1.6); f.fillStyle = `rgba(255,255,255,${FOSC ? 0.16 : 0.75})`; f.fillRect(X0, yl + fi * 1.6, A, fi);
      const cw = aj ? iw * 0.6 : iw, ch = aj ? h1 : h1 * 0.64, cx = ix, cy = m * 0.8; g = { S, calaix: { x: cx, y: cy, w: cw, h: ch, hb: ch * 0.36 } };
      f.fillStyle = degradat(f, 0, cy - fi * 3, 0, cy + ch + fi * 3, FOSC ? ['#000', '#6a6c6f'] : ['#7c705a', '#fffaf0']); arrodonit(f, cx - fi * 3, cy - fi * 3, cw + fi * 6, ch + fi * 6, S * 0.016); f.fill(); f.fillStyle = degradat(f, 0, cy, 0, cy + ch, ['#070707', '#1a1817', '#0c0b0a']); arrodonit(f, cx, cy, cw, ch, S * 0.012); f.fill();
      { const hb = g.calaix.hb, l = frontCalaix = nouLlenc(cw, hb), c = l.getContext('2d'); c.save(); arrodonit(c, 0, 0, cw, hb, S * 0.008); c.clip(); xapa(c, 0, 0, cw, hb); c.fillStyle = degradat(c, 0, 0, 0, hb, [`rgba(255,255,255,${FOSC ? 0.22 : 0.65})`, 'rgba(255,255,255,0)', 'rgba(0,0,0,.2)']); c.fillRect(0, 0, cw, hb); c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(0, 0, cw, fi); c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(0, hb - fi, cw, fi); c.restore(); grava(c, TXT('Disc compacte').toUpperCase(), cw / 2, hb * 0.52, Math.min(hb * 0.36, cw * 0.034), cw * 0.6); }
      { const c = (vidre = nouLlenc(cw, ch)).getContext('2d'); arrodonit(c, 0, 0, cw, ch, S * 0.012); c.clip(); c.fillStyle = 'rgba(20,14,8,.16)'; c.fillRect(0, 0, cw, ch); c.fillStyle = degradat(c, 0, 0, 0, ch * 0.22, ['rgba(0,0,0,.75)', 'rgba(0,0,0,0)']); c.fillRect(0, 0, cw, ch * 0.22); if (!P.paper) for (const [a, w, t] of [[0.12, 0.13, 0.12], [0.28, 0.025, 0.09], [0.78, 0.07, 0.07]]) { c.fillStyle = `rgba(255,255,255,${t})`; c.beginPath(); c.moveTo(cw * a + ch * 0.4, 0); c.lineTo(cw * (a + w) + ch * 0.4, 0); c.lineTo(cw * (a + w), ch); c.lineTo(cw * a, ch); c.fill(); } }
      const tx = aj ? cx + cw + m * 1.1 : ix, tw = ix + iw - tx, th = aj ? ch * 0.4 : h1 * 0.24, ty = aj ? cy + ch - th : cy + ch + m * 0.55, kw = tw / TECLES.length; if (aj) { grava(f, TXT('So digital').toUpperCase(), tx + tw / 2, cy + ch * 0.2, S * 0.036, tw * 0.8); f.fillStyle = TO; f.globalAlpha = 0.5; f.fillRect(tx, cy + ch * 0.37, tw, fi); f.globalAlpha = 1; }
      f.fillStyle = degradat(f, 0, ty - fi * 2, 0, ty + th + fi * 2, FOSC ? ['#000', '#5d5f62'] : ['#85795f', '#fffaf0']); arrodonit(f, tx - fi * 2, ty - fi * 2, tw + fi * 4, th + fi * 4, th * 0.14); f.fill(); f.fillStyle = '#0d0c0a'; arrodonit(f, tx, ty, tw, th, th * 0.11); f.fill(); tecles = TECLES.map((id, i) => ({ id, x: tx + i * kw, y: ty, w: kw, h: th }));
      const y0 = yl + m * 0.7, hb = H - m * 0.8 - y0, r = aj ? Math.min(hb * 0.34, iw * 0.12) : Math.min(hb * 0.19, iw * 0.15), dx = aj ? ix + r * 3.15 : ix, dw = aj ? iw - r * 6.3 : iw, dh = aj ? hb * 0.94 : hb - r * 2.9 - m * 0.5, dy = aj ? y0 + (hb - dh) / 2 : y0, mida = S * 0.031, yp = aj ? y0 + hb * 0.45 : y0 + hb - r * 1.75;
      poms = [['greus', TXT('GREUS'), aj ? ix + r * 1.42 : ix + iw * 0.25], ['volum', TXT('VOLUM'), aj ? ix + iw - r * 1.42 : ix + iw * 0.75]].map(([id, nom, x]) => ({ id, nom, x, y: yp, r }));
      for (const o of poms) {
        f.strokeStyle = TO; f.lineWidth = fi; for (let i = 0; i <= 30; i++) { const a = -2.35 + i * 4.7 / 30, k1 = r * (i % 5 ? 1.27 : 1.34); f.beginPath(); f.moveTo(o.x + Math.sin(a) * r * 1.2, o.y - Math.cos(a) * r * 1.2); f.lineTo(o.x + Math.sin(a) * k1, o.y - Math.cos(a) * k1); f.stroke(); }
        f.fillStyle = voltant(f, o.x, o.y, 0.5, o.id === 'volum' && !P.paper ? ['#8a6220', '#ffe9ac', '#b5893a', '#f4d684', '#7a5418', '#e8c56c', '#8a6220'] : ['#6f7377', '#f4f5f6', '#8d9195', '#dfe1e3', '#62666a', '#e9ebec', '#6f7377']); cercle(f, o.x, o.y, r * 1.12); f.fill(); f.strokeStyle = 'rgba(0,0,0,.45)'; f.lineWidth = fi; f.stroke();
        pintaPom(f, o.x, o.y, r * 0.98, false, undefined, true); grava(f, o.nom, o.x, o.y + r * 1.36 + mida * 0.45, mida);
      }
      f.fillStyle = degradat(f, 0, dy - fi * 4, 0, dy + dh + fi * 4, FOSC ? ['#000', '#75777a'] : ['#6d614b', '#fffbf2']); arrodonit(f, dx - fi * 4, dy - fi * 4, dw + fi * 8, dh + fi * 8, S * 0.018); f.fill(); f.fillStyle = '#120c06'; arrodonit(f, dx - fi, dy - fi, dw + fi * 2, dh + fi * 2, S * 0.013); f.fill();
      f.save(); arrodonit(f, dx, dy, dw, dh, S * 0.011); f.clip(); const q = f.createRadialGradient(dx + dw / 2, dy + dh * 0.55, 0, dx + dw / 2, dy + dh * 0.55, dw * 0.62); q.addColorStop(0, AMBRE[0]); q.addColorStop(0.5, AMBRE[1]); q.addColorStop(1, AMBRE[2]); f.fillStyle = q; f.fillRect(dx, dy, dw, dh); f.fillStyle = degradat(f, 0, dy, 0, dy + dh * 0.12, ['rgba(60,20,0,.5)', 'rgba(60,20,0,0)']); f.fillRect(dx, dy, dw, dh * 0.12);
      const p = Math.min(dw / 100, dh / 62), vv = dh / 62; g.d = { x: dx, y: dy, w: dw, h: dh, p, v: vv }; g.n = { x: dx + 11 * p, w: dw - 17 * p, h: Math.min(vv * 5, p * 8), y: [dy + vv * 43, dy + vv * 51.5] }; f.fillStyle = 'rgba(70,25,0,.1)'; for (const yy of g.n.y) for (let i = 0; i < N; i++) f.fillRect(g.n.x + i * g.n.w / N, yy, g.n.w / N * 0.74, g.n.h);
      f.fillStyle = TINTA; f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `700 ${p * 4.8}px ${LLETRA}`; [TXT('E'), TXT('D')].forEach((t, i) => f.fillText(t, dx + 6.5 * p, g.n.y[i] + g.n.h / 2)); if (!P.paper) { f.fillStyle = 'rgba(255,255,255,.13)'; f.beginPath(); f.moveTo(dx, dy); f.lineTo(dx + dw * 0.42, dy); f.lineTo(dx + dw * 0.24, dy + dh); f.lineTo(dx, dy + dh); f.fill(); } f.restore();
    },
    draw(d) {
      const { calaix: k, d: e, n } = g, { p, v: q } = e; ctx.drawImage(fons, 0, 0); gir = (gir + motor(d) * 5) % P2;
      for (const t of tecles) {
        const s = Math.max(1, t.h * 0.05), o = prem[t.id] = (prem[t.id] || 0) + ((d.tecla === t.id ? 1 : 0) - (prem[t.id] || 0)) * Math.min(1, d.dt * 20), viu = t.id === 'sona' && d.sona; ctx.fillStyle = viu ? degradat(ctx, 0, t.y, 0, t.y + t.h, [AMBRE[0], AMBRE[1]]) : degradat(ctx, 0, t.y, 0, t.y + t.h, FOSC ? ['#55585b', '#34373a', '#26282a'] : ['#fffaf0', '#e9dfc9', '#c6b99c']); arrodonit(ctx, t.x + s, t.y + s + o * s, t.w - 2 * s, t.h - 2 * s, t.h * 0.08); ctx.fill(); if (o > 0.02) { ctx.fillStyle = `rgba(0,0,0,${o * 0.2})`; ctx.fill(); }
        ctx.fillStyle = viu ? TINTA : TO; simbolTecla(ctx, t.id === 'sona' && d.sona ? 'pausa' : t.id, t.x + t.w / 2, t.y + t.h / 2 + o * s, Math.min(t.h * 0.2, t.w * 0.14));
      }
      const [titol, art] = partsTitol(d), mx = e.x + 6 * p, ma = e.w - 12 * p; ctx.fillStyle = TINTA; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.font = `700 ${Math.min(p * 10, q * 9)}px ${LLETRA}`; textDins(ctx, titol, mx, e.y + q * 9.5, ma); ctx.font = `${Math.min(p * 6.4, q * 6)}px ${LLETRA}`; ctx.globalAlpha = 0.8; textDins(ctx, art, mx, e.y + q * 18.5, ma); ctx.globalAlpha = 1;
      const t = minutsSegons(d.temps), hs = Math.min(q * 12.5, p * 17); segmentsDe(ctx, t, mx, e.y + q * 26, hs); const x0 = mx + ampleSegments(t, hs) + p * 6, wb = e.x + e.w - 6 * p - x0, a = avanc(d), yb = e.y + q * 26 + hs * 0.5; if (wb > p * 12) { ctx.strokeStyle = TINTA; ctx.lineWidth = Math.max(1, p * 0.5); arrodonit(ctx, x0, yb - q * 2, wb, q * 4, q * 0.8); ctx.stroke(); ctx.fillRect(x0 + p, yb - q * 2 + p, Math.max(0, (wb - 2 * p) * a), Math.max(1, q * 4 - 2 * p)); }
      [d.nivell.esq, d.nivell.dre].forEach((l, i) => { const z = pics[i]; if (l >= z[0]) { z[0] = l; z[1] = d.t + 0.9; } else if (d.t > z[1]) z[0] = Math.max(l, z[0] - d.dt * 0.5); const c = Math.round(l * N), b = Math.round(z[0] * N) - 1; for (let j = 0; j < N; j++) if (j < c || j === b) ctx.fillRect(n.x + j * n.w / N, n.y[i], n.w / N * 0.74, n.h); });
      [d.comandaments.greus, volumActual() * 2 - 1].forEach((x, i) => { const o = poms[i]; estat[i] += (x - estat[i]) * Math.min(1, d.dt * 18); marcaPom(ctx, o.x, o.y, o.r * 0.98, estat[i] * 2.35, '#2b2d30'); });
      const obert = 0, cx = k.x + k.w / 2; ctx.drawImage(vidre, k.x, k.y);
      const w = k.w * (0.985 + 0.045 * obert), h = k.hb * (1 + 0.12 * obert), yf = k.y + k.h - k.hb + obert * k.h * 0.2; if (obert) { ctx.fillStyle = `rgba(0,0,0,${0.4 * obert})`; ctx.fillRect(cx - w / 2 + 2, yf + h * 0.4, w, h * 0.85); } ctx.drawImage(frontCalaix, cx - w / 2, yf, w, h);
      ctx.fillStyle = d.sona ? LLUM : 'rgba(0,0,0,.4)'; const lx = cx + w * 0.45, ly = yf + h / 2, r = h * 0.07; if (d.sona && !P.paper) { ctx.save(); ctx.shadowColor = LLUM; ctx.shadowBlur = r * 3; cercle(ctx, lx, ly, r); ctx.fill(); ctx.restore(); } else { cercle(ctx, lx, ly, r); ctx.fill(); }
    },
    zones: () => [{ id: 'disseny', tipus: 'disseny', ...(({ x, y, w, h }) => ({ x, y, w, h }))(g.calaix) }, ...tecles.map(t => ({ ...t, tipus: 'tecla' })), ...poms.map(o => ({ id: o.id, tipus: 'pom', x: o.x - o.r * 1.2, y: o.y - o.r * 1.2, w: o.r * 2.4, h: o.r * 2.4 }))],
    destroy() { fons = vidre = frontCalaix = null; },
  };
}
function estilButxaca(P, v = 0) {
  const FOSC = v === 1, COS = FOSC ? ['#4a4c50', '#3a3c3f'] : ['#e6e7e8', '#cfd1d3'], RODA = FOSC ? '#2c2e31' : '#f7f7f8', MARCA = FOSC ? '#9a9da1' : '#8b8f93', PREM = FOSC ? '#1f2123' : '#e2e3e5';
  const ACCENT = P.serie ? '#ff6a3d' : P.viu, P2 = Math.PI * 2;
  let ctx, W, H, g, fons, prem = {}, onda = new Float32Array(48);
  function pintaCaratula(c, im, x, y, s, r) {
    c.save(); arrodonit(c, x, y, s, s, r); c.clip();
    if (im) { const k = Math.max(s / im.width, s / im.height); c.drawImage(im, x + (s - im.width * k) / 2, y + (s - im.height * k) / 2, im.width * k, im.height * k); }
    else { c.fillStyle = degradat(c, x, y, x + s, y + s, ['#3b3f45', '#24272b']); c.fillRect(x, y, s, s); c.strokeStyle = '#ffffff55'; c.lineWidth = s * 0.02; c.beginPath(); c.arc(x + s * 0.42, y + s * 0.64, s * 0.08, 0, P2); c.moveTo(x + s * 0.5, y + s * 0.64); c.lineTo(x + s * 0.5, y + s * 0.3); c.lineTo(x + s * 0.62, y + s * 0.36); c.stroke(); }
    c.restore();
  }
  return {
    init(canvas) {
      ctx = canvas.getContext('2d', { alpha: false }); W = canvas.width; H = canvas.height;
      const S = Math.min(W, H), aj = W >= H * 1.15, m = S * 0.06, r = S * 0.05;
      fons = nouLlenc(W, H); const f = fons.getContext('2d');
      f.fillStyle = degradat(f, 0, 0, 0, H, COS); f.fillRect(0, 0, W, H); granulat(f, 0, 0, W, H, FOSC ? 0.025 : 0.02);
      f.strokeStyle = FOSC ? '#ffffff14' : '#ffffffb0'; f.lineWidth = Math.max(1, S * 0.004); arrodonit(f, f.lineWidth / 2, f.lineWidth / 2, W - f.lineWidth, H - f.lineWidth, r); f.stroke();
      const R = aj ? Math.min(H * 0.36, W * 0.2) : Math.min(W * 0.32, H * 0.2), sw = aj ? W - 2 * m - R * 2 - m * 1.6 : W - 2 * m, sh = aj ? H - 2 * m : H - 2 * m - R * 2 - m * 1.4;
      const sc = { x: m, y: m, w: sw, h: sh, r: S * 0.03 }, rd = { x: aj ? W - m * 0.8 - R : W / 2, y: aj ? H / 2 : H - m * 0.7 - R, R };
      f.fillStyle = '#000'; arrodonit(f, sc.x - S * 0.006, sc.y - S * 0.006, sc.w + S * 0.012, sc.h + S * 0.012, sc.r + S * 0.006); f.fill();
      f.fillStyle = RODA; cercle(f, rd.x, rd.y, R); f.fill(); f.strokeStyle = FOSC ? '#00000060' : '#0000001a'; f.lineWidth = Math.max(1, S * 0.003); f.stroke();
      f.fillStyle = COS[0]; cercle(f, rd.x, rd.y, R * 0.36); f.fill(); f.strokeStyle = FOSC ? '#00000070' : '#00000018'; f.stroke();
      f.fillStyle = MARCA; for (const [id, a] of [['anterior', Math.PI], ['seguent', 0], ['sona', Math.PI / 2]]) simbolTecla(f, id, rd.x + Math.cos(a) * R * 0.7, rd.y + Math.sin(a) * R * 0.7, R * 0.075);
      f.textAlign = 'center'; f.textBaseline = 'middle'; f.font = `500 ${R * 0.13}px ${LLETRA}`; f.fillText('—  +', rd.x, rd.y - R * 0.7);
      g = { S, aj, sc, rd };
    },
    draw(d) {
      const { sc, rd, S } = g; ctx.drawImage(fons, 0, 0);
      ctx.save(); arrodonit(ctx, sc.x, sc.y, sc.w, sc.h, sc.r); ctx.clip(); ctx.fillStyle = '#0b0c0d'; ctx.fillRect(sc.x, sc.y, sc.w, sc.h);
      const p = sc.h * 0.08, ample = sc.w > sc.h * 1.25, cs = ample ? sc.h - 2 * p : Math.min(sc.w - 2 * p, sc.h * 0.5), cx = sc.x + p, cy = sc.y + p;
      pintaCaratula(ctx, d.caratula, cx, cy, cs, S * 0.014);
      const tx = ample ? cx + cs + p : cx, ty = ample ? cy : cy + cs + p * 0.8, tw = ample ? sc.x + sc.w - p - tx : sc.w - 2 * p, th = ample ? cs : sc.y + sc.h - p - ty, u = Math.min(th / 5.2, tw / 10);
      const [titol, art] = partsTitol(d); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#ffffff'; ctx.font = `600 ${u * 1.15}px ${LLETRA}`; textDins(ctx, titol, tx, ty + u * 1.5, tw);
      ctx.fillStyle = '#ffffff8c'; ctx.font = `400 ${u * 0.82}px ${LLETRA}`; textDins(ctx, art, tx, ty + u * 2.75, tw);
      const b = d.bandes(onda.length, 2.2), yl = ty + th * 0.6, al = th * 0.2; for (let i = 0; i < onda.length; i++) onda[i] += ((d.sona ? b[i] : 0) - onda[i]) * Math.min(1, d.dt * 12);
      ctx.beginPath(); for (let i = 0; i < onda.length; i++) { const x = tx + tw * i / (onda.length - 1), y = yl - onda[i] * al * (0.6 + 0.4 * Math.sin(i * 0.9 + d.t * 2)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = ACCENT; ctx.lineWidth = Math.max(1, u * 0.08); ctx.lineJoin = 'round'; ctx.stroke();
      const yb = ty + th - u * 1.1, a = avanc(d); ctx.fillStyle = '#ffffff26'; arrodonit(ctx, tx, yb, tw, u * 0.14, u * 0.07); ctx.fill(); ctx.fillStyle = '#fff'; arrodonit(ctx, tx, yb, Math.max(u * 0.14, tw * a), u * 0.14, u * 0.07); ctx.fill();
      ctx.fillStyle = '#ffffff8c'; ctx.font = `400 ${u * 0.62}px ${LLETRA}`; ctx.textBaseline = 'top'; ctx.fillText(minutsSegons(d.temps), tx, yb + u * 0.4); if (d.durada) { ctx.textAlign = 'right'; ctx.fillText('−' + minutsSegons(Math.max(0, d.durada - d.temps)), tx + tw, yb + u * 0.4); }
      ctx.restore();
      for (const [id, a] of [['anterior', Math.PI], ['seguent', 0], ['sona', Math.PI / 2]]) { const o = prem[id] = (prem[id] || 0) + ((d.tecla === id ? 1 : 0) - (prem[id] || 0)) * Math.min(1, d.dt * 18); if (o > 0.02) { ctx.globalAlpha = o * 0.5; ctx.fillStyle = PREM; ctx.beginPath(); ctx.arc(rd.x, rd.y, rd.R * 0.98, a - 0.6, a + 0.6); ctx.arc(rd.x, rd.y, rd.R * 0.4, a + 0.6, a - 0.6, true); ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = MARCA; simbolTecla(ctx, id, rd.x + Math.cos(a) * rd.R * 0.7, rd.y + Math.sin(a) * rd.R * 0.7, rd.R * 0.075); } }
      ctx.fillStyle = d.sona ? ACCENT : MARCA; ctx.globalAlpha = d.sona ? 0.9 : 0.4; cercle(ctx, rd.x, rd.y, rd.R * 0.035); ctx.fill(); ctx.globalAlpha = 1;
    },
    zones: () => { const { rd } = g, R = rd.R, q = R * 0.62; return [{ id: 'sona', tipus: 'tecla', x: rd.x - R * 0.36, y: rd.y - R * 0.36, w: R * 0.72, h: R * 0.72 }, { id: 'anterior', tipus: 'tecla', x: rd.x - R, y: rd.y - q / 2, w: R * 0.62, h: q }, { id: 'seguent', tipus: 'tecla', x: rd.x + R * 0.38, y: rd.y - q / 2, w: R * 0.62, h: q }, { id: 'sona', tipus: 'tecla', x: rd.x - q / 2, y: rd.y + R * 0.38, w: q, h: R * 0.62 }]; },
    destroy() { fons = null; },
  };
}
const BARRES = ['Amples', 'Normals', 'Fines'];
const serie = (h, s) => creaPaleta(h, s, { serie: true });
const ESTILS = [
  { id: 'radiocotxe', nom: 'Ràdio de cotxe', epoca: 'Anys 90', paleta: creaPaleta(112, 88, { serie: true, lcd: true }), crea: estilRadioCotxe },
  { id: 'butxaca', nom: 'Reproductor de butxaca', epoca: 'Avui', paleta: serie(16, 95), crea: estilButxaca, gris: true, variants: ['Alumini', 'Grafit'] },
  { id: 'casset', nom: 'Casset', epoca: 'Anys 80', paleta: serie(14, 90), crea: estilCasset, gris: true, variants: CASSETS.map(c => c.nom) },
  { id: 'platinanegra', nom: 'Platina negra', epoca: 'Anys 80', paleta: serie(38, 95), crea: estilPlatinaNegra, gris: true, variants: CASSETS.map(c => c.nom) },
  { id: 'platinablava', nom: 'Platina blava', epoca: 'Anys 80', paleta: serie(196, 95), crea: estilPlatinaBlava, gris: true, variants: CASSETS.map(c => c.nom), amagat: true },
  { id: 'bobines', nom: 'Magnetòfon de bobines', epoca: 'Anys 70', paleta: serie(40, 92), crea: estilBobines, gris: true, variants: ['Platejat', 'Negre'] },
  { id: 'vinil', nom: 'Vinil', epoca: 'Anys 70', paleta: serie(28, 95), crea: estilVinil, gris: true, variants: ['Fusta', 'Plat negre', 'Vinil de color'] },
  { id: 'cd', nom: 'Disc compacte', epoca: 'Anys 90', paleta: serie(190, 90), paletes: [serie(178, 90), serie(38, 90), serie(210, 90)], crea: estilCd, gris: true, variants: ['Platejat', 'Daurat', 'Amb etiqueta'] },
  { id: 'minicadena', nom: 'Minicadena', epoca: 'Anys 90', paleta: serie(34, 100), crea: estilMinicadena, gris: true, variants: ['Xampany', 'Negre'], amagat: true },
  { id: 'amplificador', nom: 'Amplificador', epoca: 'Anys 70', paleta: serie(40, 92), crea: estilAmplificador, gris: true, variants: ['Platejat', 'Xampany', 'Negre'] },
  { id: 'altaveus', nom: 'Altaveus', epoca: 'Anys 70', paleta: serie(32, 95), crea: estilAltaveus, gris: true, variants: ['Noguera', 'Negre', 'Blanc'], amagat: true },
  { id: 'valvules', nom: 'Vàlvules', epoca: 'Anys 50', paleta: serie(22, 100), crea: estilValvules3D, inicial: 1, gris: true, fi: true, variants: MODELS_VALVULES.map(m => m.nom) },
  { id: 'rack', nom: 'Rack', epoca: 'Estudi', paleta: serie(141, 85), crea: estilRack, gris: true, variants: ['Negre', 'Alumini', 'Blau', 'Cables'] },
  { id: 'paper', nom: 'Paper', epoca: 'Avui', paleta: serie(12, 65), crea: estilPaper, positiu: true, variants: ['Tinta', 'Retallat', 'Nit'] },
  { id: 'fluorescent', nom: 'Fluorescent', epoca: 'Anys 80', paleta: serie(174, 85), crea: estilFluorescent, variants: BARRES, amagat: true },
  { id: 'leds', nom: 'Llums LED', epoca: 'Anys 80', paleta: serie(110, 85), crea: estilLeds, variants: BARRES, amagat: true },
  { id: 'tubs', nom: 'Tubs de neó', epoca: 'Anys 60', paleta: serie(18, 100), crea: estilTubs, variants: BARRES, amagat: true },
  { id: 'lamines', nom: 'Discos que giren', epoca: 'Estacions', paleta: serie(54, 100), crea: estilLamines, variants: BARRES, amagat: true },
  { id: 'blocs', nom: 'Blocs 3D', epoca: 'Anys 90', paleta: serie(200, 80), crea: estilBlocs, variants: BARRES, amagat: true },
  { id: 'vuitbits', nom: '8 bits', epoca: 'Anys 80', paleta: serie(280, 80), crea: estil8bits, variants: BARRES, amagat: true },
  { id: 'escriptori', nom: 'Ordinador', epoca: 'Anys 90', paleta: serie(130, 80), crea: estilEscriptori, variants: BARRES, amagat: true },
  { id: 'fosfor', nom: 'Fòsfor', epoca: 'Anys 80', paleta: PALETES.verd.p, crea: estilFosfor, variants: BARRES, amagat: true },
  { id: 'lcd', nom: 'LCD de barres', epoca: 'Anys 2000', paleta: PALETES.blau.p, crea: estilLcd, variants: BARRES, amagat: true },
  { id: 'pixels', nom: 'Píxels LCD', epoca: 'Anys 90', paleta: PALETES.ambre.p, crea: estilPixels, positiu: true, amagat: true },
  { id: 'agulles', nom: 'Agulles', epoca: 'Anys 70', paleta: creaPaleta(42, 95), crea: estilAgulles, positiu: true, amagat: true },
].filter(e => !e.amagat);
const cssAplicacio = () => `
  :host { --llum: #5dff8f; --text: #e9ebec; --apagat: #9aa1a6; --fons: #08090a; --peca: #16181a; --vora: #303438;
    position: fixed; inset: 0; z-index: 100000; display: block; background: var(--fons); color: var(--text);
    font: 17px/1.3 ${LLETRA}; text-align: left; overflow: hidden; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
  * { box-sizing: border-box; }
  [hidden] { display: none !important; }
  button, select, input { font: inherit; color: inherit; }
  :focus-visible { outline: 2px solid var(--llum); outline-offset: 2px; }
  #pantalla { position: absolute; inset: 0; touch-action: none; }
  #pantalla canvas { display: block; width: 100%; height: 100%; }
  .amagat { cursor: none; }
  #barra { position: absolute; left: 0; right: 0; bottom: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 8px 10px;
    padding: 10px max(12px, env(safe-area-inset-right)) max(10px, env(safe-area-inset-bottom)) max(12px, env(safe-area-inset-left));
    background: #0d0f10f2; border-top: 1px solid var(--vora); transition: transform .25s ease-out, visibility .25s; }
  .amagat #barra { transform: translateY(100%); visibility: hidden; }
  #barra button, #barra select { min-height: 48px; padding: 0 12px; background: var(--peca); border: 1px solid var(--vora); border-radius: 5px; white-space: nowrap; }
  button { cursor: pointer; }
  #barra button:hover { border-color: var(--apagat); }
  #barra button[aria-pressed="true"] { border-color: var(--llum); color: var(--llum); }
  #barra button:disabled { opacity: .5; }
  .grup { display: flex; align-items: center; gap: 4px; }
  #barra .fletxa { width: 48px; padding: 0; font-size: 24px; }
  #nom { min-width: 8em; text-align: center; }
  .espai { flex: 1; }
  #barra label { display: flex; align-items: center; gap: 10px; color: var(--apagat); }
  #sensibilitat { width: 84px; height: 48px; margin: 0; accent-color: var(--llum); }
  #entrades { max-width: 190px; }
  #colors button, #colors label { width: 38px; min-height: 48px; padding: 0; background: none; border: 0; display: grid; place-items: center; cursor: pointer; }
  #colors i { display: block; width: 28px; height: 28px; border-radius: 4px; background: var(--mostra); border: 2px solid #0d0f10; box-shadow: 0 0 0 1px var(--vora); }
  #colors [aria-pressed="true"] i, #colors .tria i { box-shadow: 0 0 0 2px var(--text); }
  #colors label { position: relative; }
  #colors input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
  #colors label:focus-within i { outline: 2px solid var(--llum); outline-offset: 3px; }
  #galeria { position: absolute; inset: 0; overflow: auto; background: var(--fons); padding: clamp(14px, 3vmin, 34px); display: flex; flex-direction: column; }
  #galeria h1 { margin: 0 0 clamp(10px, 2vmin, 22px); font-size: 26px; font-weight: 600; }
  #reixa { flex: 1; display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(150px, 1fr); gap: clamp(10px, 2vmin, 24px); }
  .fitxa { display: flex; flex-direction: column; padding: 0; background: none; border: 0; text-align: left; }
  .fitxa .vidre { flex: 1; min-height: 0; width: 100%; position: relative; border: 1px solid var(--vora); border-radius: 7px; overflow: hidden; }
  .fitxa:hover .vidre, .fitxa.activa .vidre { border-color: var(--text); }
  .fitxa canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
  .fitxa .peu { width: 100%; padding: 7px 2px 0; display: flex; justify-content: space-between; gap: 10px; }
  .fitxa .peu span { color: var(--apagat); }
  @media (max-width: 1000px) { #reixa { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 480px) { #reixa { grid-template-columns: 1fr; grid-auto-rows: 200px; } }
  @media (max-width: 700px) { .espai { display: none; } }
  #ajustos { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: min(640px, 100%); max-height: 100%; overflow: auto; padding: 18px; display: flex; flex-direction: column; gap: 14px; background: #0d0f10f5; border: 1px solid var(--vora); border-radius: 8px; }
  #ajustos h2 { margin: 0; font-size: 22px; font-weight: 600; }
  #ajustos .filera { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
  #ajustos .filera .espai { display: block; }
  #ajustos button { min-height: 44px; padding: 0 13px; background: var(--peca); border: 1px solid var(--vora); border-radius: 5px; }
  #ajustos button[aria-pressed="true"] { border-color: var(--llum); color: var(--llum); }
  #ajustos label { display: flex; align-items: center; gap: 10px; color: var(--apagat); }
  #ajustos input { accent-color: var(--llum); cursor: pointer; }
  #tons { display: grid; gap: 6px; }
  #tons label { font-size: 19px; color: var(--text); }
  #tons label { display: grid; grid-template-columns: 4em 1fr 3.4em; }
  #tons input { width: 100%; height: 46px; margin: 0; }
  #tons b { text-align: right; font-variant-numeric: tabular-nums; }
  #deuBandes { display: grid; gap: 14px; }
  #bandes { display: grid; grid-template-columns: repeat(10, 1fr); text-align: center; font-size: 15px; font-variant-numeric: tabular-nums; }
  #bandes .banda { display: flex; flex-direction: column; align-items: center; }
  #bandes .guia { position: relative; width: 100%; height: 190px; }
  #bandes input { position: absolute; left: 50%; top: 50%; width: 184px; height: 34px; margin: 0; transform: translate(-50%, -50%) rotate(-90deg); touch-action: none; }
  #bandes span { color: var(--apagat); }
  .apagats #bandes, .apagats #presets, .apagats #tons, .apagats #nit { opacity: .45; }
  @media (max-width: 640px) { #ajustos { inset: 0; transform: none; border: 0; border-radius: 0; justify-content: center; } }
  #app { position: absolute; inset: 0; container-type: size; }
  :host(.dins:not(:fullscreen)) { position: absolute; z-index: 0; border-radius: 8px; }
  :host(.dins:not(:fullscreen)) #pantalla { top: 40px; bottom: var(--p-peu-alt); } :host(.dins:not(:fullscreen)) #llenc { border-radius: var(--p-radi); } :host(.dins:not(:fullscreen)) #pantalla { border-radius: var(--p-radi); box-shadow: var(--p-encaix); }
  :host(.dins:not(:fullscreen)) #pantalla::after { ${PEUS} top: 100%; }
  :host(.dins:not(:fullscreen)) #barra { top: 0; bottom: auto; height: 40px; padding: 3px 5px; gap: 4px; font-size: 14px; flex-wrap: nowrap; overflow: auto hidden; scrollbar-width: none; transform: none; visibility: visible; transition: none; }
  :host(.dins:not(:fullscreen)) #barra > * { flex-shrink: 0; }
  :host(.dins) { background: var(--p-fons); } :host(.dins:not(:fullscreen)) { background: var(--p-fons-marc, var(--p-fons)); } :host(.dins:not(:fullscreen)) #barra { background: none; border: 0; color: var(--p-lletres); }
  :host(.dins:not(:fullscreen)) #barra button:not([data-color]) { color: var(--p-tecla-text); background: var(--p-tecla); border-color: var(--p-tecla-vora); border-radius: min(var(--p-radi), 4px); font-family: var(--p-lletra); font-weight: 600; box-shadow: 0 1px 2px #0005, inset 0 1px #ffffff40; }
  :host(.dins:not(:fullscreen)) #barra button { min-height: 32px; padding: 0 9px; }
  :host(.dins:not(:fullscreen)) #barra .fletxa { width: 30px; padding: 0; font-size: 19px; }
  :host(.dins:not(:fullscreen)) #colors :is(button, label) { width: 22px; min-height: 32px; padding: 0; }
  :host(.dins:not(:fullscreen)) #colors { gap: 0; }
  :host(.dins:not(:fullscreen)) #nom { min-width: 6.4em; }
  :host(.dins:not(:fullscreen)) #barra .espai { display: block; }
  :host(.dins:not(:fullscreen)) #colors i { width: 18px; height: 18px; }
  :host(.dins:not(:fullscreen)) :is(#transport, #barra > label, #obreAjustos) { display: none; }
  :host(.dins:not(:fullscreen)) .amagat { cursor: default; }
  :host(.dins) #reixa { grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); grid-auto-rows: 118px; gap: 10px; font-size: 14px; flex: none; }
  @container (max-width: 660px) { #ajustos { inset: 0; transform: none; width: 100%; border: 0; border-radius: 0; } }
  #avis { position: absolute; top: max(16px, env(safe-area-inset-top)); left: 50%; transform: translateX(-50%); width: max-content; max-width: min(90vw, 560px);
    padding: 13px 18px; background: #16181af5; border: 1px solid var(--apagat); border-radius: 6px; line-height: 1.4; }`;
const HTML = `
  <div id="app">
    <div id="pantalla"><canvas id="llenc" aria-label="Visualitzador d'àudio"></canvas></div>
    <nav id="barra" aria-label="Controls">
      <button id="tanca" hidden>Tanca</button>
      <div class="grup" id="transport" hidden>
        <button data-fa="previousTrackButton">Anterior</button>
        <button data-fa="playPauseButton">Pausa</button>
        <button data-fa="nextTrackButton">Següent</button>
      </div>
      <button id="obreGaleria">Galeria</button>
      <div class="grup">
        <button class="fletxa" id="anterior" aria-label="Estil anterior">‹</button>
        <span id="nom"></span>
        <button class="fletxa" id="seguent" aria-label="Estil següent">›</button>
      </div>
      <button id="variant"></button>
      <button id="obreAjustos">So</button>
      <div class="grup" id="colors" role="group" aria-label="Color"></div>
      <span class="espai"></span>
      <button id="so" aria-pressed="false">So de la demo</button>
      <button id="entrada" aria-pressed="false">Entrada d'àudio</button>
      <select id="entrades" aria-label="Dispositiu d'entrada" hidden></select>
      <label>Sensibilitat <input id="sensibilitat" type="range" min="-12" max="12" step="1" value="0"></label>
      <button id="completa" aria-pressed="false">Pantalla completa</button>
    </nav>
    <section id="galeria" aria-label="Galeria d'estils" hidden><h1>Tria una pantalla</h1><div id="reixa"></div></section>
    <section id="ajustos" role="dialog" aria-label="Ajustos de so" hidden>
      <div class="filera"><h2>Ajustos de so</h2><span class="espai"></span><button id="eqActiu"></button><button id="tancaAjustos">Fet</button></div>
      <div id="tons">
        <label>Greus <input id="greus" type="range" min="-12" max="12" step="1"><b></b></label>
        <label>Aguts <input id="aguts" type="range" min="-12" max="12" step="1"><b></b></label>
        <label>Balanç <input id="balanc" type="range" min="-1" max="1" step="0.05"><b></b></label>
      </div>
      <div id="deuBandes" hidden><div class="filera" id="presets"></div><div id="bandes"></div></div>
      <div class="filera"><button id="mesBandes" aria-expanded="false">10 bandes</button><button id="zero">Tot a zero</button><span class="espai"></span><button id="nit" title="Iguala els fragments fluixos i els forts">Mode nit</button></div>
    </section>
    <div id="avis" role="status" hidden></div>
  </div>`;
function obreVisualitzador({ mode = 'pagina', on, connecta, enTancar, enEstil } = {}) {
  triaIdioma(); const host = document.createElement('div'), arrel = host.attachShadow({ mode: 'open' });
  arrel.innerHTML = `<style>${cssAplicacio()}</style>${HTML}`; tradueix(arrel);
  if (on) host.className = 'dins';
  (on || document.body).append(host);
  const integrat = () => !!on;
  const $ = id => arrel.getElementById(id), app = $('app'), llenc = $('llenc');
  const fi = new AbortController(), { signal } = fi;
  const desa = (k, v) => { try { localStorage.setItem('pantalla-cotxe.' + k, v); } catch (e) {} };
  const recorda = k => { try { return localStorage.getItem('pantalla-cotxe.' + k); } catch (e) { return null; } };
  let actual = 0, color = recorda('color') || 'serie', vista = null, miniatures = [], qualitat = 1;
  const paletaPer = e => PALETES[color] ? PALETES[color].p : /^#[0-9a-f]{6}$/i.test(color) ? paletaDeColor(color) : e.paletes ? e.paletes[variantDe(e)] : e.paleta;
  const variantDe = e => { const n = e.variants ? e.variants.length : 1, v = recorda('variant.' + e.id); return v !== null && +v < n ? +v : e.variants === BARRES ? 1 : e.inicial || 0; };
  function canviaVariant() {
    const e = ESTILS[actual]; if (!e.variants) return;
    desa('variant.' + e.id, (variantDe(e) + 1) % e.variants.length); posaEstil(actual);
  }
  function munta(canvas, estil, maxim, ritme = 0) {
    const P = paletaPer(estil), inst = estil.crea(P, variantDe(estil), { senseEq: !!on }), espera = ritme, trama = P.trama && creaTrama();
    let viu = false, ultim = 0, aLaVista = true;
    const ull = new IntersectionObserver(l => { aLaVista = l[l.length - 1].isIntersecting; }); ull.observe(canvas);
    const ajusta = () => {
      const r = canvas.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return;
      const escala = Math.min(Math.max(window.devicePixelRatio || 1, estil.fi ? 1.75 : 0), 2, maxim / Math.max(r.width, r.height)) * (canvas === llenc ? qualitat : 1);
      const w = Math.round(r.width * escala), h = Math.round(r.height * escala);
      if (viu && canvas.width === w && canvas.height === h) return;
      if (viu) inst.destroy();
      canvas.width = w; canvas.height = h;
      inst.init(canvas); viu = true; ultim = 0;
    };
    let espia = 0; const obs = new ResizeObserver(() => { clearTimeout(espia); if (viu) espia = setTimeout(ajusta, 140); else ajusta(); }); obs.observe(canvas); ajusta();
    return {
      ajusta,
      zones: () => viu && inst.zones ? inst.zones() : [],
      dibuixa() {
        const passat = dades.t - ultim;
        if (!viu || !aLaVista || passat < espera - 0.004) return;
        ultim = dades.t; dades.dt = limita(passat, 0.001, 0.1);
        inst.draw(dades);
        if (trama) trama(canvas, !estil.positiu && !estil.gris, Math.max(1, Math.round(canvas.width / canvas.clientWidth * 1.2)));
        else if (P.paper && !estil.positiu) {
          const c = canvas.getContext('2d');
          c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
          for (const [op, col] of [['saturation', '#808080'], ...(estil.gris ? [] : [['difference', '#fff']]), ['multiply', PAPER], ['lighten', TINTA]]) { c.globalCompositeOperation = op; c.fillStyle = col; c.fillRect(0, 0, canvas.width, canvas.height); }
          c.restore();
        }
      },
      treu() { clearTimeout(espia); obs.disconnect(); ull.disconnect(); if (viu) inst.destroy(); viu = false; },
    };
  }
  function posaEstil(i) {
    actual = (i + ESTILS.length) % ESTILS.length;
    const e = ESTILS[actual], P = paletaPer(e);
    if (vista) vista.treu();
    vista = munta(llenc, e, 2000);
    $('nom').textContent = TXT(e.nom);
    $('variant').hidden = !e.variants; if (e.variants) $('variant').title = TXT('Canvia el disseny'); if (e.variants) $('variant').textContent = on ? TXT(e.variants[variantDe(e)]) : (e.variants === BARRES ? TXT('Barres: ') : TXT('Disseny: ')) + TXT(e.variants[variantDe(e)]);
    $('pantalla').style.touchAction = on ? 'pan-y' : 'none';
    host.style.setProperty('--llum', P.viu);
    desa('estil', e.id);
    if (enEstil) enEstil(e, variantDe(e), P);
  }
  function pintaColors() {
    for (const b of $('colors').querySelectorAll('button')) b.setAttribute('aria-pressed', b.dataset.color === color);
    const propi = color[0] === '#', l = $('colors').querySelector('label');
    l.classList.toggle('tria', propi);
    l.style.setProperty('--mostra', propi ? color : 'conic-gradient(#ff5140, #ffd23e, #4be080, #3f8cff, #c04bff, #ff5140)');
  }
  function posaColor(c) { color = c; desa('color', c); pintaColors(); posaEstil(actual); }
  for (const [id, nom, mostra] of [['serie', TXT("Color original de l'estil"), 'linear-gradient(135deg, #e9ebec 48%, #303438 52%)'], ...Object.entries(PALETES).map(([id, p]) => [id, p.nom, p.mostra])]) {
    const b = document.createElement('button'); b.dataset.color = id; b.title = TXT(nom); b.setAttribute('aria-label', TXT(nom)); b.style.setProperty('--mostra', mostra);
    b.append(document.createElement('i')); b.onclick = () => posaColor(id); $('colors').append(b);
  }
  {
    const l = document.createElement('label'), t = document.createElement('input'); t.type = 'color'; t.value = color[0] === '#' ? color : '#ff4fa0';
    l.title = TXT('Tria un color'); t.setAttribute('aria-label', TXT('Tria un color')); t.oninput = () => posaColor(t.value);
    l.append(document.createElement('i'), t); $('colors').append(l);
  }
  const lliscadors = FREQS_EQ.map((f, i) => {
    const b = document.createElement('div'), n = document.createElement('b'), g = document.createElement('div'), r = document.createElement('input'), e = document.createElement('span');
    b.className = 'banda'; g.className = 'guia'; r.type = 'range'; r.min = -DB_EQ; r.max = DB_EQ; r.step = 1; e.textContent = f < 1000 ? f : f / 1000 + 'K'; r.setAttribute('aria-label', f + ' Hz');
    r.oninput = () => { ajustos.eq[i] = +r.value; canviaAjustos(); };
    g.append(r); b.append(n, g, e); $('bandes').append(b); return { r, n };
  });
  for (const [nom, eq] of Object.entries(PRESETS_EQ)) { const b = document.createElement('button'); b.dataset.nom = nom; b.textContent = TXT(nom); b.onclick = () => { ajustos.eq = eq.slice(); canviaAjustos(); }; $('presets').append(b); }
  function pintaAjustos() {
    lliscadors.forEach(({ r, n }, i) => { const x = ajustos.eq[i]; r.value = x; n.textContent = x > 0 ? '+' + x : x; });
    for (const b of $('presets').children) b.setAttribute('aria-pressed', PRESETS_EQ[b.dataset.nom].every((x, i) => x === ajustos.eq[i]));
    $('balanc').value = ajustos.balanc; $('nit').setAttribute('aria-pressed', ajustos.nit); $('eqActiu').setAttribute('aria-pressed', ajustos.actiu); $('eqActiu').textContent = ajustos.actiu ? TXT('Activat') : TXT('Desactivat');
    for (const id of ['greus', 'aguts']) { const x = ajustos[id]; $(id).value = x; $(id).nextElementSibling.textContent = x > 0 ? '+' + x : x; }
    $('balanc').nextElementSibling.textContent = ajustos.balanc ? Math.round(Math.abs(ajustos.balanc) * 100) + ' ' + TXT(ajustos.balanc < 0 ? 'E' : 'D') : 0;
    const obert = recorda('deuBandes') === '1'; $('deuBandes').hidden = !obert; $('mesBandes').setAttribute('aria-expanded', obert); $('mesBandes').setAttribute('aria-pressed', obert);
    $('ajustos').classList.toggle('apagats', !ajustos.actiu);
  }
  function canviaAjustos() { aplicaAjustos(); pintaAjustos(); }
  $('balanc').oninput = e => { const x = +e.target.value; ajustos.balanc = Math.abs(x) < 0.08 ? 0 : x; canviaAjustos(); };
  for (const id of ['greus', 'aguts']) $(id).oninput = e => { ajustos[id] = +e.target.value; canviaAjustos(); };
  $('mesBandes').onclick = () => { desa('deuBandes', recorda('deuBandes') === '1' ? '0' : '1'); pintaAjustos(); };
  $('zero').onclick = () => { canviaComandament('zero'); pintaAjustos(); };
  $('nit').onclick = () => { ajustos.nit = !ajustos.nit; canviaAjustos(); };
  $('eqActiu').onclick = () => { ajustos.actiu = !ajustos.actiu; canviaAjustos(); };
  function obreAjustos() { pintaAjustos(); $('ajustos').hidden = false; $('barra').hidden = true; app.classList.remove('amagat'); $('tancaAjustos').focus({ preventScroll: true }); }
  function tancaAjustos() { $('ajustos').hidden = true; $('barra').hidden = false; mostraBarra(); }
  $('obreAjustos').onclick = obreAjustos; $('tancaAjustos').onclick = tancaAjustos;
  function obreGaleria() {
    if (miniatures.length) return;
    $('galeria').hidden = false; $('barra').hidden = true; app.classList.remove('amagat');
    miniatures = ESTILS.map((e, i) => {
      const b = document.createElement('button'), v = document.createElement('div'), c = document.createElement('canvas'), p = document.createElement('div'), n = document.createElement('b'), a = document.createElement('span');
      b.className = 'fitxa' + (i === actual ? ' activa' : ''); v.className = 'vidre'; p.className = 'peu'; n.textContent = TXT(e.nom); a.textContent = TXT(e.epoca);
      v.append(c); p.append(n, a); b.append(v, p);
      b.onclick = () => { posaEstil(i); tancaGaleria(); };
      $('reixa').append(b);
      return munta(c, e, 560, 1 / 20);
    });
    $('reixa').children[actual].focus({ preventScroll: true });
  }
  function tancaGaleria() {
    miniatures.forEach(m => m.treu()); miniatures = [];
    $('reixa').textContent = ''; $('galeria').hidden = true; $('barra').hidden = false;
    mostraBarra();
  }
  let abans = performance.now(), mitjana = 16, comptador = 0, fotograma = 0, torn = 0, abansDeBaixar = 0, qualitatFixa = false;
  function bucle(ara) {
    fotograma = requestAnimationFrame(bucle);
    const real = ara - abans; abans = ara;
    if (connecta) {
      connecta();
      const text = audio.element && audio.element.paused ? TXT('Reprodueix') : TXT('Pausa'), b = $('transport').children[1];
      if (b.textContent !== text) b.textContent = text;
    }
    analitza(ara, limita(real / 1000, 0.001, 0.1));
    if (miniatures.length) {
      torn = (torn + 1) % 3; miniatures.forEach((m, i) => { if (i % 3 === torn) m.dibuixa(); }); comptador = 0; return;
    }
    vista.dibuixa();
    if (real < 120) { mitjana += (real - mitjana) * 0.03; comptador++; }
    if (comptador > 180 && !qualitatFixa) {
      if (abansDeBaixar && mitjana > abansDeBaixar * 0.88) { qualitat /= 0.8; qualitatFixa = true; vista.ajusta(); }
      else if (mitjana > 22 && qualitat > 0.55) { abansDeBaixar = mitjana; qualitat *= 0.8; vista.ajusta(); }
      else abansDeBaixar = 0;
      comptador = 0;
    }
  }
  let rellotgeAvis, rellotgeBarra;
  function avisa(text) {
    $('avis').textContent = text; $('avis').hidden = false;
    clearTimeout(rellotgeAvis); rellotgeAvis = setTimeout(() => { $('avis').hidden = true; }, 7000);
  }
  function mostraBarra() {
    app.classList.remove('amagat');
    clearTimeout(rellotgeBarra);
    rellotgeBarra = setTimeout(() => {
      if (!$('ajustos').hidden) return;
      const a = arrel.activeElement;
      if (a && (a.id === 'entrades' || a.type === 'color')) return mostraBarra();
      app.classList.add('amagat');
    }, 5000);
  }
  function pintaControls() {
    const real = audio.font === 'ENTRADA';
    $('so').setAttribute('aria-pressed', !!audio.node); $('so').disabled = real; $('obreAjustos').disabled = real;
    $('entrada').setAttribute('aria-pressed', real);
    if (!real) $('entrades').hidden = true;
  }
  $('so').onclick = async () => { try { if (audio.node) aturaSoDemo(); else await engegaSoDemo(); } catch (e) { avisa(TXT("No s'ha pogut engegar el so en aquest dispositiu.")); } pintaControls(); };
  async function activaEntrada(id) {
    $('entrada').disabled = true;
    try {
      if (await engegaEntrada(id, () => { avisa(TXT("S'ha desconnectat l'entrada d'àudio. Torna la demostració.")); pintaControls(); })) await ompleEntrades();
    } catch (e) {
      avisa({
        SenseHttps: TXT("El navegador només deixa fer servir l'entrada d'àudio si la pàgina s'obre amb https o des de localhost."),
        NotAllowedError: TXT("No hi ha permís per a l'entrada d'àudio. Activa el micròfon als permisos d'aquesta pàgina i torna-ho a provar."),
        NotFoundError: TXT("No s'ha trobat cap micròfon ni línia d'entrada. Connecta'n un i torna-ho a provar."),
        NotReadableError: TXT("Una altra aplicació fa servir l'entrada d'àudio. Tanca-la i torna-ho a provar."),
      }[e.name] || TXT("No s'ha pogut obrir l'entrada d'àudio. Comprova que estigui connectada i torna-ho a provar."));
    }
    $('entrada').disabled = false;
    pintaControls();
  }
  async function ompleEntrades() {
    const llista = (await navigator.mediaDevices.enumerateDevices()).filter(d => d.kind === 'audioinput');
    if (!audio.flux) return;
    const ara = audio.flux.getAudioTracks()[0].getSettings().deviceId, s = $('entrades');
    s.textContent = '';
    llista.forEach((d, i) => s.add(new Option(d.label || 'Entrada ' + (i + 1), d.deviceId, false, d.deviceId === ara)));
    s.hidden = llista.length < 2;
  }
  $('entrada').onclick = () => { if (audio.font === 'ENTRADA') { tornaADemo(); pintaControls(); } else activaEntrada(); };
  $('entrades').onchange = e => { activaEntrada(e.target.value); e.target.blur(); };
  $('sensibilitat').oninput = e => { audio.sensibilitat = Math.pow(10, e.target.value / 20); desa('sensibilitat', e.target.value); };
  const ampliat = on ? document.documentElement : host;
  const enCompleta = () => document.fullscreenElement || document.webkitFullscreenElement;
  async function canviaCompleta() {
    try {
      if (enCompleta()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else await (ampliat.requestFullscreen || ampliat.webkitRequestFullscreen).call(ampliat, { navigationUI: 'hide' });
    } catch (e) { avisa(TXT('Aquest navegador no permet la pantalla completa.')); }
  }
  $('completa').onclick = canviaCompleta;
  for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, () => $('completa').setAttribute('aria-pressed', !!enCompleta()), { signal });
  let encesa = null;
  async function mantenEncesa() {
    try {
      if (!navigator.wakeLock || document.hidden) return;
      const bloqueig = await navigator.wakeLock.request('screen');
      if (signal.aborted) bloqueig.release(); else encesa = bloqueig;
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { mantenEncesa(); if (audio.ctx) audio.ctx.resume(); } }, { signal });
  $('obreGaleria').onclick = obreGaleria;
  $('variant').onclick = canviaVariant;
  $('anterior').onclick = () => posaEstil(actual - 1);
  $('seguent').onclick = () => posaEstil(actual + 1);
  let dit = null, toc = null, ultimToc = { id: null, t: 0 }, repeteix = 0;
  const pantalla = $('pantalla');
  function zonaA(e) {
    const r = llenc.getBoundingClientRect(), k = llenc.width / r.width, x = (e.clientX - r.left) * k, y = (e.clientY - r.top) * k;
    const z = vista.zones().find(q => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h); return z && { ...z, px: x, py: y, k };
  }
  function mouToc(e) {
    const r = llenc.getBoundingClientRect(), y = (e.clientY - r.top) * toc.k;
    if (toc.tipus === 'vertical') canviaComandament(toc.id, 1 - 2 * (y - toc.y - toc.marge) / (toc.h - 2 * toc.marge));
    else if (toc.tipus === 'pom') canviaComandament(toc.id, limita(toc.valor + (e.clientX - toc.cx + toc.cy - e.clientY) / 110, -1, 1));
  }
  pantalla.addEventListener('pointerdown', e => {
    const z = $('ajustos').hidden && zonaA(e); if (!z || z.tipus === 'disseny') return;
    e.stopImmediatePropagation(); pantalla.setPointerCapture(e.pointerId); const ara = performance.now();
    if (z.tipus === 'cerca') { const f = z.valor(z.px, z.py, z); if (f !== null) vesA(limita(f, 0, 0.995)); return; }
    if (z.tipus === 'boto') { canviaComandament(z.id); return; }
    if (z.tipus === 'tecla') { dades.tecla = z.id; if (z.id === 'treu') canviaVariant(); else { ordena(z.id); clearInterval(repeteix); if (z.id === 'enrere' || z.id === 'endavant') repeteix = setInterval(() => ordena(z.id), 450); } return; }
    if (ultimToc.id === z.id && ara - ultimToc.t < 350 && z.id !== 'volum') { canviaComandament(z.id, 0); ultimToc.id = null; return; }
    ultimToc = { id: z.id, t: ara }; toc = { ...z, cx: e.clientX, cy: e.clientY, valor: valorComandament(z.id) }; if (z.tipus === 'vertical') mouToc(e);
  });
  pantalla.addEventListener('touchstart', e => { const z = on && e.touches.length === 1 && zonaA(e.touches[0]); if (z && (z.tipus === 'pom' || z.tipus === 'vertical')) e.preventDefault(); }, { passive: false });
  pantalla.addEventListener('pointermove', e => { if (toc) mouToc(e); else if (e.pointerType === 'mouse') { const z = zonaA(e); pantalla.style.cursor = z && !(z.tipus === 'cerca' && z.valor(z.px, z.py, z) === null) ? (z.tipus !== 'pom' && z.tipus !== 'vertical' ? 'pointer' : 'grab') : vista.zones().length ? 'default' : ''; } });
  for (const ev of ['pointerup', 'pointercancel']) pantalla.addEventListener(ev, () => { toc = null; clearInterval(repeteix); setTimeout(() => { dades.tecla = ''; }, 160); });
  pantalla.addEventListener('pointerdown', e => { dit = { x: e.clientX, y: e.clientY, amagada: app.classList.contains('amagat') }; });
  pantalla.addEventListener('pointerup', e => {
    if (!dit) return;
    if (!$('ajustos').hidden) { dit = null; return tancaAjustos(); }
    const dx = e.clientX - dit.x, dy = e.clientY - dit.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) posaEstil(actual + (dx < 0 ? 1 : -1));
    else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) { const z = zonaA(e); if (z && z.tipus === 'disseny') canviaVariant(); else if (dit.amagada) mostraBarra(); else app.classList.add('amagat'); }
    dit = null;
  });
  pantalla.addEventListener('pointercancel', () => { dit = null; });
  host.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !dit && !toc && !(app.classList.contains('amagat') && vista.zones().length) && (e.movementX || e.movementY)) mostraBarra(); });
  for (const ev of ['pointerdown', 'input', 'focusin']) $('barra').addEventListener(ev, mostraBarra);
  window.addEventListener('keydown', e => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (integrat() && !e.composedPath().includes(host)) return;
    const objectiu = e.composedPath()[0], camp = /INPUT|SELECT/.test(objectiu.tagName || '');
    let fet = true;
    if (miniatures.length) { if (e.key === 'Escape') tancaGaleria(); else fet = false; }
    else if (!$('ajustos').hidden) { if (e.key === 'Escape') tancaAjustos(); else { if (camp) e.stopPropagation(); fet = false; } }
    else if (e.key === 'Tab') { mostraBarra(); fet = false; }
    else if (camp) { e.stopPropagation(); fet = false; }
    else if (e.key === 'ArrowRight') posaEstil(actual + 1);
    else if (e.key === 'ArrowLeft') posaEstil(actual - 1);
    else if (e.key === 'f') canviaCompleta();
    else if (e.key === 'g') obreGaleria();
    else if (e.key === 'v') canviaVariant();
    else if (e.key === 'e') obreAjustos();
    else if (e.key === 'Escape' && mode === 'jellyfin' && !on) tanca();
    else fet = false;
    if (fet) { e.preventDefault(); e.stopPropagation(); }
  }, { signal, capture: true });
  function tanca() {
    clearInterval(repeteix);
    cancelAnimationFrame(fotograma); fi.abort(); clearTimeout(rellotgeAvis); clearTimeout(rellotgeBarra);
    miniatures.forEach(m => m.treu()); vista.treu();
    if (encesa) encesa.release().catch(() => {});
    if (enCompleta() === host) document.exitFullscreen().catch(() => {});
    aturaSoDemo(); tancaFlux(); desconnectaAnalisi();
    host.remove();
    if (enTancar) enTancar();
  }
  const s = recorda('sensibilitat'); if (s !== null) { $('sensibilitat').value = s; audio.sensibilitat = Math.pow(10, $('sensibilitat').value / 20); }
  if (mode === 'jellyfin') {
    audio.font = TXT('MUSICA'); audio.guany = 1;
    $('so').hidden = $('entrada').hidden = true; $('tanca').hidden = !!on;
  if (on) { const b = $('completa'); b.title = b.textContent; b.setAttribute('aria-label', b.textContent); b.textContent = '⛶'; } $('tanca').onclick = tanca;
    const deJellyfin = b => (on && on.parentNode.querySelector('.' + { previousTrackButton: 'btnPreviousTrack', playPauseButton: 'btnPlayPause', nextTrackButton: 'btnNextTrack' }[b.dataset.fa])) || document.querySelector('.nowPlayingBar .' + b.dataset.fa);
    $('transport').hidden = false;
    for (const b of $('transport').children) { b.hidden = !deJellyfin(b); b.onclick = () => { const j = deJellyfin(b); if (j) j.click(); }; }
  } else creaCanco().catch(() => avisa(TXT("No s'ha pogut crear la demostració. Prova l'entrada d'àudio.")));
  const guardat = ESTILS.findIndex(e => e.id === recorda('estil'));
  pintaColors(); posaEstil(Math.max(0, guardat));
  if (guardat < 0 && !on) obreGaleria(); else mostraBarra();
  pintaControls(); mantenEncesa();
  fotograma = requestAnimationFrame(bucle);
  return { tanca };
}
const RASPALLAT = 'linear-gradient(100deg, #fff0 20%, #ffffff40 42%, #fff0 60%), @metall';
const VETES = 'linear-gradient(#0000, #0000), @fusta';
const VETES_AJAGUDES = 'linear-gradient(#ffe0b81a, #0003), @fusta';
const costats = (a, b, c) => `linear-gradient(90deg, ${a}, ${b} 5px, ${c} 13px, #0009 14px, var(--p-fons) 15px calc(100% - 15px), #0009 calc(100% - 14px), ${c} calc(100% - 13px), ${b} calc(100% - 5px), ${a})`;
const metallPom = (clar, fosc) => `conic-gradient(from 35deg, ${clar}, ${fosc} 12%, ${clar} 25%, ${fosc} 38%, ${clar} 50%, ${fosc} 62%, ${clar} 75%, ${fosc} 88%, ${clar})`;
const peu = (clar, mig, fosc) => `linear-gradient(90deg, ${fosc}, ${clar} 22%, ${mig} 45%, ${fosc} 62%, ${clar} 84%, ${fosc})`;
const PEU_OR = { peu: peu('#fff0c4', '#d2a54a', '#7a5417'), peuAnell: 'linear-gradient(#f8dc97, #94691f)' }, PEU_NEGRE = { peu: peu('#54585b', '#25282a', '#0a0b0c'), peuAnell: 'linear-gradient(#5e6265, #17191a)' };
const CAP = 'linear-gradient(#0000, #0000)', SENSE_PEUS = { peu: CAP, peuAnell: CAP, peuGoma: CAP, peuOmbra: CAP, peuAlt: '4px', orella: '13px' };
const PEUS = `content: ""; position: absolute; left: 0; right: 0; height: var(--p-peu-alt); pointer-events: none; background: ${[['-anell', 46, 0, 3, 0], ['', 40, 3, 6, 2.6], ['-goma', 34, 9, 3, 5.2], ['-ombra', 70, 8, 7, -10.3]].flatMap(([nom, w, y, h, o]) => [`calc(7% + ${o}px)`, `calc(93% - ${o}px)`].map(x => `var(--p-peu${nom}) ${x} ${y}px / ${w}px ${h}px no-repeat`)).join(', ')};`;
const BASE_ASPECTE = {
  lletraVidre: 'var(--p-lletra)', teclaLlum: 'var(--p-llum)', fonsMarc: 'var(--p-fons)', encaix: 'none',
  peu: peu('#ffffff', '#b4babe', '#666b6f'), peuAnell: 'linear-gradient(#f2f4f5, #7d8286)', peuGoma: 'linear-gradient(#1c1d1e, #050505)', peuOmbra: 'radial-gradient(closest-side, #000b, #0000)', peuAlt: '13px',
  metall: 'var(--p-tecla)', llis: '', orella: '0px', eq: 'finestra', filtre: 'none', trama: 'none', paper: '@paper', acabat: 'platejat', fons: '#1b1d1f', lletres: '#e9ebec', fluixes: '#a3a8ac', cargols: 'none', text: '#24282b', relleu: '0 1px #ffffff80', placa: `${RASPALLAT}, linear-gradient(#cfd2d4, #a9adb0)`,
  dents: 'repeating-conic-gradient(#8b9093 0 3deg, #d9dcdd 3deg 6deg)', pom: metallPom('#f6f7f7', '#a1a6a9'), marca: '#16191b',
  vidre: '#0b0d0d', vora: '#5d6265', tirador: '#777c80, #f1f3f3', tecla: 'linear-gradient(#f6f7f7, #bfc3c5)', teclaText: '#24282b', teclaVora: '#6d7275',
  polsada: '#1b1e1f', radi: '4px', lletra: LLETRA, moble: costats('#0009', '#ffe0b820', '#0005') + ', @fustaDreta', lleixa: `${VETES}, linear-gradient(#a4683a, #7d4a26 45%, #61371b)`, paret: 'radial-gradient(90% 75% at 50% 30%, #4a4540, #2b2825 60%, #191715)',
};
const FOSC = { ...PEU_NEGRE, acabat: 'negre', text: '#d6d9da', relleu: '0 -1px #0009', teclaText: '#d6d9da', tecla: 'linear-gradient(#4b5053, #2a2d2f)', teclaVora: '#0f1112', polsada: '#0d0f10', vora: '#000', marca: '#f3f4f4', dents: 'repeating-conic-gradient(#101213 0 3deg, #414547 3deg 6deg)', pom: metallPom('#4d5255', '#25282a'), tirador: '#33373a, #a9aeb1' };
const NEGRE = { ...FOSC, eq: 'llums', placa: `${RASPALLAT.replace(/ffffff40/g, 'ffffff14').replace(/ffffff24/g, 'ffffff0a')}, linear-gradient(#35393c, #1d2022)`, moble: costats('#0c0d0e', '#3b3f42', '#222527'), lleixa: 'linear-gradient(#45494c, #24272a 45%, #16181a)', paret: 'radial-gradient(90% 75% at 50% 30%, #43474a, #25282a 60%, #141617)' };
const CARGOLS = '@cargol';
const RAILS = (nom, fons) => `@${nom}, linear-gradient(90deg, #000 0, ${fons} 40px calc(100% - 40px), #000)`;
const PAPERS = { peu: 'linear-gradient(var(--p-text), var(--p-text))', peuAnell: 'linear-gradient(var(--p-text), var(--p-text))', peuGoma: CAP, peuOmbra: CAP, eq: 'corba', acabat: '', relleu: 'none', radi: '3px', lletra: 'Georgia, "Noto Serif", serif' };
const ASPECTES = {
  platejat: {},
  plataBlau: { eq: 'llums', vidre: '#020c14' },
  cotxe: { ...NEGRE, eq: 'cotxe', llum: '#a2ff4d', polsat: '#a2ff4d', teclaLlum: '#4dffa0', fons: '#131415', radi: '5px', text: '#b9bcbf', placa: 'linear-gradient(174deg, #2b2c2f, #17181a 35%, #1e1f22 68%, #0d0e0f)', tecla: 'linear-gradient(#4a4d51, #2c2e31 50%, #1d1e20)', teclaText: 'var(--p-llum)', teclaVora: '#000', polsada: 'linear-gradient(#1b1c1e, #2c2e31)', vidre: 'radial-gradient(60% 130% at 0 100%, #46eb8252, #0000), linear-gradient(165deg, #1d5648, #12453b 50%, #0b332d)', vora: '#4b4e52' },
  negreOr: { ...NEGRE, ...PEU_OR, eq: 'llums', text: '#d8b978', placa: `${RASPALLAT.replace(/ffffff40/g, 'ffffff12')}, linear-gradient(174deg, #303236, #17181a 35%, #222326 68%, #0e0f10)`, tecla: 'linear-gradient(#4b4e52, #303236 50%, #25272a)', teclaText: '#d8b978', teclaVora: '#000', polsada: 'linear-gradient(#17181a, #26282b)', marca: '#d8b978', vidre: '#080706', vora: '#54575b' },
  xampany: { ...PEU_OR, eq: 'poms', acabat: 'daurat', text: '#3a3020', placa: `${RASPALLAT}, linear-gradient(#e0d3b4, #b9a880)`, dents: 'repeating-conic-gradient(#8f8160 0 3deg, #e6d9ba 3deg 6deg)', pom: metallPom('#fbf3de', '#b5a57e'), vora: '#75684a', tirador: '#857858, #f7ecd2', tecla: 'linear-gradient(#f7eed8, #cbbc97)', teclaText: '#3a3020', teclaVora: '#7c6f4f' },
  negre: NEGRE,
  negrePlata: { ...NEGRE, acabat: 'platejat', pom: metallPom('#f6f7f7', '#a1a6a9'), dents: 'repeating-conic-gradient(#6c7072 0 3deg, #c9cccd 3deg 6deg)', marca: '#16191b', tirador: '#777c80, #f1f3f3', tecla: 'linear-gradient(#fafbfb, #b4b9bc)', teclaText: '#24282a', teclaVora: '#0b0c0d', peu: peu('#ffffff', '#b4babe', '#666b6f'), peuAnell: 'linear-gradient(#f2f4f5, #7d8286)' },
  fusta: { ...FOSC, ...PEU_OR, eq: 'poms', acabat: 'daurat', text: '#f6e3c8', placa: `${VETES_AJAGUDES}, linear-gradient(#8e5830, #613819)`, pom: metallPom('#f6f7f7', '#a1a6a9'), dents: 'repeating-conic-gradient(#6c7072 0 3deg, #c9cccd 3deg 6deg)', marca: '#16191b', tirador: '#777c80, #f1f3f3', vora: '#2c180b', tecla: 'linear-gradient(#f1e6d2, #c9b795)', teclaText: '#37230f', teclaVora: '#3f2410', polsada: '#22130a' },
  blanc: { peu: peu('#ffffff', '#d5d5d0', '#8e8e89'), peuAnell: 'linear-gradient(#fff, #b5b5b0)', eq: 'corba', text: '#33383b', placa: 'linear-gradient(#f4f3ef, #d8d7d2)', pom: 'linear-gradient(#fff, #d4d4d0)', dents: 'linear-gradient(#e3e2de, #a9a9a5)', vora: '#b4b4af', moble: costats('#b9b8b3', '#f5f4f0', '#d9d8d3'), lleixa: 'linear-gradient(#fbfaf7, #dcdbd6 45%, #bdbcb7)', paret: 'radial-gradient(90% 75% at 50% 30%, #8b8f90, #5c6061 60%, #3b3e3f)' },
  marfil: { peu: peu('#ffe2ca', '#c9865b', '#6b3a1d'), peuAnell: 'linear-gradient(#f2bd98, #8d5230)', eq: 'poms', acabat: 'coure', text: '#4a3324', placa: 'linear-gradient(174deg, #fbf7ec, #ebe5d5 45%, #d6cfbd)', pom: metallPom('#ffe2ca', '#b87850'), dents: 'repeating-conic-gradient(#7c4323 0 3deg, #e0a27a 3deg 6deg)', marca: '#3a1c0c', tirador: '#a8683f, #ffe2ca', vora: '#a8683f', vidre: '#140c08', tecla: 'linear-gradient(#f3c9a8, #bf7f56)', teclaText: '#34190a', teclaVora: '#6b3a1d', polsada: '#34190a', moble: costats('#b9b19d', '#fbf7ec', '#dcd5c4'), lleixa: 'linear-gradient(#fdfaf2, #e3dccb 45%, #bfb7a3)', paret: 'radial-gradient(90% 75% at 50% 30%, #a0714f, #6d4730 60%, #3d2618)' },
  cdBlanc: { text: '#3b4146', placa: 'linear-gradient(174deg, #ffffff, #eef0f1 45%, #dcdfe1)', vora: '#b4b8bb', vidre: '#05090e', moble: costats('#b9bdc0', '#ffffff', '#e6e8ea'), lleixa: 'linear-gradient(#ffffff, #e8eaec 45%, #c3c7ca)', paret: 'radial-gradient(90% 75% at 50% 30%, #8fa3b3, #5d7080 60%, #33404b)' },
  ordinador: { ...FOSC, eq: 'corba', acabat: '', radi: '0px', lletra: 'Consolas, "DejaVu Sans Mono", monospace', text: '#c5cad8', relleu: 'none', placa: 'linear-gradient(#3f4352, #3f4352)', pom: 'linear-gradient(135deg, #6c7389, #343846)', dents: 'linear-gradient(135deg, #8a91a8, #1c1e27)', marca: '#e6e9f2', vidre: '#050807', vora: '#20232d', tirador: '#4a5064, #8a91a8', tecla: 'linear-gradient(135deg, #565c70, #3a3e4d)', teclaText: '#c5cad8', teclaVora: '#1c1e27', polsada: '#15171e', fons: '#2a2d38', moble: costats('#20232d', '#7b829a', '#3f4352'), lleixa: 'linear-gradient(#7b829a 0 8%, #3f4352 8% 88%, #20232d 88%)', paret: 'linear-gradient(#15171e, #15171e)' },
  arcade: { ...FOSC, eq: 'llums', acabat: '', radi: '0px', lletra: 'Consolas, "DejaVu Sans Mono", monospace', text: '#f2d9ff', relleu: 'none', placa: 'linear-gradient(#2b1a5a, #1a1038)', pom: 'linear-gradient(#ff5fa8, #b52c74)', dents: 'linear-gradient(#120a28, #120a28)', marca: '#fff', vidre: '#0a0618', vora: '#5c3bb0', tirador: '#5c3bb0, #c9b3ff', tecla: 'linear-gradient(#5c3bb0, #432a85)', teclaText: '#f2e8ff', teclaVora: '#120a28', polsada: '#120a28', fons: '#120a28', moble: costats('#120a28', '#ff5fa8', '#5c3bb0'), lleixa: 'linear-gradient(#ff5fa8 0 10%, #5c3bb0 10% 80%, #34206b 80%)', paret: 'linear-gradient(#1a1038, #3a1f6b)' },
  rack: { ...NEGRE, ...SENSE_PEUS, eq: 'consola', fons: '#0d0e0f', cargols: CARGOLS, moble: RAILS('railNegre', '#0d0e0f') },
  rackAlumini: { ...SENSE_PEUS, eq: 'consola', fons: '#0d0e0f', cargols: CARGOLS, moble: RAILS('railAlumini', '#0d0e0f'), lleixa: 'linear-gradient(#e6e8e9, #b4b8bb 45%, #7d8286)' },
  rackCables: { ...NEGRE, ...SENSE_PEUS, eq: 'consola', acabat: 'crema', fons: '#14110f', cargols: CARGOLS, moble: RAILS('railCrema', '#14110f'), text: '#f3eee0', placa: `${RASPALLAT.replace(/ffffff40/g, 'ffffff14').replace(/ffffff24/g, 'ffffff0a')}, linear-gradient(#347079, #1d444d)`, tecla: 'linear-gradient(#f0e9d8, #cfc6b0)', teclaText: '#2a2620', polsada: '#a5552f', polsat: '#fff', lleixa: 'linear-gradient(#b7653c, #8a4323 45%, #5f2c15)', paret: 'radial-gradient(90% 75% at 50% 30%, #6d7350, #3a3f29 60%, #22251a)' },
  rackBlau: { ...NEGRE, ...SENSE_PEUS, eq: 'corba', fons: '#0b1119', cargols: CARGOLS, moble: RAILS('railBlau', '#0b1119'), placa: `${RASPALLAT.replace(/ffffff40/g, 'ffffff14').replace(/ffffff24/g, 'ffffff0a')}, linear-gradient(#30465f, #18273a)`, tecla: 'linear-gradient(#48607d, #283b53)', lleixa: 'linear-gradient(#486383, #24364c 45%, #152233)', paret: 'radial-gradient(90% 75% at 50% 30%, #3b4f68, #1c2a3b 60%, #0f1823)' },
  retallat: { ...PAPERS, fons: '#f0e6d2', lletres: '#24485a', fluixes: '#6b6a5c', text: '#24485a', placa: 'linear-gradient(#f8f0df, #f8f0df)', pom: 'linear-gradient(#d9583f, #d9583f)', dents: 'linear-gradient(#e9a63a, #e9a63a)', marca: '#fbf5e8', vidre: '#24485a', vora: '#fbf5e8', tirador: '#e9a63a, #f3dcae', tecla: 'linear-gradient(#fbf5e8, #fbf5e8)', teclaText: '#24485a', teclaVora: '#e0d2b4', polsada: '#d9583f', polsat: '#fff', llum: '#e9a63a', radi: '7px', moble: costats('#d9583f', '#e9a63a', '#24485a'), lleixa: 'linear-gradient(#e9a63a, #e9a63a)', paret: 'linear-gradient(#24485a, #24485a)' },
  paperNit: { ...PAPERS, fons: '#1b1c1b', lletres: '#d8d5c9', fluixes: '#96948b', text: '#d8d5c9', placa: 'linear-gradient(#262725, #262725)', pom: 'linear-gradient(#333431, #333431)', dents: 'linear-gradient(#d8d5c9, #d8d5c9)', marca: '#d8d5c9', vidre: '#171817', vora: '#8b897f', tirador: '#d8d5c9, #d8d5c9', tecla: 'linear-gradient(#262725, #262725)', teclaText: '#d8d5c9', teclaVora: '#8b897f', polsada: '#d8d5c9', polsat: '#1b1c1b', llum: '#d8d5c9', moble: costats('#2e2f2c', '#53544f', '#3a3b38'), lleixa: 'linear-gradient(#53544f, #333431)', paret: 'linear-gradient(#262725, #1f201f)' },
  paper: { ...PAPERS, fons: '#e5e2d7', lletres: '#24241f', fluixes: '#66645b', llum: '#26261f', polsat: '#e6e3d8', text: '#26261f', relleu: 'none', placa: 'linear-gradient(#d9d6ca, #d9d6ca)', pom: 'linear-gradient(#eceadf, #eceadf)', dents: 'linear-gradient(#26261f, #26261f)', marca: '#26261f', vidre: '#e6e3d8', vora: '#26261f', tirador: '#26261f, #26261f', tecla: 'linear-gradient(#e6e3d8, #e6e3d8)', teclaText: '#26261f', teclaVora: '#26261f', polsada: '#26261f', moble: costats('#8f8d83', '#c4c1b5', '#a9a69b'), lleixa: 'linear-gradient(#b5b2a6, #8f8d83)', paret: 'linear-gradient(#d9d6ca, #c4c1b5)' },
};
const tornejat = (a, b, c, d, e, f) => `conic-gradient(from 124deg, ${a}, ${b} 17%, ${c} 33%, ${d} 50%, ${e} 67%, ${f} 83%, ${a})`;
const METALL = { metall: tornejat('#a9acaf', '#ffffff', '#b4b7ba', '#e8e9ea', '#85888b', '#dcdedf'), teclaText: '#26282a' };
const METALL_OR = { metall: tornejat('#b8924a', '#fff4d4', '#c9a25a', '#f0d9a2', '#8c6a30', '#e6ca8b'), teclaText: '#33230c' }, METALL_COURE = { metall: tornejat('#a8683f', '#ffe6d0', '#c9865b', '#f2bd98', '#7c4323', '#e0a27a'), teclaText: '#34190a' };
const SENSE_FUSTA = { moble: costats('#0c0d0e', '#3b3f42', '#222527'), lleixa: 'linear-gradient(#45494c, #24272a 45%, #16181a)', paret: 'radial-gradient(90% 75% at 50% 30%, #43474a, #25282a 60%, #141617)' };
const ENCASTAT = { ...SENSE_PEUS, fonsMarc: 'transparent', peuAlt: '15px', orella: '0px', radi: '18px', encaix: '0 0 0 3px #030304, 0 0 0 4px #ffffff1c, 0 -1px 1px 4px #000c, 0 2px 1px 4px #ffffff2e, inset 0 1px #ffffff38', moble: 'radial-gradient(120% 60% at 50% 0, #ffffff14, #fff0 70%), repeating-radial-gradient(circle at 1px 1px, #ffffff0b 0 0.7px, #0000 1px 100%) 0 0 / 4px 4px, linear-gradient(#2a2b2e, #1b1c1e 55%, #131416)' };
Object.assign(ASPECTES.cotxe, ENCASTAT, { lletraVidre: LLETRA_LCD });
Object.assign(ASPECTES, { cdPlata: METALL, cdNegre: { ...ASPECTES.negrePlata, ...METALL }, cdBlanc: { ...ASPECTES.cdBlanc, ...METALL },
  valvOr: { ...ASPECTES.xampany, ...METALL_OR, ...SENSE_FUSTA }, valvNegre: { ...ASPECTES.negrePlata, ...METALL, ...PEU_OR },
  ampPlata: { llis: '1', ...METALL, ...PEU_OR }, ampNegre: { ...ASPECTES.negrePlata, llis: '1', ...METALL, ...PEU_OR }, ampXampany: { ...ASPECTES.xampany, llis: '1', ...METALL, acabat: 'platejat', pom: ASPECTES.negrePlata.pom, dents: ASPECTES.negrePlata.dents, marca: '#16191b' },
  vinilFusta: { ...ASPECTES.fusta, ...METALL_OR }, vinilNegre: { ...ASPECTES.negrePlata, ...METALL }, vinilMarfil: { ...ASPECTES.marfil, ...METALL_COURE },
  valvCoure: { ...ASPECTES.negrePlata, ...METALL_COURE, ...PEU_OR, acabat: 'coure', eq: 'poms', text: '#f0c3a4', tecla: ASPECTES.marfil.tecla, teclaVora: '#000', tirador: ASPECTES.marfil.tirador } });
const PLA = { ...SENSE_PEUS, peuAlt: '0px', eq: 'punts', acabat: '', radi: '12px', relleu: 'none', lletra: 'system-ui, "Segoe UI", Roboto, sans-serif', cargols: 'none', lleixa: 'linear-gradient(#0000, #0000)' };
Object.assign(ASPECTES, {
  butxaca: { ...PLA, fons: '#dcdddf', text: '#3a3d40', lletres: '#1d1f21', fluixes: '#8b8f93', placa: 'linear-gradient(#e6e7e8, #d6d8da)', pom: 'linear-gradient(#f7f7f8, #e9eaeb)', dents: 'linear-gradient(#c9cbcd, #c9cbcd)', marca: '#3a3d40', vidre: '#0b0c0d', vora: '#0b0c0d', tirador: '#ffffff, #ffffff', tecla: 'linear-gradient(#f7f7f8, #f7f7f8)', teclaText: '#3a3d40', teclaVora: '#c9cbcd', polsada: '#2b2d30', polsat: '#fff', moble: 'linear-gradient(#c9cbcd, #b9bbbe)', paret: 'linear-gradient(#e9eaeb, #d3d5d7)' },
  butxacaGrafit: { ...PLA, fons: '#3a3c3f', text: '#d7d9db', lletres: '#f2f3f4', fluixes: '#9a9da1', placa: 'linear-gradient(#4a4c50, #3a3c3f)', pom: 'linear-gradient(#2c2e31, #26282a)', dents: 'linear-gradient(#55585c, #55585c)', marca: '#d7d9db', vidre: '#0b0c0d', vora: '#0b0c0d', tirador: '#ffffff, #ffffff', tecla: 'linear-gradient(#2c2e31, #2c2e31)', teclaText: '#d7d9db', teclaVora: '#1b1c1e', polsada: '#f2f3f4', polsat: '#1b1c1e', moble: 'linear-gradient(#2a2b2d, #1e1f21)', paret: 'linear-gradient(#2f3133, #1b1c1e)' },
});
Object.assign(ASPECTES, { bobPlata: ASPECTES.ampPlata, bobNegre: ASPECTES.ampNegre });
for (const k of ['ampPlata', 'ampXampany', 'ampNegre']) ASPECTES[k] = { ...ASPECTES[k], acabat: 'negre', pom: FOSC.pom, dents: FOSC.dents, marca: '#f3f4f4' };
const ASPECTE_DE = {
  bobines: ['bobPlata', 'bobNegre'], minicadena: ['ampXampany', 'negreOr'],
  casset: 'platejat', radiocotxe: 'cotxe', platinanegra: 'negreOr', platinablava: 'plataBlau', cd: ['cdPlata', 'cdNegre', 'cdBlanc'], vinil: ['vinilFusta', 'vinilNegre', 'vinilMarfil'], amplificador: ['ampPlata', 'ampXampany', 'ampNegre'], altaveus: ['fusta', 'negre', 'blanc'],
  rack: ['rack', 'rackAlumini', 'rackBlau', 'rackCables'], paper: ['paper', 'retallat', 'paperNit'],
  butxaca: ['butxaca', 'butxacaGrafit'],
  valvules: ['valvOr', 'valvNegre', 'valvCoure'], escriptori: 'ordinador', vuitbits: 'arcade',
};
function vesteix(on, estil, variant, P) {
  const q = ASPECTE_DE[estil.id] || 'negre', nom = P.paper ? 'paper' : Array.isArray(q) ? q[variant] : q;
  on.classList.toggle('teclesMetall', !!(ASPECTES[nom] && ASPECTES[nom].metall));
  on.dataset.vestit = nom;
  const clau = k => '--p-' + k.replace(/[A-Z]/g, l => '-' + l.toLowerCase());
  for (const [k, v] of Object.entries({ ...BASE_ASPECTE, llum: P.viu, polsat: P.viu, ...ASPECTES[nom], ...(nom === 'cotxe' && !P.lcd ? { llum: P.viu, polsat: P.viu, teclaLlum: P.viu, vidre: '#040a0a' } : {}), ...(P.trama ? { filtre: 'grayscale(1) contrast(14)', trama: '@trama' } : P.paper ? { filtre: 'grayscale(1) contrast(1.15) sepia(.12)' } : {}) })) on.style.setProperty(clau(k), v.replace(/@(\w+)/g, (_, t) => texturaCss[t]()));
}
function creaModul(on, css, html) {
  const host = document.createElement('div'), arrel = host.attachShadow({ mode: 'open' });
  arrel.innerHTML = `<style>:host { position: absolute; inset: 0; display: block; overflow: hidden; border-radius: 6px; font: 14px/1.2 ${LLETRA}; color: #e9ebec; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
    * { box-sizing: border-box; } :focus-visible { outline: 2px solid #ffb84d; outline-offset: 2px; } ${css}</style>${html}`; tradueix(arrel);
  on.append(host); return { host, arrel, $: s => arrel.querySelector(s) };
}
try { CSS.registerProperty({ name: '--retro-gir', syntax: '<angle>', inherits: true, initialValue: '21deg' }); } catch (e) {   }
const caixa = (id, w, h, d, lloc) => `<div class="caixa" id="${id}" style="--w:${w};--h:${h};--d:${d};transform:${lloc}"><i class="davant"></i><i class="enrere"></i><i class="sobre"></i><i class="esquerra"></i><i class="dreta"></i></div>`;
function creaSuport(on) {
  const { host, $ } = creaModul(on, `
    :host { container-type: size; background: var(--p-paret); border-radius: var(--p-radi); cursor: grab; touch-action: pan-y; }
    :host(.agafat) { cursor: grabbing; }
    #escena { --m: min(54cqw, 66cqh); --g: calc(var(--m) * .035); position: absolute; inset: 0; perspective: calc(var(--m) * 4.6); perspective-origin: 50% 30%; background: linear-gradient(#0000 74%, #0006 74.4%, #0002 82%, #0000); }
    #mon { position: absolute; left: 50%; bottom: 13cqh; width: 0; height: 0; transform-style: preserve-3d; transform: rotateX(calc(-9deg + var(--rx, 0deg))) rotateY(var(--retro-gir)); transition: --retro-gir .9s cubic-bezier(.3, .7, .25, 1), --rx .4s; } :host(.agafat) #mon { transition: none; }
    #mon *, #mon *::before, #mon *::after { pointer-events: none; }
    .caixa, #inclinat { position: absolute; width: 0; height: 0; transform-style: preserve-3d; } #inclinat { transform: translate3d(0, calc(var(--m) * -.135), calc(var(--m) * .1)) rotateX(13deg); }
    .caixa { --W: calc(var(--m) * var(--w)); --H: calc(var(--m) * var(--h)); --D: calc(var(--m) * var(--d)); } .caixa i { position: absolute; display: block; background: var(--cara), var(--mat, var(--p-lleixa)); filter: var(--p-filtre); }
    .davant, .enrere { width: var(--W); height: var(--H); left: calc(var(--W) / -2); top: calc(var(--H) * -1); } .enrere { transform: rotateY(180deg) translateZ(calc(var(--D) / 2)); --cara: linear-gradient(#ffffff2b, #fff0 12% 80%, #0006); }
    .davant { transform: translateZ(calc(var(--D) / 2)); --cara: linear-gradient(#ffffff3d, #fff0 12% 80%, #0005); }
    .sobre { width: var(--W); height: var(--D); left: calc(var(--W) / -2); top: calc(var(--H) * -1 - var(--D) / 2); transform: rotateX(90deg); --cara: linear-gradient(#0006, #ffffff38); }
    .esquerra, .dreta { width: var(--D); height: var(--H); left: calc(var(--D) / -2); top: calc(var(--H) * -1); --cara: linear-gradient(#0003, #0007); } .esquerra { transform: rotateY(-90deg) translateZ(calc(var(--W) / 2)); } .dreta { transform: rotateY(90deg) translateZ(calc(var(--W) / 2)); }
    #llavi { --mat: linear-gradient(#ffeeb9, #d9ae55 35%, #a87a2a 70%, #e2bd6c); }
    .peu { position: absolute; width: calc(var(--m) * .1); height: calc(var(--m) * .062); margin: calc(var(--m) * -.062) 0 0 calc(var(--m) * -.05); border-radius: 12% 12% 28% 28% / 12% 12% 22% 22%; filter: var(--p-filtre); background: linear-gradient(#fff6 0 10%, #0000 12% 24%, #0006 26% 32%, #0000 34% 80%, #0008), linear-gradient(90deg, #6d4a12, #fff0c4 24%, #d2a54a 46%, #7f5818 64%, #f0cf86 85%, #6d4a12); }
    #terra { position: absolute; width: calc(var(--m) * 1.5); height: calc(var(--m) * .95); left: calc(var(--m) * -.75); top: calc(var(--m) * -.475); transform: rotateX(90deg); background: radial-gradient(closest-side, #000d, #0008 55%, #0000); }
    #tot { position: absolute; width: var(--m); height: var(--m); left: calc(var(--m) * -.5); top: calc(var(--m) * -1.004); transform-style: preserve-3d; transform: translateZ(calc(var(--m) * -.012)); outline: none; }
    #tot.entra { animation: entra .9s cubic-bezier(.2, .8, .3, 1); }
    @keyframes entra { from { transform: translateY(-130%) translateZ(calc(var(--m) * .02)); } }
    .cara { position: absolute; inset: 0; overflow: hidden; border-radius: 1px; filter: var(--p-filtre); backface-visibility: hidden; background: var(--imatge) center / cover; }
    .cara::after { content: ""; position: absolute; inset: 0; z-index: 2; background: var(--p-trama); mix-blend-mode: overlay; }
    #funda { transform: translateZ(calc(var(--g) / 2)); }
    #funda::before { content: ""; position: absolute; inset: 0; z-index: 1; background: linear-gradient(90deg, #0000 1.6%, #0004 1.9%, #ffffff2b 2.4%, #0000 3%), var(--p-paper), linear-gradient(115deg, #fff0 20%, #ffffff38 34%, #ffffff0d 46%, #fff0 47%); box-shadow: inset 0 0 0 1px #ffffff1f, inset 0 0 12px #0002; }
    #funda span { position: absolute; inset: 10%; display: flex; flex-direction: column; justify-content: space-between; overflow-wrap: anywhere; font-size: calc(var(--m) * .1); line-height: 1.1; color: #fff1dc; } #funda span i { font-style: normal; font-size: .62em; } #funda.foto span { display: none; }
    #darrere { transform: rotateY(180deg) translateZ(calc(var(--g) / 2)); }
    #darrere { background: #1d1e20; } #darrere::before { content: ""; position: absolute; inset: -45%; background: var(--imatge) center / cover; filter: blur(calc(var(--m) * .17)) brightness(.5) saturate(1.15); }
    #llista::before { content: ""; position: absolute; inset: calc(var(--m) * -.04); border: 1px solid #ffffff38; pointer-events: none; }
    #llista { position: absolute; z-index: 1; inset: 7% 8%; display: flex; flex-direction: column; gap: .28em; font-size: max(10px, calc(var(--m) * .052)); line-height: 1.2; color: #e9e6dd; } #llista b { font-size: 1.25em; } #llista i { font-style: normal; opacity: .75; margin-bottom: .5em; }
    #llista div { display: flex; gap: .6em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; } #llista div::before { content: attr(data-n); opacity: .5; min-width: 1.2em; text-align: right; } #llista .ara { color: #ffc45e; font-weight: 600; }
    #llom { width: var(--g); inset: 0 auto 0 calc(var(--g) / -2); transform: rotateY(-90deg); background: linear-gradient(90deg, #0006, #ffffff30 45%, #0004), var(--imatge) left / auto 100%; }
    #llom b { position: absolute; left: 50%; top: 50%; width: calc(var(--m) * .9); transform: translate(-50%, -50%) rotate(90deg); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: calc(var(--g) * .62); color: #fff; text-shadow: 0 0 2px #000, 0 0 2px #000; }
    #boca, #sostre { background: #d9d2c4; } #boca { width: var(--g); inset: 0 calc(var(--g) / -2) 0 auto; transform: rotateY(90deg); background: linear-gradient(90deg, #d9d2c4 30%, #8d8677 46% 54%, #b9b2a4 70%); }
    #sostre { height: var(--g); inset: calc(var(--g) / -2) 0 auto; transform: rotateX(90deg); background: linear-gradient(#b9b2a4, #efe9dc); }
    :host(.tecles:focus-within) { box-shadow: inset 0 0 0 2px var(--p-llum); }
    @media (prefers-reduced-motion: reduce) { #tot.entra { animation: none; } #mon { transition: none; } }`,
    `<div id="escena"><div id="mon"><div id="terra"></div>${[[-0.44, -0.17], [0.44, -0.17], [-0.44, 0.17], [0.44, 0.17]].map(([x, z]) => `<div class="peu" style="transform:translate3d(calc(var(--m) * ${x}), 0, calc(var(--m) * ${z})) rotateY(calc(var(--retro-gir) * -1))"></div>`).join('')}${caixa('base', 1.06, 0.075, 0.46, 'translateY(calc(var(--m) * -.06))')}
      <div id="inclinat">${caixa('respatller', 1, 0.085, 0.03, 'translateZ(calc(var(--m) * -.052))')}${caixa('llavi', 1, 0.05, 0.022, 'translateZ(calc(var(--m) * .024))')}<div id="tot" role="button" tabindex="0" aria-label="Àlbum. Prem per veure'n el darrere">
      <div class="cara" id="darrere"><div id="llista"></div></div><div class="cara" id="sostre"></div><div class="cara" id="boca"></div><div class="cara" id="llom"><b></b></div><div class="cara" id="funda"><span><b></b><i></i></span></div></div></div></div></div>`);
  const tot = $('#tot'), mon = $('#mon'); let ara = '', cares = '', angle = 21, agafat = null;
  const gira = (a, x = 0) => { mon.style.setProperty('--retro-gir', a + 'deg'); mon.style.setProperty('--rx', x + 'deg'); }, cara = () => Math.round(angle / 180), deDarrere = () => Math.abs(cara() % 2) === 1;
  const girada = () => { angle += deDarrere() ? -180 : 180; gira(angle); };
  host.title = TXT("Arrossega l'àlbum per girar-lo. Un toc: l'altra cara");
  host.addEventListener('pointerdown', e => { if (e.button) return; host.setPointerCapture(e.pointerId); host.classList.remove('tecles'); agafat = { x: e.clientX, y: e.clientY, mogut: false, de: angle }; });
  host.addEventListener('pointermove', e => {
    if (!agafat) return; const dx = e.clientX - agafat.x, dy = e.clientY - agafat.y; if (!agafat.mogut && Math.hypot(dx, dy) < 6) return;
    agafat.mogut = true; host.classList.add('agafat'); angle = agafat.de + dx * 0.75; gira(angle, limita(-dy * 0.12, -14, 6));
  });
  const deixa = e => { if (!agafat) return; const { mogut } = agafat; agafat = null; host.classList.remove('agafat'); if (!mogut) return e.type === 'pointerup' && girada(); const c = cara() * 180; angle = c + limita(angle - c, -58, 58); gira(angle); };
  host.addEventListener('pointerup', deixa); host.addEventListener('pointercancel', deixa);
  tot.addEventListener('keydown', e => { host.classList.add('tecles'); if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); girada(); } });
  return {
    posa({ imatge, titol = '', autor = '', llista = [], actual = -1 }) {
      const clauLlista = [titol, autor, actual, ...llista].join('\n');
      if (clauLlista !== cares) {
        cares = clauLlista; const l = $('#llista'); l.textContent = ''; const posa = (t, text) => { const e = document.createElement(t); e.textContent = text; l.append(e); return e; };
        posa('b', titol); posa('i', autor); const des = limita(actual - 3, 0, Math.max(0, llista.length - 7)); llista.slice(des, des + 7).forEach((t, i) => { const e = posa('div', t); e.dataset.n = des + i + 1; e.classList.toggle('ara', des + i === actual); });
      }
      const clau = [imatge, titol, autor].join('\n'); if (clau === ara) return; const primera = !ara; ara = clau;
      host.style.setProperty('--imatge', imatge ? `url("${imatge.replace(/["\\\n]/g, encodeURIComponent)}")` : 'linear-gradient(135deg, #c8553a, #7c2c22)');
      $('#funda').classList.toggle('foto', !!imatge); $('#funda b').textContent = titol; $('#funda i').textContent = autor; $('#llom b').textContent = [autor, titol].filter(Boolean).join(' · ');
      if (!primera) { if (deDarrere()) girada(); tot.classList.remove('entra'); tot.offsetWidth; tot.classList.add('entra'); }
    },
    treu: () => host.remove(),
  };
}
const DISSENYS_EQ = { finestra: 'Finestra', consola: 'Taula de mescles', llums: 'Columnes de llum', corba: 'Corba', poms: 'Poms' };
let dissenyTriat = ''; try { dissenyTriat = localStorage.getItem('pantalla-cotxe.equalitzador') || ''; } catch (e) {   } if (!DISSENYS_EQ[dissenyTriat]) dissenyTriat = '';
let calaixObert = true; try { calaixObert = localStorage.getItem('pantalla-cotxe.calaix') !== '0'; } catch (e) {   }
function creaTaula(on, enCalaix = () => {}) {
  const pom = (id, nom) => `<label class="pom" data-id="${id}" title="Arrossega'l. Dos tocs: a zero"><i><u></u></i><input type="range" min="-1" max="1" step="${id === 'balanc' ? 0.05 : 1 / DB_EQ}" aria-label="${nom}"><span>${nom}</span></label>`;
  const { host, arrel, $ } = creaModul(on, `
    :host { container-type: inline-size; color: var(--p-text); font-family: var(--p-lletra); border-radius: var(--p-radi); background: linear-gradient(#ffffff73, #fff0 2px calc(100% - 2px), #0006), var(--p-cargols), var(--p-placa); }
    :focus-visible { outline-color: var(--p-text); }
    #barra { position: absolute; inset: 0 0 auto; width: 100%; height: 38px; display: flex; align-items: center; gap: 12px; padding: 0 calc(14px + var(--p-orella)); border: 0; border-radius: var(--p-radi); background: none; box-shadow: none; color: var(--p-text); text-shadow: var(--p-relleu); font-size: 15px; text-align: left; } #barra:hover { filter: none; background: #ffffff14; }
    #barra::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: -1px; height: 2px; background: linear-gradient(#0006 50%, #ffffff40 50%); transition: opacity .3s; } #barra[aria-expanded="false"]::after { opacity: 0; }
    #fletxa { flex: none; width: 26px; height: 26px; display: grid; place-items: center; border-radius: 50%; color: var(--p-tecla-text); background: var(--p-metall); box-shadow: 0 0 0 1px var(--p-tecla-vora), 0 2px 3px #0006; } #fletxa svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; transition: transform .35s; } #barra[aria-expanded="true"] #fletxa svg { transform: rotate(180deg); }
    #resum { margin-left: auto; display: flex; align-items: center; gap: 10px; height: 24px; padding: 0 10px; border-radius: min(var(--p-radi), 4px); background: var(--p-vidre); color: var(--p-llum); text-shadow: none; box-shadow: inset 0 1px 4px #000a, 0 0 0 1px var(--p-vora); font-size: 13px; } .apagat #resum { opacity: .55; }
    #mini { display: flex; align-items: center; gap: 2px; height: 16px; } #mini i { width: 3px; height: calc(2px + var(--n) * 6px); transform: translateY(calc(var(--s) * -3px)); background: currentColor; }
    #cos { position: absolute; inset: 38px 0 0; overflow: hidden; transition: visibility .35s; } #cos[inert] { visibility: hidden; }
    @media (prefers-reduced-motion: reduce) { #fletxa svg, #cos { transition: none; } }
    #taula { position: absolute; inset: auto 0 0; box-sizing: border-box; height: calc(var(--eq-alt, 400px) - 38px - var(--p-peu-alt)); display: grid; grid-template: "poms finestra tecles" minmax(0, 1fr) / auto minmax(0, 1fr) 196px; gap: 14px 22px; padding: 14px calc(20px + var(--p-orella)); align-items: center; }
    #poms { grid-area: poms; display: grid; grid-template-columns: repeat(3, auto); justify-content: center; gap: 12px; }
    .pom { --d: 58px; position: relative; width: calc(var(--d) + 20px); display: grid; justify-items: center; cursor: grab; touch-action: none; font-weight: 600; text-shadow: var(--p-relleu); }
    .pom::before { content: ""; width: calc(var(--d) + 20px); height: calc(var(--d) + 20px); border-radius: 50%; background: repeating-conic-gradient(from 224deg, var(--p-text) 0 2deg, #0000 2deg 27deg); -webkit-mask: conic-gradient(from 222deg, #000 0 276deg, #0000 0), radial-gradient(closest-side, #0000 88%, #000 89%); -webkit-mask-composite: source-in; mask: conic-gradient(from 222deg, #000 0 276deg, #0000 0) intersect, radial-gradient(closest-side, #0000 88%, #000 89%); }
    .pom i { position: absolute; top: 10px; width: var(--d); height: var(--d); border-radius: 50%; background: var(--p-dents); box-shadow: 0 5px 8px #0007, 0 1px 2px #0009; }
    .pom i::before { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: var(--p-pom); box-shadow: 0 0 0 1px #0006; }
    .pom u { position: absolute; inset: 5px; transform: rotate(calc(var(--v, 0) * 135deg)); }
    .pom u::before { content: ""; position: absolute; left: calc(50% - 1.5px); top: 3px; width: 3px; height: 15px; border-radius: 2px; background: var(--p-marca); }
    .pom i.foto { background: none; box-shadow: 0 6px 9px #0008; } .pom i.foto::before { inset: 0; background: var(--imatge) center / 100% 100%; box-shadow: none; } .pom i.foto u { inset: 0; } .pom i.foto u::before { left: calc(50% - 2px); top: 15%; width: 4px; height: 18%; background: var(--marca); box-shadow: 1px 1px #ffffff4d; }
    .pom input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
    .pom:has(input:focus-visible) i { outline: 2px solid var(--p-text); outline-offset: 2px; }
    #finestra { grid-area: finestra; position: relative; height: 100%; min-height: 0; border-radius: var(--p-radi); background: var(--p-vidre); box-shadow: inset 0 2px 7px #000a, 0 0 0 2px var(--p-vora), 0 1px 0 3px #ffffff40; overflow: hidden; }
    canvas { position: absolute; inset: 0; width: 100%; height: 100%; }
    #bandes { position: absolute; inset: 8px 12px 6px 34px; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); }
    .banda { display: flex; flex-direction: column; align-items: center; min-height: 0; font-size: 13px; color: color-mix(in srgb, var(--p-llum) 55%, #a0a0a0); font-variant-numeric: tabular-nums; }
    .guia { position: relative; flex: 1; min-height: 0; width: 100%; }
    .guia input { position: absolute; left: 50%; top: 50%; width: var(--llarg, 92px); height: 34px; margin: 0; transform: translate(-50%, -50%) rotate(-90deg); appearance: none; -webkit-appearance: none; background: none; cursor: grab; touch-action: none; }
    .guia input::-webkit-slider-thumb { -webkit-appearance: none; width: 13px; height: 34px; border: 0; background: none; }
    .guia input::-moz-range-thumb { width: 13px; height: 34px; border: 0; background: none; }
    .guia input:focus-visible { outline-offset: -8px; }
    .e-consola #finestra { background: none; box-shadow: none; } .e-consola .banda, .e-consola ~ .banda { color: var(--p-text); font-weight: 600; }
    #tecles { grid-area: tecles; display: grid; gap: 10px; }
    #presets { display: grid; grid-template-columns: 1fr 1fr; gap: 5px; } #botons { display: grid; grid-template-columns: 1.1fr 1.1fr 1fr .8fr; gap: 5px; }
    button { font: inherit; font-size: 13px; font-weight: 600; min-height: 27px; padding: 0 4px; white-space: nowrap; color: var(--p-tecla-text); background: var(--p-tecla); border: 1px solid var(--p-tecla-vora); border-radius: min(var(--p-radi), 3px); box-shadow: 0 2px 3px #0005, inset 0 1px #ffffff59; cursor: pointer; }
    button:hover { filter: brightness(1.1); }
    button[aria-pressed="true"] { color: var(--p-polsat); background: var(--p-polsada); box-shadow: inset 0 2px 4px #0009, 0 1px #ffffff4d; }
    [data-fa]:not([data-fa=zero], [data-fa=disseny])::before { content: ""; display: inline-block; width: 6px; height: 6px; margin-right: 5px; border-radius: 50%; vertical-align: 1px; background: #0007; box-shadow: 0 1px #fff3; } [data-fa][aria-pressed="true"]::before { background: var(--p-llum); box-shadow: 0 0 6px var(--p-llum); }
    [data-fa=disseny] { display: grid; place-items: center; } [data-fa=disseny] svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; pointer-events: none; }
    .e-consola button { border-radius: 2px; border-width: 1px 1px 3px; } .e-consola button[aria-pressed="true"] { background: var(--p-llum); color: var(--p-vidre); border-width: 2px 1px 1px; box-shadow: 0 0 9px color-mix(in srgb, var(--p-llum) 60%, #0000), inset 0 1px 5px #fff6; } .e-consola [data-fa][aria-pressed="true"]::before { background: var(--p-vidre); box-shadow: none; }
    .e-llums button { color: color-mix(in srgb, var(--p-llum) 62%, #8a8a8a); background: linear-gradient(#ffffff1c, #fff0 48%, #0003 50%), var(--p-vidre); border-color: var(--p-vora); box-shadow: 0 1px #ffffff30; } .e-llums button[aria-pressed="true"] { color: var(--p-llum); text-shadow: 0 0 8px var(--p-llum); border-color: var(--p-llum); box-shadow: inset 0 0 9px color-mix(in srgb, var(--p-llum) 35%, #0000); }
    .e-corba button { border-radius: 99px; } .e-corba button[aria-pressed="true"] { background: var(--p-vidre); color: var(--p-llum); border-color: var(--p-llum); }
    .e-poms button { border-radius: 99px; background: linear-gradient(#ffffff8c, #fff0 45%, #0002 55%, #ffffff1f), var(--p-tecla); box-shadow: 0 2px 4px #0007, inset 0 1px #fff9, inset 0 -1px 2px #0005; } .e-poms button[aria-pressed="true"] { background: linear-gradient(#0006, #0000), var(--p-polsada); box-shadow: inset 0 2px 5px #000b, 0 1px #fff5; }
    :host([data-vestit^="butxaca"]) button { border-radius: 99px; box-shadow: none; font-weight: 500; } :host([data-vestit^="butxaca"]) button[aria-pressed="true"] { box-shadow: none; } :host([data-vestit^="butxaca"]) #finestra { border-radius: 10px; }
    :host([data-vestit^="amp"]) .pom i.foto u::before { left: 47.75%; top: 14.5%; width: 4.5%; height: 18%; border-radius: 1px; background: #9fa3a6; box-shadow: none; }
    :host([data-vestit^="amp"]) :is(#presets, #botons) { gap: 16px 8px; padding-top: 10px; }
    :host([data-vestit^="amp"]) #tecles button { position: relative; border: 0; border-radius: 3px; color: #2b2d30; text-shadow: none; background: linear-gradient(#ffffff, #dcdfe1 55%, #a9adb0); box-shadow: 0 0 0 3px #1b1c1e, 0 0 0 4px #ffffff80, inset 0 1px #fff, 0 3px 0 #6d7174; }
    :host([data-vestit^="amp"]) #tecles button[aria-pressed="true"] { color: #2b2d30; background: linear-gradient(#a4a8ab, #cdd0d2 50%, #dfe1e3); box-shadow: 0 0 0 3px #1b1c1e, 0 0 0 4px #ffffff80, inset 0 2px 3px #0005; transform: translateY(2px); }
    :host([data-vestit^="amp"]) #tecles [data-fa]::before { content: none; } :host([data-vestit^="amp"]) #tecles button::after { content: ""; position: absolute; top: -11px; left: 50%; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%; background: radial-gradient(circle at 34% 28%, #ffffff8c 0 14%, #0000 22%), radial-gradient(circle at 40% 35%, #7a2a20, #3d0f0a 60%, #1c0503); box-shadow: 0 0 0 0.6px #0a0a0a, 0 0 0 1.8px #d9dcde, 0 0 0 2.2px #5d6165; }
    :host([data-vestit^="amp"]) #tecles button[aria-pressed="true"]::after { background: radial-gradient(circle at 34% 28%, #ffffff8c 0 14%, #0000 22%), radial-gradient(circle at 50% 55%, #fff2d8, #ffb070 25%, #ff3a14 60%, #a80f00); box-shadow: 0 0 0 0.6px #0a0a0a, 0 0 0 1.8px #d9dcde, 0 0 0 2.2px #5d6165, 0 0 8px 2px #ff2a0f80; }
    :host([data-vestit="platejat"]) :is(#presets, #botons) { gap: 2px; padding: 3px; background: #050505; border-radius: 3px; box-shadow: 0 0 0 1px #55585b, 0 1px #fff; }
    :host([data-vestit="platejat"]) #tecles button { border: 0; border-radius: 1px 1px 3px 3px; color: #2b2d30; text-shadow: none; background: linear-gradient(#ffffff, #e4e6e8 8%, #d0d3d6 70%, #a9adb1 71%, #8e9296); box-shadow: inset 0 1px #fff, inset -1px 0 #0003; }
    :host([data-vestit="platejat"]) #tecles button[aria-pressed="true"] { color: #2b2d30; background: linear-gradient(#e0e2e4, #c9ccd0 70%, #9da1a5 71%, #85898d); box-shadow: inset 0 3px 3px #0004; transform: translateY(2px); }
    :host([data-vestit="platejat"]) #tecles [data-fa]::before { background: #5a1b12; box-shadow: none; } :host([data-vestit="platejat"]) #tecles [data-fa][aria-pressed="true"]::before { background: #ff4a2c; box-shadow: 0 0 5px #ff4a2c; }
    :host([data-vestit^="bob"]) :is(#presets, #botons) { gap: 3px; padding: 4px; background: #0b0c0d; border-radius: 3px; box-shadow: inset 0 2px 4px #000, 0 1px #ffffff40; }
    :host([data-vestit^="bob"]) #tecles button { position: relative; border: 0; border-radius: 2px; color: #2b2d30; background: linear-gradient(#fdfdfd, #d9dbdd 12%, #c4c7ca 88%, #8e9296); box-shadow: 0 4px 0 #55595d, 0 5px 2px #000, inset 0 1px #fff; transform: translateY(-3px); text-shadow: none; }
    :host([data-vestit="bobNegre"]) #tecles button { color: #d8dadc; background: linear-gradient(#5a5d61, #3a3d40 12%, #2b2d30 88%, #17181a); box-shadow: 0 4px 0 #4a4d51, 0 5px 2px #000, inset 0 1px #ffffff59; }
    :host([data-vestit^="bob"]) #tecles button[aria-pressed="true"] { transform: none; box-shadow: 0 1px 0 #55595d, inset 0 2px 3px #0006; }
    :host([data-vestit^="bob"]) #tecles [data-fa]::before { content: none; } :host([data-vestit^="bob"]) #tecles button[aria-pressed="true"]::after { content: ""; position: absolute; top: 4px; right: 5px; width: 5px; height: 5px; border-radius: 50%; background: #5dff6a; box-shadow: 0 0 6px #5dff6a; }
    :host([data-vestit^="vinil"]) :is(#presets, #botons) { gap: 6px; padding: 6px 8px; border-radius: 18px; background: #0004; box-shadow: inset 0 2px 5px #0008, 0 1px #ffffff2e; }
    :host([data-vestit^="vinil"]) #tecles button { position: relative; min-height: 24px; border: 0; color: var(--p-tecla-text); text-shadow: none; border-radius: 99px; background: repeating-linear-gradient(#fff0 0 1px, #ffffff1c 1px 2px), var(--p-metall); box-shadow: 0 2px 3px #0008, inset 0 1px #fff8, inset 0 -1px #0004; }
    :host([data-vestit^="vinil"]) #tecles button[aria-pressed="true"] { color: var(--p-tecla-text); background: repeating-linear-gradient(#fff0 0 1px, #ffffff1c 1px 2px), var(--p-metall); box-shadow: inset 0 2px 4px #0009; }
    :host([data-vestit^="vinil"]) #tecles [data-fa]::before { content: none; } :host([data-vestit^="vinil"]) #tecles button[aria-pressed="true"]::after { content: ""; position: absolute; left: 30%; right: 30%; bottom: -4px; height: 2px; border-radius: 1px; background: var(--p-llum); box-shadow: 0 0 6px var(--p-llum); }
    .propi [data-fa=disseny] { display: none; } .propi #botons { grid-template-columns: repeat(3, 1fr); }
    :host([data-vestit^="cotxe"]) #presets, :host([data-vestit^="cotxe"]) #botons { gap: 6px; } @container (min-width: 600.02px) { :host([data-vestit^="cotxe"]) #tecles { gap: 9px; } :host([data-vestit^="cotxe"]) :is(#presets, #botons) { gap: 5px 6px; } :host([data-vestit^="cotxe"]) #tecles button { min-height: 0; height: 24px; } }
    :host([data-vestit^="cotxe"]) #tecles button { position: relative; min-height: 28px; border: 0; border-radius: 1.5px; color: ${GRIS_COTXE}; background: linear-gradient(#3c3f42, #232527 50%, #151618); box-shadow: 0 0 0 1.5px #050506, 0 1px 0 2px #ffffff30, inset 0 1px #ffffff30; text-shadow: none; }
    :host([data-vestit^="cotxe"]) #tecles button::after { content: ""; position: absolute; left: 32%; right: 32%; bottom: 3px; height: 2px; border-radius: 1px; background: #0009; } :host([data-vestit^="cotxe"]) #tecles [data-fa]::before { content: none; }
    :host([data-vestit^="cotxe"]) #tecles button[aria-pressed="true"] { color: var(--p-llum); background: linear-gradient(#1b1d1f, #2a2d30); box-shadow: inset 0 2px 4px #000a; text-shadow: 0 0 8px color-mix(in srgb, var(--p-llum) 70%, #0000); } :host([data-vestit^="cotxe"]) #tecles button[aria-pressed="true"]::after { background: var(--p-llum); box-shadow: 0 0 6px var(--p-llum); }
    :host([data-vestit^="cotxe"]) { --estreta: ${LLETRA_COTXE}; } :host([data-vestit^="cotxe"]) #tecles button { font: 15px/1 var(--estreta); text-transform: uppercase; letter-spacing: .03em; }
    :host([data-vestit^="cotxe"]) :is(.pom span, #barra > span:nth-child(2), #ajust) { font: 16px/1.2 var(--estreta); text-transform: uppercase; letter-spacing: .05em; } :host([data-vestit^="cotxe"]) :is(.pom span, #barra > span:nth-child(2)) { color: ${BLANC_COTXE}; } :host([data-vestit^="cotxe"]) :is(#resum, .banda) { font-family: var(--p-lletra-vidre); font-weight: 400; font-synthesis: none; color: var(--p-llum); text-shadow: none; } :host([data-vestit^="cotxe"]) .banda { font-size: 12px; } :host([data-vestit^="cotxe"]) #resum { font-size: 14px; }
    :host([data-vestit^="cotxe"]) #presets button { color: color-mix(in srgb, var(--p-polsat) 45%, #fff); text-shadow: 0 0 6px var(--p-polsat); background: linear-gradient(#ffffff5c, #fff1 12%, #fff0 32%, #0000 80%, #0004), radial-gradient(75% 130% at 50% 48%, color-mix(in srgb, var(--p-llum) 48%, #4a5a52), color-mix(in srgb, var(--p-llum) 40%, #33423a) 55%, color-mix(in srgb, var(--p-llum) 26%, #14221a)); box-shadow: 0 0 0 1.5px #050506, 0 1px 0 2px #ffffff30; } :host([data-vestit^="cotxe"]) #presets button::after { content: none; }
    :host([data-vestit^="cotxe"]) #presets button { --p-llum: var(--p-tecla-llum); }
    :host([data-vestit^="cotxe"]) #presets button[aria-pressed="true"] { color: color-mix(in srgb, var(--p-llum) 55%, #006a1c); text-shadow: 0 0 5px var(--p-llum); background: radial-gradient(75% 130% at 50% 48%, #fff, color-mix(in srgb, var(--p-llum) 40%, #fff) 50%, var(--p-llum)); box-shadow: 0 0 0 1.5px #050506, 0 0 12px 1px color-mix(in srgb, var(--p-llum) 60%, #0000); }
    :host([data-vestit^="cotxe"]) :is(#finestra, #resum) { border-radius: 3px; box-shadow: inset 0 0 0 1px #000a, inset 0 5px 9px -3px #000c, inset 4px 0 7px -5px #000b, 0 0 0 1px #000, 0 -1px 0 2px #101113, 0 1px 0 2px #585d62, 0 0 0 3px #1e2022, 0 0 0 4px #020303, 0 1px 0 4.5px #ffffff2b; } :host([data-vestit^="cotxe"]) #resum { box-shadow: inset 0 3px 5px -2px #000b, 0 0 0 1px #000, 0 1px 0 1.5px #585d62, 0 0 0 2.5px #020303; }
    :host([data-vestit^="cotxe"]) .pom { --d: 44px; width: calc(var(--d) * 1.32); } :host([data-vestit^="cotxe"]) .pom::before { -webkit-mask: none; mask: none; width: calc(var(--d) * 1.32); height: calc(var(--d) * 1.32); background: var(--imatge) center / 100% 100%; }
    :host([data-vestit^="cotxe"]) .pom i.foto { top: calc(var(--d) * .16); box-shadow: none; } :host([data-vestit^="cotxe"]) .pom i.foto::before { content: none; }
    :host([data-vestit^="cotxe"]) .pom i.foto u::before { top: 3.5%; left: 48.2%; width: 3.6%; height: 16%; border-radius: 2px; background: ${GRIS_COTXE}; box-shadow: none; }
    @container (max-width: 820px) { :host([data-vestit^="cotxe"]) .pom { --d: 40px; } #taula { gap: 12px 14px; padding: 12px 14px; grid-template-columns: auto minmax(0, 1fr) 164px; } #poms { gap: 2px; } .pom { --d: 46px; } }
    @container (max-width: 700px) { #taula { gap: 10px; padding: 10px 12px; grid-template-columns: auto minmax(0, 1fr) 152px; } #poms { gap: 0; } .pom { --d: 42px; font-size: 13px; } :host([data-vestit^="cotxe"]) .pom { --d: 36px; } :host([data-vestit^="cotxe"]) #tecles button { font-size: 14px; } .banda { font-size: 11px; } :host([data-vestit^="cotxe"]) .banda { font-size: 10.5px; } #tecles button { font-size: 12px; padding: 0 2px; } }
    @container (max-width: 600px) { .banda { font-size: 13px; } #tecles button { font-size: 13px; } #taula { grid-template: "poms" auto "finestra" minmax(0, 1fr) "tecles" auto / minmax(0, 1fr); } #poms { justify-content: space-evenly; gap: 8px; } .pom { --d: 56px; } #presets { grid-template-columns: repeat(4, 1fr); } button { min-height: 36px; } #bandes { inset: 8px 4px 6px 24px; } }`,
    `<button id="barra" aria-controls="cos"><span id="fletxa"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 6l5 5 5-5"/></svg></span><span>${TXT('Equalitzador')}</span><span id="resum"><span id="mini" aria-hidden="true">${'<i></i>'.repeat(10)}</span><span id="ajust"></span></span></button><div id="cos"><div id="taula"><div id="poms">${pom('greus', TXT('Greus'))}${pom('aguts', TXT('Aguts'))}${pom('balanc', TXT('Balanç'))}</div>
      <div id="finestra"><canvas aria-hidden="true"></canvas><div id="bandes">${FREQS_EQ.map((f, i) => `<div class="banda"><div class="guia"><input type="range" min="${-DB_EQ}" max="${DB_EQ}" step="1" data-i="${i}" aria-label="${f} Hz"></div><span>${f < 1000 ? f : f / 1000 + 'K'}</span></div>`).join('')}</div></div>
      <div id="tecles"><div id="presets">${Object.keys(PRESETS_EQ).map(n => `<button data-nom="${n}">${TXT(n)}</button>`).join('')}</div>
      <div id="botons"><button data-fa="actiu">EQ</button><button data-fa="nit" title="Iguala els fragments fluixos i els forts">Nit</button><button data-fa="zero" title="Tot a zero">Zero</button><button data-fa="disseny" title="Canvia el disseny de l'equalitzador" aria-label="Canvia el disseny de l'equalitzador"><svg viewBox="0 0 20 20"><path d="M4 3v14M10 3v14M16 3v14M2 12h4M8 6h4M14 10h4"/></svg></button></div></div></div></div>`);
  function posaCalaix() { $('#barra').setAttribute('aria-expanded', calaixObert); $('#cos').inert = !calaixObert; enCalaix(calaixObert); }
  $('#barra').onclick = () => { calaixObert = !calaixObert; try { localStorage.setItem('pantalla-cotxe.calaix', calaixObert ? '1' : '0'); } catch (e) {   } posaCalaix(); };
  const llenc = $('canvas'), c = llenc.getContext('2d');
  let mides = null, avis = 0;
  const diu = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
  function mesuraFinestra() {
    const r = llenc.getBoundingClientRect(), g = $('.guia').getBoundingClientRect(), e = Math.min(devicePixelRatio || 1, 2); if (!r.width || !g.height) return mides = null;
    const s = getComputedStyle(host), q = k => s.getPropertyValue('--p-' + k).trim(), w = Math.round(r.width * e), h = Math.round(r.height * e); if (llenc.width !== w || llenc.height !== h) { llenc.width = w; llenc.height = h; }
    mides = { e, w: r.width, h: r.height, mig: g.top - r.top + g.height / 2, alt: (g.height - 13) / 2, x0: g.left - r.left, pas: g.width, llum: q('llum') || '#ff9a2e', text: q('text'), tira: (q('tirador') || '#777, #eee').split(',').map(t => t.trim()), vidre: q('vidre'), pom: q('acabat') };
  }
  const DIBUIXA = {
    escala(m, llum, y, color = llum) {
      c.font = `11px ${disseny === 'cotxe' ? LLETRA_LCD : LLETRA}`; c.textAlign = 'right'; c.textBaseline = 'middle'; c.lineWidth = 1;
      for (const db of [12, 6, 0, -6, -12]) { c.strokeStyle = c.fillStyle = color; c.globalAlpha = db ? 0.16 : 0.4; c.beginPath(); c.moveTo(m.x0, y(db)); c.lineTo(m.w - 8, y(db)); c.stroke(); c.globalAlpha = 0.75; if (db % 12 === 0) c.fillText(db > 0 ? '+12' : db, m.x0 - 4, y(db)); } c.globalAlpha = 1;
    },
    corbaReal(m, y) { c.beginPath(); for (let x = m.x0; x <= m.x0 + m.pas * 10; x++) { const k = limita(31.25 * 2 ** ((x - m.x0) / m.pas - 0.5) * N / 44100, 1, N / 2 - 2), i = Math.floor(k), v = corbaEq[i] + (corbaEq[i + 1] - corbaEq[i]) * (k - i); c.lineTo(x, y(20 * Math.log10(v + 1e-6))); } },
    tirador(x, y, w, h, [fosc, clar], ratlla) {
      c.fillStyle = 'rgba(0,0,0,.45)'; arrodonit(c, x - w / 2 + 1, y - h / 2 + 4, w, h, 2.5); c.fill();
      c.fillStyle = degradat(c, 0, y - h / 2, 0, y + h / 2, [[0, clar], [0.24, fosc], [0.27, clar], [0.5, fosc], [0.73, clar], [0.76, fosc], [1, fosc]]); arrodonit(c, x - w / 2, y - h / 2, w, h, 2.5); c.fill(); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x - w / 2, y + h / 2 - 2, w, 1.4);
      c.fillStyle = 'rgba(0,0,0,.22)'; for (const k of [-0.36, -0.3, 0.3, 0.36]) c.fillRect(x - w / 2 + 2, y + k * h, w - 4, 0.8); c.fillStyle = 'rgba(255,255,255,.45)'; c.fillRect(x - w / 2 + 1, y - h / 2 + 0.6, w - 2, 0.9); c.fillStyle = ratlla; c.fillRect(x - w / 2 + 2, y - 1.1, w - 4, 2.2);
    },
    finestra(m, llum, y) {
      this.escala(m, llum, y); this.corbaReal(m, y); c.globalAlpha = 0.6; c.strokeStyle = c.fillStyle = llum; c.lineWidth = 1.5; c.stroke(); c.lineTo(m.x0 + m.pas * 10, y(0)); c.lineTo(m.x0, y(0)); c.globalAlpha = 0.14; c.fill(); c.globalAlpha = 1;
      ajustos.eq.forEach((v, i) => {
        const x = m.x0 + m.pas * (i + 0.5); c.fillStyle = '#0005'; c.fillRect(x - 3, m.mig - m.alt - 6, 6, m.alt * 2 + 12); c.strokeStyle = '#8885'; c.lineWidth = 1; c.strokeRect(x - 3.5, m.mig - m.alt - 6.5, 7, m.alt * 2 + 13); if (v) { c.fillStyle = llum; c.fillRect(x - 1.5, Math.min(y(0), y(v)), 3, Math.abs(y(v) - y(0))); }
        this.tirador(x, y(v), Math.min(30, m.pas * 0.78), 14, m.tira, llum);
      });
    },
    consola(m, llum, y) {
      const COL = ['#d8442e', '#e8a32c', '#4aa35a', '#3f86c9'], pla = m.llum === m.text;
      ajustos.eq.forEach((v, i) => {
        const x = m.x0 + m.pas * (i + 0.5), w = Math.min(34, m.pas * 0.8), h = Math.min(28, m.alt * 0.6);
        c.fillStyle = m.text; for (let k = -12; k <= 12; k += 2) { const l = k ? k % 6 ? 4 : 7 : 10; c.globalAlpha = k % 6 ? 0.4 : 0.8; c.fillRect(x - 6 - l, y(k) - 0.5, l, 1); c.fillRect(x + 6, y(k) - 0.5, l, 1); } c.globalAlpha = 1;
        c.fillStyle = '#fff5'; arrodonit(c, x - 3, m.mig - m.alt - 5, 7, m.alt * 2 + 12, 3); c.fill(); c.fillStyle = '#08090a'; arrodonit(c, x - 3, m.mig - m.alt - 6, 6, m.alt * 2 + 12, 3); c.fill();
        this.tirador(x, y(v), w, h, pla ? ['#26261f', '#4a4a42'] : ['#26282b', '#6d7277'], ajustos.actiu ? pla ? '#e6e3d8' : COL[Math.min(3, Math.floor(i / 2.5))] : '#999');
      });
      c.fillStyle = m.text; c.font = `10px ${LLETRA}`; c.textAlign = 'right'; c.textBaseline = 'middle'; for (const k of [12, 0, -12]) c.fillText(diu(k), m.x0 - 2, y(k));
    },
    llums(m, llum, y) {
      const n = Math.max(4, Math.min(12, Math.round(m.alt / 6))), pas = m.alt / n, w = m.pas * 0.66;
      ajustos.eq.forEach((v, i) => {
        const x = m.x0 + m.pas * (i + 0.5) - w / 2, q = v / DB_EQ * n;
        for (let k = -n; k <= n; k++) { const ences = k === 0 || (q > 0 ? k > 0 && k <= q + 0.01 : k < 0 && k >= q - 0.01), cap = Math.round(q) === k; c.globalAlpha = ences ? cap ? 1 : 0.72 : 0.11; c.fillStyle = llum; c.shadowColor = llum; c.shadowBlur = ences ? (cap ? 9 : 4) * m.e : 0; arrodonit(c, x, m.mig - k * pas - pas * 0.36, w, pas * 0.72, 1); c.fill(); if (ences && cap && m.llum !== m.text) { c.shadowBlur = 0; c.globalAlpha = 0.65; c.fillStyle = '#fff'; arrodonit(c, x + w * 0.1, m.mig - k * pas - pas * 0.2, w * 0.8, pas * 0.4, 1); c.fill(); } }
        c.shadowBlur = 0; c.globalAlpha = 1;
      });
      c.globalAlpha = 0.75; c.fillStyle = llum; c.font = `11px ${LLETRA}`; c.textAlign = 'right'; c.textBaseline = 'middle'; for (const k of [12, 0, -12]) c.fillText(diu(k), m.x0 - 4, y(k)); c.globalAlpha = 1;
    },
    corba(m, llum, y) {
      const baix = m.mig + m.alt + 6, x1 = m.x0 + m.pas * 10; this.escala(m, llum, y);
      if (dades.sona) { const b = dades.bandes(40, 1.8), w = (x1 - m.x0) / 40; c.globalAlpha = 0.2; c.fillStyle = llum; b.forEach((v, i) => { const h = v * m.alt * 1.9; c.fillRect(m.x0 + i * w + 1, baix - h, w - 2, h); }); }
      this.corbaReal(m, y); c.strokeStyle = llum; c.lineWidth = 2.4; c.lineJoin = 'round'; c.globalAlpha = 1; c.shadowColor = llum; c.shadowBlur = 8 * m.e; c.stroke(); c.shadowBlur = 0;
      c.lineTo(x1, baix); c.lineTo(m.x0, baix); c.fillStyle = llum; c.globalAlpha = 0.13; c.fill(); c.globalAlpha = 1;
      ajustos.eq.forEach((v, i) => { const x = m.x0 + m.pas * (i + 0.5), Y = y(v); c.fillStyle = m.vidre; cercle(c, x, Y, 7.5); c.fill(); c.strokeStyle = llum; c.lineWidth = 2; c.stroke(); c.fillStyle = llum; cercle(c, x, Y, 3.2); c.fill(); if (v) { c.font = `600 11px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(diu(v), x, Y + (Y - 18 < m.mig - m.alt + 6 ? 18 : -17)); } });
    },
    cotxe(m, llum, y) {
      const x1 = m.x0 + m.pas * 10, baix = m.mig + m.alt + 8, M = 30, w0 = (x1 - m.x0) / M, fila = 6, VIU = '#ff5a30'; this.escala(m, llum, y); c.fillStyle = llum;
      const b = dades.sona ? dades.bandes(M, 1.7) : null, files = Math.floor((m.alt * 2 + 14) / fila); for (let i = 0; i < M; i++) { const n = b ? Math.round(b[i] * files) : 0; for (let k = 0; k < files; k++) { c.globalAlpha = k < n ? 0.3 : 0.045; c.fillRect(m.x0 + i * w0 + 1, baix - (k + 1) * fila, w0 - 2, fila - 2); } } c.globalAlpha = 1;
      ajustos.eq.forEach((v, i) => {
        const x = m.x0 + m.pas * (i + 0.5), Y = y(v), w = Math.min(28, m.pas * 0.74), h = 15, color = v >= 9 && ajustos.actiu ? VIU : llum;
        c.fillStyle = '#000'; arrodonit(c, x - 4, m.mig - m.alt - 7, 8, m.alt * 2 + 14, 4); c.fill(); c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = 1; c.stroke();
        c.shadowColor = color; c.shadowBlur = 7 * m.e; c.fillStyle = color; const a = Math.min(y(0), Y), q = Math.abs(Y - y(0)); arrodonit(c, x - 1.5, a - 1, 3, q + 2, 1.5); c.fill(); c.shadowBlur = 0;
        c.fillStyle = 'rgba(0,0,0,.6)'; arrodonit(c, x - w / 2, Y - h / 2 + 3, w, h, 3); c.fill(); c.fillStyle = degradat(c, 0, Y - h / 2, 0, Y + h / 2, [[0, '#6b7075'], [0.12, '#4a4e52'], [0.48, '#2b2e31'], [0.52, '#1c1e20'], [1, '#2f3235']]); arrodonit(c, x - w / 2, Y - h / 2, w, h, 3); c.fill();
        c.shadowColor = color; c.shadowBlur = 6 * m.e; c.fillStyle = color; c.fillRect(x - w / 2 + 4, Y - 1, w - 8, 2); c.shadowBlur = 0;
      });
    },
    punts(m, llum, y) {
      const x1 = m.x0 + m.pas * 9.5; c.strokeStyle = m.text; c.globalAlpha = 0.25; c.lineWidth = 1; c.beginPath(); c.moveTo(m.x0 + m.pas * 0.5, y(0)); c.lineTo(x1, y(0)); c.stroke(); c.globalAlpha = 1;
      c.beginPath(); ajustos.eq.forEach((v, i) => { const x = m.x0 + m.pas * (i + 0.5); i ? c.lineTo(x, y(v)) : c.moveTo(x, y(v)); }); c.strokeStyle = llum; c.lineWidth = 1.5; c.lineJoin = 'round'; c.stroke();
      ajustos.eq.forEach((v, i) => { const x = m.x0 + m.pas * (i + 0.5); c.fillStyle = m.vidre; cercle(c, x, y(v), 5); c.fill(); c.strokeStyle = llum; c.lineWidth = 1.5; c.stroke(); });
    },
    poms(m, llum) {
      const r = Math.min(m.pas * 0.37, m.alt * 0.64, 32), a = ACABATS_POM[m.pom], foto = a && textura('pomEq-' + m.pom, () => { const q = nouLlenc(160, 160); pintaPom(q.getContext('2d'), 80, 80, 76, false, m.pom); return q; }), cy = m.mig - 5;
      ajustos.eq.forEach((v, i) => {
        const x = m.x0 + m.pas * (i + 0.5), an = v / DB_EQ * 2.35;
        for (let k = -6; k <= 6; k++) { const t = k / 6 * 2.35 - Math.PI / 2, q = v / DB_EQ * 6, ences = k === 0 || (q > 0 ? k > 0 && k <= q + 0.01 : k < 0 && k >= q - 0.01); c.fillStyle = llum; c.globalAlpha = ences ? 1 : 0.2; cercle(c, x + Math.cos(t) * r * 1.34, cy + Math.sin(t) * r * 1.34, Math.max(1.2, r * 0.075)); c.fill(); } c.globalAlpha = 1;
        if (foto) { c.save(); c.shadowColor = '#000b'; c.shadowBlur = 6 * m.e; c.shadowOffsetY = 3 * m.e; c.drawImage(foto, x - r * 1.05, cy - r * 1.05, r * 2.1, r * 2.1); c.restore(); } else { c.fillStyle = m.vidre; cercle(c, x, cy, r); c.fill(); c.strokeStyle = llum; c.lineWidth = 2; c.stroke(); }
        c.save(); c.translate(x, cy); c.rotate(an); c.fillStyle = a ? a.marca : llum; arrodonit(c, -1.3, -r * 0.72, 2.6, r * 0.4, 1); c.fill(); c.restore();
        c.fillStyle = llum; c.globalAlpha = v ? 1 : 0.5; c.font = `600 12px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(diu(v), x, cy + r * 1.34 + 9); c.globalAlpha = 1;
      });
    },
  };
  function pintaFinestra(nou = true) {
    if (nou || !mides) mesuraFinestra(); const m = mides; if (!m) return;
    const llum = ajustos.actiu ? m.llum : '#888', y = db => m.mig - limita(db / DB_EQ, -1.06, 1.06) * m.alt;
    c.setTransform(m.e, 0, 0, m.e, 0, 0); c.clearRect(0, 0, m.w, m.h); c.globalAlpha = 1; DIBUIXA[disseny](m, llum, y);
    const queda = limita((avis - performance.now()) / 400, 0, 1); if (queda) { c.globalAlpha = queda; c.font = `600 15px ${LLETRA}`; c.textAlign = 'center'; c.textBaseline = 'middle'; const t = TXT(DISSENYS_EQ[dissenyTriat] || "El de l'aparell"), w = c.measureText(t).width + 28; c.fillStyle = '#000d'; arrodonit(c, m.w / 2 - w / 2, m.mig - 15, w, 30, 5); c.fill(); c.fillStyle = '#fff'; c.fillText(t, m.w / 2, m.mig + 1); c.globalAlpha = 1; }
  }
  let disseny = 'finestra', ultim = 0, volta = 0;
  const batega = t => { volta = requestAnimationFrame(batega); if (calaixObert && (disseny === 'corba' || disseny === 'cotxe' || avis > t - 60) && t - ultim > 30 && !document.hidden) { ultim = t; pintaFinestra(false); } };
  volta = requestAnimationFrame(batega);
  function posaDisseny() {
    const seu = getComputedStyle(host).getPropertyValue('--p-eq').trim(), propi = !DISSENYS_EQ[seu] && !!DIBUIXA[seu], q = propi ? seu : dissenyTriat || seu; disseny = propi || DISSENYS_EQ[q] ? q : 'finestra';
    $('#taula').classList.toggle('propi', propi); const p = host.parentNode && host.parentNode.closest('[data-vestit]'); host.dataset.vestit = p ? p.dataset.vestit : '';
    for (const k in DISSENYS_EQ) $('#taula').classList.toggle('e-' + k, k === disseny);
  }
  function pintaPoms() {
    const id = getComputedStyle(host).getPropertyValue('--p-acabat').trim(), a = ACABATS_POM[id], llis = getComputedStyle(host).getPropertyValue('--p-llis').trim() === '1';
    if (host.dataset.vestit === 'cotxe') { const llum = getComputedStyle(host).getPropertyValue('--p-llum').trim(); host.style.setProperty('--imatge', textura('pom-anell-' + llum, () => { const c = nouLlenc(330, 330); pintaPomAnell(c.getContext('2d'), 165, 165, 125, llum, false, 0.8); return `url(${c.toDataURL()})`; })); }
    else if (a) { host.style.setProperty('--imatge', textura('pom-' + id + (llis ? '-llis' : ''), () => { const c = nouLlenc(232, 232); pintaPom(c.getContext('2d'), 116, 116, 112, false, id, llis); return `url(${c.toDataURL()})`; })); host.style.setProperty('--marca', a.marca); }
    for (const i of arrel.querySelectorAll('.pom i')) i.classList.toggle('foto', !!a);
  }
  function pinta() {
    posaDisseny(); pintaPoms();
    for (const p of arrel.querySelectorAll('.pom')) { const v = valorComandament(p.dataset.id); p.style.setProperty('--v', v); p.querySelector('input').value = v; }
    arrel.querySelectorAll('.guia input').forEach((r, i) => { r.value = ajustos.eq[i]; });
    for (const b of $('#presets').children) b.setAttribute('aria-pressed', PRESETS_EQ[b.dataset.nom].every((x, i) => x === ajustos.eq[i]));
    for (const id of ['actiu', 'nit']) $(`[data-fa=${id}]`).setAttribute('aria-pressed', ajustos[id]);
    $('#ajust').textContent = ajustos.actiu ? TXT(Object.keys(PRESETS_EQ).find(n => PRESETS_EQ[n].every((x, i) => x === ajustos.eq[i])) || 'Personal') : TXT('Apagat'); $('#barra').classList.toggle('apagat', !ajustos.actiu);
    arrel.querySelectorAll('#mini i').forEach((q, i) => { const n = ajustos.eq[i] / DB_EQ; q.style.setProperty('--n', Math.abs(n)); q.style.setProperty('--s', n); });
    $('#taula').classList.toggle('inactiva', !ajustos.actiu); pintaFinestra();
  }
  for (const p of arrel.querySelectorAll('.pom')) {
    const id = p.dataset.id, entrada = p.querySelector('input'); let agafat = null;
    p.addEventListener('pointerdown', e => { e.preventDefault(); p.setPointerCapture(e.pointerId); entrada.focus({ preventScroll: true, focusVisible: false }); agafat = { x: e.clientX, y: e.clientY, v: valorComandament(id) }; });
    p.addEventListener('pointermove', e => { if (agafat) canviaComandament(id, limita(agafat.v + (e.clientX - agafat.x + agafat.y - e.clientY) / 110, -1, 1)); });
    for (const ev of ['pointerup', 'pointercancel']) p.addEventListener(ev, () => { agafat = null; });
    p.addEventListener('dblclick', () => canviaComandament(id, 0));
    entrada.oninput = () => canviaComandament(id, +entrada.value);
  }
  $('#bandes').addEventListener('input', e => { ajustos.eq[e.target.dataset.i] = +e.target.value; aplicaAjustos(); });
  $('#bandes').addEventListener('dblclick', e => { if (e.target.dataset.i) { ajustos.eq[e.target.dataset.i] = 0; aplicaAjustos(); } });
  $('#tecles').addEventListener('click', e => {
    const { fa, nom } = (e.target.closest('button') || e.target).dataset;
    if (fa === 'disseny') { const l = ['', ...Object.keys(DISSENYS_EQ)]; dissenyTriat = l[(l.indexOf(dissenyTriat) + 1) % l.length]; if (dissenyTriat === disseny) dissenyTriat = l[(l.indexOf(dissenyTriat) + 1) % l.length]; try { localStorage.setItem('pantalla-cotxe.equalitzador', dissenyTriat); } catch (err) {   } avis = performance.now() + 1300; pinta(); }
    else if (fa) canviaComandament(fa); else if (nom) { ajustos.eq = PRESETS_EQ[nom].slice(); aplicaAjustos(); }
  });
  for (const ev of ['keydown', 'keyup']) host.addEventListener(ev, e => e.stopPropagation());
  const obs = new ResizeObserver(() => { $('#bandes').style.setProperty('--llarg', $('.guia').clientHeight + 'px'); pintaFinestra(); }); obs.observe($('#taula')); posaCalaix();
  enCanviarSo.add(pinta); pinta();
  return { pinta, treu() { cancelAnimationFrame(volta); obs.disconnect(); enCanviarSo.delete(pinta); host.remove(); } };
}
function creaLletra(on, { salta } = {}) {
  const { host, $ } = creaModul(on, `
    :host { container-type: size; color: var(--p-llum); background: linear-gradient(#fff1, #fff0 30%), var(--p-vidre); font-family: var(--p-lletra-vidre); font-synthesis: none; border-radius: var(--p-radi); box-shadow: inset 0 2px 7px #000a, inset 0 0 0 2px var(--p-vora); }
    #full { position: absolute; inset: 3px; overflow: hidden auto; scrollbar-width: thin; scrollbar-color: var(--p-vora) #0000; padding: 22px 20px; -webkit-mask: linear-gradient(#0000, #000 26px calc(100% - 26px), #0000); mask: linear-gradient(#0000, #000 26px calc(100% - 26px), #0000); }
    #full.sinc { padding-block: 42cqh; }
    p, button { display: block; width: 100%; margin: 0; padding: 5px 0; border: 0; background: none; font: inherit; font-size: 17px; line-height: 1.35; text-align: left; color: inherit; text-wrap: balance; }
    button { cursor: pointer; opacity: .5; transform-origin: left center; transition: opacity .3s, transform .3s; } button:hover { opacity: .8; } button.ara { opacity: 1; transform: scale(1.1); font-weight: 600; width: 90%; }
    .buit { opacity: .75; } p:empty { height: .9em; }
    @media (prefers-reduced-motion: reduce) { button { transition: none; } }`, '<div id="full"></div>');
  const full = $('#full'); let linies = [], ara = -2, lliure = 0;
  for (const ev of ['wheel', 'touchmove', 'pointerdown']) full.addEventListener(ev, () => { lliure = performance.now() + 4000; }, { passive: true });
  return {
    posa(noves, avis = '') {
      linies = noves; ara = -2; full.textContent = ''; full.scrollTop = 0; const sinc = linies.length > 0 && linies.every(l => l.t !== null); full.classList.toggle('sinc', sinc);
      if (!linies.length) { const p = document.createElement('p'); p.className = 'buit'; p.textContent = avis; full.append(p); return; }
      for (const l of linies) { const e = document.createElement(sinc ? 'button' : 'p'); e.textContent = l.text || (sinc ? '♪' : ''); if (sinc) e.onclick = () => { lliure = 0; salta(l.t); }; full.append(e); }
      if (!sinc) linies = [];
    },
    mou(temps) {
      if (!linies.length || !host.offsetParent) return; let i = -1; while (i + 1 < linies.length && linies[i + 1].t <= temps + 0.12) i++;
      if (i === ara) return; if (full.children[ara]) full.children[ara].classList.remove('ara'); ara = i; const e = full.children[Math.max(0, i)]; if (i >= 0) e.classList.add('ara');
      if (performance.now() > lliure) full.scrollTo({ top: e.offsetTop + e.offsetHeight / 2 - full.clientHeight / 2, behavior: 'smooth' });
    },
    treu: () => host.remove(),
  };
}
const nodes = new WeakMap();
{
  const original = AudioContext.prototype.createMediaElementSource;
  AudioContext.prototype.createMediaElementSource = function (element) {
    const node = original.call(this, element);
    if (element.tagName !== 'AUDIO') return node;
    const so = creaCadena(this); node.connect(so.entrada);
    node.connect = (...a) => so.sortida.connect(...a); node.disconnect = (...a) => so.sortida.disconnect(...a);
    nodes.set(element, so.sortida);
    return node;
  };
}
let avisat = false;
const reproductor = () => { const el = document.querySelector('audio.mediaPlayerAudio'); return el && el.currentSrc ? el : null; };
function nodeDe(el) {
  if (!nodes.has(el)) {
    if (el.paused || el.currentTime < 1 || avisat) return null;
    try {
      const ctx = new AudioContext();
      ctx.createMediaElementSource(el).connect(ctx.destination); ctx.resume();
    } catch (e) { avisat = true; console.warn('[visualitzador] No es pot llegir el so del reproductor. Recarrega la pàgina.', e); return null; }
  }
  return nodes.get(el);
}
function connectaReproductor() {
  const el = reproductor(); if (!el) return;
  audio.element = el; const node = nodeDe(el);
  if (node && !(audio.analitzadors && audio.origen === node)) connectaAnalisi(node);
}
document.addEventListener('timeupdate', e => { if (e.target === reproductor() && !nodes.has(e.target) && !ajustosNeutres()) nodeDe(e.target); }, true);
const ICONES_PAGINA = {
  skip_previous: 'M5 5h3v14H5zM20 5v14L9 12z', skip_next: 'M16 5h3v14h-3zM4 5l11 7L4 19z', play_circle_filled: 'M6 4l14 8-14 8z', pause_circle_filled: 'M6 4h4.5v16H6zM13.5 4H18v16h-4.5z', stop: 'M5 5h14v14H5z',
  repeat: 'M6 7h11V4l5 4.5-5 4.5v-3H9v3H6zM18 17H7v3l-5-4.5L7 11v3h8v-3h3z', repeat_one: 'M6 5h11V2l5 4.5-5 4.5V8H9v3H6zM18 19H7v3l-5-4.5L7 13v3h8v-3h3zM10.5 10.5h3v4h-3z',
  shuffle: 'M2 5h5.5l8 10H17v-3l5 4.5-5 4.500v-3h-3l-8-10H2zM2 18h4l3-3.700-1.700-2.100L4.700 15H2zM11.700 9.700L14 5h3V2l5 4.500L17 11V8h-1.500l-2 3.900z',
  favorite: 'M12 21S3 14.500 3 8.700C3 5.800 5.200 4 7.500 4 9.400 4 11.200 5 12 6.700 12.800 5 14.600 4 16.500 4 18.800 4 21 5.800 21 8.700 21 14.500 12 21 12 21z',
  volume_up: 'M3 9h4l6-5v16l-6-5H3zM15.500 8c2 1.200 2 6.800 0 8zM17.500 4.500c5 3 5 12 0 15v-2.300c3-2.600 3-7.800 0-10.400z', volume_off: 'M3 9h4l6-5v16l-6-5H3zM15.500 9.400L17 8l2 2.300L21 8l1.500 1.400-2.100 2.600 2.100 2.600L21 16l-2-2.300-2 2.300-1.500-1.400 2.100-2.600z',
  replay_10: 'M12 5v14L3 12zM21 5v14l-9-7z', forward_30: 'M3 5l9 7-9 7zM12 5l9 7-9 7z', lyrics: 'M4 5h16v2.500H4zM4 10h11v2.500H4zM4 15h14v2.500H4z', graphic_eq: 'M4 9h2.500v6H4zM8.500 5H11v14H8.500zM13 8h2.500v8H13zM17.500 10.500H20v3h-2.500z',
};
const dibuixDe = d => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='${d}'/></svg>`)}")`;
const SEGMENTS_GUIA = 'repeating-linear-gradient(90deg, #000 0 5px, #0000 5px 7px)';
const CSS_REPRODUCTOR = `
  .ambRetro .nowPlayingInfoContainer { container: reproductor / inline-size; grid-area: controls; position: relative; display: block !important; width: auto !important; height: auto !important; padding: 0 0 var(--p-peu-alt) !important; }
  .ambRetro .nowPlayingInfoContainer::after { ${PEUS} bottom: 0; }
  .ambRetro .nowPlayingInfoControls { display: grid !important; grid-template: "titol" auto "guia" auto "tecles" auto "mes" auto / minmax(0, 1fr); gap: 0 18px; align-items: center; width: 100% !important; margin: 0 !important; padding: 12px calc(12px + var(--p-orella)) !important; box-sizing: border-box; font: 15px/1.25 var(--p-lletra);
    border-radius: var(--p-radi); background: linear-gradient(#ffffff73, #fff0 2px calc(100% - 2px), #0006), var(--p-cargols), var(--p-placa); }
  .ambRetro .nowPlayingInfoControls::before { content: ""; grid-row: 1 / 3; grid-column: 1; align-self: stretch; border-radius: min(var(--p-radi), 5px); background: linear-gradient(170deg, #ffffff1c, #ffffff08 38%, #fff0 38.5%), var(--p-vidre); box-shadow: inset 0 2px 7px #000a, 0 0 0 2px var(--p-vora), 0 1px 0 3px #ffffff30; }
  .ambRetro .infoContainer { grid-area: titol; position: relative; display: flex; align-items: center; min-width: 0; padding: 9px 14px 0 !important; margin: 0 !important; }
  .ambRetro .nowPlayingInfoContainerMedia { flex: 1; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 .9em; min-width: 0; width: auto !important; margin: 0 !important; text-align: left; }
  .ambRetro .nowPlayingInfoContainerMedia > * { min-width: 0; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin: 0 !important; padding: 0 !important; font: inherit !important; } .ambRetro .nowPlayingInfoContainerMedia > :empty { display: none; }
  .ambRetro .infoContainer :is(h2, div, a, button) { color: color-mix(in srgb, var(--p-llum) 72%, #808080) !important; }
  .ambRetro .infoContainer :is(h2, .nowPlayingSongName), .ambRetro .infoContainer :is(h2, .nowPlayingSongName) :is(a, button) { color: var(--p-llum) !important; } .ambRetro .nowPlayingInfoContainerMedia :is(h2, .nowPlayingSongName) { font-size: 20px !important; font-weight: 600 !important; }
  .ambRetro .sliderContainer:not(.nowPlayingVolumeSliderContainer) { grid-area: guia; position: relative; display: flex; align-items: center; gap: 12px; min-width: 0; margin: 0 !important; padding: 2px 14px 7px !important; }
  .ambRetro .sliderContainer :is(.positionTime, .runtime) { color: var(--p-llum) !important; margin: 0; min-width: 2.6em; font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; } .ambRetro .runtime { text-align: right; opacity: .7; }
  .ambRetro .nowPlayingPositionSliderContainer { position: relative; flex: 1; min-width: 0; margin: 0 !important; } .ambRetro .nowPlayingPositionSliderContainer [class*="mdl-slider-background"] { display: none !important; }
  .ambRetro .nowPlayingPositionSlider { -webkit-appearance: none !important; appearance: none !important; display: block; width: 100% !important; height: 24px !important; margin: 0 !important; padding: 0 !important; opacity: 1 !important; border: 0; cursor: pointer;
    background: linear-gradient(90deg, var(--p-llum) var(--retro-avanc, 0%), color-mix(in srgb, var(--p-llum) 17%, #0000) 0) 0 50% / 100% 10px no-repeat !important; -webkit-mask: ${SEGMENTS_GUIA}; mask: ${SEGMENTS_GUIA}; }
  .ambRetro .nowPlayingPositionSlider::-webkit-slider-runnable-track { background: none !important; height: 24px; } .ambRetro .nowPlayingPositionSlider::-moz-range-track { background: none !important; }
  .ambRetro .nowPlayingPositionSlider::-webkit-slider-thumb { -webkit-appearance: none; width: 12px !important; height: 20px !important; margin: 2px 0 0 !important; border: 0 !important; border-radius: 1px !important; background: var(--p-llum) !important; transform: none !important; box-shadow: none !important; }
  .ambRetro .nowPlayingPositionSlider::-moz-range-thumb { width: 12px; height: 20px; border: 0; border-radius: 1px; background: var(--p-llum); }
  .ambRetro .nowPlayingPositionSlider:focus-visible { outline: 2px solid var(--p-llum); }
  .ambRetro .nowPlayingSecondaryButtons:has(.volumecontrol) { flex-wrap: wrap; min-width: 0; }
  .ambRetro .volumecontrol { order: 9; flex: 1 0 100%; flex-wrap: nowrap !important; gap: 8px; margin: 0 !important; padding: 0 4px !important; box-sizing: border-box; }
  .ambRetro .nowPlayingVolumeSliderContainer { position: relative; flex: 1; width: auto !important; min-width: 90px; margin: 0 !important; padding: 0 !important; font-size: 16px; } .ambRetro .nowPlayingVolumeSliderContainer.hide { display: none !important; }
  .ambRetro .nowPlayingVolumeSliderContainer .mdl-slider-container { height: 30px; }
  .ambRetro .nowPlayingVolumeSliderContainer .mdl-slider-background-flex { height: 8px; margin-top: -4px; border-radius: 4px; background: var(--p-vidre) !important; box-shadow: 0 0 0 1.5px var(--p-vora); }
  .ambRetro .nowPlayingVolumeSliderContainer .mdl-slider-background-upper { background: none !important; } .ambRetro .nowPlayingVolumeSliderContainer .mdl-slider-background-lower { background: var(--p-llum) !important; }
  .ambRetro .nowPlayingVolumeSlider { accent-color: var(--p-llum); }
  .ambRetro .nowPlayingVolumeSlider::-webkit-slider-thumb { width: 22px !important; height: 22px !important; border: 0 !important; border-radius: 50% !important; background: var(--p-metall) !important; box-shadow: inset 0 0 0 1px #fff6, 0 0 0 1.5px var(--p-tecla-vora), 0 2px 4px #0009; }
  .ambRetro .nowPlayingVolumeSlider::-moz-range-thumb { width: 22px !important; height: 22px !important; border: 0 !important; border-radius: 50% !important; background: var(--p-metall) !important; box-shadow: inset 0 0 0 1px #fff6, 0 0 0 1.5px var(--p-tecla-vora), 0 2px 4px #0009; }
  .ambRetro .nowPlayingVolumeSlider:focus-visible { outline: 2px solid var(--p-llum); outline-offset: 2px; border-radius: 4px; }
  .ambRetro .nowPlayingButtonsContainer { display: contents !important; }
  .ambRetro :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { display: flex !important; align-items: center; justify-content: center; gap: 5px; margin: 0 !important; padding: 0 !important; font-size: 1em !important; }
  .ambRetro .nowPlayingInfoButtons { grid-area: tecles; padding-top: 12px !important; } .ambRetro .nowPlayingSecondaryButtons { grid-area: mes; padding-top: 8px !important; }
  .ambRetro .nowPlayingButtonsContainer button { display: grid; place-items: center; flex: 0 1 auto; width: 46px; min-width: 0; height: 44px; margin: 0 !important; padding: 0 !important; font-size: 1em !important; opacity: 1; color: var(--p-tecla-text) !important; background: var(--p-tecla) !important; border: 1px solid var(--p-tecla-vora) !important; border-radius: min(var(--p-radi), 5px) !important; box-shadow: 0 2px 3px #0007, inset 0 1px #ffffff40; transform: none !important; }
  .ambRetro .nowPlayingButtonsContainer button.hide { display: none !important; }
  .ambRetro .nowPlayingButtonsContainer button.btnPlayPause { width: 84px; }
  .ambRetro .nowPlayingButtonsContainer button:hover { filter: brightness(1.15); } .ambRetro .nowPlayingButtonsContainer button:focus-visible { outline: 2px solid var(--p-llum); outline-offset: 2px; }
  .ambRetro .nowPlayingButtonsContainer button:active { background: var(--p-polsada) !important; box-shadow: inset 0 2px 5px #000b; }
  .ambRetro .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating) { color: var(--p-polsat) !important; background: var(--p-polsada) !important; box-shadow: inset 0 2px 5px #000b, 0 1px #ffffff30; }
  .ambRetro .nowPlayingButtonsContainer .material-icons { position: static !important; display: block; width: 20px; height: 20px; font-size: 0 !important; color: inherit !important; }
  .ambRetro .nowPlayingButtonsContainer .material-icons::before { content: "" !important; display: block; width: 20px; height: 20px; background: currentColor; -webkit-mask: var(--dibuix) center / contain no-repeat; mask: var(--dibuix) center / contain no-repeat; }
  ${Object.entries(ICONES_PAGINA).map(([k, d]) => `.ambRetro .material-icons.${k} { --dibuix: ${dibuixDe(d)}; }`).join('\n  ')}
  .teclesMetall .nowPlayingButtonsContainer button { background: var(--p-metall) !important; border: 0 !important; border-radius: 99px !important; width: 44px !important; height: 44px !important; flex: none; margin: 4px !important; box-shadow: inset 0 0 0 1px #fff6, 0 0 0 2.5px #141517, 0 -1px 0 3.5px #5e626699, 0 1px 0 3.5px #ffffffb0; }
  .teclesMetall .nowPlayingButtonsContainer button.btnPlayPause { width: 56px !important; height: 56px !important; }
  .teclesMetall .nowPlayingButtonsContainer .nowPlayingSecondaryButtons button { width: 38px !important; height: 38px !important; } .teclesMetall .nowPlayingButtonsContainer .nowPlayingSecondaryButtons .material-icons, .teclesMetall .nowPlayingButtonsContainer .nowPlayingSecondaryButtons .material-icons::before { width: 17px; height: 17px; }
  @media (max-width: 46.99em) { .teclesMetall .nowPlayingInfoButtons { gap: 2px; } .teclesMetall .nowPlayingButtonsContainer .nowPlayingInfoButtons button:not(.btnPlayPause) { width: 40px !important; height: 40px !important; } }
  .teclesMetall .nowPlayingButtonsContainer button:active { filter: brightness(.78); transform: scale(.97) !important; }
  .teclesMetall .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating) { background: radial-gradient(#2c2f32, #131416) !important; box-shadow: inset 0 2px 5px #000b, 0 0 0 2.5px #141517, 0 -1px 0 3.5px #5e626699, 0 1px 0 3.5px #ffffffb0; }
  .ambRetro .nowPlayingPageUserDataButtonsTitle { display: none !important; } .ambRetro .nowPlayingPageUserDataButtons { display: flex; }
  @container reproductor (min-width: 500px) {
    .ambRetro .nowPlayingInfoControls { grid-template: "titol titol" auto "guia guia" auto "tecles mes" auto / auto minmax(0, 1fr); padding: 12px 18px !important; } .ambRetro .nowPlayingInfoControls::before { grid-column: 1 / 3; }
    .ambRetro .nowPlayingInfoButtons button { height: 50px; } .ambRetro .nowPlayingSecondaryButtons { justify-content: flex-end; } .ambRetro .nowPlayingSecondaryButtons button { width: 40px; }
    .ambRetro .nowPlayingSecondaryButtons:has(.volumecontrol) { flex-wrap: wrap; row-gap: 2px; justify-content: center; justify-self: end; width: 190px; padding-top: 10px !important; } .ambRetro .nowPlayingSecondaryButtons .volumecontrol button { width: 30px !important; height: 30px !important; }
  }
  @container reproductor (min-width: 800px) {
    .ambRetro .nowPlayingInfoControls { grid-template: "tecles titol mes" auto "tecles guia mes" auto / auto minmax(0, 1fr) auto; } .ambRetro .nowPlayingInfoControls::before { grid-column: 2; }
    .ambRetro :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { padding: 0 !important; } .ambRetro .nowPlayingSecondaryButtons:has(.volumecontrol) { flex-wrap: wrap; row-gap: 2px; width: 190px; justify-content: center; padding: 0 !important; } .ambRetro .nowPlayingSecondaryButtons .volumecontrol { flex: 1 0 100%; max-width: none; order: 9; }
  }
  .ambRetro[data-vestit^="amp"] :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { gap: 10px; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer button { position: relative; width: 46px !important; height: 30px !important; margin: 14px 0 0 !important; border: 0 !important; border-radius: 3px !important; color: #2b2d30 !important; background: linear-gradient(#ffffff, #dcdfe1 55%, #a9adb0) !important; box-shadow: 0 0 0 3px #1b1c1e, 0 0 0 4px #ffffff80, inset 0 1px #fff, 0 3px 0 #6d7174 !important; transform: none !important; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer button.btnPlayPause { width: 64px !important; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer button::before { content: ""; position: absolute; top: -14px; left: 50%; width: 7px; height: 7px; margin-left: -3.5px; border-radius: 50%; background: radial-gradient(circle at 34% 28%, #ffffff8c 0 14%, #0000 22%), radial-gradient(circle at 40% 35%, #7a2a20, #3d0f0a 60%, #1c0503); box-shadow: 0 0 0 0.6px #0a0a0a, 0 0 0 1.8px #d9dcde, 0 0 0 2.2px #5d6165; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating, .btnPlayPause:has([class*="pause"]))::before { background: radial-gradient(circle at 34% 28%, #ffffff8c 0 14%, #0000 22%), radial-gradient(circle at 50% 55%, #fff2d8, #ffb070 25%, #ff3a14 60%, #a80f00); box-shadow: 0 0 0 0.6px #0a0a0a, 0 0 0 1.8px #d9dcde, 0 0 0 2.2px #5d6165, 0 0 8px 2px #ff2a0f80; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer button:is(:active, .buttonActive, .actiu, .ratingbutton-withrating) { background: linear-gradient(#a4a8ab, #cdd0d2 50%, #dfe1e3) !important; box-shadow: 0 0 0 3px #1b1c1e, 0 0 0 4px #ffffff80, inset 0 2px 3px #0005 !important; transform: translateY(2px) !important; }
  .ambRetro[data-vestit^="amp"] .nowPlayingButtonsContainer .nowPlayingSecondaryButtons button { width: 40px !important; height: 26px !important; }
  .ambRetro[data-vestit="platejat"] :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { gap: 2px; padding: 3px !important; background: #050505; border-radius: 3px; box-shadow: 0 0 0 1px #55585b, 0 1px #fff; }
  .ambRetro[data-vestit="platejat"] .nowPlayingButtonsContainer button { position: relative; width: 50px !important; height: 50px !important; border: 0 !important; border-radius: 1px 1px 3px 3px !important; color: #2b2d30 !important; background: linear-gradient(#ffffff, #e4e6e8 8%, #d0d3d6 70%, #a9adb1 71%, #8e9296) !important; box-shadow: inset 0 1px #fff, inset 1px 0 #fff8, inset -1px 0 #0003 !important; transform: none !important; transition: transform .08s; }
  .ambRetro[data-vestit="platejat"] .nowPlayingButtonsContainer button.btnPlayPause { width: 64px !important; }
  .ambRetro[data-vestit="platejat"] .nowPlayingButtonsContainer button.btnPlayPause::after { content: ""; position: absolute; left: 10%; right: 10%; top: 3px; height: 3px; background: #e23a1e; }
  .ambRetro[data-vestit="platejat"] .nowPlayingButtonsContainer button:is(:active, .buttonActive, .actiu, .ratingbutton-withrating, .btnPlayPause:has([class*="pause"])) { transform: translateY(4px) !important; filter: brightness(.9); }
  .ambRetro[data-vestit="platejat"] .nowPlayingButtonsContainer .nowPlayingSecondaryButtons button { width: 40px !important; height: 40px !important; }
  .ambRetro[data-vestit^="bob"] :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { gap: 0; padding: 4px !important; background: #0b0c0d; border-radius: 3px; box-shadow: inset 0 2px 4px #000, 0 1px #ffffff40; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer button { position: relative; width: 48px !important; height: 48px !important; margin: 0 2px !important; border-radius: 2px !important; color: #2b2d30 !important; background: linear-gradient(#fdfdfd, #d9dbdd 12%, #c4c7ca 88%, #8e9296) !important; box-shadow: 0 5px 0 #55595d, 0 6px 2px #000, inset 0 1px #fff !important; transform: translateY(-4px) !important; transition: transform .08s, box-shadow .08s; }
  .ambRetro[data-vestit="bobNegre"] .nowPlayingButtonsContainer button { color: #d8dadc !important; background: linear-gradient(#5a5d61, #3a3d40 12%, #2b2d30 88%, #17181a) !important; box-shadow: 0 5px 0 #4a4d51, 0 6px 2px #000, inset 0 1px #ffffff59, inset 1px 0 #ffffff1f, inset -1px 0 #0008 !important; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer button.btnPlayPause { width: 64px !important; height: 48px !important; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer button.btnPlayPause::after { content: ""; position: absolute; top: 5px; right: 6px; width: 6px; height: 6px; border-radius: 50%; background: #1c3a1f; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer button.btnPlayPause:has([class*="pause"])::after { background: #5dff6a; box-shadow: 0 0 7px #5dff6a; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer button:is(:active, .buttonActive, .actiu, .ratingbutton-withrating) { transform: translateY(0) !important; box-shadow: 0 1px 0 #55595d, 0 2px 1px #000, inset 0 2px 3px #0005 !important; filter: none; }
  .ambRetro[data-vestit^="bob"] .nowPlayingButtonsContainer .nowPlayingSecondaryButtons button { width: 40px !important; height: 40px !important; }
  .ambRetro[data-vestit^="vinil"] :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { gap: 6px; padding: 6px 10px !important; border-radius: 99px; background: #0004; box-shadow: inset 0 2px 5px #0008, 0 1px #ffffff2e; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer button { position: relative; width: 58px !important; height: 26px !important; margin: 0 !important; border-radius: 99px !important; background: repeating-linear-gradient(#fff0 0 1px, #ffffff1c 1px 2px), var(--p-metall) !important; box-shadow: 0 2px 3px #0008, inset 0 1px #fff8, inset 0 -1px #0004 !important; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer button.btnPlayPause { width: 82px !important; height: 30px !important; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer button::after { content: ""; position: absolute; left: 30%; right: 30%; bottom: -5px; height: 2px; border-radius: 1px; background: #0000; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating, .btnPlayPause:has([class*="pause"]))::after { background: var(--p-llum); box-shadow: 0 0 6px var(--p-llum); }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating) { background: repeating-linear-gradient(#fff0 0 1px, #ffffff1c 1px 2px), var(--p-metall) !important; box-shadow: inset 0 2px 4px #0009 !important; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer .material-icons, .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer .material-icons::before { width: 16px; height: 16px; }
  .ambRetro[data-vestit^="vinil"] .nowPlayingButtonsContainer .nowPlayingSecondaryButtons button { width: 40px !important; height: 24px !important; }
  .ambRetro[data-vestit^="cotxe"] .remoteControlContent { background: var(--p-moble); } @media (max-width: 59.99em) { .ambRetro[data-vestit^="cotxe"] :is(.pestanyesRetro) { margin-top: 12px !important; } .ambRetro[data-vestit^="cotxe"] :is(.playlistSection, .lletraRetro) { margin-top: 12px !important; } .ambRetro[data-vestit^="cotxe"] .lletraRetro { margin-top: 58px !important; } }
  .ambRetro[data-vestit^="cotxe"] :is(.nowPlayingInfoControls, .moduRetro.ambPeus > *, .moduRetro[style*="disc"] > *, .lletraRetro > *) { box-shadow: var(--p-encaix); }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons button.btnPlayPause { --p-llum: var(--p-tecla-llum); }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoControls::before { border-radius: 3px; box-shadow: inset 0 0 0 1px #000a, inset 0 5px 9px -3px #000c, inset 4px 0 7px -5px #000b, 0 0 0 1px #000, 0 -1px 0 2px #101113, 0 1px 0 2px #585d62, 0 0 0 3px #1e2022, 0 0 0 4px #020303, 0 1px 0 4.5px #ffffff2b; } .ambRetro[data-vestit^="cotxe"] .pestanyesRetro button { border-radius: 2px; }
  .ambRetro[data-vestit^="cotxe"] :is(.infoContainer, .positionTime, .runtime) { font: 400 13px/1.45 var(--p-lletra-vidre) !important; font-synthesis: none !important; } .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoContainerMedia :is(h2, .nowPlayingSongName) { font-size: 18px !important; font-weight: 400 !important; } .ambRetro[data-vestit^="cotxe"] .infoContainer :is(h2, div, a, button) { color: var(--p-llum) !important; }
  .ambRetro[data-vestit^="cotxe"] .sliderContainer :is(.positionTime, .runtime) { font-size: 16px !important; opacity: 1; min-width: 2.4em; }
  .ambRetro[data-vestit^="cotxe"] :is(.nowPlayingInfoButtons, .nowPlayingSecondaryButtons) { gap: 7px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons { align-self: center; gap: 6px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer button { position: relative; width: 44px; height: 44px; border: 0 !important; border-radius: 99px !important; color: ${GRIS_COTXE} !important; background: linear-gradient(#44474a, #26282a 48%, #151618) !important; box-shadow: 0 0 0 2px #050506, 0 1px 0 3px #ffffff30, inset 0 1px #ffffff38; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons button { width: 46px; height: 46px; border-radius: 2px !important; } .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons button.btnPlayPause { width: 58px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer .material-icons, .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer .material-icons::before { width: 18px; height: 18px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer button:is(.buttonActive, .actiu, .ratingbutton-withrating) { color: var(--p-llum) !important; background: linear-gradient(#151618, #26282a) !important; box-shadow: 0 0 0 2px var(--p-llum), 0 0 9px 1px color-mix(in srgb, var(--p-llum) 70%, #0000), inset 0 2px 5px #000c; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons button.btnPlayPause:has(.pause_circle_filled) { color: #07110c !important; background: radial-gradient(120% 130% at 50% 30%, color-mix(in srgb, var(--p-llum) 70%, #fff), var(--p-llum)) !important; box-shadow: 0 0 0 2px #050506, 0 0 14px 2px color-mix(in srgb, var(--p-llum) 50%, #0000), inset 0 1px #fff9; } .ambRetro[data-vestit^="cotxe"] .nowPlayingInfoButtons button.btnPlayPause:has(.pause_circle_filled)::after { content: none; } .ambRetro[data-vestit^="cotxe"] .btnPlayPause:has(.pause_circle_filled) .material-icons { filter: none; margin: 0; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer button:active { background: linear-gradient(#141517, #232527) !important; } .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer button:active .material-icons { transform: translateY(1px); }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer .btnPlayPause .material-icons, .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer .btnPlayPause .material-icons::before { width: 24px; height: 24px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingSecondaryButtons button { width: 38px !important; height: 38px !important; }
  .ambRetro[data-vestit^="cotxe"] .volumecontrol { gap: 10px; margin-top: 6px !important; } .ambRetro[data-vestit^="cotxe"] .volumecontrol button { width: 30px !important; height: 30px !important; } .ambRetro[data-vestit^="cotxe"] .volumecontrol button .material-icons, .ambRetro[data-vestit^="cotxe"] .nowPlayingButtonsContainer .volumecontrol button .material-icons::before { width: 15px; height: 15px; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingVolumeSliderContainer .mdl-slider-background-flex { height: 12px; margin-top: -6px; border-radius: 2px; background: repeating-linear-gradient(90deg, color-mix(in srgb, var(--p-llum) 18%, #050607) 0 4px, #050607 4px 6px) !important; box-shadow: 0 0 0 3px #050607, 0 1px 0 4px #ffffff2b; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingVolumeSliderContainer .mdl-slider-background-lower { background: repeating-linear-gradient(90deg, var(--p-llum) 0 4px, #050607 4px 6px) !important; filter: drop-shadow(0 0 3px color-mix(in srgb, var(--p-llum) 60%, #0000)); }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingVolumeSlider::-webkit-slider-thumb { width: 14px !important; height: 26px !important; border-radius: 3px !important; background: linear-gradient(90deg, #0000 6px, var(--p-llum) 6px 8px, #0000 8px) 0 50% / 100% 16px no-repeat, linear-gradient(#6b7075, #34373a 46%, #202224 54%, #303336) !important; box-shadow: 0 0 0 1px #000, 0 2px 4px #000b; }
  .ambRetro[data-vestit^="cotxe"] .nowPlayingVolumeSlider::-moz-range-thumb { width: 14px !important; height: 26px !important; border-radius: 3px !important; background: linear-gradient(90deg, #0000 6px, var(--p-llum) 6px 8px, #0000 8px) 0 50% / 100% 16px no-repeat, linear-gradient(#6b7075, #34373a 46%, #202224 54%, #303336) !important; box-shadow: 0 0 0 1px #000, 0 2px 4px #000b; }`;
const CSS_PAGINA = `
  .nowPlayingPage.ambRetro { padding-top: 0 !important; display: flow-root; background: var(--p-fons) !important; color: var(--p-lletres); }
  .ambRetro .playlistSection :is(h2, button, .listItem, .listItemBodyText) { color: var(--p-lletres) !important; }
  .ambRetro .listItem .secondary { color: var(--p-fluixes) !important; }
  .ambRetro .remoteControlContent { display: grid !important; box-sizing: border-box; gap: 0 14px; height: auto !important; padding: 12px 12px 5em !important; margin: var(--retro-dalt, 4em) auto 0;
    grid-template: "pantalla" min(112vw, 470px) "controls" auto "taula" var(--eq-fila) "disc" var(--disc-fila) "cua" auto / minmax(0, 1fr); }
  .ambRetro { --disc-fila: 210px; } .ambRetro.discTancat { --disc-fila: 0px !important; } .ambRetro .moduRetro[style*="disc"] { transition: visibility .35s, margin .35s; } .ambRetro.discTancat .moduRetro[style*="disc"] { visibility: hidden; margin-bottom: 0 !important; }
  .ambRetro { --eq-alt: 438px; --eq-fila: var(--eq-alt); } .ambRetro.eqTancat { --eq-fila: calc(38px + var(--p-peu-alt)); } .ambRetro .remoteControlContent { transition: grid-template-rows .35s ease; }
  @media (prefers-reduced-motion: reduce) { .ambRetro .remoteControlContent { transition: none; } }
  .ambRetro .remoteControlContent > * { margin: 0 !important; min-width: 0; min-height: 0; }
  .ambRetro .moduRetro { position: relative; }
  .ambRetro .nowPlayingPageImageContainer, .ambRetro .remoteControlSection { display: none !important; }
  .ambRetro .moduRetro.ambPeus > * { bottom: var(--p-peu-alt) !important; } .ambRetro .moduRetro.ambPeus::after { ${PEUS} bottom: 0; }
  .ambRetro .pestanyesRetro { grid-area: cua; align-self: start; z-index: 1; display: grid; grid-template-columns: 1fr 1fr 42px; gap: 5px; font: 600 15px var(--p-lletra); }
  .ambRetro .pestanyesRetro button { font: inherit; min-height: 36px; padding: 0 8px; cursor: pointer; color: var(--p-tecla-text) !important; background: var(--p-tecla); border: 1px solid var(--p-tecla-vora); border-radius: min(var(--p-radi), 5px); box-shadow: 0 2px 3px #0005, inset 0 1px #ffffff40; }
  .ambRetro .pestanyesRetro button[aria-pressed="true"] { color: var(--p-polsat) !important; background: var(--p-polsada); box-shadow: inset 0 2px 4px #0009; } .pestanyesRetro button:focus-visible { outline: 2px solid var(--p-llum); outline-offset: 2px; }
  .ambRetro .pestanyesRetro .ullDisc { display: grid; place-items: center; padding: 0; } .ullDisc svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; } .ullDisc svg { transition: opacity .2s; } .ullDisc[aria-expanded="false"] svg { opacity: .45; }
  .ambRetro .playlistSection { grid-area: cua; display: flex; flex-direction: column; padding: 46px 0 0 !important; } .ambRetro .lletraRetro { margin-top: 46px !important; min-height: 300px; }
  .ambRetro:not(.ambLletra) .lletraRetro { display: none; } .ambRetro.ambLletra .playlistSection { visibility: hidden; height: 0; padding: 0 !important; overflow: hidden; }
  .ambRetro .playlistSectionButton { position: static !important; height: auto !important; padding: 0 !important; background: none !important; flex-shrink: 0; }
  .ambRetro .btnTogglePlaylist { display: none !important; }
  .ambRetro .playlist { display: block !important; position: static !important; flex: 1; min-height: 0; overflow: visible !important; padding: 0 !important; margin: 0 !important; background: none !important; font-size: 86%; }
  .ambRetro .playlist .listItemBody { min-width: 0; }
  .ambRetro .playlist .listItemBodyText { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  @media (min-width: 36em) {
    .ambRetro .remoteControlContent { grid-template: "pantalla pantalla" 430px "controls controls" auto "taula taula" var(--eq-fila) "disc cua" minmax(260px, auto) / minmax(0, 2fr) minmax(0, 3fr); }
    .ambRetro .moduRetro[style*="disc"] { height: 260px; }
    .ambRetro.discTancat :is(.pestanyesRetro, .playlistSection, .lletraRetro) { grid-column: 1 / -1 !important; } .ambRetro.discTancat .moduRetro[style*="disc"] { display: none; }
  }
  @media (min-width: 47em) { .ambRetro { --eq-alt: 251px; } .ambRetro .remoteControlContent { grid-template-rows: 430px auto var(--eq-fila) minmax(300px, auto); } }
  .retroCompleta :is(.skinHeader, header.MuiAppBar-root) { display: none !important; }
  .retroCompleta .nowPlayingPage.ambRetro { position: fixed !important; inset: 0 !important; overflow: auto; background: #101010; }
  @media (min-width: 60em) {
    .ambRetro { --p-rail: 24px; --eq-alt: clamp(211px, 27vh, 275px); --disc-fila: clamp(150px, 29vh, 290px); } .ambRetro.discTancat :is(.pestanyesRetro, .playlistSection, .lletraRetro) { grid-column: 2 !important; } .ambRetro.discTancat .moduRetro[style*="disc"] { display: block; }
    .ambRetro .remoteControlContent { grid-template: "pantalla disc" var(--disc-fila) "pantalla cua" minmax(0, 1fr) "controls cua" auto "taula cua" var(--eq-fila) / minmax(0, 1fr) clamp(280px, 25vw, 400px); padding: 14px 26px !important; gap: 0 18px;
      height: calc(100vh - var(--retro-ocupat, 4em)) !important; height: calc(100dvh - var(--retro-ocupat, 4em)) !important; background: var(--p-moble); }
    .ambRetro .moduRetro[style*="disc"] { height: auto; margin-bottom: 12px !important; } .ambRetro .lletraRetro { min-height: 0; }
    .ambRetro .playlist { overflow: hidden auto !important; scrollbar-width: thin; scrollbar-color: #5a5f63 #0000; }
    .ambRetro .playlist .listItem:not(:hover, :focus-within) :is(.listItemButton, .listViewUserDataButtons, .listViewDragHandle) { display: none; }
  }`;
{ const s = document.createElement('style'); s.textContent = CSS_PAGINA + CSS_REPRODUCTOR; (document.head || document.documentElement).append(s); }
let posat = null;
const volPantalla = () => { try { return localStorage.getItem('pantalla-cotxe.pagina') !== '0'; } catch (e) { return true; } };
const triaPantalla = v => { try { localStorage.setItem('pantalla-cotxe.pagina', v ? '1' : '0'); } catch (e) {} };
const paginaOberta = () => document.querySelector('.nowPlayingPage:not(.hide)');
function mesura() {
  document.documentElement.classList.toggle('retroCompleta', !!posat && !!(document.fullscreenElement || document.webkitFullscreenElement));
  if (!posat) return;
  let baix = 0; for (const c of document.querySelectorAll('.skinHeader, header.MuiAppBar-root')) { const r = c.getBoundingClientRect(); if (r.height && r.top <= 1) baix = Math.max(baix, r.bottom); }
  const dalt = posat.pagina.getBoundingClientRect().top + window.scrollY;
  posat.pagina.style.setProperty('--retro-dalt', Math.max(0, Math.round(baix - dalt)) + 'px');
  posat.pagina.style.setProperty('--retro-ocupat', Math.ceil(Math.max(baix, dalt)) + 'px');
}
function ensenyaActual() {
  if (!posat) return;
  const l = posat.pagina.querySelector('.playlist'), i = l && l.querySelector('.playlistIndexIndicatorImage'), f = i && i.closest('.listItem');
  if (f && l.scrollHeight > l.clientHeight + 4) l.scrollTo({ top: l.scrollTop + f.getBoundingClientRect().top - l.getBoundingClientRect().top - l.clientHeight * 0.3, behavior: 'smooth' });
}
function treuPantalla() {
  if (!posat) return;
  const p = posat; posat = null; cua.anterior = cua.seguent = null; p.vista.tanca(); p.suport.treu(); p.taula.treu(); p.lletra.treu(); p.pestanyes.remove(); Object.values(p.llocs).forEach(l => l.remove()); p.pagina.classList.remove('ambRetro', 'ambLletra', 'discTancat'); mesura();
}
function comprova() {
  const pagina = paginaOberta(), toca = pagina && volPantalla() && reproductor();
  if (posat && (!toca || posat.pagina !== pagina || !posat.llocs.pantalla.isConnected)) treuPantalla();
  if (toca && !posat) {
    const llocs = {}, cont = pagina.querySelector('.remoteControlContent'), controls = pagina.querySelector('.nowPlayingInfoContainer');
    for (const nom of ['disc', 'pantalla', 'taula', 'lletra']) { const l = llocs[nom] = document.createElement('div'); l.className = 'moduRetro'; l.style.gridArea = nom === 'lletra' ? 'cua' : nom; } llocs.taula.classList.add('ambPeus'); llocs.lletra.classList.add('lletraRetro');
    cont.prepend(llocs.pantalla); const pestanyes = creaPestanyes(); controls.after(llocs.taula, llocs.disc, pestanyes, llocs.lletra); pagina.classList.add('ambRetro'); pagina.classList.toggle('discTancat', !volDisc());
    posat = { pagina, llocs, suport: creaSuport(llocs.disc), taula: creaTaula(llocs.taula, obert => pagina.classList.toggle('eqTancat', !obert)), pestanyes, lletra: creaLletra(llocs.lletra, { salta: t => { const el = reproductor(); if (el) el.currentTime = t; } }), guia: pagina.querySelector('.sliderContainer input') }; mostraLletra(volLletra()); mesura();
    const prem = c => () => { const b = pagina.querySelector(c); if (b) b.click(); }; cua.anterior = prem('.btnPreviousTrack'); cua.seguent = prem('.btnNextTrack');
    posat.vista = obreVisualitzador({ mode: 'jellyfin', on: llocs.pantalla, connecta: segueix, enEstil: (e, v, P) => { vesteix(pagina, e, v, P); if (posat) posat.taula.pinta(); } }); for (const t of [300, 900]) setTimeout(mesura, t); setTimeout(ensenyaActual, 1000); igualaVolum();
  }
  posaDisc(); posaLletra(); posaBotons(pagina);
}
function igualaVolum() {
  const el = reproductor(); if (!posat || !el) return; const v = Math.round(Math.cbrt(el.volume) * 100), a = document.activeElement;
  for (const r of posat.pagina.querySelectorAll('.nowPlayingVolumeSlider')) { if (r === a && r.matches(':active')) continue; if (+r.value !== v) r.value = v; const b = r.parentNode.querySelector('.mdl-slider-background-lower'); if (b) b.style.width = v + '%'; }
}
document.addEventListener('volumechange', () => requestAnimationFrame(igualaVolum), true);
{ let sonava = 0;
  const sona = e => { if (e.target instanceof HTMLAudioElement && !e.target.paused) sonava = Date.now(); };
  for (const ev of ['timeupdate', 'pause', 'ended']) document.addEventListener(ev, sona, true);
  document.addEventListener('play', e => {
    if (!(e.target instanceof HTMLAudioElement) || Date.now() - sonava < 4000 || paginaOberta() || !volPantalla()) return;
    setTimeout(() => { if (paginaOberta()) return; const b = document.querySelector('.nowPlayingBar .nowPlayingImage, .nowPlayingBar .nowPlayingBarInfoContainer'); if (b) b.click(); else location.hash = '#/queue'; }, 400);
  }, true); }
cua.posicio = f => { const g = posat && posat.guia; if (!g || !g.isConnected) return false; g.value = +g.min + f * (g.max - g.min); for (const ev of ['input', 'change']) g.dispatchEvent(new Event(ev, { bubbles: true })); return true; };
function segueix() {
  connectaReproductor(); const el = reproductor(); if (!posat || !el) return;
  const g = posat.guia, v = g ? Math.round((g.value - g.min) / (g.max - g.min) * 1000) / 10 : 0; if (g && v !== posat.avanc) { posat.avanc = v; g.style.setProperty('--retro-avanc', v + '%'); }
  posat.lletra.mou(el.currentTime);
}
const volLletra = () => { try { return localStorage.getItem('pantalla-cotxe.lletra') === '1'; } catch (e) { return false; } };
function mostraLletra(v) {
  try { localStorage.setItem('pantalla-cotxe.lletra', v ? '1' : '0'); } catch (e) {   } if (!posat) return;
  posat.pagina.classList.toggle('ambLletra', v); [...posat.pestanyes.children].slice(0, 2).forEach((b, i) => b.setAttribute('aria-pressed', !!i === v)); posaLletra(); if (!v) ensenyaActual();
}
const volDisc = () => { try { return localStorage.getItem('pantalla-cotxe.caratula') !== '0'; } catch (e) { return true; } };
function creaPestanyes() {
  const d = document.createElement('div'); d.className = 'pestanyesRetro';
  [TXT('Cançons'), TXT('Lletra')].forEach((nom, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = nom; b.onclick = () => mostraLletra(!!i); d.append(b); });
  const u = document.createElement('button'); u.type = 'button'; u.className = 'ullDisc'; u.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.500" y="3.500" width="17" height="17" rx="2.500"/><path class="dibuix" d="M3.500 16.500l4.700-4.600a1.400 1.400 0 0 1 2 0l8.300 8.300"/><path class="dibuix" d="M13.500 15.300l1.900-1.900a1.400 1.400 0 0 1 2 0l3.100 3"/><circle class="dibuix" cx="15.300" cy="8.500" r="1.500"/></svg>';
  const diu = () => { const v = volDisc(); u.setAttribute('aria-expanded', v); u.title = v ? TXT('Amaga la caràtula') : TXT('Mostra la caràtula'); u.setAttribute('aria-label', u.title); };
  u.onclick = () => { try { localStorage.setItem('pantalla-cotxe.caratula', volDisc() ? '0' : '1'); } catch (e) {   } diu(); if (posat) posat.pagina.classList.toggle('discTancat', !volDisc()); }; diu(); d.append(u); return d;
}
function idCanco() {
  const m = /\/Audio\/([0-9a-f-]{32,36})\//i.exec((reproductor() || {}).currentSrc || ''); if (m) return m[1];
  const i = posat.pagina.querySelector('.playlist .playlistIndexIndicatorImage'), f = i && i.closest('[data-id]'); return f ? f.dataset.id : '';
}
function posaLletra() {
  if (!posat || !posat.pagina.classList.contains('ambLletra')) return; const id = idCanco(), p = posat; if (!id || id === p.idLletra) return;
  p.idLletra = id; p.lletra.posa([], TXT('Buscant la lletra…')); const acaba = (l, avis) => { if (posat === p && p.idLletra === id) p.lletra.posa(l, avis); };
  const api = window.ApiClient; if (!api) return acaba([], TXT("No s'ha pogut demanar la lletra a Jellyfin."));
  Promise.resolve(api.getJSON(api.getUrl('Audio/' + id + '/Lyrics'))).then(r => {
    const l = (r && r.Lyrics) || [], sinc = l.length && l.every(q => q.Start !== null && q.Start !== undefined);
    acaba(l.map(q => ({ text: (q.Text || '').trim(), t: sinc ? q.Start / 1e7 : null })), TXT('Aquesta cançó no té lletra.'));
  }).catch(e => acaba([], e && e.status && e.status !== 404 ? TXT("No s'ha pogut carregar la lletra.") : TXT('Aquesta cançó no té lletra.')));
}
function cuaVisible() {
  const l = [...posat.pagina.querySelectorAll('.playlist .listItem')], text = i => { const b = i.querySelector('.listItemBodyText, .listItemBody > *'); return b ? b.textContent.trim() : ''; }, titol = posat.pagina.querySelector('.nowPlayingSongName, .nowPlayingPageTitle');
  let actual = l.findIndex(i => i.querySelector('.playlistIndexIndicatorImage')); if (actual < 0 && titol) actual = l.findIndex(i => text(i) === titol.textContent.trim()); return { llista: l.map(text), actual };
}
function posaDisc() {
  if (!posat) return;
  const q = s => posat.pagina.querySelector(s), foto = q('.nowPlayingPageImage'), text = s => { const e = q(s); return e ? e.textContent.trim() : ''; };
  posat.suport.posa({ imatge: foto && foto.src, titol: text('.nowPlayingAlbum') || text('.nowPlayingSongName') || text('.nowPlayingPageTitle'), autor: text('.nowPlayingArtist'), ...cuaVisible() });
}
function creaBoto(titol, classe, fes) {
  const b = document.createElement('button'); b.type = 'button'; b.title = titol; b.className = 'btnRetro paper-icon-button-light ' + classe;
  b.innerHTML = '<span class="material-icons graphic_eq" aria-hidden="true"></span>';
  b.addEventListener('click', e => { e.stopPropagation(); fes(); }); return b;
}
function posaBotons(pagina) {
  const barra = document.querySelector('.nowPlayingBarRight');
  if (barra && !barra.querySelector('.btnRetro')) barra.prepend(creaBoto(TXT('Pantalla retro'), 'mediaButton', () => { triaPantalla(true); location.hash = '#/queue'; comprova(); }));
  const grup = pagina && pagina.querySelector('.nowPlayingSecondaryButtons'); if (!grup) return;
  let b = grup.querySelector('.btnRetro');
  if (!b) grup.append(b = creaBoto(TXT('Pantalla retro o caràtula'), 'autoSize', () => { triaPantalla(!volPantalla()); comprova(); }));
  b.classList.toggle('actiu', !!posat);
  const l = pagina.querySelector('.btnLyrics'); if (l) l.classList.toggle('actiu', !!posat && pagina.classList.contains('ambLletra'));
}
document.addEventListener('click', e => {
  const b = posat && e.target.closest && e.target.closest('.btnLyrics'); if (!b || !posat.pagina.contains(b)) return;
  e.preventDefault(); e.stopImmediatePropagation(); mostraLletra(!posat.pagina.classList.contains('ambLletra')); posaBotons(posat.pagina);
}, true);
new MutationObserver(() => { triaIdioma(); treuPantalla(); for (const b of document.querySelectorAll('.btnRetro')) b.remove(); comprova(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
let pendent = 0;
const aviat = () => { if (!pendent) pendent = setTimeout(() => { pendent = 0; comprova(); }, 60); };
function arrenca() { comprova(); new MutationObserver(aviat).observe(document.body, { childList: true, subtree: true }); }
for (const ev of ['viewshow', 'viewhide', 'viewbeforehide']) document.addEventListener(ev, aviat);
for (const ev of ['playing', 'pause', 'emptied', 'ended']) document.addEventListener(ev, e => { if (e.target.tagName === 'AUDIO') { aviat(); if (ev === 'playing') setTimeout(ensenyaActual, 500); } }, true);
window.addEventListener('hashchange', aviat); window.addEventListener('resize', mesura);
for (const ev of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(ev, mesura);
if (document.body) arrenca(); else document.addEventListener('DOMContentLoaded', arrenca);
})();
