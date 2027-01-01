// Versión en inglés de la página. La usa idioma.js cuando el visitante lee en inglés.
// - textos: cada frase en español de index.html, valle.js y fabricar.js con su traducción. Si alguien cambia
//   la frase en español, esa frase vuelve a salir en español hasta que se actualice aquí.
// - entradas: las entradas del diario por su "id". ruta: los objetivos del roadmap por su clave.
//   medios: los títulos de la galería por el nombre de la foto. crafteo: nombre y nota de cada objeto por su id.
// El juego está en español: los nombres de menús y misiones van en español con el inglés entre paréntesis.
// Para ver qué falta por traducir: node revisar-ingles.js
// Lo que no esté aquí se muestra en español; nada se rompe.
window.EN = {
 textos: {
  "Ene 2027": "Jan 2027",
  "Ecos de la tormenta": "Ecos de la tormenta (Storm Echoes)",
  "Descubre ocho pollitos en el diario y aprende a fabricar una incubadora para tu búnker.": "Discover eight chicks in your journal and learn to build an incubator for your bunker.",
  "KOVA Lite en Android": "KOVA Lite on Android",
  "Prueba individual por invitación de Firebase. Consulta #kova-android en Discord.": "Single-player test by Firebase invitation. Check #kova-android on Discord.",
  "El 30 de diciembre anunciamos 100 plazas en #kova-android de Discord. Las invitaciones llegan por Firebase.": "On December 30 we announced 100 spots in #kova-android on Discord. Invitations go out through Firebase.",
  "Ecos de la tormenta añade ocho pollitos, un álbum de pistas y un plano para incubar huevos en casa.": "Ecos de la tormenta (Storm Echoes) adds eight chicks, an album of clues and a blueprint for hatching eggs at home.",
  "Construir en la superficie": "Building on the surface",
  "Levanta una caseta sobre la escotilla, pieza a pieza. Las tormentas la gastan y puedes repararla o reforzarla con metal.": "Put up a hut over the hatch, piece by piece. Storms wear it down, and you can repair it or reinforce it with metal.",
  "Visitas en la tormenta": "Visitors in the storm",
  "Un animal llama a la puerta. Mira por la mirilla y decide si le abres.": "An animal knocks at the door. Look through the peephole and decide whether to let it in.",
  "Esquivar a tiempo": "Dodging in time",
  "Rueda hacia un lado cuando embista el búfalo y contraataca mientras está aturdido.": "Roll aside when the buffalo charges and strike back while it’s dazed.",
  "El paso en las pendientes": "Footing on slopes",
  "Las botas se adaptan a la cuesta y la zancada cambia con la velocidad. También probamos cómo caminas agachado y cómo pateas al bucear.": "Boots follow the slope and your stride changes with your speed. We’re also testing crouch walking and underwater kicks.",
  "Gallinas silvestres, huevos para comer o incubar y pollo para asar en la fogata. Las voces de HELIOS, el vuelo 72, J‑17 y el mercado tienen subtítulos en español.": "Wild hens, eggs to eat or hatch, and chicken to roast over the campfire. HELIOS, Flight 72, J‑17 and market dialogue have Spanish subtitles.",
  "KOVA Lite": "KOVA Lite",
  "Playtest en desarrollo": "PC development build",
  "Prueba para iPhone anunciada en Discord el 28 de diciembre a través de TestFlight.": "iPhone test announced on Discord on December 28 via TestFlight.",
  "En el taller": "In the works",
  "También probamos nuevas opciones para personalizar a Liam y a su compañera. En Windows, la instalación de prueba ocupa 265 MiB menos tras ajustar las texturas.": "We’re also testing new ways to customize Liam and his companion. On Windows, the test installation takes up 265 MiB less disk space after the texture changes.",
  "Después de la 0.3.4 empezamos a probar la caseta de la escotilla, las visitas durante la tormenta, la voltereta para esquivar y nuevos movimientos al caminar, correr, agacharnos y bucear.": "After 0.3.4 we started testing the hut over the hatch, visitors during storms, a dodge roll and new walking, running, crouching and diving animations.",
  "KOVA Lite en iPhone": "KOVA Lite on iPhone",
  "Prueba para una persona en horizontal mediante TestFlight.": "A single-player landscape test through TestFlight.",
  "Las voces del valle": "Voices of the valley",
  "HELIOS da prioridad a las alertas. Las voces tienen subtítulos y volumen propio.": "HELIOS warnings take priority. Voices have subtitles and a separate volume control.",
  "Cámara y controles": "Camera and controls",
  "Alterna entre la vista clásica y la cámara al hombro. Ajusta la altura, la distancia y el brillo.": "Switch between classic and over-the-shoulder views. Adjust height, distance and brightness.",
  "Un valle de sonidos": "Sounds of the valley",
  "Escucha los pasos, la radio, los animales y las señales de salud baja.": "Listen for footsteps, the radio, animals and low health cues.",
  "El cepillo del domo": "The dome brush",
  "Comparte las mejoras del cepillo y pule los cristales después de una tormenta si te apetece.": "Share brush upgrades and polish the panes after a storm whenever you like.",
  "Cámara clásica y al hombro": "Classic and over-the-shoulder cameras",
  "Antes · Clásica": "Before · Classic",
  "Ahora · Al hombro": "Now · Shoulder",
  "Vídeo · 12 s": "Video · 12s",
  "Comparar cámaras": "Compare cameras",
  "Elige tu vista del valle": "Find your view of the valley",
  "Compara las dos vistas del sendero. En la encuesta de Discord, 4 de 5 personas prefirieron empezar con la cámara al hombro.": "Compare the two views of the trail. In our Discord poll, 4 of 5 votes went to the over-the-shoulder view for the start of the game.",
  "Opina en Discord": "Join the discussion on Discord",
  "Ver los ajustes": "See camera settings",
  "Versiones y pruebas": "Builds and playtests",
  "Vista al hombro, ajustes de cámara y brillo, y controles para ROG Ally.": "Shoulder view, camera and brightness settings, and ROG Ally controls.",
  "Sonidos de animales, pasos, radio y agua. Nueva entrada a HELIOS‑7.": "Animal calls, footsteps, radio and water sounds. A new opening at HELIOS‑7.",
  "El botón A confirma una sola opción por pulsación.": "The A button confirms one choice per press.",
  "Descarga más ligera y calidad Mínima para equipos modestos.": "Smaller download and Mínima (Minimum) graphics for modest PCs.",
  "En pruebas internas": "In internal testing",
  "Domo, patio de gallinas y cooperativo para dos.": "Greenhouse, chicken yard and two-player co-op.",
  "Del cepillo rústico al HELIOS": "From the rustic brush to HELIOS",
  "Rústico": "Rustic",
  "Restaurado": "Restored",
  "Consulta #anuncios en Discord para descargar el playtest de Windows. El anuncio no especifica la versión.": "See #anuncios on Discord for the Windows playtest download. The announcement doesn’t specify a build number.",
  "Playtest de PC en desarrollo": "PC playtest in development",
  "Leer el diario": "Read the devlog",
  // --- Página nueva (dic 2026) ---
  "Ir al contenido": "Skip to content",
  "Un avión caído, un valle abandonado y un perro lobo que quiere conocerte.": "A fallen plane, an abandoned valley and a wolfdog who wants to meet you.",
  "KOVA es una aventura de supervivencia para PC, en primera y tercera persona.": "KOVA is a survival adventure for PC, in first and third person.",
  "Gánate su confianza en el campamento. Después te acompaña por el valle y te ayuda a seguir pistas.": "Earn his trust at the camp. After that he travels the valley with you and helps you follow trails.",
  "Vive bajo tierra": "Live underground",
  "Excava habitaciones, enciende la chimenea y mantén el aire limpio hasta que pase la tormenta.": "Dig out rooms, light the fireplace and keep the air clean until the storm passes.",
  "Haz que el valle reviva": "Bring the valley back to life",
  "Filtra el aire del pantano y limpia los manantiales. Allí donde lo consigues, vuelven las flores. <em>En desarrollo.</em>": "Filter the swamp's air and clean the springs. Wherever you succeed, the flowers return. <em>In development.</em>",
  "Preguntas rápidas": "Quick questions",
  "Una casa de madera con las luces encendidas, entre setas azules y un árbol rosa, en el pantano del Junco.": "A wooden house with its lights on, among blue mushrooms and a pink tree, in the Junco swamp.",
  "Luki con su pañuelo rojo en el campamento P24": "Luki wearing his red bandana at camp P24",
  "Dos sillones verdes frente a una chimenea encendida dentro del búnker": "Two green armchairs in front of a lit fireplace inside the bunker",
  "Un manantial de agua clara rodeado de flores junto al lago": "A spring of clear water surrounded by flowers by the lake",
  "Partes del juego": "Parts of the game",
  "Luki mira de frente con su pañuelo rojo, junto a la fogata y la tienda del campamento": "Luki looks straight at you in his red bandana, next to the camp's fire pit and tent",
  "{n} de {total} objetivos listos": "{n} of {total} goals done",
  "Hogar": "Home",
  "Búnker y máquinas": "Bunker and machines",
  "Comida y remedios": "Food and remedies",
  "Para Luki": "For Luki",

  // --- Cabecera del documento ---
  "KOVA — Diario de desarrollo": "KOVA — Development diary",
  "Sigue el desarrollo de KOVA, una aventura de supervivencia en primera y tercera persona. Descubre el valle, el búnker, las tormentas de HELIOS y los planes del proyecto.": "Follow the development of KOVA, a survival adventure in first and third person. Discover the valley, the bunker, the HELIOS storms and what's planned next.",
  "KOVA · Diario de desarrollo": "KOVA · Development diary",
  "Luki, el perro lobo, te espera en el campamento. Explora el valle y construye un hogar bajo tierra antes de la próxima tormenta.": "Luki the wolfdog is waiting for you at the camp. Explore the valley and build a home underground before the next storm.",
  "KOVA en letras de madera y piedra, junto a una casa con las luces encendidas en el pantano.": "KOVA in wood and stone letters, next to a house with its lights on in the swamp.",

  // --- Menú y portada ---
  "Secciones": "Sections",
  "Diario": "Diary",
  "Historia": "Story",
  "Galería": "Gallery",
  "El juego": "The game",
  "Fabricar": "Crafting",
  "Apoyar": "Support",
  "Compartir": "Share",
  "Menú": "Menu",
  "Presentación": "Introduction",
  "carrusel": "carousel",
  "Gánate la confianza de Luki, el perro lobo, explora el valle y construye un hogar bajo tierra antes de que vuelva la tormenta.": "Earn the trust of Luki the wolfdog, explore the valley and build a home underground before the storm returns.",
  "Ver tráiler": "Watch the trailer",
  "Anterior": "Previous",
  "Siguiente": "Next",
  "Cultivo en pruebas": "Farming in testing",
  "El domo": "The dome",
  "Venus guardó las semillas. Recupera el invernadero y haz que el agua vuelva a correr antes de la próxima tormenta.": "Venus saved the seeds. Restore the greenhouse and get the water flowing again before the next storm.",
  "Leer la nota de Venus": "Read Venus's note",
  "Granja del domo": "Dome farm",
  "Exploración en pruebas": "Exploration in testing",
  "El naufragio": "The shipwreck",
  "Dos barcos descansan en el fondo. Busca peces entre las tablas o espera en la orilla hasta que se hunda la boya.": "Two boats rest on the bottom. Look for fish among the planks, or wait on the shore until the float goes under.",
  "Aprender a pescar": "Learn to fish",
  "Lago de los Adaptados": "Los Adaptados lake",
  "Prototipo de bioma": "Biome prototype",
  "El pantano": "The swamp",
  "Entre las raíces hay una antena. Sintoniza la radio y sigue las luces azules para encontrar el camino de vuelta.": "There's an antenna among the roots. Tune the radio and follow the blue lights to find your way back.",
  "Conocer el pantano": "Explore the swamp",
  "Pantano del Junco": "Junco Swamp",
  "La laguna": "The lagoon",
  "Sigue la orilla hasta el muelle de los Adaptados. Fuera de la muralla, los puestos del mercado ya están abiertos.": "Follow the shore to the Los Adaptados dock. Outside the wall, the market stalls are already open.",
  "Visitar el mercado": "Visit the market",
  "Aldea de los Adaptados": "Los Adaptados village",
  "Bajo tierra": "Underground",
  "Fuera sopla la tormenta. Dentro, las lámparas del huerto siguen encendidas. ¿Cuánto tiempo aguantarán los filtros?": "Outside, the storm is blowing. Inside, the garden lamps are still on. How long will the filters hold?",
  "Descubrir el búnker": "Discover the bunker",
  "Interior del búnker": "Inside the bunker",

  // --- Diario ---
  "Diario de desarrollo": "Development diary",
  "Ver todas las entradas": "See all entries",
  "Ver todas": "See all",
  "Ver menos": "See less",
  "Volver al diario": "Back to the diary",
  "Compartir entrada": "Share entry",

  // --- Camino ---
  "El playtest es solo el primer capítulo. Esto es lo que viene después, y puede cambiar con lo que nos cuentes al jugar.": "The playtest is only the first chapter. Here is what comes next, and it may change based on what you tell us after playing.",
  "Listo": "Done",
  "Luki junto a la fogata del campamento": "Luki by the campfire",
  "Ahora": "Now",
  "El playtest": "The playtest",
  "El primer capítulo, del accidente a la puerta de HELIOS‑7. Ya se puede jugar.": "The first chapter, from the crash to the door of HELIOS‑7. You can play it now.",
  "El vuelo 72": "Flight 72",
  "Despiertas entre los restos y buscas con qué sobrevivir.": "You wake up in the wreckage and look for what you need to survive.",
  "Tu primer refugio": "Your first shelter",
  "Cavas, cierras la escotilla y esperas a que pase la tormenta tóxica.": "You dig, close the hatch and wait out the toxic storm.",
  "Luki": "Luki",
  "Lo curas, te ganas su confianza y te acompaña.": "You heal him, earn his trust and he comes with you.",
  "El pantano y su manantial": "The swamp and its spring",
  "Entras con máscara y limpias la primera agua del valle.": "You go in with a mask and clean the first water in the valley.",
  "Nidos y un pollito": "Nests and a chick",
  "Busca entre ocho nidos y lleva el huevo a J‑17 para conocer a Rayito.": "Search eight nests and take the egg to J‑17 to meet Rayito.",
  "El campamento P24 cubierto de nieve, en una prueba del invierno": "Camp P24 covered in snow, in a winter test",
  "Lo próximo": "Up next",
  "La beta oficial": "The official beta",
  "Todo el valle, abierto. Queremos lanzarla en Steam. Aún no hay fecha.": "The whole valley, open. We want to launch it on Steam. No date yet.",
  "Todo el valle": "The whole valley",
  "El pueblo, la granja, el lago, el oasis, la montaña y el mercado de Los Adaptados.": "The town, the farm, the lake, the oasis, the mountain and the market of Los Adaptados (the Adapted).",
  "HELIOS‑7 por dentro": "Inside HELIOS‑7",
  "Cruza la puerta y descubre qué dejó encendido la compañía.": "Go through the door and find out what the company left running.",
  "Devolver la vida al valle": "Bring the valley back to life",
  "Recupera la luz, limpia los manantiales y cura a los animales.": "Restore the power, clean the springs and heal the animals.",
  "Las cuatro estaciones": "The four seasons",
  "En invierno el valle se cubre de nieve, el lago se congela y hace falta ropa de abrigo.": "In winter snow covers the valley, the lake freezes over and you need warm clothes.",
  "Jugar de a dos": "Two-player co-op",
  "Un búnker para compartir con otra persona.": "A bunker to share with someone else.",
  "Las cuevas": "The caves",
  "La reja de los cristales azules se abre.": "The gate with the blue crystals opens.",
  "KOVA en inglés": "KOVA in English",
  "Los textos del juego, también en inglés.": "All in-game text, in English too.",
  "Una cumbre entre la niebla y los pinos nevados": "A peak in the mist behind snowy pines",
  "Más adelante": "Later on",
  "El juego completo": "The full game",
  "Más allá del valle. Es lo que queremos construir, y tus ideas cuentan.": "Beyond the valley. This is what we want to build, and your ideas count.",
  "Nuevos biomas": "New biomes",
  "Zonas con su propio clima, sus animales y sus recursos.": "Areas with their own weather, animals and resources.",
  "Tormentas de nieve": "Snowstorms",
  "El camino se borra y el frío te obliga a volver al fuego.": "The trail disappears and the cold drives you back to the fire.",
  "Inundaciones": "Floods",
  "El río crece, corta los caminos y amenaza tu refugio.": "The river rises, cuts off the roads and threatens your shelter.",
  "Más estaciones de HELIOS": "More HELIOS stations",
  "Sigue la señal hasta el final de la historia.": "Follow the signal to the end of the story.",
  "Luki crece": "Luki grows up",
  "Entrena su olfato y prepárale su rincón en el búnker.": "Train his nose and set up his own corner in the bunker.",
  "El patio de las gallinas": "The chicken yard",
  "Las gallinas silvestres ya entran en la jaula. Puedes acogerlas tras curarlas y dejar un huevo en el nido para que nazca un pollito.": "Wild hens now walk into the cage. You can take them in once they recover and leave an egg in the nest to hatch.",
  "Así va cada parte del juego": "How each part of the game is going",
  "Playtest abierto · Primer capítulo": "Playtest open · First chapter",
  "Juega el playtest": "Play the playtest",
  "Pruebas de KOVA en PC, iPhone y Android": "KOVA playtests on PC, iPhone and Android",
  "Consulta #anuncios en Discord para la descarga de Windows y la invitación de TestFlight para iPhone. En Android, revisa el formulario de #kova-android y las instrucciones de Firebase.": "Check #anuncios (announcements) on Discord for the Windows download and iPhone TestFlight invitation. For Android, see #kova-android for the form and Firebase instructions.",
  "Uno excava la galería. El otro conecta las luces. El playtest actual se juega en solitario; el modo para dos sigue en pruebas para la beta.": "One digs the tunnel. The other wires up the lights. The current playtest is single-player; two-player mode is still being tested for the beta.",
  "PC con Windows 10 u 11 de 64 bits y gráfica dedicada. En móvil, juega en horizontal. Las tres pruebas son para una persona.": "PC requires 64-bit Windows 10 or 11 and a dedicated graphics card. Play in landscape on mobile. All three tests are single-player.",
  "Ver enlaces en Discord": "Find links on Discord",
  "Ver qué viene después": "See what comes next",
  "El playtest ya está abierto en PC con Windows de 64 bits: la descarga está en nuestro Discord. Después vendrá la beta oficial, que queremos lanzar en Steam. Todavía no hay fecha.": "The playtest is open now on 64-bit Windows PCs: the download is on our Discord. The official beta comes after that, and we want to launch it on Steam. There is no date yet.",
  "Consulta #anuncios en Discord para Windows y iPhone, y #kova-android para Android.": "Check #anuncios (announcements) on Discord for Windows and iPhone, and #kova-android for Android.",
  "Del playtest a la beta oficial y al juego completo: nuevos biomas, tormentas de nieve, inundaciones y más. Mira lo que viene en KOVA.": "From the playtest to the official beta and the full game: new biomes, snowstorms, floods and more. See what is coming to KOVA.",

  // --- Roadmap ---
  "Estado de los objetivos": "Goal status",
  "Implementado": "Done",
  "En pruebas": "In testing",
  "En el plan": "Planned",
  "El valle": "The valley",
  "Explora el pueblo y la ribera.": "Explore the town and the riverbank.",
  "Calcula el tiempo que te queda para volver antes de la tormenta.": "Work out how much time you have left to get back before the storm.",
  "El búnker": "The bunker",
  "Construye bajo tierra.": "Build underground.",
  "Mantén el aire limpio y el huerto en marcha con la energía que consigas.": "Keep the air clean and the garden running with whatever power you can get.",
  "Tres torres, dos en marcha.": "Three towers, two running.",
  "Devuelve la luz a la estación y sigue la pista de la red de emergencia.": "Bring power back to the station and follow the trail of the emergency network.",
  "Cooperativo": "Co-op",
  "Sobrevivir en pareja.": "Survive as a pair.",
  "Probamos cómo compartir el valle con otra persona en una red local.": "We're testing how to share the valley with another person on a local network.",

  // --- Cooperativo ---
  "Prueba privada": "Private test",
  "Windows 64 bits · 2 jugadores": "Windows 64-bit · 2 players",
  "Un búnker entre dos": "One bunker, two survivors",
  "Cómo jugar juntos": "How to play together",
  "Preparen los dos PC": "Get both PCs ready",
  "Para esta prueba privada necesitan la misma versión cooperativa en ambos equipos. Extraigan la carpeta completa y sigan las instrucciones de la invitación. El playtest público es para una persona.": "For this private test, install the same co-op build on both PCs. Extract the entire folder and follow the instructions in the invitation. The public playtest is single-player.",
  "Creen la partida": "Host the game",
  "Entren al valle en la misma red privada. El anfitrión guarda con <kbd>F5</kbd> y abre <kbd>Esc</kbd> → Jugar de a dos → <strong>Crear partida aquí</strong>.": "Enter the valley on the same private network. The host saves with <kbd>F5</kbd> and opens <kbd>Esc</kbd> → Jugar de a dos (Play together) → <strong>Crear partida aquí</strong> (Host a game here).",
  "Reúnanse en el valle": "Meet in the valley",
  "En la misma red, el invitado elige <strong>Unirme (misma Wi-Fi)</strong>. Desde otra casa, prueben con una red privada virtual compartida. Escriban la dirección del anfitrión en esa red y pulsen <strong>Unirme con esa dirección</strong>.": "On the same network, the guest picks <strong>Unirme (misma Wi-Fi)</strong> (Join, same Wi-Fi). From different homes, try a shared virtual private network. Type the host's address on that network and press <strong>Unirme con esa dirección</strong> (Join with that address).",
  'Probamos la conexión y la reconexión en un solo PC. Queda probarlas entre dos equipos. Jueguen en una red de confianza. La partida no pide contraseña y muestra el nombre del equipo al otro jugador. <a href="#entrada/un-refugio-entre-dos">Qué se comparte al jugar en pareja</a>': 'We tested connecting and reconnecting on a single PC. Testing between two computers is still pending. Play on a network you trust. The game doesn\'t ask for a password and shows your computer\'s name to the other player. <a href="#entrada/un-refugio-entre-dos">What\'s shared when you play as a pair</a>',

  // --- Historia ---
  "La historia": "The story",
  "Capítulos de la historia": "Story chapters",
  "Vuelo 72": "Flight 72",
  "Las ventanas": "The windows",
  "La señal": "The signal",
  "Liam frente a los restos del vuelo 72": "Liam facing the wreckage of Flight 72",
  "El último vuelo": "The last flight",
  "Desde la ventanilla alcanzas a ver un puente y los tejados del pueblo. Un motor se incendia. El avión se parte en el aire.": "From the window you catch a glimpse of a bridge and the rooftops of the town. An engine catches fire. The plane breaks apart in midair.",
  "Vuelves en ti entre los pinos. Hay maletas abiertas, un trozo de fuselaje y un silencio que dura hasta el primer aullido. Tienes que encontrar refugio antes de que cambie el cielo.": "You come to among the pines. There are open suitcases, a piece of fuselage and a silence that lasts until the first howl. You need to find shelter before the sky changes.",
  "Niebla tóxica sobre el claro del avión": "Toxic fog over the crash clearing",
  "El valle · Superficie": "The valley · Surface",
  "El aire tiene un límite": "The air has a limit",
  "La compañía HELIOS abandonó el valle. Las tormentas eléctricas arrastran una nube tóxica y hasta el agua del lago está contaminada.": "The HELIOS company abandoned the valley. Electrical storms bring a toxic cloud, and even the lake water is contaminated.",
  "Entre tormentas se abre una «ventana» de aire limpio. Tienes tiempo para cruzar el bosque, registrar el pueblo y volver. Al otro lado del puente queda una casa por explorar. La alerta acaba de sonar. ¿Te arriesgas?": "Between storms, a “window” of clean air opens. You have time to cross the forest, search the town and get back. Across the bridge there's one house left to explore. The alert has just sounded. Do you risk it?",
  "Los molinos de HELIOS entre los pinos": "The HELIOS wind turbines among the pines",
  "Red de emergencia": "Emergency network",
  "Una voz bajo tierra": "A voice underground",
  "«…Habla la red de emergencia. Las tormentas envenenaron el lago y el agua de la superficie. Pero hay agua bajo tierra, a más de 6 metros».": "“…This is the emergency network. The storms poisoned the lake and the surface water. But there is water underground, more than 6 meters down.”",
  "Primero, la radio te ayuda a sobrevivir. Después te guía hasta HELIOS‑7. Dos molinos mantienen encendidas las luces de emergencia. El tercero está parado. ¿Qué pasó aquí la última vez que alguien abrió la compuerta?": "First, the radio helps you survive. Then it leads you to HELIOS‑7. Two turbines keep the emergency lights on. The third one stands still. What happened here the last time someone opened the gate?",
  "Cómo se juega": "How it plays",

  // --- Galería ---
  "Filtrar galería": "Filter gallery",
  "Todo": "All",
  "Compañero": "Companion",
  "Valle": "Valley",
  "Búnker": "Bunker",
  "Equipo": "Gear",
  "Mostrar menos": "Show less",
  "Mostrar más ({n})": "Show more ({n})",

  // --- El juego ---
  "Conoce a Luki": "Meet Luki",
  "¿Cómo funcionan las tormentas?": "How do storms work?",
  "Durante las ventanas de aire limpio puedes salir a explorar. Al recibir la alerta, regresa al búnker, cierra la escotilla y vigila el aire. Si tienes generadores encendidos, los filtros también tendrán que ocuparse del humo.": "During windows of clean air you can go out and explore. When the alert comes in, head back to the bunker, close the hatch and keep an eye on the air. If you have generators running, the filters will have to deal with the smoke too.",
  "¿Qué puedo construir?": "What can I build?",
  "Excava con la pala, refuerza las galerías con el martillo y conecta los niveles con escaleras. Añade una cama, un taller, luz, depósitos y cultivos. Cada aparato conectado compite por la energía disponible.": "Dig with the shovel, reinforce the tunnels with the hammer and connect levels with stairs. Add a bed, a workshop, lighting, tanks and crops. Every connected device competes for the available power.",
  "¿Qué hay en la superficie?": "What's on the surface?",
  "El pueblo del puente, la cabaña del pescador, el puesto P24-B y los aerogeneradores de HELIOS-7. El mapa permite seguir la misión activa y marcar tus propios puntos de interés.": "The town by the bridge, the fisherman's cabin, outpost P24-B and the HELIOS-7 wind turbines. The map lets you follow the active mission and mark your own points of interest.",
  "¿Cuándo se podrá jugar?": "When will I be able to play?",

  // --- Fabricar ---
  "Qué puedes fabricar": "What you can craft",
  "Filtrar recetas": "Filter recipes",
  "Buscar una receta": "Search for a recipe",
  "Busca un objeto o un material": "Search for an item or a material",
  "Recetas de la versión en desarrollo ({fecha}). En el playtest pueden variar los materiales y algunas recetas aún no están disponibles.": "Recipes from the development build ({fecha}). Some recipes are unavailable in the playtest or use different ingredients.",
  "A mano": "By hand",
  "Mesa de trabajo": "Workbench",
  "Fogata": "Campfire",
  "Fogata con olla": "Campfire with pot",
  "Laboratorio J-17": "J-17 laboratory",
  "Materiales": "Materials",
  "No hay ninguna receta con ese nombre.": "No recipe matches that name.",
  "1 receta": "1 recipe",
  "{n} recetas": "{n} recipes",
  "Ver las {n} recetas": "See all {n} recipes",

  // --- Apoya ---
  "Apoya el desarrollo de KOVA": "Support KOVA's development",
  "KOVA es un proyecto independiente. Si te gusta lo que lees en el diario, puedes invitarnos un café. Cada aporte se convierte en más horas de trabajo en el valle.": "KOVA is an independent project. If you like what you read in the diary, you can buy us a coffee. Every contribution turns into more hours of work on the valley.",
  "Apoyar en Ko-fi": "Support on Ko-fi",
  "Es un aporte voluntario: no compra el juego ni reserva una plaza en el playtest. Si quieres, pondremos tu nombre en los agradecimientos.": "It's a voluntary contribution: it doesn't buy the game or reserve a spot in the playtest. If you like, we'll add your name to the credits.",
  "A qué va tu aporte": "Where your contribution goes",
  "Música y sonido": "Music and sound",
  "Las voces, el ambiente del valle y la radio de emergencia.": "The voices, the valley's ambience and the emergency radio.",
  "Modelos y animaciones": "Models and animations",
  "Más objetos para el búnker, el pueblo y los pasos de Luki.": "More objects for the bunker and the town, and Luki's movement.",
  "Más horas de desarrollo": "More development hours",
  "Pruebas, arreglos y nuevas entradas del diario.": "Testing, fixes and new diary entries.",

  // --- Playtest y pie ---
  "Proyecto independiente en desarrollo · 2026": "Independent project in development · 2026",
  "Volver arriba": "Back to top",
  "Cerrar": "Close",

  // --- Tráiler ---
  "KOVA · Somos dos": "KOVA · Two of Us",
  "Tráiler · 1:01": "Trailer · 1:01",
  "Tráiler de KOVA · Somos dos": "KOVA trailer · Two of Us",
  "Liam está solo junto a los restos del vuelo 72. Escucha una llamada por la radio de emergencia del avión y responde al operador. En el campamento conoce a Luki, un perro lobo que lleva su nombre en un pañuelo rojo. Juntos cruzan la aldea y el pantano del Junco. Las raíces se agitan, un hongo suelta esporas, una flor se cierra y un cocodrilo abre las fauces. Huyen de la tormenta y se reúnen junto al fuego en el búnker, equipado con filtros, huerto y cocina.": "Liam is alone beside the wreckage of Flight 72. He hears a call on the plane's emergency radio and answers the operator. At the camp he meets Luki, a wolfdog who wears his name on a red bandana. Together they cross the village and Junco Swamp. Roots stir, a mushroom releases spores, a flower closes and a crocodile opens its jaws. They run from the storm and meet by the fire in the bunker, fitted with filters, a garden and a kitchen.",
  "Abrir vídeo": "Open video",
  "Copiar enlace del tráiler": "Copy trailer link",
  "Copiar enlace": "Copy link",
  "Enlace copiado": "Link copied",
  "Enlace del tráiler": "Trailer link",

  // --- Compartir ---
  "El vuelo 72 se parte sobre el valle. Entre los restos del avión y la próxima tormenta, una señal de radio te pone sobre la pista de HELIOS‑7. Descubre la historia.": "Flight 72 breaks apart over the valley. Between the wreckage and the next storm, a radio signal puts you on the trail of HELIOS‑7. Discover the story.",
  "Pruebas para PC, iPhone y Android": "PC, iPhone and Android playtests",
  "Entre los pinos del campamento P24 te espera Luki, el perro lobo. ¿Qué le enseñarías primero? Descubre el valle, el mercado y la vida bajo tierra antes de que llegue la tormenta.": "Luki the wolfdog is waiting for you among the pines of Camp P24. What would you teach him first? Discover the valley, the market and life underground before the storm arrives.",
  "#KOVA #DesarrolloIndie": "#KOVA #IndieDev",
  "Compartir playtest": "Share the playtest",
  "Compartir roadmap": "Share the roadmap",
  "Compartir historia": "Share the story",
  "Compartir proyecto": "Share the project",
  "Copia el texto y el enlace para compartirlos.": "Copy the text and the link to share them.",
  "Copia el texto para tus redes. Esta vista local no tiene un enlace público.": "Copy the text for your socials. This local view has no public link.",
  "Texto para compartir": "Text to share",
  "Copiar texto": "Copy text",
  "Texto copiado": "Text copied",
  "Selecciona y copia el texto": "Select and copy the text",

  // --- Categorías del diario ---
  "Cultivo": "Farming",
  "Exploración": "Exploration",
  "Compañeros": "Companions",
  "Supervivencia": "Survival",
  "Taller": "Workshop",
  "Cooperativo local": "Local co-op",
  "Fabricación": "Crafting",
  "Construcción": "Building",
  "Mundo": "World",
  "Cinemática": "Cinematic",
  "Misiones": "Missions",
  "Fauna": "Wildlife",
  "Jugabilidad": "Gameplay"
 },

 entradas: {
  "ecos-de-la-tormenta": {
    "titulo": "Eight chicks to discover",
    "resumen": "Which chick will hatch this time? In our internal tests of Ecos de la tormenta (Storm Echoes), what happens outside the shell shapes what hatches inside.",
    "texto": [
      "At J‑17, try adjusting the incubator’s temperature. Then stand close with a sample from the valley in your hand and wait a few seconds. What if you come back empty-handed in the middle of a storm?",
      "The feathers give you a clue. Each chick needs the right hatching conditions to reveal its gift. One of them can help nearby crops grow faster.",
      "Press J to open the journal and look for the Ecos de la tormenta (Storm Echoes) album. You’ll start with eight silhouettes, each with a rarity and a hint. Every discovery reveals a story. Complete all eight entries for an exclusive reward.",
      "We’re also testing a blueprint that lets you build an incubator at the workbench and take it home. The photo shows a test in the bunker. Only one egg can incubate at a time across the valley.",
      "All of this is still in internal testing. Where would you put your incubator?"
    ]
  },
  "techo-sobre-la-escotilla": {
    "titulo": "A roof over the hatch",
    "resumen": "Until now we’ve been building underground. In the official beta you’ll also be able to put up a hut on the surface, piece by piece.",
    "texto": [
      "Walk up to the hatch with your hammer and pick a piece. There are floors, walls, windows, a door and a roof. You see where each one will go before you spend any planks.",
      "Storms wear down the wood and lightning strikes it. When a piece can’t take any more, it breaks and leaves a gap. Once the storm passes, repair it with planks or reinforce it with metal plates, which hold up much better.",
      "The hut won’t shelter you from the storm. When it’s closed, it keeps the bunker air clean even if you leave the hatch open. You can also install a shower to wash off toxicity before heading down.",
      "For now you can build around the hatch, and we’re testing it in our internal build. It’s coming with the official beta, which has no date yet. What’s the first thing you’d build up there?"
    ]
  },
  "alguien-llama-a-la-puerta": {
    "titulo": "Someone’s at the door",
    "resumen": "In the middle of a storm, down in the bunker, you hear knocking above. Who could it be?",
    "texto": [
      "Climb up to the hut and look through the peephole. It might be a hen, or a bear that can’t stop shivering. It’s up to you whether to open.",
      "Let them in and they’ll lie down and sleep until the storm is over. In one test the hen climbed onto the bear’s back and they spent the night together.",
      "In the morning they leave. The next day you might find some fish by the door.",
      "Visits are in internal testing, for single-player games only for now. They’re coming with the official beta. Would you open the door?"
    ]
  },
  "rueda-a-tiempo": {
    "titulo": "Roll before it hits",
    "resumen": "The buffalo no longer runs right through you. Stay put and it knocks you down. Get out of the way in time and it’s the one left dazed.",
    "texto": [
      "Tap twice to one side to roll. On the ROG Ally, tilt the stick and press A.",
      "Dodge the charge and the buffalo is dazed for a moment, so you can strike back. A number shows how much damage you deal and take.",
      "Falls have changed too. You don’t fall the same way when you’re hit from the front as from behind, and now you can hear every hit.",
      "These changes are in internal testing and will arrive with the official beta. Which animal would you like to try them on first?"
    ]
  },
  "faroles-en-el-rio": {
    "titulo": "Lanterns on the river",
    "resumen": "A dock with a boat, a porch hung with lanterns and a warm stove. This is the new fisherman’s cabin.",
    "texto": [
      "We’ve redone the cabin by the river inside and out. It has a dock with fishing rods, a porch with plants and, inside, a stove next to the desk.",
      "Getting out of the water has changed as well. Your character now walks up the bank. Before, it looked like floating.",
      "The new cabin is in internal testing. Where would you sit to watch the afternoon go by, the porch or the dock?"
    ]
  },
  "una-calle-mas-ligera": {
    "titulo": "A walk through town, 265 MiB lighter",
    "resumen": "To see where we could save disk space on Windows, we took a closer look at the blue pickup and the rocks by the road.",
    "texto": [
      "We tried lowering the resolution of the paint on the vehicles. Up close, some of the detail was gone. We saw the same thing with the moss on the rocks, so we kept the original resolution for both.",
      "Elsewhere, we could scale down 97 textures that give surfaces their depth and finish. We kept the colors of the houses, vehicles and terrain intact.",
      "We compared two test installations on Windows. The new one took up 265 MiB less disk space. This screenshot comes from that test. We still need to measure the size of the next download."
    ]
  },
  "kova-lite-android": {
    "titulo": "KOVA Lite on Android",
    "resumen": "We announced a single-player Android test with 100 spots in the #kova-android channel on Discord.",
    "texto": [
      "Look for the form in the pinned message in #kova-android. Use the Google account you use on your phone. If you get an invitation email from Firebase, open it on that device and accept it with the same account.",
      "The announced test requires Android 8 or later. The APK is 1.95 GB and you play in landscape. If anything goes wrong, tell us what happened, your phone model and your Android version. This image is from PC."
    ]
  },
  "vuelve-liam": {
    "titulo": "Liam is back, freckles optional",
    "resumen": "The little explorer from the trailer and his companion are back. Now you can even pick the color of their boots.",
    "texto": [
      "In the character creator we’re testing, the first option for each feature keeps the familiar face. Try changing the eyebrows, nose or smile. Add a few freckles, a whole lot of them or a bandage.",
      "You can pick separate colors for your hat, pants and boots. Put the hat on and your hair tucks under the brim.",
      "The picture comes from the original trailer. These changes are still in internal testing. What would make your character easy to spot from a distance?"
    ]
  },
  "del-prado-al-gallinero": {
    "titulo": "Breakfast or a chick?",
    "resumen": "In our internal build, every sunrise brings a choice. Take the eggs with you or leave one in the nest.",
    "texto": [
      "Chase a mutated hen and you’ll probably lose her. Noise scares her, and she can outrun you. Crouch to watch her or bait the cage with lettuce seeds and walk away.",
      "You can also wait by a spring you’ve restored. If she takes a drink, she recovers and stops running away. You can take her to the coop if there’s room.",
      "The adult hens you take in lay eggs at dawn. Eat the eggs or leave one in the nest for six hours of valley time. Once the chick grows up, she’ll lay eggs too.",
      "We’re testing this in internal build 0.3.4. The incubator at J‑17 is still for mutated eggs found in hidden nests."
    ]
  },
  "botas-en-la-cuesta": {
    "titulo": "Watch your boots",
    "resumen": "Walk uphill and one boot can land higher than the other. Your stride changes too as you go from a jog to a run.",
    "texto": [
      "In our movement tests, each boot tilts to match the ground beneath it. The toe and heel can rest at different heights. Inside the bunker, the previous foot placement still applies.",
      "As you pick up speed, your character moves from a walk to a jog and then a run without breaking stride. We’re also testing a new crouch walk and underwater kick. The swimming stroke at the surface stays the same.",
      "These changes came after internal build 0.3.4. The image is from an earlier camera test. Where do you notice movement most when playing, on a slope or when changing pace?"
    ]
  },
  "voces-del-valle": {
    "titulo": "HELIOS cuts in",
    "resumen": "What does the valley sound like when a storm rolls in? Listen to HELIOS, Venus and Viktor in this 18-second preview.",
    "texto": [
      "In an internal test, Venus greeted us just as a storm warning came in. HELIOS cut in and finished the warning, even when we tried talking to Viktor.",
      "We’re testing 26 lines in Spanish and four sound effects. They include messages from Flight 72, lab recordings and greetings at the market. Under Esc → Opciones (Options) → Volumen de voces (Voice volume), you can turn voices all the way down and still read the Spanish subtitles.",
      "In this sample, HELIOS says, “A strong storm is approaching. Return to your shelter and close the hatch.” Venus explains why she grows crops in buckets, and Viktor offers to check the seams of your suit."
    ],
    "sonido": "Internal test · Spanish audio · HELIOS, Venus and Viktor"
  },
  "campana-del-corral": {
    "titulo": "One ring in the chicken yard",
    "resumen": "Lettuce seeds, a door and a lantern. Here’s how we’re testing the new chicken trap.",
    "texto": [
      "In our internal build, we can craft the cage, set it in the grass and bait it with lettuce seeds. When we test the trigger, the door drops, the bell rings once and the lantern turns green.",
      "Load a save with the door already closed and the lantern stays green, but the bell stays quiet. That way you only hear the bell when the door actually drops.",
      "December 30 update. In our internal tests, wild hens now walk into the cage on their own if you step away from the bait. You can release them or cure them and bring them to the coop. The trap isn’t in the playtest."
    ]
  },
  "kova-lite-iphone": {
    "titulo": "KOVA Lite on iPhone",
    "resumen": "We announced a single-player test on TestFlight. Turn your phone sideways to play.",
    "texto": [
      "On December 28 we shared the KOVA Lite invitation in #anuncios (announcements) on Discord. Install Apple’s TestFlight app and open the invitation on your iPhone. The Windows playtest has a separate download.",
      "If the game closes or your phone runs hot, please send a screenshot through TestFlight with your iPhone model and what you were doing. The picture in this entry shows the valley on PC."
    ]
  },
  "camara-al-hombro": {
    "titulo": "Over the shoulder in the valley",
    "resumen": "See the same trail through both cameras in the 0.2.19 development build and find out which view the community chose.",
    "texto": [
      "Run down a trail and your character moves off center, leaving the path in view. Step inside a cabin and the camera moves closer to your shoulder so you can still see your character. Press V when you want to switch to first person.",
      "Go to Esc → Opciones (Options) → Tercera persona (Third person) to choose Al hombro (Shoulder) or Clásica (Classic) and adjust distance and height. Hold Alt to look around as you walk.",
      "The Discord poll closed on January 1. Of the five votes for the starting view, four went to Al hombro (Shoulder), one to Clásica (Classic) and none to a distance in between. You can still choose whichever feels best."
    ]
  },
  "luki-al-atardecer": {
    "titulo": "Luki comes running",
    "resumen": "Sunset is at 10 pm. If you’re still outside, listen for owls.",
    "texto": [
      "Playtest 0.2.19 softens the midday light and the glare on snow. Adjust brightness in Opciones (Options). More animals come out after dark and you can hear owls.",
      "Pick a face and body separately. You’ll see both hands at work when you search for supplies, and Luki runs to meet you.",
      "We also sealed a sliver of light at the shelter entrance and cleared the grass that hovered over its edge."
    ]
  },
  "tres-cepillos": {
    "titulo": "Three brushes for the dome",
    "resumen": "In testing for the full game. The brush you craft changes as you restore the greenhouse.",
    "texto": [
      "Your first brush is wood and rope. Clean the second pane and the rustic brush gets an upgrade. Restore power with the P‑72 to unlock the HELIOS model.",
      "In co-op testing, you share each upgrade. Once either player cleans that second pane, both can use the restored brush.",
      "After a storm you can come back to polish the panes with HELIOS. If you’d rather explore, your crops keep growing."
    ]
  },
  "sonidos-del-valle": {
    "titulo": "Listen to the valley",
    "resumen": "Playtest 0.2.18 gives you more to listen for from your very first steps.",
    "texto": [
      "You start at grass level facing the door to HELIOS‑7. Out in the valley you can hear footsteps, a door swinging open and the radio. Animals have voices of their own, too.",
      "Sound follows your movement as you swim or fall. Taking a hit, running low on health and finishing a mission each have their own cue so you can keep your eyes on the trail."
    ]
  },
  "mando-en-el-valle": {
    "titulo": "One press, one action",
    "resumen": "Better gamepad controls on Windows and a way to check inputs on ROG Ally.",
    "texto": [
      "In 0.2.17 we fixed a bug where pressing A to confirm a choice could also activate the next one. The D-pad now moves one item at a time. The game can read controllers directly through Windows if they aren’t recognized at first.",
      "In 0.2.19 you can walk with the arrow keys. On ROG Ally, open the pause menu to check whether the game sees your button presses or the controls are acting as a mouse."
    ]
  },
  "doce-nidos": {
    "titulo": "A yard for twelve hens",
    "resumen": "The playtest hides eight nests and one egg. We’re testing a longer search in the full game.",
    "texto": [
      "In chapter one you can take an egg to the incubator at J‑17. If you’ve met Rayito, you’ve seen how this story begins.",
      "The internal build has twelve nests, a chicken yard and a journal to track the search. There’s a reward for completing the collection.",
      "We’re also testing the start of the chapter with two players. The public playtest remains single-player."
    ]
  },
  "valle-mas-ligero": {
    "titulo": "A lighter valley",
    "resumen": "A graphics option for modest PCs and a smaller download in 0.2.16.",
    "texto": [
      "With 0.2.15 we added Mínima (Minimum) quality and simplified distant scenery. Try this setting if your frame rate drops as you cross the forest.",
      "The 0.2.16 download went from 2.26 to 1.59 GB. Those sizes apply to that release. Check #anuncios on Discord for the current download.",
      "You can also drop items from your backpack and rotate interior walls with the mouse wheel before placing them.",
      "Underground, your shelter gets darker the deeper you dig. Take a lamp before you open another tunnel."
    ]
  },
  "playtest-26-diciembre": {
  "titulo": "Chapter one opens",
  "resumen": "On December 26 we welcomed our first players to the valley.",
  "texto": [
    "The download for 64-bit Windows PCs is in #anuncios on our Discord. Chapter one is single-player and in Spanish.",
    "Where did you get lost? What did you do when you heard the first warning? Tell us in #ideas-y-sugerencias."
  ]
},
  "crea-tu-personaje": {
   titulo: "Who arrives in the valley?",
   resumen: "A look back at our first character customization options for the crash survivor.",
   texto: [
    "When you start a game you can create your character: there are six hairstyles, colors for hair, skin, eyes and shirt, and a hat you can wear or put away.",
    "The skin color you choose also shows on your hands in first person. If you change your mind, you can edit your look from the pause menu without losing progress.",
    "These images show the December prototype. Since 0.2.19 you can choose your face and body separately."
   ]
  },
  "regreso-a-p24": {
   titulo: "Back to P24 with Luki",
   resumen: "A round window shows between the firs. A little farther on, by the campfire, a red bandana peeks out.",
   texto: [
    "We wanted you to get your bearings at a glance when you step out of the forest. On one side of the clearing is the red-roofed cabin. On the other, the HELIOS survey station with its antenna. In the middle we left room to sit by the fire.",
    "In the western forest we mixed pines and firs of different heights. Ferns grow in clusters and light reaches the ground through the gaps in the canopy. If you chop down one of the reworked trees, you'll see its crown fall and you can pick up the wood.",
    "In the latest tests we noticed stutters when turning the camera toward the valley. We're adjusting how much detail is drawn in the distance when there's fog. These screenshots show the version in development."
   ]
  },
  "semillas-de-venus": {
   titulo: "Venus's seeds",
   resumen: "There's a note on the greenhouse board. Venus managed to save some seeds before the roof gave way.",
   texto: [
    "If you arrive empty-handed, look for one piece of wood and four fibers. With those you can make a brush to clear away the ash. There are four areas to clean. Look for the shine on the glass and hold E on each one.",
    "Next you need to close the gaps in the roof. At the workbench you can craft the three panels and a double door for when the storm approaches.",
    "To the right of the entrance there's another clue. The P72 generator is missing a fuse. You'll have to find it, bring back the power and test the irrigation. Keep a bottle of drinking water to flush the pipes.",
    "When you finish you'll have eight growing beds and Venus's seeds. We're testing this mission in the internal build of KOVA."
   ]
  },
  "burbujas-en-el-lago": {
   titulo: "Bubbles by the shipwreck",
   resumen: "Underwater, the fish slip away between the boat's planks. From the shore, a trail of bubbles gives away their arrival.",
   texto: [
    "There are two sunken boats in the Los Adaptados lake. If you dive next to them, you'll see the fish move aside as you get close. Watch the air bubbles above your hotbar to know when to head back to the surface.",
    "To fish from the shore, craft the rod with three pieces of wood, one rope and one piece of scrap. You can put it together by hand and use it without bait.",
    "Cast with the right mouse button. When the bubbles approach the float, wait a moment longer. As soon as the cork goes under, click again to reel in the line.",
    "We're still testing fishing with two players so that both see the same catch and only the one who pulls it out of the water gets the reward."
   ]
  },
  "pantano-del-junco": {
   titulo: "KOVA and Junco Swamp",
   resumen: "The valley now has a name. And south of the bridge we're testing a jungle where the light shows you the way back.",
   texto: [
    "KOVA is the final name of our adventure. The letters are made of wood, stone and moss. The turquoise light of the porthole points to what we like most about this world. Even underground, a small light can make you feel at home.",
    "We followed the river south and tried opening its course between the roots. From the walkway, a pink tree marks where the last wooden table is. There's a radio on it.",
    "When you tune to frequency 91.7, nine blue beacons light up one after another, all the way to the entrance. We'd like that radio to pick up a voice from Flight 72 as well.",
    "The screenshots are from the Unity prototype. We're still testing the area separately. We have yet to check performance, the shorelines and how the wolfdog moves between the islets."
   ]
  },
  "huellas-en-el-bosque": {
   titulo: "Tracks in the forest · A wolfdog at P24",
   resumen: "Who would you take with you when you leave the shelter? A community idea has reached the camp. In El Valle V2 we're already testing how to earn a wolfdog's trust.",
   texto: [
    "As you approach Camp P24, look around the campfire. Once you spot the dog, open the map with M and look for the paw print. You can go for supplies and come back later.",
    "Walk up with a bandage equipped and press E. Then offer him a bottle of drinking water and, finally, canned food, cooked meat or grilled trout. Dirty water won't do. If you give him canned food, you keep the empty can.",
    "Once he trusts you, he'll walk beside you and break into a run if you get ahead. Look at him and press E to make him sit and wait. The paw print shows up on the map again. Go back to him and press E once more so he follows you.",
    "In Junco Swamp, your companion warns you if there's a dangerous plant or a crocodile nearby. Red paw prints mark danger. When you see a golden one, follow it to find resources. To ask him to track farther away, look at him and press Shift + E while he's following you.",
    "Thanks to everyone who suggested this companion and the idea of training together. What would you teach him first: tracking a passenger's piece of clothing, or walking quietly when wolves are near?"
   ]
  },
  "una-ventana-para-volver": {
   titulo: "From the plane to the shelter, with the radio on",
   resumen: "We played through the first chapter of El Valle V2 from the crash to the ending. It took us eight in-game days and four deaths. These are the tips we wish we'd had when we left the plane.",
   texto: [
    "When you reach the forest, save a bottle for the way back. Drinking straight from the river costs you 5 health and adds 18 toxicity. In the bunker you can pump water into a tank and filter it without using the battery.",
    "For air you do need power. Connect the filter, check the cartridge and make sure the mission lamp stays on. You can now close the hatch even with the cable in your hand.",
    "Follow the yellow stakes to P24. The wrench will let you salvage parts from the generator. Before you leave, look for the watch's note next to the toolbox. The walkie-talkie and the shelter radio will help you make the most of the time between storms.",
    "The Los Adaptados market is now next to the northeast lake, outside the wall. At Bruno's stall you can dismantle the generator to get two cables and three pieces of scrap. After that, talk to Ramiro if you want to take on «El último pozo» (The Last Well).",
    "In the Windows test we used automated controls and kept the same save while fixing bugs. We were able to keep exploring after the ending and come back in with the inventory intact. We still need to see how someone arriving in the valley for the first time finds their way."
   ]
  },
  "ocho-lechugas-por-gas": {
   titulo: "Eight lettuces for a gas cylinder",
   resumen: "Got more harvest than you need? In the version in development, Ramiro trades eight lettuces or twelve potatoes for a small cylinder. One of those is enough to cook six trout.",
   texto: [
    "Look for the tower behind the Los Adaptados market. The path between the dining hall and the infirmary leads to Ramiro's counter. You can check prices from the journal with J and close the deal in person.",
    "In the bunker, equip the cylinder and press E in front of the stove. Then take a raw trout and press E again. Keep the empty cylinder. Once you reach the Visitor rank, refilling it will cost you less than buying another one.",
    "If you'd rather spend the gas on the garden, the climate unit speeds up the growth of nearby crops by 35%. You'll still have to water them and give them the light they need.",
    "When the market gets its electricity back, Ramiro will have a job for you. Before accepting «El último pozo» (The Last Well), check your reserves. Ramiro stops selling gas while the mission lasts. In a local test with a simulated guest, we confirmed that the cutoff and the mission progress are shared both ways."
   ]
  },
  "una-maleta-entre-dos": {
   titulo: "What's left in your partner's suitcase?",
   resumen: "The guest took part of what was inside a Flight 72 case. When the host checked it, they found only what their partner had left behind.",
   texto: [
    "Before splitting the loot, we compared the storm suit that showed up in the case. On both screens it had 43% wear. That way you can decide who takes it and whether it's worth asking Viktor to repair it.",
    "At Los Adaptados, when one of you brings power back to the market, both of you see the lights come on. Trades, on the other hand, are written down in the notebook of whoever made the exchange.",
    "We ran the test with two copies of the game connected on the same PC. On two computers, we still need to check what happens if both open the suitcase at the same time and whether the guest sees the market lit again after reconnecting."
   ]
  },
  "una-trucha-por-tres-semillas": {
   titulo: "One trout for three seeds at Los Adaptados",
   resumen: "At the dock you can get tonight's dinner or start tomorrow's harvest. If you keep the trout, Mateo trades it for three lettuce seeds in the village south of the gas station.",
   texto: [
    "In the version in development, take a berry to the fisherman's dock. Press E next to the rod and watch the float. When it goes under, press E again. If you'd rather eat what you catch, grill the trout on the campfire or add a potato and make a broth in the pot.",
    "On your way to the market, look for the Flight 72 suitcases. In total there are 30 suitcases, backpacks and bags scattered around the valley. They change places when you start a new game and keep whatever you leave inside when you save. Hold E to search them. Possible finds include a headlamp helmet and a used storm suit.",
    "The suit may have between 35% and 60% of its life left. Take two sealants to Viktor and he'll make it as good as new. At Bruno's stall, check the deal of the day before spending your scrap.",
    "Talk to the villagers with E. Jobs and trades help you build reputation. When you reach the Friend rank, some trades cost you one material less. One of the seven jobs is to bring the lights back to the market. Press J and open Flight 72 to check your deliveries, the suitcases you've searched and the five achievements.",
    "We're also testing two visual changes for the trip back to the shelter. During the storm, gusts become more visible when the wind picks up. Underground, the Panels option lets you choose aged wood for the bedroom and galvanized steel for the workshop without changing the layout."
   ]
  },
  "primera-llave-inglesa": {
   titulo: "You found a wrench. Now what?",
   resumen: "The first time you get a tool, a hint appears below your objectives. Press F1 to see how to use it in three steps with images from the game.",
   texto: [
    "If you find the wrench at the camp, try equipping it and aiming at the broken generator. Hold the left mouse button to take it apart and press E to pick up the parts. The same card teaches you how to connect devices when you're back at the bunker.",
    "In the version in development, the notice lasts 12 seconds and you can keep playing while you read it. If you miss it, open the journal with J and choose «Guía de supervivencia» (Survival guide). There you'll find «Primeros pasos» (First steps) and the cards for the wrench, the hammer, the shovel, the axe and the pickaxe.",
    "The game remembers which notices you've seen. If you swap your stone shovel for a metal one, you already know how to use it and the hint doesn't repeat. In the top-left corner, blue headings and bullet points separate each task from the material counters."
   ]
  },
  "que-lata-abrir": {
   titulo: "Which can do you open first?",
   resumen: "Tomato pasta, chicken soup and stewed lentils join El Valle's beans. All four cans weigh the same, but two of them also give you health back.",
   texto: [
    "Imagine you come back from exploring hungry and low on water. If you're carrying chicken soup, it's a good time to open it. You recover 25 hydration, 20 food and 8 health.",
    "If you have plenty of water, stewed lentils give you 30 food and 5 health. And if what you want is to fill your stomach, tomato pasta gives 45 food, ten more than the beans.",
    "In the version in development, each variety has its own label. You'll find the new cans in the same boxes where beans used to turn up, with the same chance of finding canned food."
   ]
  },
  "frijoles-de-el-valle": {
   titulo: "El Valle beans for the road",
   resumen: "Is there a serving left, or are you carrying an empty can? You can now tell them apart at a glance, both in your backpack and in your hand.",
   texto: [
    "In the version in development, the can of food you find while exploring has a turquoise El Valle label. When you equip it, your thumb rests on the label and your other fingers wrap around the can. You can see the lid as you walk.",
    "If you're hungry, the character moves the can to the left hand to open it and eat with the spoon. Beans restore 35 food and 5 hydration. If you're already full, the can stays closed.",
    "When you finish, you'll see the open can in your right hand. Keep it to turn it into scrap at the workbench."
   ]
  },
  "cuanto-falta-para-la-pala": {
   titulo: "What are you missing to craft the shovel?",
   resumen: "You have three wood and you need five. And the stone? The new first-shelter panel shows how much of each resource you have while you walk through the forest.",
   texto: [
    "In the version in development, each material has its own bar in the top-left corner. When you gather enough fiber, its row turns green and a check mark appears. If you already have a rope, the guide counts it as done and you can go on looking for stone.",
    "Once you have everything, the bars make way for the instructions to craft the shovel. Later on you can pin a recipe and follow a garden job at the same time. Each one has its own space below the main mission."
   ]
  },
  "un-refugio-entre-dos": {
   titulo: "One shelter, two survivors",
   resumen: "You dig a tunnel and your partner runs the cable to light it. In the co-op tests, both players see the changes to the bunker and can split the work.",
   texto: [
    "If you go out for wood while your partner stays underground, you can leave the materials in a box. Both of you see what's left inside. Each player keeps their own backpack and health.",
    "If your partner harvests a bush, you'll have to wait until it bears fruit again. When you save, the time left until the next harvest is kept. The game also saves how many stones you left on the ground if only part of a pile fit in your backpack.",
    "We also tried repairing the HELIOS‑7 network as a pair. The guest installed the spare parts and the host finished the adjustments. Both saw the white lights come on and each could recharge their battery. The mission reward was handed out only once.",
    "We connected the two players from the same computer. It still needs testing between two machines. Animals and personal map markers remain separate for each player."
   ]
  },
  "unirse-con-direccion": {
   titulo: "Another way to join a friend's game",
   resumen: "The «Jugar de a dos» (Play together) menu lets you type the host's address. It's the first step toward playing from different networks and it's still in testing.",
   texto: [
    "On the same Wi-Fi you can keep using «Unirme (misma Wi-Fi)» (Join, same Wi-Fi). For the new option, open the menu with Esc, choose «Jugar de a dos» (Play together) and type the address your friend gives you. Press «Unirme con esa dirección» (Join with that address). The game remembers the last one you used.",
    "If part of the address is missing, there's no open game or the game versions don't match, the menu explains what's going on. If the connection drops, the host can keep playing while you rejoin.",
    "In the test, the guest appeared next to the host and both saw the same time of day. We simulated the second player on a single computer. The connection between two machines on different networks still needs testing."
   ]
  },
  "cuando-se-para-la-trituradora": {
   titulo: "When the crusher stops",
   resumen: "If the crusher asks for more power than you have, the battery can keep charging. Once enough energy has built up, the machine resumes the order on its own.",
   texto: [
    "In one test we ran a crusher that demanded ten times the generator's output. Before, that order blocked the battery from charging. This time the battery stored energy during the pause and the crusher was able to finish the batch without further interruptions.",
    "To save fuel, turn the generator off with E or from the control center. If you turn it off during an emergency, that same alert no longer switches it back on. You can start it by hand and the automatic rule will still be available for the next emergency.",
    "Going to craft a metal plate? Pin the recipe before you head out. If you choose to recycle, you'll see two pieces of scrap on the list. If you choose to smelt, you'll see three iron ore and one coal."
   ]
  },
  "siete-piedras-en-la-mochila": {
   titulo: "Back in the game with all seven stones",
   resumen: "What happens if you pick up materials and rejoin the game before the next autosave? We tested that moment from the guest's side.",
   texto: [
    "Before, when rejoining, your backpack could end up as it was at the last autosave. Now the game saves what the guest is carrying right before reloading the host's world.",
    "In a local test we simulated coming back with seven freshly gathered stones. The guest appeared next to the host with all seven in the backpack. Co-op is still in testing. This case still needs checking between two computers."
   ]
  },
  "volver-por-tus-cosas": {
   titulo: "How to go back for your things",
   resumen: "If you die during an expedition, open the map with M when you respawn. The «Tus cosas» (Your things) marker shows where the items you lost ended up.",
   texto: [
    "Imagine you're coming back from the forest with wood and a worn axe. If you fall along the way, you can return to the spot and pick both up from the ground. The axe keeps the wear it had.",
    "As you get close, the marker disappears. Look at your feet and pick up the items before moving on. If you've fallen in different parts of the valley, the map remembers up to three places at once."
   ]
  },
  "doce-piedras-junto-al-avion": {
   titulo: "Twelve stones by the plane",
   resumen: "In a new game, look for six piles of two stones near the wreckage of Flight 72. If you set aside four for the shovel and eight for the workbench, you have exactly what the guide asks for.",
   texto: [
    "You have the first day and the first night to get your bearings before bears and wolves show up. From dawn on the second day, start paying attention to the howls again.",
    "To gather wood, keep an eye out for fallen logs and stumps too. One axe blow on a fallen log gives five wood instead of one by hand. The pickaxe gives the same advantage on the forest's rocks. You can even collect loose branches and stones with a single blow.",
    "When you finish the first shelter, the water mission will start in a few seconds. You can now use the time before the first storm to dig a side tunnel six meters down or deeper."
   ]
  },
  "dos-objetivos-una-radio": {
   titulo: "The radio no longer hides your mission",
   resumen: "You can keep looking for water while listening to the HELIOS-7 call. The main mission stays in view and the radio lead appears right below it.",
   texto: [
    "After the first storm, read both leads before heading out. If you'd rather stay in the shelter, the water mission tells you how deep to open a side tunnel. The call will still be there when you decide to explore.",
    "If you save inside the second level of HELIOS-7, you return to where you left off when you continue. You also keep the supervisor card if you die during the expedition.",
    "When you finish the first chapter, choose «Seguir jugando» (Keep playing) to return to the valley with your save. You can expand the bunker, or open the journal with J and pick up the side missions. The full run of the chapter is still in testing."
   ]
  },
  "dos-minutos-de-aire": {
   titulo: "Two minutes to get back under cover",
   resumen: "If you respawn outdoors in the middle of a storm, you have two minutes of reserve air to return to the shelter. Pick the shortest route and close the hatch when you get in.",
   texto: [
    "The reserve air protects you from the toxic air while you look for cover. The notice appears when you respawn and tells you how much time you have. If you leave the bunker on your own during the storm, that doesn't give you a new reserve.",
    "You can also get ahead of hunger and thirst. When either bar drops below 25%, a warning appears on screen. If it runs out, another message explains why you're losing health.",
    "If you fill your backpack while gathering wood, stone or coal, look at your feet. Whatever doesn't fit stays on the ground. You can make room and pick it up before heading home."
   ]
  },
  "del-frigorifico-al-huerto": {
   titulo: "An old fridge can water your garden",
   resumen: "The three pieces of plastic from a fridge are enough to make an irrigation pipe. With it, the planter can sit twice as far from the tank.",
   texto: [
    "In the town's houses there are 21 more appliances you can take apart with the wrench. Look for fridges, washing machines, microwaves, radios and bedside lamps. Aim at the appliance to see what you can salvage, hold the left mouse button and pick up the parts with E. The tube TVs have a new look too.",
    "Take the plastic to the workbench. If you already use automatic irrigation, craft the pipe, equip it and press E in front of the planter. The connection range goes from five to ten meters without having to move the tank.",
    "Is there a leak in the bunker? With two pieces of plastic and one fiber you can craft a sealant that gives you two minutes to find planks. With the same materials you can choose to make electrical tape to repair machines instead.",
    "The other two recipes let you carry five liters of water in a jerrycan or store supplies in a twelve-slot watertight box. The jerrycan keeps the water just as you collected it. If it came from the river, it's still untreated."
   ]
  },
  "del-televisor-al-circuito": {
   titulo: "From the TV to the circuit",
   resumen: "There's more than drawers in the town's bedrooms. Bring the wrench and look for a tube TV.",
   texto: [
    "Seven bedrooms have new dressers and nightstands. You can still search their drawers with E. If you find a TV, equip the wrench and hold the left mouse button to take it apart.",
    "Pick up the two electronic parts and the two pieces of plastic left on the dresser. If you save before collecting them, they'll still be there when you come back.",
    "At the workbench, combine one plastic with one scrap to make a cable. With that cable and the two electronic parts you can craft a circuit. You can also recycle an empty bottle to get plastic. Assisted crafting leaves that decision in your hands."
   ]
  },
  "del-diario-al-taller": {
   titulo: "What are you missing to close up the shelter?",
   resumen: "Open the guide with J, find the hatch with B and check the materials before you craft.",
   texto: [
    "If you've already gathered the branches and stones, the first-shelter guide recognizes your progress. You can reread the steps in the journal. The rewards you received are recorded when you save.",
    "Press B to search for a piece by name or category. If you're short on ropes or planks and have what it takes to make them, assisted crafting shows you the steps and the cost before you confirm. You can include materials from your boxes within four meters.",
    "When you get back from exploring, use «Guardar iguales» (Store matching) to drop into the box the materials it already holds without touching your hotbar. You can also turn on automatic backpack sorting when picking up items.",
    "If the power goes out, check the control center to see how many watts you're short and review the circuit's consumption. To deal with an air leak, you can mark the crack and follow the indicator until you find it."
   ]
  },
  "primeros-pasos-bajo-tierra": {
   titulo: "From the first alert to the workbench",
   resumen: "The radio tells you where to take shelter, and you can now place the workbench without crafting a hammer first.",
   texto: [
    "The first transmission asks you to build underground. Storm alerts appear in orange. When you recover a blueprint, you have ten seconds to read the notice. If an alert comes in, the message returns afterward with the time you had left.",
    "With the workbench in your backpack, press N to select it, Q to rotate it and left-click to place it. Right-click cancels the preview. You can also select the hatch with N.",
    "Save the hammer for reinforcing walls and armoring partitions with R. To repair a worn generator or machine, equip the wrench and press E with the required materials."
   ]
  },
  "herramientas-del-puesto": {
   titulo: "The wrench is at the camp",
   resumen: "You can now take apart the broken generator at outpost P24-B without going back to the bunker to craft the wrench.",
   texto: [
    "Look for the stack of wooden boxes next to the generator. Hold E on the top one and pick up the wrench. If you already have it in your backpack, the generator will remind you to equip it.",
    "You can now walk over the two collapsed tents. Before, an invisible barrier stopped you when crossing the canvas near the generator's cable."
   ]
  },
  "llave-del-campamento": {
   titulo: "Six turns at outpost P24-B",
   resumen: "To take apart the broken generator at the camp you now need the wrench. You can craft it from the first level.",
   texto: [
    "Take two metal plates to the workbench. With the same wrench you use to connect equipment and adjust the turbine, you can salvage parts at the camp.",
    "Aim at the generator and hold the left mouse button. Every full turn counts. If you look away or switch tools, you keep the turns you've already finished.",
    "When you complete the sixth turn, pick up a circuit and three scrap with E. The axe is still the tool for dismantling furniture."
   ]
  },
  "maquinas-del-taller": {
   titulo: "The workshop comes to life",
   resumen: "The glow of the furnace, the sparks from the bench and the fault lights let you see what's going on in the workshop as you walk through the bunker.",
   texto: [
    "When you start the crusher, the rollers shake and sparks fly. The furnace lets off steam and tints the floor orange. Next to it, the press's piston comes down on the metal plate.",
    "At the electronics bench you can follow the soldering head between the drawers and the instruments. The core of the HELIOS fabricator spins and casts turquoise light while it works.",
    "If you see the red lights blinking, the machine needs a repair. You can check its wear from the control center. The equipment you already had installed keeps its place and its orders."
   ]
  },
  "industria-del-refugio": {
   titulo: "From ore to the first HELIOS cell",
   resumen: "Five machines turn scrap and underground ore into parts to maintain the bunker, automate it and store energy.",
   texto: [
    "The floor plan tells veins apart by color. From six meters down you can mine iron and copper. Deeper still there are quartz geodes and, from twenty meters, HELIOS tunnels with leaks you can seal by armoring the floor.",
    "At the workbench, the Electrician rank unlocks the crusher and the furnace. Engineer adds the press and the electronics bench. With HELIOS Specialist you can craft 500 Wh cells for your batteries.",
    "Install a sensor in the control center and choose when to save power. You can turn the lights on when you enter a room, or stop production during a storm to prioritize the filters. If the power goes out, the order stays in the machine.",
    "The Industry tab shows the wear on your equipment. With the hammer you can repair it using spare parts, salvaged metal or scrap. You can also change the finishes and the light tone of each room."
   ]
  },
  "progresion-tecnologica": {
   titulo: "Five ranks to transform your shelter",
   resumen: "You can now find blueprints in the valley, study components at the workbench and bring what you've learned to the bunker's computer.",
   texto: [
    "Open Research with Tab to see the next rank and mark a lead on the map. If you find a document before you can use it, it's stored without taking up space in your backpack.",
    "By closing the first shelter from the inside you go from Survivor to Builder. An electrical diagram and the analysis of a circuit let you become an Electrician. You keep the circuit for your next build.",
    "As an Engineer you can reserve drinking water before irrigation. If there are 23 liters in a tank and you reserve 20, the planters can only use three. The HELIOS Specialist rank improves purification and lets you prioritize air during storms.",
    "Older saves start at Electrician to keep their available recipes, and they keep the previous irrigation until the controller is installed."
   ]
  },
  "accesorios-de-blender": {
   titulo: "From the workbench to the reading lamp",
   resumen: "We modeled the accessories for the bunker's four rooms in Blender. At levels II and III you can already make out the stitching on the blankets and the copper joints of the irrigation.",
   texto: [
    "In the bedroom, a checkered blanket hangs over the sides of the bed. The last upgrade adds a radio and two reading lamps. In the workshop, each tool hangs from the panel above the wooden bench.",
    "The infirmary has curved rails and a monitor that goes dark when the power is cut. In the greenhouse you can see the pressure gauges and the tubes that hold the grow lights.",
    "The readings on the screens are decorative. The costs and benefits of each upgrade stay the same."
   ]
  },
  "ambiente-de-habitaciones": {
   titulo: "How the bunker changes inside",
   resumen: "When you upgrade a room, its furniture and lighting change with it. You can tell an infirmary bed from the one you sleep in at a glance.",
   texto: [
    "At level II the first details appear. The bedroom gains a blanket and a padded headboard, the infirmary gets rails, the workshop bench gets drawers and the planters receive irrigation pipes.",
    "At level III you'll find reading lights, a monitor next to the infirmary bed, a tool panel above the bench and grow bars in the garden. Each area has its own light tone.",
    "The accessories are decorative and use the existing electrical installation. If the power goes out, the indicators switch off and the furniture stays where it is."
   ]
  },
  "niveles-de-habitacion": {
   titulo: "More room to grow",
   resumen: "Each room has three levels. From HELIOS you can see what your workshop is missing or how much your garden would gain from another lamp.",
   texto: [
    "With 8 m², one working lamp and the right furniture you can move up to level II. Level III asks for 20 m², two lamps switched on and additional equipment. The console shows the materials you have and the ones you'll spend before you confirm.",
    "At level III, sleeping restores up to 40 extra health and bandages in the infirmary heal twice as much. The workshop saves up to three planks per batch. In the greenhouse, crops grow 60% faster with the same water per harvest.",
    "If the power is cut, the room works at the level it can still sustain. You get the benefits back when the supply is restored. You can also change what an area is used for and switch back without paying twice for its upgrades."
   ]
  },
  "habitaciones-del-bunker": {
   titulo: "A place for every task",
   resumen: "Mark rooms on the floor plan, name them and control their lights from the center of the bunker.",
   texto: [
    "If the bed and the workbench share a space, you can separate the bedroom from the workshop without building another wall. Mark the cells by hand or use «Todo el recinto» (Whole enclosure) to select everything up to the partitions. Choose a name and a use for each area.",
    "Sleeping in the bedroom restores up to 15 additional health. In the workshop you save one plank per batch when crafting at the workbench with recipes that ask for four or more planks. In the infirmary, bandages heal 50% more.",
    "The greenhouse speeds up growth by 25% with the same total water. If power is short, you can turn off the bedroom lights and leave the garden's on. Crops that need light still depend on it."
   ]
  },
  "centro-de-control": {
   titulo: "The bunker's control center",
   resumen: "If you only have one generator left running, what do you keep on? You can now choose which equipment gets power first.",
   texto: [
    "The new terminal is crafted at the workbench with four metal plates, two circuits, three cables and a battery. Place it inside the shelter with the hammer and press E. The monitor has its own service battery, so you can use it even during a blackout.",
    "From the panel you can check the air, the cartridges, the cracks and the drinking water, look at the floor plan of each level or look outside through the hatch camera. On each circuit you can turn equipment on and off and give high priority to what you need to protect.",
    "In the two-story bunker test we left a single 500 W generator for a demand of 1,760 W. The priority filter kept working and the equipment left on added up to 490 W. When the other generators came back, the rest got its power back."
   ]
  },
  "agua-del-subsuelo": {
   titulo: "Clean water without electricity",
   resumen: "After the first storm, a radio message comes in. The lake is contaminated and the water you need is under your feet.",
   texto: [
    "When the first window opens after the storm, the emergency network asks you to get drinking water. To find a spring you'll have to dig at least six meters. Before going down, leave room for the installation.",
    "Place the hand pump over the source and a tank within five meters. The sand, gravel and charcoal filter has to be less than two and a half meters from the tank. If you leave it on the other side of the room, the water will stay contaminated.",
    "The filter works without electricity. While it cleans the water, you can save the bunker's power for ventilation and the garden lights."
   ]
  },
  "refugio": {
   titulo: "A two-story bunker",
   resumen: "How much power does it take to live underground? We tested it in a 360 m² shelter.",
   texto: [
    "To test the shelter we started with what we wanted to keep running. On the upper floor we put the bed, the workbenches and the machine room. The stairs at the back lead down to the garden, where 24 planters share the space with the water installation.",
    "Two generators fell short in the first test. With four running we have 2,000 W. In the final test, with 16 lamps, six air filters and two fans, we measured 1,760 W of consumption. That leaves a 240 W margin before falling back on the batteries.",
    "We reopened the save to make sure the 30 cables and the 24 irrigation connections were still in place. The test ended by going down the stairs and stepping onto the garden floor again."
   ]
  },
  "vuelo-72": {
   titulo: "Flight 72, where the story begins",
   resumen: "The town, the failure in midflight and the crash in the forest that starts your game.",
   texto: [
    "For a few seconds, the whole town is visible from the air. Then an engine fails. The plane breaks apart and the tail falls among the pines of sector B6, right where you take control.",
    "We shot the prologue inside the valley with the same tail model you'll find when you explore the wreckage. The last shot takes the player's position and orientation. After the impact, the engines give way to the breathing of the forest and to heartbeats.",
    "The sequence lasts 22 seconds. You can skip it with Esc or Space and watch it again from the pause menu. The radio voice is synthetic."
   ]
  },
  "helios-7": {
   titulo: "The lights come back on at HELIOS‑7",
   resumen: "Three wind turbines, one breakdown and one reason to return to the north of the valley.",
   sonido: "The sound of the blades",
   texto: [
    "Two towers keep the red emergency lights going. When you reach the station, a side mission starts and the map marks the broken turbine in I3.",
    "You have to get three adjustments right with the wrench. Each turn has its own sound and your progress is saved. When you complete the last one, the blades slowly speed up, the station lights turn white and the outdoor console lets you recharge batteries to take back to the bunker.",
    "The reward is a solar panel and a 2,000 Wh battery. The latest change can be heard as you walk. Each tower now makes its own sound depending on how fast it spins and how far away it is."
   ]
  },
  "interiores": {
   titulo: "The town's houses come to life",
   resumen: "A room with a piano, furnished kitchens and small clues about who lived here.",
   texto: [
    "In the gathering house, the armchairs face the fireplace. There's a piano against the wall and a dining table near the entrance. We wanted you to understand, the moment you walk through the door, how each corner was used before the storms.",
    "As you explore the town you can search drawers and salvage materials from some furniture. Each house is also a decision about what's worth carrying back to the shelter."
   ]
  },
  "martillo": {
   titulo: "The hammer and reinforcements",
   resumen: "The hand keeps its grip through the swing, and each material sounds different.",
   texto: [
    "The prompt to reinforce appears when you're holding the hammer. To make the swing read well in first person, we adjusted the thumb and fingers around the handle and used the same ungloved hand that holds the stone.",
    "Beams let you expand the bunker. The deeper you go, the more metal matters. Hitting it sounds different from hitting wood."
   ]
  },
  "manada": {
   titulo: "The first howl",
   resumen: "One wolf spots you and the rest of the pack answers from the forest.",
   sonido: "The pack at night",
   texto: [
    "Before the wolves close in, one lifts its head and howls. The others answer from different places. At night, the sound gives you the first clue about where the pack is.",
    "We matched the movement of the head and the opening of the muzzle to the rhythm of the sound, both for the first wolf and for those that answer."
   ]
  },
  "cultivos": {
   titulo: "A harvest for every shelter",
   resumen: "Light, available water and the time until the storm change what's worth planting.",
   texto: [
    "Mushrooms grow without light on one liter of water in 90 seconds. Lettuce needs light, two liters and two minutes. To harvest three potatoes you need four liters, light and four minutes.",
    "Each food fills you up differently. The garden's side tasks also have separate rewards, so you can start with the crop that best suits your shelter."
   ]
  },
  "equipo": {
   titulo: "Preparing an expedition",
   resumen: "Gear, crafting and missions on the valley map.",
   texto: [
    "In the inventory you can put on or take off clothing and wear the headlamp helmet together with the mask. The F key lets you turn the light on without switching tools.",
    "The map shows the river, the road and the town. You can find your position and follow the active mission. In the crafting menu you can pin a recipe to check what's missing."
   ]
  },
  "campamento": {
   titulo: "A stop at outpost P24-B",
   resumen: "A forest clearing where you can light a fire and salvage parts from a broken generator.",
   texto: [
    "At the abandoned camp you can light the stove, cook and put it out to save wood. The moment the flame appears matches the flick of the lighter.",
    "The outpost's generator is broken. You can take it apart to salvage a circuit and scrap, two resources you'll need back at the bunker."
   ]
  }
 },

 ruta: {
  "vuelve-liam": [
    "Liam and his companion",
    "Pick facial features and mix and match the colors of your hat, pants and boots."
  ],
  "una-calle-mas-ligera": [
    "Disk space on Windows",
    "We’re comparing textures up close and measuring how much space the valley takes up after installation."
  ],
  "ecos-de-la-tormenta": [
    "Ecos de la tormenta (Storm Echoes)",
    "Discover eight chicks in your journal and learn to build an incubator for your bunker."
  ],
  "techo-sobre-la-escotilla": [
    "Building on the surface",
    "Put up a hut over the hatch, piece by piece. Storms wear it down, and you can repair it or reinforce it with metal."
  ],
  "alguien-llama-a-la-puerta": [
    "Visitors in the storm",
    "An animal knocks at the door. Look through the peephole and decide whether to let it in."
  ],
  "rueda-a-tiempo": [
    "Dodging in time",
    "Roll aside when the buffalo charges and strike back while it’s dazed."
  ],
  "valle-v2": [
    "Camera and controls",
    "Switch between classic and over-the-shoulder views. Adjust height, distance and brightness."
  ],
  "voz-valle": [
    "Sounds of the valley",
    "Listen for footsteps, the radio, animals and low health cues."
  ],
  "cepillo-p72": [
    "The dome brush",
    "Share brush upgrades and polish the panes after a storm whenever you like."
  ],
  "kova-lite-android": [
    "KOVA Lite on Android",
    "Single-player test by Firebase invitation. Check #kova-android on Discord."
  ],
  "kova-lite-iphone": [
    "KOVA Lite on iPhone",
    "A single-player landscape test through TestFlight."
  ],
  "botas-en-la-cuesta": [
    "Footing on slopes",
    "Boots follow the slope and your stride changes with your speed. We’re also testing crouch walking and underwater kicks."
  ],
  "voces-del-valle": [
    "Voices of the valley",
    "HELIOS warnings take priority. Voices have subtitles and a separate volume control."
  ],
  "doce-nidos": [
    "The chicken yard",
    "Wild hens now walk into the cage. You can take them in once they recover and leave an egg in the nest to hatch."
  ],
  "exploracion": ["Explore the valley", "Follow the mission on the map, mark routes and listen to the howls to tell packs apart. At outpost P24-B you can salvage parts from the generator with the wrench. If you die, open the map with M and look for «Tus cosas» (Your things) to recover what you lost."],
  "excavacion": ["Dig and reinforce", "Dig out rooms and connect floors with stairs. Use B to find and place pieces. The hammer reinforces walls and armors partitions."],
  "cultivos": ["Grow and cook", "Each crop has its own watering needs. The garden missions guide you to your first harvest."],
  "suministros": ["Air and power", "Turn on the air filter, check the cartridge and power the lamp to complete the objective. The hatch responds even with the cable in your hand. If power runs short, batteries can keep charging until the workshop is running again."],
  "red-eolica": ["Restore the wind network", "Repair the broken turbine with the wrench and bring back the station's supply to recharge batteries."],
  "agua-potable": ["Drinking water without electricity", "Drinking untreated river water costs 5 health and adds 18 toxicity. Dig six meters down or deeper and connect a hand pump, a tank and a filter. Make sure the water is drinkable before filling bottles."],
  "centro-de-control": ["Control center", "Check the floor plan, your reserves and the entrance camera. Review each circuit's consumption, prioritize essential equipment and locate cracks or filters."],
  "habitaciones": ["Bunker rooms", "Mark out zones and upgrade their fittings up to level III. Each room has its own accessories in wood, fabric and metal. Your equipment and the available power determine which benefits stay active."],
  "tecnologia": ["Research and technology", "Recover blueprints and study components to advance through five ranks. Research notices last ten seconds and tell you where to check your progress."],
  "industria": ["Shelter industry", "Depth-based mining, five machines with animated mechanisms and breakdown warnings, and automatic control of power, doors and lights."],
  "taller-y-almacen": ["Crafting and storage", "Pin the recipe you prefer and track its ingredients, even when there are several ways to make the same part. Prepare components, use materials from nearby boxes and store matching items without emptying your hotbar."],
  "reciclaje-domestico": ["Recycling in town", "Take apart six kinds of appliances with the wrench and recycle empty bottles. Use the plastic to make cables, electrical tape, sealant, irrigation pipes, jerrycans and watertight boxes."],
  "primer-refugio": ["The first shelter", "Follow the shelter steps with J. When you get a tool, press F1 to see how to use it in three illustrated steps. The counters turn green for the materials you've gathered. Find the twelve stones by the plane before bears and wolves arrive at dawn on the second day. If you respawn outside in the middle of a storm, you have two minutes of reserve air."],
  "conservas": ["Canned food in first person", "Tell the beans, pasta, soup and lentils apart by their labels. If you're hungry and low on health, pick soup or lentils. When you finish eating with the spoon, keep the can to recycle it at the workbench."],
  "los-adaptados": ["Bartering at Los Adaptados", "Look for the market by the northeast lake, outside the wall. Check the daily offer, trade harvests for gas and look up prices with J. Dismantle Bruno's generator with the wrench to get two cables and three pieces of scrap and unlock Ramiro's job."],
  "equipaje-vuelo-72": ["The luggage of Flight 72", "Search for 30 suitcases, backpacks and bags that change places in every new game. Once emptied, they don't refill. You may find a headlamp helmet and a used suit that Viktor repairs in exchange for two sealants."],
  "pesca-muelle": ["Fishing at the dock", "Use a berry as bait and reel in when the float goes down. Choose between grilling the trout, cooking a broth with potato or trading your catch for seeds for the garden."],
  "gas-del-bunker": ["Natural gas for the bunker", "Use gas to cook, heat water, recover energy by the heater or speed up the garden and the furnace. The Ally rank unlocks the gas generator. With the well in service and the Protector rank, you can install a gas line and pay for three deliveries with 12 lettuces and 18 potatoes."],
  "radio-p24": ["The last watch", "The note at the camp opens a route to the city. Recover the receiver, return to the table in your shelter and listen to the P24 channel. Take the walkie-talkie when you go out exploring."],
  "hogar-kova": ["The bunker from the inside", "Furniture, decorations, filters and tanks have icons and build previews that show the model you're about to place."],
  "regreso-a-p24": ["The P24 clearing", "We're testing the choppable trees, how visible the entrances are and how smooth it feels to turn the camera at the camp."],
  "semillas-de-venus": ["The dome farm", "Clean the glass, replace the panels and restore power from the P72 generator to water eight growing beds."],
  "burbujas-en-el-lago": ["Rod fishing as a pair", "We're checking that both players see the cast, the bubbles and the catch without duplicating rewards."],
  "pantano-del-junco": ["Junco Swamp", "In a copy of the valley we're testing the crossing between islets and a radio that lights the way back. We still need to measure performance and check how the wolfdog gets across."],
  "base-multinivel": ["Multi-story bases", "We measure how long batteries and filters last, and check that connections are kept when the game is loaded."],
  "red-local": ["Two on the same network", "The prototype shares the start of the game, the time of day and movement. In a local rejoin test, the guest returned next to the host with the materials gathered since the last autosave."],
  "misterio-helios": ["The HELIOS mystery", "The first chapter's route was completed in a Windows test, including saving and returning after the ending. We're reviewing orientation, combat and gear recovery for a first playthrough without a guide."],
  "internet": ["Online games", "The guest can type the host's address to join. We tested connecting and coming back after a dropout with a simulated second player. It still needs testing on two computers from different networks."],
  "mundo-compartido": ["A shared world", "Both players share tunnels, doors, cables, boxes, storms and the HELIOS‑7 network. In local tests the loot, the suit's wear, the market lights and the progress of «El último pozo» (The Last Well) matched. Each player keeps their own backpack, health and trades. Opening suitcases at the same time and reconnecting on two PCs still need testing."],
  "paneles-habitaciones": ["Panels for every room", "Try different finishes in the bunker. You can choose aged wood, galvanized steel or leave the wall bare. Each room keeps its own style."],
  "rafagas-temporal": ["Gusts during the storm", "On the surface we're testing changes to the number and movement of particles so you can tell when the wind picks up during the storm."],
  "regreso-al-valle": ["Getting back after a fall", "The map and a beam of light help you recover your things. We're testing getting out of the river, the stairs, the respawn points and returning to a clear area after saving and reloading."],
  "perro-lobo": ["The P24 wolfdog", "Heal him, give him drinking water and food. He can follow you or sit and wait. A paw print on the map lets you find him. The single-player test kept the bond and the waiting spot after loading the game."],
  "perro-rutas": ["Traveling with the wolfdog", "The dog matches his pace to the distance. We still need to thoroughly test how he catches up if he falls behind, his warning when predators are near, shorelines and entering the bunker."],
  "rutas": ["New routes", "We want to open more paths and give you reasons to explore the abandoned buildings."],
  "perro-vinculo": ["A companion with a name of his own", "We want you to be able to choose his name, watch him grow, pet him and set up a corner of the bunker with a bed, a food bowl, water and toys."],
  "perro-entrenamiento": ["Scent, stealth and trust", "We want to train his nose by following survivors' trails, practice stealth and explore commands to search, alert, protect and return to the shelter. We're also looking at how to give those commands with a radial menu."],
  "perro-tormentas": ["Looking after him during the storm", "We're considering a harness with saddlebags, a mask with filters and a first-aid kit. We want you to be able to decide when to go out together and how to rescue him if he gets hurt. The consequences by difficulty level are still open."]
 },

 medios: {
  "incubadora-bunker": "An egg in the bunker incubator · Internal test",
  "caseta-escotilla": "The hut over the hatch",
  "caseta-tormenta": "The wood after the lightning",
  "caseta-visita": "A night together",
  "caseta-llega": "A bear by the hut",
  "esquiva-bufalo": "A well-timed roll",
  "cabana-rio": "The fisherman’s cabin",
  "cabana-dentro": "An afternoon by the stove",
  "camara-clasica": "Classic view on the trail",
  "camara-hombro": "The same trail over the shoulder",
  "camara-carrera": "Running through the valley",
  "camara-perfil": "Side view of the explorer",
  "personajes": "The four characters in the December prototype",
  "j17-rueda": "The swamp house and its water wheel",
  "j17-hogar": "Inside the J-17 laboratory",
  "pension": "The porch of Ana's guesthouse",
  "puesto-24": "The ranger's cabin",
  "pasarela": "The Junco walkway with clean air",
  "casa-pinos": "The house in the pines at dusk",
  "manantial": "A cured spring by the lake",
  "p24-claro": "Luki by the campfire at P24",
  "domo-granja": "Venus's dome before the repairs",
  "peces-lago": "The fish of the shipwreck",
  "p24-cabana": "The P24-B cabin",
  "bosque-oeste": "A clearing among the western firs",
  "paseo": "A meeting at P24",
  "junco": "Junco Swamp · Prototype",
  "bahia": "The village shore",
  "hogar": "The warmth of the shelter",
  "avion": "The wreckage of Flight 72",
  "mercado": "A walk through the market",
  "agua": "The oasis waterfalls",
  "mirada": "A curious snout",
  "espera": "Waiting by the tent",
  "trote": "Trotting by the fire",
  "rastro": "On a trail in Junco Swamp",
  "tormenta": "When the storm arrives",
  "aerogeneradores": "The HELIOS wind turbines",
  "campamento": "Under the camp awning",
  "puerto": "The lagoon dock",
  "gas": "The natural gas station",
  "muralla": "The village from above",
  "cocina": "The dining area and kitchen",
  "invernadero": "The underground garden",
  "filtros": "The filter room",
  "industria": "A workshop underground",
  "dormitorio": "A place to rest",
  "energia": "The generator and the battery",
  "piano": "A piano by the fireplace",
  "deposito": "The water tank",
  "banco": "The workbench",
  "sendero": "A path among the pines",
  "calles": "On the streets of the town",
  "niebla": "The forest under the fog",
  "explorador": "With the backpack on",
  "pinar": "The crash clearing",
  "viento": "At the foot of the turbines",
  "martillo": "Ready to build",
  "llave": "A wrench among the wreckage",
  "conserva": "Provisions for the road",
  "pala": "The first shovel",
  "piedra": "Stone in hand",
  "orilla": "The roots of the Junco · Prototype",
  "balizas": "The way back to the bridge · Prototype"
 },
 crafteo: {
  "pararrayos_helios": ["HELIOS lightning rod", "Protects panels and generators within 12 m, or 18 m with the Engineer rank. Place it under open sky, no cables needed. Press E to see its range."],
  "gorro_lana": ["Wool hat", "Hand-knitted. Keeps your head warm."],
  "botas_nieve": ["Snow boots", "Wool-lined with a thick sole. They keep your feet warm."],
  "pantalon_nieve": ["Snow trousers", "Thick and lined. Together with the jacket, boots and hat, they prevent hypothermia."],
  "chaqueta_abrigo": ["Winter jacket", "Padded, with a high collar. The piece that best protects you from the cold of the summit and the frosts."],
  "filtro_esporas": ["Spore filter", "Cartridge made of Junco root and coal. Fit it in one of the swamp's three purifiers to clean the air around it."],
  "lanza_metal": ["Metal spear", "Sharp metal tip. Hits harder and lasts twice as long as the stone one. Can also be thrown."],
  "flecha": ["Arrow", "For the bow. Does far more damage if the animal hasn't seen you. You can almost always pick it up again."],
  "arco": ["Hunting bow", "Hold the mouse button to draw and release to shoot. The longer you draw, the farther and harder it hits. Needs arrows."],
  "cobalto_alto": ["High-altitude cobalt", "Mined with a pickaxe at the summit. With scrap it makes two plates."],
  "cuarzo_azul": ["Blue quartz", "A mineral from the summit. Use it at the workbench to make circuits."],
  "hongo": ["Edible mushrooms", "A portion of mushrooms grown in the bunker."],
  "sopa_setas": ["Pinewood soup", "Restores 37 hunger and 16 water."],
  "lirio_cueva": ["Mist lily", "Grows behind the curtain of water. With fiber it becomes a cure."],
  "cura_lirio": ["Lily compress", "Restores 42 health."],
  "sargo_mar": ["Coastal sea bream", "The fishermen of the cove cook it with potato."],
  "sargo_asado": ["Sea bream with potato", "Restores 52 hunger, 8 water and 5 health."],
  "pez_sol": ["Sunfish", "Bites near the oasis waterfalls and swims among the shipwrecks. Grill it on the campfire."],
  "sol_asado": ["Grilled sunfish", "Restores 36 hunger and 8 health."],
  "botas_aislantes": ["Insulated boots", "The rubber sole protects you from the lightning flower's shocks. Equip them before picking it."],
  "huevo_valle": ["Valley egg", "From the nest in the dome. With a potato you can make a tortilla on the campfire."],
  "tortilla_valle": ["Valley tortilla", "Egg and potato browned over the fire. Restores 36 hunger and 4 health."],
  "luki_filtro": ["Luki's respirator", "Equip it with E while looking at Luki. Reduces toxic damage during storms."],
  "luki_alforja": ["Luki's saddlebags", "Equip them with E while looking at Luki. They extend his gathering range and let him bring back scrap."],
  "luki_pelota": ["Luki's ball", "A woven ball that bounces and flies farther. Equip it and call Luki with E."],
  "luki_palo": ["Luki's play stick", "Equip it and press E while looking at Luki. Press E again to throw."],
  "luki_comedero": ["Luki's food bowl", "Serve a portion so he can eat again when he's hungry."],
  "luki_cama": ["Luki's bed", "Place it on the floor. Luki can sleep here to recover energy."],
  "tonico_junco": ["Root tonic", "Restores 60 energy and frees you from tangling plants."],
  "antidoto_junco": ["Junco antidote", "Lowers toxicity by 35 points. It builds up again if you stay exposed."],
  "balsamo_junco": ["Petal balm", "Restores 30 health."],
  "piel_junco": ["Crocodile hide", "Green scaly leather. Two hides and a rope make boots at the workbench."],
  "botas_junco": ["Junco boots", "Reduce the crocodile's bite from 19 to 11, and halve the time you stay tangled and the energy you lose to roots."],
  "guiso_junco": ["Junco stew", "Crocodile and potato. Restores 55 hunger, 18 water and 10 health."],
  "carne_junco": ["Crocodile meat", "Roast it on the campfire or the gas stove. Add a potato to make a stew in the pot."],
  "asado_junco": ["Roasted crocodile", "Meat cooked over the embers. Restores 38 hunger and 5 health."],
  "cama_sendero": ["Expedition cot", "Canvas cot with a wooden base and a pillow. Use it to sleep and set your respawn point."],
  "saco_viaje": ["Sleeping bag", "Take the roll off your backpack and place it with B. E to rest and X to roll it up."],
  "sombrero_viaje": ["Explorer's hat", "Explorer's hat without a lamp. You can wear it with the mask."],
  "hogar_estante": ["Valley bookcase", "Shelter furniture. Pick it up with E to move it."],
  "hogar_cacerola": ["Decorative saucepan", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_pan": ["Decorative bread", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_plato": ["Ceramic plate", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_tabla": ["Cutting board", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_lena": ["Firewood stack", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_macetero": ["Large planter pot", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_verde": ["Tall-leaf plant", "Shelter furniture. Pick it up with E to move it."],
  "hogar_planta": ["Broad-leaf plant", "Shelter furniture. Pick it up with E to move it."],
  "hogar_maceta": ["Table flowerpot", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_florero": ["Valley flowers", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_jarron": ["Clay vase", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_libro": ["Open book", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_libros": ["Book collection", "Decoration for tables, dressers or the floor. Pick it up with E to move it."],
  "hogar_techo": ["Hanging lamp", "Attach it to the ceiling. Connect it to the shelter's power. Uses 30 W."],
  "hogar_farol": ["Table lantern", "For the floor or a table. Connect it to the shelter's power. Uses 15 W."],
  "hogar_lectura": ["Reading lamp", "For the floor or a table. Connect it to the shelter's power. Uses 15 W."],
  "hogar_lampara": ["Table lamp", "For the floor or a table. Connect it to the shelter's power. Uses 15 W."],
  "hogar_tapiz": ["Woven rug", "Shelter furniture. Pick it up with E to move it."],
  "hogar_alfombra": ["Round rug", "Shelter furniture. Pick it up with E to move it."],
  "hogar_cuadro": ["Valley painting", "Hang it on the wall. Pick it up with E to move it."],
  "hogar_vajilla": ["Cupboard with shelf", "Hang it on the wall. Pick it up with E to move it."],
  "hogar_alacena": ["Wall cupboard", "Hang it on the wall. Pick it up with E to move it."],
  "hogar_lavadero": ["Rustic sink", "Shelter furniture. Pick it up with E to move it."],
  "hogar_encimera": ["Kitchen cabinet", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_cocina": ["Wood stove", "Uses firewood and a lighter. You can cook on it and put out the fire to save wood."],
  "hogar_chimenea": ["Brick fireplace", "Uses firewood and a lighter. You can cook on it and put out the fire to save wood."],
  "hogar_piano": ["Upright piano", "Shelter furniture. Pick it up with E to move it."],
  "hogar_reloj": ["Grandfather clock", "Shelter furniture. Pick it up with E to move it."],
  "hogar_armario": ["Tall wardrobe", "Shelter furniture. Pick it up with E to move it."],
  "hogar_comoda": ["Oak dresser", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_mesilla": ["Nightstand", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_banco": ["Stool", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_silla": ["Dining chair", "Shelter furniture. Pick it up with E to move it."],
  "hogar_comedor": ["Dining table", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_mesa": ["Coffee table", "You can place decorations on top. Pick it up with E to move it."],
  "hogar_sillon": ["Green armchair", "Shelter furniture. Pick it up with E to move it."],
  "hogar_sofa": ["Valley sofa", "Shelter furniture. Pick it up with E to move it."],
  "antidoto_agua": ["Water antidote", "Not for drinking. Pour it into one of the valley's springs: the water clears, the flowers return and the animals that drink there are cured."],
  "vacuna_valle": ["Valley vaccine", "Not for drinking. Pour it into a spring you've already cured: animals that live nearby or drink there no longer fall ill when a storm passes."],
  "petalo_junco": ["Devourer petal", "From the Junco flower. Mix two with fiber to make a balm."],
  "espora_junco": ["Violet spore", "From the poisonous mushroom. Filter two with coal to prepare the antidote."],
  "zarcillo_junco": ["Hunter tendril", "From the Junco root. Crush two with berries to make a tonic."],
  "botella_agua": ["Water bottle", "Clean, sealed water."],
  "antorcha": ["Torch", "Gives light while you hold it."],
  "antorcha_pared": ["Wall torch", "Lights up the wall. In the bunker it makes smoke; several together need ventilation."],
  "bateria": ["Battery", "Stores 2000 Wh for the night and for storms."],
  "bayas": ["Berries", "Take the edge off hunger and thirst."],
  "bidon_agua": ["Empty water jerrycan", "Carries 5 L. Press E to collect water from the lake, a spring or a tank."],
  "bidon_biodiesel": ["Biodiesel can", "Fuel made from berry seeds. Equip the can and press E on the generator. The bushes bear fruit again."],
  "bidon_vacio": ["Empty fuel can", "10 L metal can. Fill it with gasoline at a gas station pump (E)."],
  "bomba_electrica": ["Electric pump", "Goes on a water source and pumps on its own with power (100 W)."],
  "bomba_manual": ["Hand pump", "Goes on a water source. Each press of E sends 10 liters to the nearest tank."],
  "botella_vacia": ["Empty bottle", "Equip it and press E next to water to fill it."],
  "cables": ["Cables", "For everything electrical."],
  "caja": ["Wooden box", "Holds 12 stacks of items."],
  "caja_estanca": ["Watertight box", "Plastic storage with 12 slots. Works with nearby crafting and gives back 3 plastic when dismantled."],
  "caja_provisiones": ["Supply box", "Place it on the ground and open it with E. Holds up to 12 stacks of cooked meat and bottles of drinking water."],
  "caldo_rio": ["River broth", "Trout and potato in a pot. Restores 46 hunger, 15 water and 7 health."],
  "cama": ["Bed", "Sleep at night and respawn here if you die."],
  "carbon": ["Coal", "Comes from digging underground, from rocks with black veins (with a pickaxe) and from furniture. Can also be made from wood on the campfire. For campfires, torches and filters."],
  "casco_linterna": ["Headlamp hat", "Explorer's hat with a headlamp. Equip it and press F to turn it on or off. Can be worn with the mask."],
  "centro_control": ["Control center", "Install it in the bunker with N. Press E to control circuits, prioritize filters and watch the entrance. Includes a backup battery."],
  "chatarra": ["Scrap", "Old metal. For tools and devices."],
  "cinta_aislante": ["Electrical tape", "Repairs a generator or an industrial machine. Equip the wrench and press E. It's used before spare parts."],
  "circuito": ["Circuit", "Electronic parts and cables assembled at the workbench. The heart of every device."],
  "clima_gas": ["Garden climate unit", "Speeds up growth by 35% within 4 m. Needs watering and light. Uses 0.5 kWh per hour."],
  "cobre": ["Copper ingot", "For the lightning rod, the furnace burner and the electronics bench."],
  "cocina_gas": ["Gas stove", "Equip raw meat or trout and press E. Cooks instantly for 1 kWh."],
  "componentes": ["Electronic parts", "Boards and circuits from old appliances."],
  "cubeta": ["Bucket", "Fill it at the lake or a spring (E) and empty it into a tank."],
  "cuchillo": ["Knife", "Skinning knife. Walk up to the hunted animal and click to get the meat and the hide."],
  "cuerda": ["Rope", "Braided fiber. Ties tools and furniture together."],
  "deposito": ["Water tank", "Barrel for storing water (100 liters)."],
  "electronica": ["Electronics bench", "Produces cables, circuits and control sensors."],
  "escotilla": ["Hatch", "Cover to close the bunker entrance. When closed, it keeps the storm out."],
  "estufa_gas": ["Gas heater", "Recover energy 50% faster within 4 m. Uses 0.5 kWh per hour."],
  "fabricador": ["HELIOS fabricator", "Combines deep ore and sensors to make power cells."],
  "fibra": ["Plant fiber", "Leaves and stems from bushes. Braided to make rope."],
  "filtro_agua": ["Water filter", "Sand, gravel and charcoal. Next to a tank, it cleans its water on its own."],
  "filtro_aire": ["Air filter", "Inside the bunker, with power (150 W), it cleans the shelter's air."],
  "fogata": ["Campfire", "Light and warmth. Placed on the ground."],
  "generador": ["Fuel generator", "Gives 500 W. Equip a can of gasoline or biodiesel and press E to refuel. Press E again with the empty can to start it."],
  "generador_gas": ["Gas generator", "500 W and 72 kWh of reserve. Gas cylinders only. Requires the Ally rank."],
  "hacha_metal": ["Metal axe", "Twice as fast as the stone one."],
  "hacha_piedra": ["Stone axe", "Chops down trees much faster."],
  "horno_industrial": ["Induction furnace", "Smelts iron, copper or recycled metal. Uses coal."],
  "inyector_gas": ["Furnace burner", "Speeds up industrial furnaces by 50% within 4 m. Uses 0.5 kWh per hour."],
  "jardinera": ["Planter", "Place it on a reinforced floor and water it with drinking water. Lettuce and potatoes need light. Mushrooms grow in the dark."],
  "lampara": ["Electric lamp", "Fixed light for the bunker walls (40 W)."],
  "lanza": ["Spear", "Long pole with a stone tip. The best weapon for hunting and for fending off wolves."],
  "lata_vacia": ["Empty can", "Recycled into scrap at the workbench."],
  "lingote": ["Iron ingot", "For the hydraulic press and the Los Adaptados gas line."],
  "llave": ["Wrench", "Hold the left mouse button to dismantle the broken generator at the camp. It also repairs the wind turbine and connects devices with one click on each (up to 12 m). R removes their cables."],
  "madera": ["Wood", "For crafting and making fire."],
  "martillo": ["Building hammer", "Use R to reinforce walls and armor partitions. To place furniture press N."],
  "mascara": ["Gas mask", "Equip the mask in the inventory to reduce damage from toxic air."],
  "mesa_trabajo": ["Workbench", "Place it and stand close (4 m) to craft planks, furniture, metal tools and devices. E: open crafting."],
  "mesita_refugio": ["Small table with chair", "A corner to rest in the shelter."],
  "mineral_helios": ["HELIOS ore", "From 20 m down. For the HELIOS fabricator."],
  "mineral_hierro": ["Iron ore", "Rock with iron veins. Found by digging deep and in caves. On the campfire, 3 with 1 coal make a metal plate."],
  "mochila_excursion": ["Hiking backpack", "Large framed backpack. Hold it in your hand and click to put it on: 40 slots and carries 60 kg."],
  "mochila_tela": ["Cloth backpack", "Backpack sewn with fiber and rope. Hold it in your hand and click to put it on: 30 slots and carries 45 kg."],
  "olla": ["Metal pot", "Equip it and press E on your campfire. Used to boil water."],
  "pala_metal": ["Metal shovel", "Digs in half the strokes."],
  "pala_piedra": ["Stone shovel", "For digging the bunker."],
  "panel_solar": ["Solar panel", "Gives up to 300 W by day, outdoors. Almost nothing during a storm."],
  "papa": ["Potato", "A tuber from the valley. You can eat it or plant it whole in a planter."],
  "parrilla": ["Scrap grill", "Install it with E on a campfire. Aim at each half to grill or pick up its piece."],
  "pescado": ["River trout", "From the fisherman's dock. Cook it on the campfire."],
  "pico_metal": ["Metal pickaxe", "Twice as fast as the stone one (it digs too)."],
  "pico_piedra": ["Stone pickaxe", "For getting stone out of rocks."],
  "piedra": ["Stone", "For tools and building."],
  "piel": ["Hide", "An animal's skin. For the gas mask and other things."],
  "placa_metal": ["Metal plate", "Scrap flattened and cut at the workbench."],
  "plastico": ["Salvaged plastic", "Insulates cables at the workbench with 1 plastic and 1 scrap. Take apart TVs or recycle empty bottles to get it."],
  "polea": ["Pulley with harness", "A metal pulley with a rope harness. With it in your backpack you can ride the mountain zip line to the Sentinel Outpost."],
  "prensa": ["Hydraulic press", "Turns ingots into plates or spare parts."],
  "reciclado": ["Salvaged metal", "For smelting or repairing equipment."],
  "repuesto": ["Industrial spare part", "Repairs equipment with the wrench. Replaces salvaged metal."],
  "sellador": ["Crack sealant", "Equip it and press E on a crack to stop the leak for 2 minutes. Repair it with two planks before it runs out."],
  "sensor": ["Control sensor", "Install it from Industry to enable automation."],
  "tablas": ["Planks", "Wood cut at the workbench. For furniture and building."],
  "termo_gas": ["Water heater", "Press E to turn dirty water into hot drinking water. Costs 1 kWh."],
  "toma_gas": ["Los Adaptados gas line", "Receives gas every 24 h and charges equipment within 6 m. Requires the Protector rank and restoring the well."],
  "trituradora": ["Crusher", "Recycles scrap for the furnace and the workshop."],
  "trucha_asada": ["Grilled trout", "Fish cooked over the fire. Restores 32 hunger and 3 health."],
  "tubo_riego": ["Irrigation pipe", "With the pipe in your hand, press E on the planter to extend the range from 5 to 10 m. Automation requires the Engineer rank."],
  "ventilacion": ["Ventilation", "Goes on a bunker wall and uses 60 W. Removes smoke from the generator or campfire and brings in outside air even with the hatch closed. During a storm it closes its grille on its own."],
  "cepillo_domo": ["Dome brush", "Fibers and wood for cleaning the glass and clearing weeds from the greenhouse."],
  "panel_domo": ["Dome panel", "Clear panel made of salvaged plastic. Craft three to close the gaps in the dome."],
  "puerta_domo": ["Dome double door", "Two wooden door leaves with windows and a storm latch. Install them at the dome entrance."],
  "valvula_domo": ["Dome valve", "Tank, pipe and fittings to restore the farm's irrigation."],
  "cana_pesca": ["Fishing rod", "Cast into the water, follow the bubbles and reel in when the cork goes under. No bait needed."]
 }
};
