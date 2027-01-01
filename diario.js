const revision = "6bf3e608-d3d3-4fee-92d2-ac1f924a94ac";

const version = "0.2.19";

const entradas = [
  {
    "id": "ecos-de-la-tormenta",
    "fecha": "2027-01-01",
    "tipo": "Diario de desarrollo",
    "foto": "incubadora-bunker",
    "titulo": "Ocho pollitos por descubrir",
    "resumen": "¿Qué pollito saldrá esta vez? En las pruebas internas de Ecos de la tormenta, lo que pasa fuera del cascarón influye en lo que nace dentro.",
    "texto": [
      "En J‑17, prueba a cambiar la temperatura de la incubadora. Luego acércate con una muestra del valle en la mano y espera unos segundos. ¿Y si vuelves con las manos vacías en plena tormenta?",
      "El plumaje te da una pista. Para descubrir el don de cada pollito hay que dar con las condiciones de incubación adecuadas. Uno de ellos puede ayudar a que los cultivos cercanos crezcan más rápido.",
      "Abre el diario con J y busca el álbum Ecos de la tormenta. Al principio verás ocho siluetas, su rareza y una pista para cada una. Cada descubrimiento revela una historia. Si completas las ocho fichas, hay un premio exclusivo.",
      "También estamos probando un plano para fabricar la incubadora en la mesa de trabajo y llevarla a casa. La foto es de una prueba en el búnker. Solo puedes incubar un huevo a la vez en todo el valle.",
      "Todo esto sigue en pruebas internas. ¿Dónde pondrías tu incubadora?"
    ]
  },
  {
    "id": "techo-sobre-la-escotilla",
    "fecha": "2026-12-31",
    "tipo": "Diario de desarrollo",
    "foto": "caseta-escotilla",
    "fotos": [
      "caseta-tormenta"
    ],
    "titulo": "Un techo sobre la escotilla",
    "resumen": "Hasta ahora construíamos bajo tierra. En la beta oficial también podrás levantar una caseta arriba, pieza a pieza.",
    "texto": [
      "Acércate a la escotilla con el martillo y elige una pieza. Hay piso, paredes, ventanas, puerta y techo. Antes de gastar las tablas ves dónde va a quedar cada una.",
      "Las tormentas gastan la madera y los rayos la golpean. Si una pieza no aguanta más, se rompe y deja el hueco. Cuando pase el temporal puedes repararla con tablas o reforzarla con placas de metal, que resisten mucho mejor.",
      "La caseta no te protege de la tormenta. Cerrada, mantiene limpio el aire del búnker aunque dejes abierta la escotilla. También puedes instalar una ducha para quitarte la toxicidad antes de bajar.",
      "Por ahora se construye alrededor de la escotilla y lo estamos probando en la versión interna. Llegará con la beta oficial, que todavía no tiene fecha. ¿Qué es lo primero que construirías arriba?"
    ]
  },
  {
    "id": "alguien-llama-a-la-puerta",
    "fecha": "2026-12-31",
    "tipo": "Diario de desarrollo",
    "foto": "caseta-visita",
    "fotos": [
      "caseta-llega"
    ],
    "titulo": "Alguien llama a la puerta",
    "resumen": "En plena tormenta, desde el búnker, oyes unos golpes arriba. ¿Quién puede ser?",
    "texto": [
      "Sube a la caseta y mira por la mirilla. Puede ser una gallina o un oso que está temblando. Tú decides si abres.",
      "Si les dejas entrar, se tumban a dormir hasta que pase la tormenta. En una prueba la gallina se subió al lomo del oso y pasaron la noche juntos.",
      "Por la mañana se marchan. Quizá al día siguiente encuentres pescado junto a la puerta.",
      "Las visitas están en pruebas internas, por ahora en las partidas de una persona. Llegarán con la beta oficial. ¿Tú abrirías?"
    ]
  },
  {
    "id": "rueda-a-tiempo",
    "fecha": "2026-12-31",
    "tipo": "Diario de desarrollo",
    "foto": "esquiva-bufalo",
    "titulo": "Rueda antes de que llegue",
    "resumen": "El búfalo ya no te atraviesa. Si no te apartas, te tumba. Si te apartas a tiempo, el que se queda mareado es él.",
    "texto": [
      "Pulsa dos veces hacia un lado para rodar. En la ROG Ally, inclina la palanca y pulsa A.",
      "Si esquivas la embestida, el búfalo se queda aturdido un momento y puedes contraatacar. Un número te dice cuánto daño haces y cuánto recibes.",
      "También cambian las caídas. No caes igual si te golpean de frente que por la espalda, y ahora cada golpe se oye.",
      "Estos cambios están en pruebas internas y llegarán con la beta oficial. ¿Con qué animal te gustaría probarlos primero?"
    ]
  },
  {
    "id": "faroles-en-el-rio",
    "fecha": "2026-12-31",
    "tipo": "Diario de desarrollo",
    "foto": "cabana-rio",
    "fotos": [
      "cabana-dentro"
    ],
    "titulo": "Faroles en el río",
    "resumen": "Un muelle con su bote, un porche con faroles y una estufa encendida. Así queda la cabaña del pescador.",
    "texto": [
      "Hemos renovado la cabaña del río por dentro y por fuera. Tiene un muelle con cañas, un porche con plantas y, dentro, una estufa junto a la mesa de trabajo.",
      "También cambia la forma de salir del agua. Ahora el personaje sube la orilla caminando. Antes parecía que flotaba.",
      "La nueva cabaña está en pruebas internas. ¿Dónde te sentarías a ver pasar la tarde, en el porche o en el muelle?"
    ]
  },
  {
    "id": "una-calle-mas-ligera",
    "fecha": "2026-12-31",
    "tipo": "Diario de desarrollo",
    "foto": "calle-del-valle",
    "titulo": "Una vuelta por el pueblo, 265 MiB menos",
    "resumen": "Para ver dónde podíamos ahorrar espacio en Windows, nos acercamos a la camioneta azul y a las rocas del camino.",
    "texto": [
      "Probamos a bajar la resolución de la pintura de los vehículos. De cerca se perdían detalles. Nos pasó algo parecido con el musgo de las rocas, así que en ambos casos conservamos la resolución original.",
      "En otros sitios pudimos reducir 97 texturas que controlan el relieve y el acabado de las superficies. Dejamos intactos los colores de las casas, los vehículos y el terreno.",
      "Al comparar dos instalaciones de prueba en Windows, la nueva ocupó 265 MiB menos en disco. La captura es de esa prueba. El tamaño de la próxima descarga aún está por medir."
    ]
  },
  {
    "id": "kova-lite-android",
    "fecha": "2026-12-30",
    "tipo": "Diario de desarrollo",
    "foto": "luki-campamento",
    "titulo": "KOVA Lite en Android",
    "resumen": "Anunciamos una prueba para una persona en Android. La convocatoria de 100 plazas está en el canal #kova-android de Discord.",
    "texto": [
      "Consulta el mensaje fijado en #kova-android para ver el formulario. Usa la misma cuenta de Google que tienes en el teléfono. Si recibes una invitación por correo de Firebase, ábrela en ese dispositivo y acéptala con esa cuenta.",
      "La prueba anunciada requiere Android 8 o posterior. El APK pesa 1,95 GB y se juega en horizontal. Si algo falla, cuéntanos qué ocurrió, el modelo del teléfono y la versión de Android. La imagen de esta entrada es de PC."
    ]
  },
  {
    "id": "vuelve-liam",
    "fecha": "2026-12-30",
    "tipo": "Diario de desarrollo",
    "foto": "portada-liam",
    "titulo": "Vuelve Liam, con o sin pecas",
    "resumen": "Recuperamos al pequeño explorador del tráiler y a su compañera. Ahora puedes elegir hasta el color de las botas.",
    "texto": [
      "En el creador de personajes que estamos probando, la primera opción de cada rasgo conserva la cara de siempre. Prueba a cambiar las cejas, la nariz o la sonrisa. Puedes añadir unas pocas pecas, un montón o una tirita.",
      "El sombrero, el pantalón y las botas tienen colores independientes. Si te pones el sombrero, el pelo se acomoda debajo del ala.",
      "La imagen es del tráiler original. Estos cambios siguen en pruebas internas. ¿Qué detalle haría que reconocieras a tu personaje de lejos?"
    ]
  },
  {
    "id": "del-prado-al-gallinero",
    "fecha": "2026-12-30",
    "tipo": "Diario de desarrollo",
    "foto": "manantial",
    "titulo": "¿Desayuno o pollito?",
    "resumen": "En la prueba interna, cada amanecer trae una decisión. Puedes llevarte los huevos o dejar uno en el nido.",
    "texto": [
      "Si corres detrás de una gallina mutada, lo más probable es que la pierdas. Se asusta con el ruido y corre más que tú. Puedes agacharte para observarla o dejar semillas de lechuga en la jaula y alejarte.",
      "También puedes esperar junto a un manantial que hayas restaurado. Si la gallina bebe, se cura y deja de huir. Puedes llevarla al gallinero si queda sitio.",
      "Las adultas que acoges ponen huevos al amanecer. Puedes comerlos o dejar que empollen uno durante seis horas del valle. Cuando el pollito crezca, también pondrá huevos.",
      "Estamos probando esta crianza en la versión interna 0.3.4. La incubadora de J‑17 sigue reservada para los huevos mutados de los nidos escondidos."
    ]
  },
  {
    "id": "botas-en-la-cuesta",
    "fecha": "2026-12-30",
    "tipo": "Diario de desarrollo",
    "foto": "camara-carrera",
    "titulo": "Fíjate en las botas",
    "resumen": "Al subir una cuesta, un pie puede quedar más alto que el otro. También cambia la zancada cuando pasas del trote a la carrera.",
    "texto": [
      "En las pruebas de movimiento, cada bota se inclina según el suelo que tiene debajo. La punta y el talón se apoyan a distinta altura. En el búnker mantenemos el apoyo anterior.",
      "Al acelerar, el personaje pasa de caminar a trotar y correr sin reiniciar el paso. También estamos probando cómo avanza agachado y cómo mueve las piernas al bucear. En la superficie conserva la misma brazada.",
      "Estos cambios llegaron después de la versión interna 0.3.4. La imagen es de una prueba anterior de cámara. ¿Dónde notas más el movimiento al jugar, en una pendiente o al cambiar de ritmo?"
    ]
  },
  {
    "id": "voces-del-valle",
    "fecha": "2026-12-29",
    "tipo": "Diario de desarrollo",
    "foto": "tormenta",
    "titulo": "HELIOS interrumpe la conversación",
    "resumen": "¿Cómo suena el valle cuando se acerca una tormenta? Escucha a HELIOS, Venus y Viktor en 18 segundos.",
    "texto": [
      "En una prueba interna, Venus nos saludó justo antes de una alerta. HELIOS tomó la palabra y el aviso se oyó entero, incluso cuando intentamos hablar con Viktor.",
      "Estamos probando 26 frases en español y cuatro efectos. Hay mensajes del vuelo 72, grabaciones del laboratorio y saludos en el mercado. En Esc → Opciones → Volumen de voces puedes bajar las voces a cero y seguir leyendo los subtítulos.",
      "HELIOS avisa «Se aproxima una tormenta fuerte. Vuelve al refugio y cierra la escotilla». Venus cuenta por qué cultiva en cubetas y Viktor se ofrece a revisar las costuras de tu traje."
    ],
    "sonido": "Prueba interna · HELIOS, Venus y Viktor",
    "audio": "voces-del-valle"
  },
  {
    "id": "campana-del-corral",
    "fecha": "2026-12-29",
    "tipo": "Diario de desarrollo",
    "foto": "domo-granja",
    "titulo": "Una campanada en el corral",
    "resumen": "Semillas de lechuga, una puerta y un farol. Así estamos probando la jaula para las gallinas.",
    "texto": [
      "En la versión interna ya podemos fabricar la jaula, colocarla en la hierba y cebarla con semillas de lechuga. Al probar el cierre, la puerta cae, la campana suena una vez y el farol cambia a verde.",
      "Si vuelves a cargar la partida con la puerta cerrada, el farol sigue verde y la campana se queda en silencio. Así sabes cuándo se acaba de cerrar.",
      "Actualización del 30 de diciembre. En las pruebas internas, las gallinas silvestres ya entran por su cuenta si te alejas del cebo. Puedes soltarlas o curarlas y llevarlas al gallinero. La jaula sigue fuera del playtest."
    ]
  },
  {
    "id": "camara-al-hombro",
    "fecha": "2026-12-29",
    "tipo": "Jugabilidad",
    "foto": "camara-hombro",
    "titulo": "El valle desde el hombro",
    "resumen": "Mira el mismo sendero con las dos cámaras del playtest en desarrollo 0.2.19 y descubre qué vista eligió la comunidad.",
    "texto": [
      "Al correr, tu personaje queda a un lado y ves el camino por delante. Al entrar en una cabaña, la cámara se acerca al hombro para que sigas viendo al personaje. Tú decides cuándo pasar a primera persona con V.",
      "En Esc → Opciones → Tercera persona puedes elegir Al hombro o Clásica y ajustar la distancia y la altura. Mantén Alt para mirar alrededor mientras caminas.",
      "La encuesta de Discord cerró el 1 de enero. De cinco votos para la vista inicial, cuatro fueron para Al hombro, uno para Clásica y ninguno para una distancia intermedia. Puedes seguir eligiendo la que te resulte más cómoda."
    ],
    "comparar": true
  },
  {
    "id": "luki-al-atardecer",
    "fecha": "2026-12-29",
    "tipo": "Jugabilidad",
    "foto": "trote",
    "titulo": "Luki llega corriendo",
    "resumen": "El sol se pone a las diez de la noche. Si sigues fuera, presta oído a los búhos.",
    "texto": [
      "En el playtest 0.2.19 suavizamos la luz del mediodía y el reflejo de la nieve. Puedes ajustar el brillo en Opciones. Al caer la noche hay más animales y se oyen búhos.",
      "Ahora eliges la cara y el cuerpo por separado. Al buscar objetos ves las dos manos en acción y cuando Luki viene a tu encuentro lo hace a la carrera.",
      "También cerramos una pequeña rendija de luz en la entrada del refugio y retiramos la hierba que flotaba sobre el borde."
    ]
  },
  {
    "id": "kova-lite-iphone",
    "fecha": "2026-12-28",
    "tipo": "Diario de desarrollo",
    "foto": "bahia",
    "titulo": "KOVA Lite en iPhone",
    "resumen": "Anunciamos una prueba para una persona en TestFlight. Se juega con el teléfono en horizontal.",
    "texto": [
      "El 28 de diciembre compartimos el enlace de KOVA Lite en #anuncios de Discord. Para consultar la invitación, instala TestFlight de Apple y abre el enlace desde tu iPhone. La prueba de Windows tiene su propia descarga.",
      "Si el juego se cierra o el teléfono se calienta, envíanos una captura desde TestFlight con el modelo de iPhone y lo que estabas haciendo. La imagen de esta entrada muestra el valle en PC."
    ]
  },
  {
    "id": "tres-cepillos",
    "fecha": "2026-12-28",
    "tipo": "Jugabilidad",
    "foto": "domo-granja",
    "titulo": "Tres cepillos para el domo",
    "resumen": "En pruebas para el juego completo. El cepillo que fabricas cambia con cada paso de la restauración.",
    "texto": [
      "Empiezas con madera y cuerda. Al limpiar el segundo cristal, el cepillo rústico pasa a su versión restaurada. Cuando recuperas la corriente con el P‑72, desbloqueas el modelo HELIOS.",
      "En la prueba cooperativa la mejora es compartida. Si alguien termina ese segundo cristal, los dos pueden usar la nueva herramienta.",
      "Después de una tormenta puedes volver para pulir los cristales con HELIOS. Si prefieres salir a explorar, tus cultivos siguen creciendo."
    ],
    "cepillos": true
  },
  {
    "id": "sonidos-del-valle",
    "fecha": "2026-12-28",
    "tipo": "Jugabilidad",
    "foto": "p24-claro",
    "titulo": "El valle se oye distinto",
    "resumen": "En el playtest 0.2.18, escucha lo que pasa a tu alrededor desde los primeros pasos.",
    "texto": [
      "La partida empieza a ras de la hierba, frente a la puerta de HELIOS‑7. Una vez dentro del valle puedes reconocer los pasos, el movimiento de una puerta y la radio. Los animales también tienen voz.",
      "Al nadar o caer, el sonido acompaña el movimiento. Un golpe, la salud baja y una misión cumplida tienen señales distintas para que puedas mantener la vista en el camino."
    ]
  },
  {
    "id": "mando-en-el-valle",
    "fecha": "2026-12-28",
    "tipo": "Jugabilidad",
    "foto": "camara-perfil",
    "titulo": "Un toque, una acción",
    "resumen": "Mejoras para jugar con mando en Windows y probar los controles de la ROG Ally.",
    "texto": [
      "En la 0.2.17 corregimos el botón A para que al confirmar una opción no se activara también la siguiente. La cruceta ya avanza de una en una y el juego puede leer el mando desde Windows si no lo reconoce a la primera.",
      "En la 0.2.19 puedes caminar con las flechas. Si usas una ROG Ally, abre la pausa para comprobar si llegan las pulsaciones o si los controles están actuando como ratón."
    ]
  },
  {
    "id": "doce-nidos",
    "fecha": "2026-12-27",
    "tipo": "Jugabilidad",
    "foto": "j17-rueda",
    "titulo": "Un patio para doce gallinas",
    "resumen": "El playtest esconde ocho nidos y un huevo. En la versión completa estamos probando una búsqueda más larga.",
    "texto": [
      "En el primer capítulo hay un huevo que puedes llevar a la incubadora de J‑17. Si ya conociste a Rayito, has visto el comienzo de esta historia.",
      "En la versión interna hay doce nidos, un patio para las gallinas y un diario donde seguir la búsqueda. Completar la colección tiene premio.",
      "También estamos probando el inicio del capítulo con dos jugadores. El playtest público sigue siendo para una persona."
    ]
  },
  {
    "id": "valle-mas-ligero",
    "fecha": "2026-12-26",
    "tipo": "Jugabilidad",
    "foto": "hogar",
    "titulo": "Un valle más ligero",
    "resumen": "Una opción gráfica para equipos modestos y una descarga más pequeña en la 0.2.16.",
    "texto": [
      "Con la 0.2.15 añadimos la calidad Mínima y simplificamos lo que se dibuja a distancia. Si te cuesta mantener el ritmo al cruzar el bosque, prueba ese ajuste.",
      "En la 0.2.16 el archivo de descarga bajó de 2,26 a 1,59 GB. Son las medidas de esa versión. Consulta #anuncios en Discord para localizar la descarga vigente.",
      "También puedes soltar objetos desde la mochila y girar las paredes interiores con la rueda del ratón antes de colocarlas.",
      "Bajo tierra, el refugio se oscurece a medida que bajas. Lleva una lámpara antes de abrir otra galería."
    ]
  },
  {
    "id": "playtest-26-diciembre",
    "fecha": "2026-12-26",
    "tipo": "Jugabilidad",
    "foto": "luki-campamento",
    "titulo": "Abrimos el primer capítulo",
    "resumen": "El 26 de diciembre abrimos el valle a los primeros jugadores.",
    "texto": [
      "La descarga para PC con Windows de 64 bits está en #anuncios de nuestro Discord. El primer capítulo se juega en solitario y en español.",
      "¿En qué momento te perdiste? ¿Qué hiciste al oír la primera alerta? Cuéntanos tu experiencia en #ideas-y-sugerencias."
    ]
  },
  {
    "id": "crea-tu-personaje",
    "fecha": "2026-12-23",
    "tipo": "Jugabilidad",
    "foto": "crea-personaje",
    "titulo": "¿Quién llega al valle?",
    "resumen": "Así probamos las primeras opciones para personalizar a quien sobrevive al accidente.",
    "texto": [
      "Al empezar una partida puedes crear tu personaje: hay seis peinados, colores para el pelo, la piel, los ojos y la camisa, y un sombrero que puedes llevar puesto o guardar.",
      "El color de piel que elijas se ve también en tus manos cuando juegas en primera persona. Si cambias de idea, puedes modificar tu aspecto desde la pausa sin perder el progreso.",
      "Estas imágenes son del prototipo de diciembre. Desde la 0.2.19 la cara y el cuerpo se eligen por separado."
    ],
    "fotos": [
      "personajes"
    ]
  },
  {
    "id": "regreso-a-p24",
    "fecha": "2026-12-20",
    "tipo": "El valle",
    "foto": "p24-claro",
    "titulo": "De vuelta a P24 con Luki",
    "resumen": "Entre los abetos se distingue una ventana redonda. Un poco más adelante, junto a la fogata, asoma un pañuelo rojo.",
    "texto": [
      "Quisimos que al salir del bosque pudieras orientarte de un vistazo. A un lado del claro está la cabaña de tejado rojo. Al otro, la estación de sondeo de HELIOS con su antena. En el centro dejamos sitio para sentarse junto al fuego.",
      "En el bosque del oeste mezclamos pinos y abetos de distintas alturas. Los helechos crecen en grupos y, por los huecos entre las copas, la luz alcanza el suelo. Si talas uno de los árboles renovados, verás caer su copa y podrás recoger la madera.",
      "En las últimas pruebas notamos tirones al girar la cámara hacia el valle. Estamos ajustando cuánto detalle se dibuja a lo lejos cuando hay niebla. Estas capturas muestran la versión en desarrollo."
    ],
    "fotos": [
      "bosque-oeste",
      "p24-cabana"
    ]
  },
  {
    "id": "semillas-de-venus",
    "fecha": "2026-12-20",
    "tipo": "Cultivo",
    "foto": "domo-granja",
    "titulo": "Las semillas de Venus",
    "resumen": "En el tablón del invernadero hay una nota. Venus logró salvar algunas semillas antes de que cediera el techo.",
    "texto": [
      "Si llegas con las manos vacías, busca una pieza de madera y cuatro fibras. Con eso puedes hacer un cepillo para retirar la ceniza. Hay cuatro zonas que limpiar. Busca el brillo en los cristales y mantén pulsada la E en cada una.",
      "Después toca cerrar los huecos del techo. En la mesa de trabajo puedes fabricar los tres paneles y una puerta de dos hojas para cuando se acerque la tormenta.",
      "A la derecha de la entrada hay otra pista. Al generador P72 le falta un fusible. Tendrás que buscarlo, recuperar la corriente y poner a prueba el riego. Guarda una botella de agua potable para limpiar las tuberías.",
      "Al terminar tendrás ocho camas de cultivo y las semillas de Venus. Estamos probando esta misión en la versión interna de KOVA."
    ]
  },
  {
    "id": "burbujas-en-el-lago",
    "fecha": "2026-12-20",
    "tipo": "Exploración",
    "foto": "peces-lago",
    "titulo": "Burbujas junto al naufragio",
    "resumen": "Bajo el agua, los peces se escabullen entre las tablas del barco. Desde la orilla, un rastro de burbujas delata su llegada.",
    "texto": [
      "En el lago de los Adaptados hay dos barcos hundidos. Si te sumerges junto a ellos, verás cómo los peces se apartan al acercarte. Vigila las burbujas de aire sobre tu barra de objetos para saber cuándo volver a la superficie.",
      "Para pescar desde la orilla, fabrica la caña con tres piezas de madera, una cuerda y una pieza de chatarra. Puedes armarla a mano y usarla sin cebo.",
      "Lanza con el clic derecho. Cuando las burbujas se acerquen a la boya, espera un instante más. En cuanto se hunda el corcho, vuelve a pulsar para recoger el sedal.",
      "Seguimos probando la pesca con dos jugadores para que ambos vean la misma captura y solo quien la saque del agua reciba el premio."
    ]
  },
  {
    "id": "pantano-del-junco",
    "fecha": "2026-12-17",
    "tipo": "Diario de desarrollo",
    "foto": "junco",
    "titulo": "KOVA y el Pantano del Junco",
    "resumen": "El valle ya tiene nombre. Y al sur del puente estamos probando una selva donde la luz te indica cómo volver.",
    "texto": [
      "KOVA es el nombre definitivo de nuestra aventura. En las letras hay madera, piedra y musgo. La luz turquesa del ojo de buey apunta a lo que más nos gusta de este mundo. Hasta bajo tierra, una pequeña luz puede hacerte sentir en casa.",
      "Seguimos el río hacia el sur y probamos a abrir su cauce entre las raíces. Desde la pasarela, un árbol rosado señala dónde está la última mesa de madera. Encima hay una radio.",
      "Al sintonizar la frecuencia 91.7 se encienden nueve balizas azules, una tras otra, hasta la entrada. Nos gustaría que esa radio también recogiera una voz del vuelo 72.",
      "Las capturas son del prototipo en Unity. Aún estamos probando la zona por separado. Queda revisar el rendimiento, las orillas y cómo se mueve el perro lobo entre los islotes."
    ],
    "fotos": [
      "orilla",
      "balizas"
    ]
  },
  {
    "id": "huellas-en-el-bosque",
    "fecha": "2026-12-17",
    "tipo": "Compañeros",
    "foto": "mirada",
    "titulo": "Huellas en el bosque · Un perro lobo en P24",
    "resumen": "¿A quién llevarías contigo al salir del refugio? Una idea de la comunidad llegó al campamento. En El Valle V2 ya estamos probando cómo ganarnos la confianza de un perro lobo.",
    "texto": [
      "Al acercarte al campamento P24, mira alrededor de la fogata. Cuando descubras al perro, abre el mapa con M y busca la huella. Puedes ir a por suministros y volver después.",
      "Acércate con una venda equipada y pulsa E. Luego ofrécele una botella de agua potable y, por último, una conserva, carne cocida o trucha asada. El agua sucia no sirve. Si le das una conserva, te quedas con la lata vacía.",
      "Cuando confíe en ti, caminará a tu lado y echará a correr si te adelantas. Míralo y pulsa E para que se siente y te espere. La huella vuelve a aparecer en el mapa. Regresa junto a él y pulsa E otra vez para que te siga.",
      "En el pantano del Junco, tu compañero te avisa si hay una planta peligrosa o un cocodrilo cerca. Las huellas rojas señalan el peligro. Cuando veas una dorada, síguela para encontrar recursos. Para pedirle que rastree más lejos, míralo y pulsa Mayús + E mientras te sigue.",
      "Gracias a quienes propusieron esta compañía y la idea de entrenar juntos. ¿Qué le enseñarías primero, a rastrear una prenda de un pasajero o a caminar en silencio cuando hay lobos cerca?"
    ],
    "firma": "5dade496e6b155db0ad9",
    "fotos": [
      "paseo",
      "espera",
      "trote",
      "rastro"
    ]
  },
  {
    "id": "una-ventana-para-volver",
    "fecha": "2026-12-17",
    "tipo": "Diario de desarrollo",
    "foto": "avion",
    "titulo": "Del avión al refugio, con la radio encendida",
    "resumen": "Recorrimos el primer capítulo de El Valle V2 desde el accidente hasta el cierre. Nos costó ocho días de juego y cuatro muertes. Estas son las pistas que nos habría gustado tener al salir del avión.",
    "texto": [
      "Al llegar al bosque, reserva una botella para el regreso. Beber directamente del río te cuesta 5 de vida y añade 18 de toxicidad. En el búnker puedes bombear agua a un depósito y filtrarla sin gastar batería.",
      "Para el aire sí necesitas corriente. Conecta el filtro, revisa el cartucho y comprueba que la lámpara de la misión siga encendida. Ahora puedes cerrar la escotilla incluso si llevas el cable en la mano.",
      "Sigue las estacas amarillas hasta P24. La llave inglesa te servirá para recuperar piezas del generador. Antes de marcharte, busca la nota de la guardia junto a la caja de herramientas. El walkie y la radio del refugio te ayudarán a aprovechar el tiempo entre tormentas.",
      "El mercado de Los Adaptados está ahora junto al lago del noreste, fuera de la muralla. En el puesto de Bruno puedes desmantelar el generador para conseguir dos cables y tres piezas de chatarra. Después, habla con Ramiro si quieres aceptar «El último pozo».",
      "En la prueba de Windows usamos controles automatizados y conservamos la misma partida al corregir fallos. Pudimos seguir explorando después del cierre y volver a entrar con el inventario intacto. Queda comprobar cómo se orienta alguien que llega al valle por primera vez."
    ],
    "firma": "3a200f09a4d26b418ef1",
    "fotos": [
      "tormenta",
      "hogar"
    ]
  },
  {
    "id": "ocho-lechugas-por-gas",
    "fecha": "2026-12-14",
    "tipo": "Supervivencia",
    "foto": "mercado",
    "titulo": "Ocho lechugas por un cilindro de gas",
    "resumen": "¿Te sobra parte de la cosecha? En la versión en desarrollo, Ramiro te cambia ocho lechugas o doce papas por un cilindro pequeño. Con esa carga puedes cocinar seis truchas.",
    "texto": [
      "Busca la torre detrás del mercado de Los Adaptados. El camino entre el comedor y la enfermería lleva al mostrador de Ramiro. Puedes consultar los precios desde el diario con J y cerrar el trato en persona.",
      "En el búnker, equipa el cilindro y pulsa E frente a la cocina. Luego toma una trucha cruda y vuelve a pulsar E. Guarda el envase vacío. Cuando alcances el rango Visitante, rellenarlo te costará menos que comprar otro.",
      "Si prefieres gastar el gas en el huerto, el climatizador acelera el crecimiento de los cultivos cercanos un 35 %. Todavía tendrás que regarlos y darles la luz que necesiten.",
      "Cuando el mercado recupere la electricidad, Ramiro tendrá un encargo para ti. Antes de aceptar «El último pozo», revisa tus reservas. Ramiro deja de vender gas mientras dura la misión. En una prueba local con un invitado simulado, comprobamos que el corte y el avance de la misión se comparten en ambos sentidos."
    ],
    "firma": "1b9c51d58a09d93b7033",
    "fotos": [
      "invernadero",
      "gas"
    ]
  },
  {
    "id": "una-maleta-entre-dos",
    "fecha": "2026-12-14",
    "tipo": "Cooperativo",
    "foto": "pinar",
    "titulo": "¿Qué queda en la maleta de tu compañero?",
    "resumen": "El invitado sacó parte del contenido de un maletín del vuelo 72. Cuando el anfitrión lo revisó, encontró solo lo que su compañero había dejado.",
    "texto": [
      "Antes de repartirnos el botín, comparamos el traje de tormenta que aparecía en el maletín. En ambas pantallas tenía un 43 % de desgaste. Así pueden decidir quién se lo lleva y si les conviene pedirle a Viktor que lo repare.",
      "En Los Adaptados, cuando uno devuelve la corriente al mercado, los dos ven encenderse las luces. Los trueques, en cambio, se anotan en el cuaderno de quien hizo el intercambio.",
      "Hicimos la prueba con dos copias del juego conectadas en un mismo PC. Queda comprobar en dos equipos qué ocurre si ambos abren la maleta a la vez y si el invitado vuelve a ver el mercado iluminado al reconectarse."
    ],
    "firma": "b863a33ccdccc1c0022d"
  },
  {
    "id": "una-trucha-por-tres-semillas",
    "fecha": "2026-12-14",
    "tipo": "Exploración",
    "foto": "puerto",
    "titulo": "Una trucha por tres semillas en Los Adaptados",
    "resumen": "En el muelle puedes conseguir la cena de hoy o empezar la cosecha de mañana. Si guardas la trucha, Mateo te la cambia por tres semillas de lechuga en la aldea al sur de la gasolinera.",
    "texto": [
      "En la versión en desarrollo, lleva una baya al muelle del pescador. Pulsa E junto a la caña y mira la boya. Cuando se hunda, vuelve a pulsar E. Si prefieres comer lo que pesques, asa la trucha en la fogata o añade una papa y prepara un caldo en la olla.",
      "De camino al mercado, busca las maletas del vuelo 72. En total hay 30 maletas, mochilas y bolsos repartidos por el valle. Cambian de sitio al empezar una partida nueva y conservan lo que dejes dentro al guardar. Mantén E para revisarlos. Entre los hallazgos posibles hay un casco con linterna y un traje de tormenta usado.",
      "El traje puede tener entre un 35 % y un 60 % de vida útil. Lleva dos selladores a Viktor para que lo deje como nuevo. En el puesto de Bruno, consulta la oferta del día antes de gastar la chatarra.",
      "Habla con los vecinos con E. Los encargos y los trueques te ayudan a ganar reputación. Al alcanzar el rango de Amigo, algunos intercambios te cuestan un material menos. Uno de los siete encargos consiste en devolver la luz al mercado. Pulsa J y abre Vuelo 72 para consultar tus entregas, las maletas revisadas y los cinco logros.",
      "También estamos probando dos cambios visuales para el regreso al refugio. Durante la tormenta, las ráfagas se hacen más visibles cuando arrecia el viento. Bajo tierra, la opción Paneles permite elegir madera envejecida para el dormitorio y acero galvanizado para el taller sin cambiar la distribución."
    ],
    "firma": "484f9dc91160705f313e"
  },
  {
    "id": "primera-llave-inglesa",
    "fecha": "2026-12-14",
    "tipo": "Supervivencia",
    "foto": "llave",
    "titulo": "Encontraste una llave inglesa. ¿Y ahora qué?",
    "resumen": "La primera vez que consigues una herramienta, aparece una pista debajo de tus objetivos. Pulsa F1 para ver cómo se usa en tres pasos con imágenes del juego.",
    "texto": [
      "Si encuentras la llave en el campamento, prueba a equiparla y apuntar al generador averiado. Mantén el clic izquierdo para desmontarlo y pulsa E para recoger las piezas. La misma ficha te enseña a conectar aparatos cuando vuelvas al búnker.",
      "En la versión en desarrollo, el aviso dura 12 segundos y puedes seguir jugando mientras lo lees. Si lo dejas pasar, abre el diario con J y elige Guía de supervivencia. Allí encontrarás Primeros pasos y las fichas de la llave inglesa, el martillo, la pala, el hacha y el pico.",
      "La partida recuerda qué avisos viste. Si cambias tu pala de piedra por una de metal, ya conoces el manejo y la pista no se repite. En la esquina superior izquierda, los títulos azules y las viñetas separan cada tarea de los contadores de materiales."
    ],
    "firma": "733b8499cf8367a26050"
  },
  {
    "id": "que-lata-abrir",
    "fecha": "2026-12-14",
    "tipo": "Supervivencia",
    "foto": "conserva",
    "titulo": "¿Qué lata abres primero?",
    "resumen": "La pasta al tomate, la sopa de pollo y las lentejas guisadas se suman a los frijoles de El Valle. Las cuatro latas pesan lo mismo, pero dos también te devuelven vida.",
    "texto": [
      "Imagina que vuelves de explorar con hambre y poca agua. Si llevas una sopa de pollo, es un buen momento para abrirla. Recuperas 25 puntos de hidratación, 20 de saciedad y 8 de vida.",
      "Si llevas agua de sobra, las lentejas guisadas te dan 30 puntos de saciedad y 5 de vida. Y si lo que quieres es llenar el estómago, la pasta al tomate aporta 45 puntos de saciedad, diez más que los frijoles.",
      "En la versión en desarrollo, cada variedad tiene su propia etiqueta. Encontrarás las nuevas conservas en las mismas cajas donde antes salían frijoles, con la misma probabilidad de encontrar comida en lata."
    ],
    "firma": "dbfa780c8bef912603eb"
  },
  {
    "id": "frijoles-de-el-valle",
    "fecha": "2026-12-14",
    "tipo": "Supervivencia",
    "foto": "cocina",
    "titulo": "Frijoles de El Valle para el camino",
    "resumen": "¿Te queda una ración o llevas una lata vacía? Ahora puedes distinguirlas de un vistazo, tanto en la mochila como en la mano.",
    "texto": [
      "En la versión en desarrollo, la lata de comida que encuentras al explorar lleva una etiqueta turquesa de El Valle. Al equiparla, el pulgar se apoya sobre la etiqueta y los demás dedos rodean el envase. Puedes ver la tapa mientras caminas.",
      "Si tienes hambre, el personaje pasa la lata a la mano izquierda para abrirla y comer con la cuchara. Los frijoles recuperan 35 puntos de saciedad y 5 de hidratación. Si ya estás lleno, la lata se queda cerrada.",
      "Al terminar, verás el envase abierto en la mano derecha. Guárdalo para convertirlo en chatarra en la mesa de trabajo."
    ],
    "firma": "8f0439ed712bc5da74cc"
  },
  {
    "id": "cuanto-falta-para-la-pala",
    "fecha": "2026-12-14",
    "tipo": "Supervivencia",
    "foto": "pala",
    "titulo": "¿Qué te falta para fabricar la pala?",
    "resumen": "Llevas tres unidades de madera y necesitas cinco. ¿Y la piedra? El nuevo panel del primer refugio te muestra cuánto llevas de cada recurso mientras recorres el bosque.",
    "texto": [
      "En la versión en desarrollo, cada material tiene su propia barra en la esquina superior izquierda. Al reunir suficiente fibra, su fila se vuelve verde y aparece una marca de verificación. Si ya tienes una cuerda, la guía la da por lista y puedes seguir buscando piedra.",
      "Cuando reúnes todo, las barras dejan sitio a las instrucciones para fabricar la pala. Más adelante puedes fijar una receta y seguir un encargo del huerto a la vez. Cada uno tiene su propio espacio debajo de la misión principal."
    ],
    "firma": "c1bf10b7cf4047b13950"
  },
  {
    "id": "un-refugio-entre-dos",
    "fecha": "2026-12-13",
    "tipo": "Cooperativo",
    "foto": "hogar",
    "titulo": "Un refugio entre dos",
    "resumen": "Tú cavas una galería y tu compañero tiende el cable para iluminarla. En las pruebas de cooperativo, los dos ven los cambios del búnker y pueden repartirse el trabajo.",
    "texto": [
      "Si sales a buscar madera mientras tu compañero se queda bajo tierra, puedes dejarle los materiales en una caja. Los dos ven lo que queda dentro. Cada uno conserva su propia mochila y su salud.",
      "Si tu compañero cosecha un arbusto, tendrás que esperar a que vuelva a dar fruto. Al guardar la partida, se conserva el tiempo que falta para la próxima cosecha. También se guarda cuántas piedras dejaste en el suelo si solo te cabía parte de un montón en la mochila.",
      "También probamos a reparar la red de HELIOS‑7 entre dos. El invitado instaló los repuestos y el anfitrión terminó los ajustes. Los dos vieron encenderse las luces blancas y cada uno pudo recargar su batería. La recompensa de la misión se entregó una sola vez.",
      "Conectamos a los dos jugadores desde una misma computadora. Aún falta probarlo entre dos equipos. Los animales y las marcas personales del mapa siguen siendo independientes."
    ],
    "firma": "1e717871999b71e08ffa"
  },
  {
    "id": "unirse-con-direccion",
    "fecha": "2026-12-13",
    "tipo": "Cooperativo",
    "foto": "campamento",
    "titulo": "Otra forma de entrar a la partida de un amigo",
    "resumen": "El menú «Jugar de a dos» permite escribir la dirección del anfitrión. Es el primer paso para jugar desde redes distintas y sigue en pruebas.",
    "texto": [
      "En la misma Wi-Fi puedes seguir usando «Unirme (misma Wi-Fi)». Para la nueva opción, abre el menú con Esc, elige «Jugar de a dos» y escribe la dirección que te pase tu amigo. Pulsa «Unirme con esa dirección». El juego recuerda la última que usaste.",
      "Si falta parte de la dirección, no hay una partida abierta o las versiones del juego son distintas, el menú te explica qué ocurre. Si se corta la conexión, el anfitrión puede seguir jugando mientras vuelves a entrar.",
      "En la prueba, el invitado apareció al lado del anfitrión y ambos veían la misma hora. Simulamos al segundo jugador en una sola computadora. Falta comprobar la conexión entre dos equipos en redes distintas."
    ],
    "firma": "5c7409a66eacbbf5cebc"
  },
  {
    "id": "cuando-se-para-la-trituradora",
    "fecha": "2026-12-13",
    "tipo": "Taller",
    "foto": "industria",
    "titulo": "Cuando se para la trituradora",
    "resumen": "Si la trituradora pide más energía de la que tienes, la batería puede seguir cargándose. Cuando reúne suficiente energía, la máquina retoma el pedido por su cuenta.",
    "texto": [
      "En una prueba pusimos a trabajar una trituradora que pedía diez veces la potencia del generador. Antes, ese pedido bloqueaba la carga de la batería. Esta vez la batería acumuló energía durante la pausa y la trituradora pudo terminar la tanda sin más interrupciones.",
      "Para ahorrar combustible, apaga el generador con E o desde el centro de control. Si lo apagas durante una emergencia, la misma alerta ya no vuelve a encenderlo. Puedes arrancarlo a mano y la regla automática seguirá disponible para la próxima emergencia.",
      "¿Vas a fabricar una placa de metal? Fija la receta antes de salir. Si eliges reciclar, verás dos piezas de chatarra en la lista. Si eliges fundir, verás tres unidades de mineral de hierro y una de carbón."
    ],
    "firma": "529d1886137d03fe5039"
  },
  {
    "id": "siete-piedras-en-la-mochila",
    "fecha": "2026-12-13",
    "tipo": "Cooperativo local",
    "foto": "piedra",
    "titulo": "Volver a la partida con las siete piedras",
    "resumen": "¿Qué pasa si recoges materiales y vuelves a unirte a la partida antes del siguiente autoguardado? Probamos ese momento desde el lado del invitado.",
    "texto": [
      "Antes, al volver a entrar, la mochila podía quedar como estaba en el último autoguardado. Ahora el juego guarda lo que lleva el invitado justo antes de volver a cargar el mundo del anfitrión.",
      "En una prueba local simulamos el regreso con siete piedras recién recogidas. El invitado apareció junto al anfitrión con las siete en la mochila. El cooperativo sigue en pruebas. Queda comprobar este caso entre dos equipos."
    ],
    "firma": "1c36f8659ec88473f032"
  },
  {
    "id": "volver-por-tus-cosas",
    "fecha": "2026-12-13",
    "tipo": "Exploración",
    "foto": "explorador",
    "titulo": "Cómo volver por tus cosas",
    "resumen": "Si mueres durante una expedición, abre el mapa con M al reaparecer. La marca «Tus cosas» señala dónde quedaron los objetos que perdiste.",
    "texto": [
      "Imagina que vuelves del bosque con madera y un hacha gastada. Si caes por el camino, podrás regresar al lugar y recoger las dos cosas del suelo. El hacha conserva el desgaste que tenía.",
      "Al acercarte al lugar, la marca desaparece. Mira a tus pies y recoge los objetos antes de seguir. Si has caído en distintos puntos del valle, el mapa recuerda hasta tres lugares a la vez."
    ],
    "firma": "15867149b650f86ec2f6"
  },
  {
    "id": "doce-piedras-junto-al-avion",
    "fecha": "2026-12-13",
    "tipo": "Supervivencia",
    "foto": "avion",
    "titulo": "Doce piedras junto al avión",
    "resumen": "En una partida nueva, busca seis montones de dos piedras cerca de los restos del vuelo 72. Si reservas cuatro para la pala y ocho para la mesa de trabajo, tienes justo las que pide la guía.",
    "texto": [
      "Tienes el primer día y la primera noche para orientarte antes de que aparezcan osos y lobos. A partir del amanecer del segundo día, vuelve a prestar atención a los aullidos.",
      "Para reunir madera, fíjate también en los troncos caídos y los tocones. Un golpe de hacha en un tronco caído da cinco unidades de madera en vez de una a mano. El pico ofrece la misma ventaja en las rocas del bosque. Incluso puedes recoger ramas y piedras sueltas de un golpe.",
      "Cuando termines el primer refugio, la misión del agua empezará en unos segundos. Ya puedes aprovechar el tiempo antes de la primera tormenta para excavar una galería lateral a seis metros de profundidad o más."
    ],
    "firma": "39e3e2631c0b8962701e"
  },
  {
    "id": "dos-objetivos-una-radio",
    "fecha": "2026-12-13",
    "tipo": "Historia",
    "foto": "viento",
    "titulo": "La radio ya no oculta tu misión",
    "resumen": "Puedes seguir buscando agua mientras escuchas la llamada de HELIOS-7. La misión principal queda a la vista y la pista de radio aparece justo debajo.",
    "texto": [
      "Después de la primera tormenta, lee las dos pistas antes de salir. Si prefieres quedarte en el refugio, la misión del agua te indica a qué profundidad abrir una galería lateral. La llamada sigue ahí para cuando decidas explorar.",
      "Si guardas dentro del segundo nivel de HELIOS-7, al continuar vuelves al lugar donde te quedaste. También conservas la tarjeta de supervisión si mueres durante la expedición.",
      "Al terminar el primer capítulo, elige «Seguir jugando» para volver al valle con tu partida. Puedes ampliar el búnker o abrir el diario con J y retomar las misiones secundarias. El recorrido completo del capítulo sigue en pruebas."
    ],
    "firma": "7e520dc1cc5eea20ec2b"
  },
  {
    "id": "dos-minutos-de-aire",
    "fecha": "2026-12-13",
    "tipo": "Supervivencia",
    "foto": "tormenta",
    "titulo": "Dos minutos para volver a cubierto",
    "resumen": "Si reapareces al aire libre en plena tormenta, tienes dos minutos de aire de reserva para regresar al refugio. Elige la ruta más corta y cierra la escotilla al entrar.",
    "texto": [
      "El aire de reserva te protege del aire tóxico mientras buscas cobijo. El aviso aparece al reaparecer y te indica cuánto tiempo tienes. Si sales del búnker por tu cuenta durante la tormenta, esa salida no te da una reserva nueva.",
      "También puedes anticiparte al hambre y la sed. Cuando alguna de las dos barras baja del 25 %, aparece un aviso en pantalla. Si se vacía, otro mensaje te explica por qué estás perdiendo vida.",
      "Si llenas la mochila mientras reúnes madera, piedra o carbón, mira a tus pies. Lo que no cabe queda en el suelo. Puedes hacer espacio y recogerlo antes de volver a casa."
    ],
    "firma": "d105e51cd1f013dc2a6f"
  },
  {
    "id": "del-frigorifico-al-huerto",
    "fecha": "2026-12-13",
    "tipo": "Fabricación",
    "foto": "invernadero",
    "titulo": "Una nevera vieja puede regar tu huerto",
    "resumen": "Los tres trozos de plástico de una nevera alcanzan para fabricar un tubo de riego. Con él, la jardinera puede quedar al doble de distancia del depósito.",
    "texto": [
      "En las casas del pueblo hay 21 aparatos más que puedes desmontar con la llave inglesa. Busca neveras, lavadoras, microondas, radios y lámparas de noche. Apunta al aparato para ver qué puedes recuperar, mantén pulsado el botón izquierdo y recoge las piezas con E. Los televisores de tubo también estrenan aspecto.",
      "Lleva el plástico a la mesa de trabajo. Si ya usas el riego automático, fabrica el tubo, equípalo y pulsa E frente a la jardinera. El alcance de la conexión pasa de cinco a diez metros sin tener que mover el depósito.",
      "¿Hay una fuga en el búnker? Con dos trozos de plástico y una fibra puedes fabricar un sellador que te da dos minutos para buscar tablas. Con los mismos materiales puedes elegir hacer cinta aislante para reparar máquinas.",
      "Las otras dos recetas te permiten llevar cinco litros de agua en un bidón o guardar suministros en una caja estanca de doce espacios. El bidón conserva el agua tal como la recogiste. Si sale del río, sigue sin tratar."
    ],
    "firma": "d79a11eac904ec162391"
  },
  {
    "id": "del-televisor-al-circuito",
    "fecha": "2026-12-12",
    "tipo": "Exploración",
    "foto": "calles",
    "titulo": "Del televisor al circuito",
    "resumen": "En los dormitorios del pueblo hay algo más que cajones. Lleva la llave inglesa y busca un televisor de tubo.",
    "texto": [
      "Siete dormitorios estrenan cómodas y mesitas de noche. Puedes seguir revisando sus cajones con E. Si encuentras un televisor, equipa la llave inglesa y mantén pulsado el clic izquierdo para desmontarlo.",
      "Recoge las dos piezas electrónicas y los dos trozos de plástico que quedan sobre la cómoda. Si guardas la partida antes de recogerlos, seguirán allí cuando vuelvas.",
      "En la mesa de trabajo, combina un plástico con una chatarra para hacer un cable. Con ese cable y las dos piezas electrónicas puedes fabricar un circuito. También puedes reciclar una botella vacía para obtener plástico. La fabricación asistida deja esa decisión en tus manos."
    ],
    "firma": "9428610c139027e83368"
  },
  {
    "id": "del-diario-al-taller",
    "fecha": "2026-12-12",
    "tipo": "Supervivencia",
    "foto": "industria",
    "titulo": "¿Qué te falta para cerrar el refugio?",
    "resumen": "Abre la guía con J, busca la escotilla con B y revisa los materiales antes de fabricar.",
    "texto": [
      "Si ya reuniste las ramas y las piedras, la guía del primer refugio reconoce tu avance. Puedes volver a leer los pasos en el diario. Las recompensas que recibiste quedan registradas al guardar.",
      "Pulsa B para buscar una pieza por nombre o categoría. Si te faltan cuerdas o tablas y tienes con qué hacerlas, la fabricación asistida te muestra los pasos y el coste antes de que confirmes. Puedes incluir los materiales de tus cajas a cuatro metros o menos.",
      "Al volver de explorar, usa Guardar iguales para dejar en la caja los materiales que ya contiene sin tocar la barra rápida. También puedes activar el orden automático de la mochila al recoger objetos.",
      "Si se corta la luz, consulta en el centro de control cuántos vatios faltan y revisa el consumo del circuito. Para atender una fuga de aire, puedes marcar la grieta y seguir la indicación hasta encontrarla."
    ],
    "firma": "bcccb1996e0c4de7313e"
  },
  {
    "id": "primeros-pasos-bajo-tierra",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "pala",
    "titulo": "De la primera alerta a la mesa de trabajo",
    "resumen": "La radio te indica dónde refugiarte y ya puedes colocar la mesa sin fabricar antes un martillo.",
    "texto": [
      "La primera transmisión te pide construir bajo tierra. Las alertas de tormenta aparecen en naranja. Cuando recuperas un plano, tienes diez segundos para leer el aviso. Si llega una alerta, el mensaje vuelve después con el tiempo que te quedaba.",
      "Con la mesa en la mochila, pulsa N para elegirla, Q para girarla y clic izquierdo para colocarla. El clic derecho cancela la vista previa. También puedes elegir la escotilla con N.",
      "Reserva el martillo para reforzar paredes y blindar tabiques con R. Para reparar un generador o una máquina con desgaste, equipa la llave inglesa y pulsa E con los materiales necesarios."
    ],
    "firma": "4ac99d7d3eea2cdbde84"
  },
  {
    "id": "herramientas-del-puesto",
    "fecha": "2026-12-12",
    "tipo": "Mundo",
    "foto": "campamento",
    "titulo": "La llave está en el campamento",
    "resumen": "Ya puedes desmontar el generador averiado del puesto P24-B sin volver al búnker a fabricar la llave inglesa.",
    "texto": [
      "Busca la pila de cajas de madera junto al generador. Mantén E sobre la de arriba y recoge la llave inglesa. Si ya la llevas en la mochila, el generador te recordará que la equipes.",
      "Ahora puedes caminar sobre las dos carpas caídas. Antes, una barrera invisible te frenaba al cruzar la lona cerca del cable del generador."
    ],
    "firma": "dedb92aaf99213f2154d"
  },
  {
    "id": "llave-del-campamento",
    "fecha": "2026-12-12",
    "tipo": "Mundo",
    "foto": "llave",
    "titulo": "Seis giros en el puesto P24-B",
    "resumen": "Para desmontar el generador averiado del campamento ahora necesitas la llave inglesa. Puedes fabricarla desde el primer nivel.",
    "texto": [
      "Lleva dos placas de metal a la mesa de trabajo. Con la misma llave que usas para conectar equipos y ajustar el molino puedes recuperar piezas en el campamento.",
      "Apunta al generador y mantén el clic izquierdo. Cada giro completo cuenta. Si apartas la mirada o cambias de herramienta, conservas los giros que ya terminaste.",
      "Al terminar el sexto giro, recoge un circuito y tres unidades de chatarra con E. El hacha sigue sirviendo para desmantelar los muebles."
    ],
    "firma": "df540d5ff624eb7114e6"
  },
  {
    "id": "maquinas-del-taller",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "industria",
    "titulo": "El taller se enciende",
    "resumen": "El brillo del horno, las chispas del banco y los pilotos de avería te dejan ver qué pasa en el taller mientras recorres el búnker.",
    "texto": [
      "Al poner en marcha la trituradora, los rodillos vibran y saltan chispas. El horno suelta vapor y tiñe el suelo de naranja. A su lado, el pistón de la prensa baja sobre el plato de metal.",
      "En el banco electrónico puedes seguir el cabezal de soldadura entre los cajones y los instrumentos. El núcleo del fabricador HELIOS gira y proyecta luz turquesa mientras trabaja.",
      "Si ves los pilotos rojos parpadear, la máquina necesita una reparación. Puedes consultar el desgaste desde el centro de control. Los equipos que ya tenías instalados conservan su lugar y sus pedidos."
    ],
    "firma": "8117d8c87bc47394f174"
  },
  {
    "id": "industria-del-refugio",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "energia",
    "titulo": "Del mineral a la primera celda HELIOS",
    "resumen": "Cinco máquinas convierten la chatarra y el mineral del subsuelo en piezas para mantener el búnker, automatizarlo y almacenar energía.",
    "texto": [
      "El plano distingue las vetas por color. Desde los seis metros puedes extraer hierro y cobre. Más abajo aparecen geodas de cuarzo y, a partir de los veinte metros, galerías HELIOS con fugas que puedes sellar blindando el suelo.",
      "En la mesa de trabajo, el rango Electricista abre la trituradora y el horno. Ingeniero incorpora la prensa y el banco electrónico. Con Especialista HELIOS puedes fabricar celdas de 500 Wh para tus baterías.",
      "Instala un sensor en el centro de control y elige cuándo ahorrar energía. Puedes encender las luces al entrar en una sala o detener la producción durante una tormenta para dar prioridad a los filtros. Si se va la corriente, el pedido queda en la máquina.",
      "La pestaña Industria muestra el desgaste del equipo. Con el martillo puedes repararlo usando repuestos, metal recuperado o chatarra. También puedes cambiar los acabados y el tono de luz de cada habitación."
    ],
    "firma": "e042931166d5ce38aafd"
  },
  {
    "id": "progresion-tecnologica",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "industria",
    "titulo": "Cinco rangos para transformar tu refugio",
    "resumen": "Ahora puedes encontrar planos en el valle, estudiar componentes en la mesa de trabajo y llevar lo aprendido a la computadora del búnker.",
    "texto": [
      "Abre Investigación con Tab para ver el siguiente rango y marcar una pista en el mapa. Si encuentras un documento antes de poder usarlo, se guarda sin ocupar espacio en la mochila.",
      "Al cerrar el primer refugio desde dentro pasas de Superviviente a Constructor. Un esquema eléctrico y el análisis de un circuito te permiten convertirte en Electricista. Conservas el circuito para tu próxima construcción.",
      "Como Ingeniero puedes reservar agua para beber antes de regar. Si hay 23 litros en un depósito y reservas 20, las jardineras solo pueden usar tres. El rango Especialista HELIOS mejora la purificación y permite priorizar el aire durante las tormentas.",
      "Las partidas anteriores comienzan en Electricista para conservar las recetas disponibles y mantienen el riego anterior hasta instalar el controlador."
    ],
    "firma": "4f0e115d3b10b9fa3fd4"
  },
  {
    "id": "accesorios-de-blender",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "cocina",
    "titulo": "Del banco de trabajo a la lámpara de lectura",
    "resumen": "Modelamos en Blender los accesorios de las cuatro habitaciones del búnker. En los niveles II y III ya se distinguen las costuras de las mantas y las uniones de cobre del riego.",
    "texto": [
      "En el dormitorio, una manta a cuadros cae por los lados de la cama. Con la última mejora aparecen una radio y dos lámparas de lectura. En el taller, cada herramienta cuelga del panel sobre el banco de madera.",
      "La enfermería tiene barandillas curvas y un monitor que se oscurece cuando se corta la luz. En el invernadero se ven los manómetros y los tubos que sostienen las luces de cultivo.",
      "Las lecturas de las pantallas son decorativas. Se mantienen los costes y los beneficios de cada mejora."
    ],
    "firma": "cda691541ae2632b2244"
  },
  {
    "id": "ambiente-de-habitaciones",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "dormitorio",
    "titulo": "Así cambia el búnker por dentro",
    "resumen": "Al mejorar una habitación, sus muebles e iluminación cambian con ella. Puedes distinguir de un vistazo una cama de enfermería de la que usas para descansar.",
    "texto": [
      "En el nivel II aparecen los primeros detalles. El dormitorio gana una manta y un cabecero acolchado, la enfermería incorpora barandillas, el banco del taller estrena cajones y las jardineras reciben tuberías de riego.",
      "En el nivel III encontrarás luces de lectura, un monitor junto a la cama de la enfermería, un panel de herramientas sobre el banco y barras de cultivo en el huerto. Cada zona tiene su propio tono de luz.",
      "Los accesorios son decorativos y aprovechan la instalación eléctrica existente. Si se va la corriente, se apagan los indicadores y los muebles se quedan en su sitio."
    ],
    "firma": "630ebb67fee111d5e1fe"
  },
  {
    "id": "niveles-de-habitacion",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "hogar",
    "titulo": "Más espacio para crecer",
    "resumen": "Cada habitación tiene tres niveles. Desde HELIOS puedes ver qué le falta a tu taller o cuánto ganaría tu huerto con otra lámpara.",
    "texto": [
      "Con 8 m², una lámpara en servicio y el mobiliario adecuado puedes pasar al nivel II. El nivel III pide 20 m², dos lámparas encendidas y equipamiento adicional. La consola muestra los materiales que tienes y los que gastarás antes de confirmar.",
      "En el nivel III, dormir devuelve hasta 40 puntos extra de salud y las vendas de la enfermería curan el doble. El taller ahorra hasta tres tablas por lote. En el invernadero, los cultivos crecen un 60 % más rápido con el mismo riego por cosecha.",
      "Si se corta la corriente, la habitación funciona al nivel que todavía puede mantener. Recuperas las ventajas al restablecer el suministro. También puedes cambiar el uso de una zona y volver al anterior sin pagar dos veces por sus mejoras."
    ],
    "firma": "fb68b484ad1ad27282d5"
  },
  {
    "id": "habitaciones-del-bunker",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "dormitorio",
    "titulo": "Un lugar para cada tarea",
    "resumen": "Marca habitaciones en el plano, ponles nombre y controla sus luces desde el centro del búnker.",
    "texto": [
      "Si compartes el espacio entre la cama y la mesa de trabajo, puedes separar el dormitorio del taller sin levantar otra pared. Marca las celdas a mano o usa «Todo el recinto» para seleccionar hasta los tabiques. Elige un nombre y un uso para cada zona.",
      "Dormir en el dormitorio recupera hasta 15 puntos de vida adicionales. En el taller ahorras una tabla por lote al fabricar en la mesa con recetas que piden cuatro o más tablas. En la enfermería las vendas curan un 50 % más.",
      "El invernadero acelera el crecimiento un 25 % con el mismo riego total. Si escasea la energía, puedes apagar las luces del dormitorio y dejar encendidas las del huerto. Los cultivos que necesitan luz siguen dependiendo de ella."
    ],
    "firma": "4e8f00a9e48a02fa96a8"
  },
  {
    "id": "centro-de-control",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "energia",
    "titulo": "El centro de control del búnker",
    "resumen": "Si solo te queda un generador en marcha, ¿qué mantienes encendido? Ahora puedes elegir qué equipos reciben energía primero.",
    "texto": [
      "La nueva terminal se fabrica en la mesa de trabajo con cuatro placas de metal, dos circuitos, tres cables y una batería. Colócala dentro del refugio con el martillo y pulsa E. El monitor tiene su propia batería de servicio para que puedas usarlo incluso durante un apagón.",
      "Desde el panel puedes revisar el aire, los cartuchos, las grietas y el agua potable, consultar el plano de cada nivel o mirar hacia fuera por la cámara de la escotilla. En cada circuito puedes encender y apagar equipos y dar prioridad alta a los que necesitas proteger.",
      "En la prueba del búnker de dos pisos dejamos un solo generador de 500 W para una demanda de 1.760 W. El filtro prioritario siguió funcionando y los equipos encendidos sumaron 490 W. Cuando volvieron los demás generadores, el resto recuperó la alimentación."
    ],
    "firma": "0924182cb02caaecafe9"
  },
  {
    "id": "agua-del-subsuelo",
    "fecha": "2026-12-12",
    "tipo": "Supervivencia",
    "foto": "filtros",
    "titulo": "Agua limpia sin electricidad",
    "resumen": "Después de la primera tormenta llega un aviso por radio. El lago está contaminado y el agua que necesitas está bajo tus pies.",
    "texto": [
      "Al abrirse la primera ventana después de la tormenta, la red de emergencia te pide que consigas agua potable. Para encontrar un manantial tendrás que cavar al menos seis metros. Antes de bajar, deja sitio para la instalación.",
      "Coloca la bomba manual sobre la fuente y un depósito a cinco metros o menos. El filtro de arena, grava y carbón tiene que quedar a menos de dos metros y medio del depósito. Si lo dejas al otro lado de la sala, el agua seguirá contaminada.",
      "El filtro funciona sin electricidad. Mientras limpia el agua, puedes reservar la energía del búnker para la ventilación y las luces del huerto."
    ],
    "firma": "ddbb4a6532ad9cc2a5a2"
  },
  {
    "id": "refugio",
    "fecha": "2026-12-12",
    "tipo": "Construcción",
    "foto": "hogar",
    "titulo": "Un búnker de dos pisos",
    "resumen": "¿Cuánta energía hace falta para vivir bajo tierra? Lo probamos en un refugio de 360 m².",
    "texto": [
      "Para probar el refugio empezamos por lo que queríamos mantener encendido. En la planta superior pusimos la cama, los bancos de trabajo y la sala de máquinas. Por la escalera del fondo se baja al huerto, donde 24 jardineras comparten el espacio con la instalación de agua.",
      "Dos generadores se quedaron cortos en la primera prueba. Con cuatro encendidos tenemos 2.000 W. En la prueba final, con 16 lámparas, seis filtros de aire y dos ventiladores, medimos 1.760 W de consumo. Quedan 240 W de margen antes de recurrir a las baterías.",
      "Volvimos a abrir la partida para asegurarnos de que los 30 cables y las 24 conexiones de riego seguían en su sitio. La prueba terminó al bajar por la escalera y volver a pisar el suelo del huerto."
    ],
    "fotos": [
      "energia",
      "invernadero"
    ]
  },
  {
    "id": "vuelo-72",
    "fecha": "2026-12-12",
    "tipo": "Cinemática",
    "foto": "avion",
    "titulo": "Vuelo 72, el inicio de la historia",
    "resumen": "El pueblo, el fallo en pleno vuelo y la caída en el bosque que da comienzo a tu partida.",
    "texto": [
      "Durante unos segundos, el pueblo se ve entero desde el aire. Luego falla un motor. El avión se parte y la cola cae entre los pinos del sector B6, justo donde recuperas el control.",
      "Rodamos el prólogo dentro del valle con el mismo modelo de la cola que encontrarás al explorar los restos. El último plano toma la posición y la orientación del jugador. Tras el golpe, los motores dejan paso a la respiración del bosque y a los latidos.",
      "La secuencia dura 22 segundos. Se puede saltar con Esc o Espacio y volver a ver desde el menú de pausa. La voz de radio es sintética."
    ],
    "fotos": [
      "pinar"
    ]
  },
  {
    "id": "helios-7",
    "fecha": "2026-12-12",
    "tipo": "Misiones",
    "foto": "aerogeneradores",
    "titulo": "Vuelve la luz a HELIOS‑7",
    "resumen": "Tres aerogeneradores, una avería y una razón para volver al norte del valle.",
    "texto": [
      "Dos torres sostienen las luces rojas de emergencia. Al llegar a la estación se activa una misión secundaria y el mapa marca el aerogenerador averiado en I3.",
      "Hay que acertar tres ajustes con la llave. Cada giro tiene su propio sonido y el progreso se guarda. Al completar el último, las aspas aceleran poco a poco, las luces de la estación cambian a blanco y la consola exterior permite recargar baterías para llevar al búnker.",
      "La recompensa es un panel solar y una batería de 2.000 Wh. El último cambio se escucha al caminar. Ahora cada torre emite su propio sonido según la velocidad de giro y la distancia."
    ],
    "audio": "aspas",
    "sonido": "El sonido de las aspas",
    "fotos": [
      "viento"
    ]
  },
  {
    "id": "interiores",
    "fecha": "2026-12-11",
    "tipo": "Mundo",
    "foto": "calles",
    "titulo": "Las casas del pueblo cobran vida",
    "resumen": "Una sala con piano, cocinas amuebladas y pequeñas pistas sobre quién vivía aquí.",
    "texto": [
      "En la casa de la tertulia, los sillones miran hacia la chimenea. Hay un piano contra la pared y una mesa de comedor cerca de la entrada. Queríamos que al cruzar la puerta se entendiera cómo se usaba cada rincón antes de las tormentas.",
      "Al explorar el pueblo puedes registrar cajones y recuperar materiales de algunos muebles. Cada casa es también una decisión sobre qué vale la pena cargar de vuelta al refugio."
    ]
  },
  {
    "id": "martillo",
    "fecha": "2026-12-11",
    "tipo": "Construcción",
    "foto": "martillo",
    "titulo": "El martillo y los refuerzos",
    "resumen": "La mano mantiene el agarre durante el golpe y cada material suena diferente.",
    "texto": [
      "El mensaje para reforzar aparece al tener el martillo en la mano. Para que el golpe se entienda en primera persona, ajustamos el pulgar y los dedos alrededor del mango y usamos la misma mano sin guante que sostiene la piedra.",
      "Las vigas permiten ampliar el búnker. A mayor profundidad, el metal cobra importancia. Al golpearlo se escucha un impacto distinto al de la madera."
    ]
  },
  {
    "id": "manada",
    "fecha": "2026-12-11",
    "tipo": "Fauna",
    "foto": "niebla",
    "titulo": "El primer aullido",
    "resumen": "Un lobo te detecta y el resto de la manada responde desde el bosque.",
    "texto": [
      "Antes de que los lobos se acerquen, uno levanta la cabeza y aúlla. Los demás responden desde distintos puntos. Por la noche, el sonido da la primera pista sobre la dirección de la manada.",
      "Ajustamos el movimiento de la cabeza y la apertura del hocico al ritmo del sonido, tanto para el primer lobo como para los que le contestan."
    ],
    "audio": "manada",
    "sonido": "La manada de noche"
  },
  {
    "id": "cultivos",
    "fecha": "2026-12-10",
    "tipo": "Supervivencia",
    "foto": "invernadero",
    "titulo": "Una cosecha para cada refugio",
    "resumen": "La luz, el agua disponible y el tiempo hasta la tormenta cambian qué conviene sembrar.",
    "texto": [
      "Los hongos crecen sin luz con un litro de agua en 90 segundos. La lechuga necesita luz, dos litros y dos minutos. Para cosechar tres papas hacen falta cuatro litros, luz y cuatro minutos.",
      "Cada alimento sacia de forma distinta. Las tareas secundarias del huerto también tienen recompensas independientes, así que puedes empezar con el cultivo que mejor encaje en tu refugio."
    ],
    "fotos": [
      "cocina",
      "filtros"
    ]
  },
  {
    "id": "equipo",
    "fecha": "2026-12-10",
    "tipo": "Jugabilidad",
    "foto": "explorador",
    "titulo": "Preparar una expedición",
    "resumen": "Equipo, fabricación y misiones en el mapa del valle.",
    "texto": [
      "En el inventario puedes equipar o quitar prendas y llevar el casco con linterna junto con la máscara. La tecla F permite encender la luz sin cambiar de herramienta.",
      "Desde el mapa se ve el río, la carretera y el pueblo. Puedes localizar tu posición y seguir la misión activa. En el menú de fabricación puedes fijar una receta para consultar lo que falta."
    ],
    "fotos": [
      "martillo",
      "pala"
    ]
  },
  {
    "id": "campamento",
    "fecha": "2026-12-10",
    "tipo": "Mundo",
    "foto": "campamento",
    "titulo": "Una parada en el puesto P24-B",
    "resumen": "Un claro del bosque donde encender el fuego y rescatar piezas de un generador averiado.",
    "texto": [
      "En el campamento abandonado se puede encender el fogón, cocinar y apagarlo para conservar la madera. El momento en que aparece la llama coincide con el gesto del encendedor.",
      "El generador del puesto está averiado. Puedes desmontarlo para recuperar un circuito y chatarra, dos recursos que te servirán al volver al búnker."
    ],
    "fotos": [
      "sendero",
      "pinar"
    ]
  }
];

const medios = [
  [
    "incubadora-bunker",
    "Un huevo en la incubadora del búnker · Prueba interna",
    "Búnker"
  ],
  [
    "caseta-escotilla",
    "La caseta sobre la escotilla",
    "Búnker"
  ],
  [
    "caseta-tormenta",
    "La madera después de los rayos",
    "Búnker"
  ],
  [
    "caseta-visita",
    "Una noche compartida",
    "Valle"
  ],
  [
    "caseta-llega",
    "Un oso junto a la caseta",
    "Valle"
  ],
  [
    "esquiva-bufalo",
    "Una voltereta a tiempo",
    "Valle"
  ],
  [
    "cabana-rio",
    "La cabaña del pescador",
    "Valle"
  ],
  [
    "cabana-dentro",
    "Una tarde junto a la estufa",
    "Valle"
  ],
  [
    "camara-clasica",
    "Vista clásica en el sendero",
    "Valle"
  ],
  [
    "camara-hombro",
    "El mismo sendero al hombro",
    "Valle"
  ],
  [
    "camara-carrera",
    "A la carrera por el valle",
    "Valle"
  ],
  [
    "camara-perfil",
    "El personaje de perfil",
    "Valle"
  ],
  [
    "personajes",
    "Los cuatro personajes del prototipo de diciembre",
    "Valle"
  ],
  [
    "j17-rueda",
    "La casa del pantano, con su rueda de agua",
    "Valle"
  ],
  [
    "j17-hogar",
    "El laboratorio J-17 por dentro",
    "Valle"
  ],
  [
    "pension",
    "El porche de la pensión de Ana",
    "Valle"
  ],
  [
    "puesto-24",
    "La cabaña del guardabosques",
    "Valle"
  ],
  [
    "pasarela",
    "La pasarela del Junco con el aire limpio",
    "Valle"
  ],
  [
    "casa-pinos",
    "La casa de los pinos al caer la tarde",
    "Valle"
  ],
  [
    "manantial",
    "Un manantial curado junto al lago",
    "Valle"
  ],
  [
    "p24-claro",
    "Luki junto a la fogata de P24",
    "Compañero"
  ],
  [
    "domo-granja",
    "El domo de Venus antes de la reparación",
    "Valle"
  ],
  [
    "peces-lago",
    "Los peces del naufragio",
    "Valle"
  ],
  [
    "p24-cabana",
    "La cabaña de P24-B",
    "Valle"
  ],
  [
    "bosque-oeste",
    "Un claro entre los abetos del oeste",
    "Valle"
  ],
  [
    "paseo",
    "Encuentro en P24",
    "Compañero"
  ],
  [
    "junco",
    "Pantano del Junco · Prototipo",
    "Valle"
  ],
  [
    "bahia",
    "La orilla de la aldea",
    "Valle"
  ],
  [
    "hogar",
    "Al calor del refugio",
    "Búnker"
  ],
  [
    "avion",
    "Los restos del vuelo 72",
    "Valle"
  ],
  [
    "mercado",
    "Una vuelta por el mercado",
    "Valle"
  ],
  [
    "agua",
    "Las cascadas del oasis",
    "Valle"
  ],
  [
    "mirada",
    "Un hocico curioso",
    "Compañero"
  ],
  [
    "espera",
    "A la espera junto a la tienda",
    "Compañero"
  ],
  [
    "trote",
    "Al trote junto al fuego",
    "Compañero"
  ],
  [
    "rastro",
    "Tras una pista en el pantano del Junco",
    "Compañero"
  ],
  [
    "tormenta",
    "Cuando llega la tormenta",
    "Valle"
  ],
  [
    "aerogeneradores",
    "Los molinos de HELIOS",
    "Valle"
  ],
  [
    "campamento",
    "Bajo el toldo del campamento",
    "Valle"
  ],
  [
    "puerto",
    "El muelle de la laguna",
    "Valle"
  ],
  [
    "gas",
    "La estación de gas",
    "Valle"
  ],
  [
    "muralla",
    "La aldea desde las alturas",
    "Valle"
  ],
  [
    "cocina",
    "El comedor y la cocina",
    "Búnker"
  ],
  [
    "invernadero",
    "El huerto bajo tierra",
    "Búnker"
  ],
  [
    "filtros",
    "La sala de filtros",
    "Búnker"
  ],
  [
    "industria",
    "Un taller bajo tierra",
    "Búnker"
  ],
  [
    "dormitorio",
    "Un lugar para descansar",
    "Búnker"
  ],
  [
    "energia",
    "El generador y la batería",
    "Búnker"
  ],
  [
    "piano",
    "Un piano junto a la chimenea",
    "Búnker"
  ],
  [
    "deposito",
    "El depósito de agua",
    "Búnker"
  ],
  [
    "banco",
    "El banco de trabajo",
    "Búnker"
  ],
  [
    "sendero",
    "Un camino entre los pinos",
    "Valle"
  ],
  [
    "calles",
    "En las calles del pueblo",
    "Valle"
  ],
  [
    "niebla",
    "El bosque bajo la niebla",
    "Valle"
  ],
  [
    "explorador",
    "Con la mochila a cuestas",
    "Valle"
  ],
  [
    "pinar",
    "El claro del accidente",
    "Valle"
  ],
  [
    "viento",
    "Al pie de los molinos",
    "Valle"
  ],
  [
    "martillo",
    "Listo para construir",
    "Equipo"
  ],
  [
    "llave",
    "Una llave entre los restos",
    "Equipo"
  ],
  [
    "conserva",
    "Provisiones para el camino",
    "Equipo"
  ],
  [
    "pala",
    "La primera pala",
    "Equipo"
  ],
  [
    "piedra",
    "Piedra en mano",
    "Equipo"
  ],
  [
    "orilla",
    "Las raíces del Junco · Prototipo",
    "Valle"
  ],
  [
    "balizas",
    "El regreso al puente · Prototipo",
    "Valle"
  ]
];

const etapas = [
  [
    "Implementado",
    "CircleCheck",
    [
      [
        "Explorar el valle",
        "Sigue la misión en el mapa, marca rutas y escucha los aullidos para reconocer manadas. En el puesto P24-B puedes recuperar piezas del generador con la llave inglesa. Si mueres, abre el mapa con M y busca «Tus cosas» para recuperar lo perdido.",
        "valle",
        "exploracion"
      ],
      [
        "Excavar y reforzar",
        "Excava salas y conecta pisos con escaleras. Usa B para buscar y colocar piezas. El martillo sirve para reforzar paredes y blindar tabiques.",
        "base",
        "excavacion"
      ],
      [
        "Cultivar y cocinar",
        "Cada cultivo tiene sus propias necesidades de riego. Las misiones del huerto te guían hasta la primera cosecha.",
        "base",
        "cultivos"
      ],
      [
        "Aire y energía",
        "Enciende el filtro de aire, revisa el cartucho y alimenta la lámpara para completar el objetivo. La escotilla responde con el cable en la mano. Si la energía escasea, las baterías pueden seguir cargándose hasta que el taller vuelva a funcionar.",
        "base",
        "suministros"
      ],
      [
        "Restaurar la red eólica",
        "Repara el molino averiado con la llave y recupera el suministro de la estación para recargar baterías.",
        "helios",
        "red-eolica"
      ],
      [
        "Agua potable sin electricidad",
        "Beber agua del río sin tratar cuesta 5 de vida y suma 18 de toxicidad. Excava a seis metros de profundidad o más y conecta una bomba manual, un depósito y un filtro. Comprueba que el agua sea potable antes de llenar botellas.",
        "base",
        "agua-potable"
      ],
      [
        "Centro de control",
        "Consulta el plano, las reservas y la cámara de entrada. Revisa el consumo de los circuitos, da prioridad a los equipos esenciales y localiza grietas o filtros.",
        "base",
        "centro-de-control"
      ],
      [
        "Habitaciones del búnker",
        "Delimita zonas y mejora sus instalaciones hasta el nivel III. Cada habitación tiene accesorios propios de madera, tela y metal. El equipo y la energía disponible determinan qué beneficios se mantienen activos.",
        "base",
        "habitaciones"
      ],
      [
        "Investigación y tecnología",
        "Recupera planos y estudia componentes para avanzar por cinco rangos. Los avisos de investigación duran diez segundos y te indican dónde consultar tu progreso.",
        "base",
        "tecnologia"
      ],
      [
        "Industria del refugio",
        "Minería por profundidad, cinco máquinas con mecanismos animados y avisos de avería, y control automático de energía, puertas y luces.",
        "base",
        "industria"
      ],
      [
        "Fabricación y almacén",
        "Fija la receta que prefieras y sigue sus ingredientes, incluso si hay varias formas de fabricar la misma pieza. Prepara componentes, usa materiales de cajas cercanas y guarda objetos iguales sin vaciar la barra rápida.",
        "base",
        "taller-y-almacen"
      ],
      [
        "Reciclaje en el pueblo",
        "Desmonta seis tipos de aparatos con la llave inglesa y recicla botellas vacías. Usa el plástico para fabricar cables, cinta aislante, sellador, tubos de riego, bidones y cajas estancas.",
        "valle",
        "reciclaje-domestico"
      ],
      [
        "El primer refugio",
        "Sigue los pasos del refugio con J. Al conseguir una herramienta, pulsa F1 para ver cómo usarla en tres pasos ilustrados. Los contadores marcan en verde los materiales reunidos. Busca las doce piedras junto al avión antes de que lleguen osos y lobos al amanecer del segundo día. Si reapareces fuera en plena tormenta, tienes dos minutos de aire de reserva.",
        "valle",
        "primer-refugio"
      ],
      [
        "Conservas en primera persona",
        "Reconoce los frijoles, la pasta, la sopa y las lentejas por su etiqueta. Si tienes hambre y te falta vida, elige sopa o lentejas. Al terminar de comer con la cuchara, guarda la lata para reciclarla en la mesa de trabajo.",
        "valle",
        "conservas"
      ],
      [
        "Trueque en Los Adaptados",
        "Busca el mercado junto al lago del noreste, fuera de la muralla. Revisa la oferta diaria, cambia cosechas por gas y consulta los precios con J. Desmantela el generador de Bruno con la llave inglesa para conseguir dos cables y tres piezas de chatarra y acceder al encargo de Ramiro.",
        "valle",
        "los-adaptados"
      ],
      [
        "El equipaje del vuelo 72",
        "Busca 30 maletas, mochilas y bolsos que cambian de lugar en cada partida nueva. Una vez vacíos, no se rellenan. Puedes encontrar un casco con linterna y un traje usado que Viktor repara a cambio de dos selladores.",
        "valle",
        "equipaje-vuelo-72"
      ],
      [
        "Pescar en el muelle",
        "Usa una baya como cebo y recoge el sedal cuando baje la boya. Elige entre asar la trucha, cocinar un caldo con papa o cambiar la captura por semillas para el huerto.",
        "valle",
        "pesca-muelle"
      ],
      [
        "Gas natural para el búnker",
        "Usa el gas para cocinar, calentar agua, recuperar energía junto al calefactor o acelerar el huerto y el horno. El rango Aliado desbloquea el generador de gas. Con el pozo en servicio y el rango Protector, puedes instalar una toma y pagar tres entregas con 12 lechugas y 18 papas.",
        "base",
        "gas-del-bunker"
      ],
      [
        "La última guardia",
        "La nota del campamento abre una ruta hacia la ciudad. Recupera el receptor, vuelve a la mesa del refugio y escucha el canal de P24. Lleva el walkie cuando salgas a explorar.",
        "helios",
        "radio-p24"
      ],
      [
        "El búnker por dentro",
        "Los muebles, adornos, filtros y depósitos tienen iconos y vistas de construcción que muestran el modelo que vas a colocar.",
        "base",
        "hogar-kova"
      ],
      [
        "Cámara y controles",
        "Alterna entre la vista clásica y la cámara al hombro. Ajusta la altura, la distancia y el brillo.",
        "valle",
        "valle-v2"
      ],
      [
        "Un valle de sonidos",
        "Escucha los pasos, la radio, los animales y las señales de salud baja.",
        "valle",
        "voz-valle"
      ]
    ]
  ],
  [
    "En pruebas",
    "CircleDot",
    [
      [
        "Ecos de la tormenta",
        "Descubre ocho pollitos en el diario y aprende a fabricar una incubadora para tu búnker.",
        "base",
        "ecos-de-la-tormenta"
      ],
      [
        "Construir en la superficie",
        "Levanta una caseta sobre la escotilla, pieza a pieza. Las tormentas la gastan y puedes repararla o reforzarla con metal.",
        "base",
        "techo-sobre-la-escotilla"
      ],
      [
        "Visitas en la tormenta",
        "Un animal llama a la puerta. Mira por la mirilla y decide si le abres.",
        "valle",
        "alguien-llama-a-la-puerta"
      ],
      [
        "Esquivar a tiempo",
        "Rueda hacia un lado cuando embista el búfalo y contraataca mientras está aturdido.",
        "valle",
        "rueda-a-tiempo"
      ],
      [
        "Liam y su compañera",
        "Elige los rasgos de la cara y combina los colores del sombrero, el pantalón y las botas.",
        "valle",
        "vuelve-liam"
      ],
      [
        "Espacio en disco en Windows",
        "Comparamos las texturas de cerca y medimos cuánto ocupa el valle una vez instalado.",
        "valle",
        "una-calle-mas-ligera"
      ],
      [
        "KOVA Lite en Android",
        "Prueba individual por invitación de Firebase. Consulta #kova-android en Discord.",
        "valle",
        "kova-lite-android"
      ],
      [
        "KOVA Lite en iPhone",
        "Prueba para una persona en horizontal mediante TestFlight.",
        "valle",
        "kova-lite-iphone"
      ],
      [
        "El paso en las pendientes",
        "Las botas se adaptan a la cuesta y la zancada cambia con la velocidad. También probamos cómo caminas agachado y cómo pateas al bucear.",
        "valle",
        "botas-en-la-cuesta"
      ],
      [
        "Las voces del valle",
        "HELIOS da prioridad a las alertas. Las voces tienen subtítulos y volumen propio.",
        "helios",
        "voces-del-valle"
      ],
      [
        "El claro de P24",
        "Estamos probando los árboles talables, la visibilidad de los accesos y la fluidez al girar la cámara en el campamento.",
        "valle",
        "regreso-a-p24"
      ],
      [
        "La granja del domo",
        "Limpia los cristales, repón los paneles y recupera la energía del generador P72 para regar ocho camas de cultivo.",
        "valle",
        "semillas-de-venus"
      ],
      [
        "Pesca con caña en pareja",
        "Estamos comprobando que los dos jugadores vean el lanzamiento, las burbujas y la captura sin duplicar las recompensas.",
        "coop",
        "burbujas-en-el-lago"
      ],
      [
        "Pantano del Junco",
        "En una copia del valle probamos el cruce entre islotes y una radio que ilumina el regreso. Queda medir el rendimiento y revisar el paso del perro lobo.",
        "valle",
        "pantano-del-junco"
      ],
      [
        "Bases de varios pisos",
        "Medimos cuánto aguantan las baterías y los filtros, y comprobamos que las conexiones se conserven al cargar la partida.",
        "base",
        "base-multinivel"
      ],
      [
        "Dos en la misma red",
        "El prototipo comparte el inicio de la partida, la hora y el movimiento. En una prueba local de reingreso, el invitado volvió junto al anfitrión con los materiales recogidos desde el último autoguardado.",
        "coop",
        "red-local"
      ],
      [
        "El misterio de HELIOS",
        "La ruta del primer capítulo se completó en una prueba de Windows con guardado y regreso tras el cierre. Estamos revisando la orientación, el combate y la recuperación de equipo para una primera partida sin guía.",
        "helios",
        "misterio-helios"
      ],
      [
        "Partidas por internet",
        "El invitado puede escribir la dirección del anfitrión para unirse. Probamos la conexión y el regreso tras un corte con un segundo jugador simulado. Falta probarlo en dos computadoras desde redes distintas.",
        "coop",
        "internet"
      ],
      [
        "Un mundo compartido",
        "Los dos comparten galerías, puertas, cables, cajas, tormentas y la red de HELIOS‑7. En pruebas locales coincidieron el botín, el desgaste del traje, la luz del mercado y el progreso de «El último pozo». Cada jugador conserva su mochila, su salud y sus trueques. Queda probar la apertura simultánea de maletas y la reconexión en dos PC.",
        "coop",
        "mundo-compartido"
      ],
      [
        "Paneles para cada habitación",
        "Prueba distintos acabados en el búnker. Puedes elegir madera envejecida, acero galvanizado o dejar la pared a la vista. Cada sala conserva su propio estilo.",
        "base",
        "paneles-habitaciones"
      ],
      [
        "Ráfagas durante la tormenta",
        "En la superficie estamos probando cambios en la cantidad y el movimiento de las partículas para que se distinga cuándo arrecia el viento durante el temporal.",
        "valle",
        "rafagas-temporal"
      ],
      [
        "El regreso tras una caída",
        "El mapa y una señal de luz te ayudan a recuperar tus cosas. Estamos probando la salida del río, las escaleras, los lugares de reaparición y el regreso a una zona despejada tras guardar y volver a entrar.",
        "valle",
        "regreso-al-valle"
      ],
      [
        "El perro lobo de P24",
        "Cúralo, dale agua potable y comida. Puede seguirte o esperar sentado. Una huella en el mapa permite encontrarlo. La prueba individual conservó el vínculo y el lugar de espera al cargar la partida.",
        "valle",
        "perro-lobo"
      ],
      [
        "Viajar con el perro lobo",
        "El perro adapta el paso a la distancia. Queda probar a fondo la recuperación si se queda atrás, el aviso ante depredadores, las orillas y la entrada al búnker.",
        "valle",
        "perro-rutas"
      ],
      [
        "El cepillo del domo",
        "Comparte las mejoras del cepillo y pule los cristales después de una tormenta si te apetece.",
        "valle",
        "cepillo-p72"
      ],
      [
        "El patio de las gallinas",
        "Las gallinas silvestres ya entran en la jaula. Puedes acogerlas tras curarlas y dejar un huevo en el nido para que nazca un pollito.",
        "valle",
        "doce-nidos"
      ]
    ]
  ],
  [
    "En el plan",
    "CircleDashed",
    [
      [
        "Nuevas rutas",
        "Queremos abrir más caminos y dar motivos para explorar los edificios abandonados.",
        "valle",
        "rutas"
      ],
      [
        "Un compañero con nombre propio",
        "Queremos poder elegir su nombre, verlo crecer, acariciarlo y preparar un rincón del búnker con cama, comedero, agua y juguetes.",
        "base",
        "perro-vinculo"
      ],
      [
        "Olfato, sigilo y confianza",
        "Queremos entrenar el olfato siguiendo rastros de supervivientes, practicar el sigilo y explorar órdenes para buscar, alertar, proteger y volver al refugio. También estudiamos cómo dar esas órdenes con un menú radial.",
        "valle",
        "perro-entrenamiento"
      ],
      [
        "Cuidarlo durante la tormenta",
        "Estamos valorando un arnés con alforjas, una máscara con filtros y un botiquín. Queremos que puedas decidir cuándo salir juntos y cómo rescatarlo si resulta herido. Las consecuencias según la dificultad siguen abiertas.",
        "valle",
        "perro-tormentas"
      ]
    ]
  ]
];

const guia = [
  [
    "CloudLightning",
    "¿Cómo funcionan las tormentas?",
    "Durante las ventanas de aire limpio puedes salir a explorar. Al recibir la alerta, regresa al búnker, cierra la escotilla y vigila el aire. Si tienes generadores encendidos, los filtros también tendrán que ocuparse del humo."
  ],
  [
    "Pickaxe",
    "¿Qué puedo construir?",
    "Excava con la pala, refuerza las galerías con el martillo y conecta los niveles con escaleras. Añade una cama, un taller, luz, depósitos y cultivos. Cada aparato conectado compite por la energía disponible."
  ],
  [
    "Compass",
    "¿Qué hay en la superficie?",
    "El pueblo del puente, la cabaña del pescador, el puesto P24-B y los aerogeneradores de HELIOS-7. El mapa permite seguir la misión activa y marcar tus propios puntos de interés."
  ],
  [
    "Radio",
    "¿Cuándo se podrá jugar?",
    "El playtest ya está abierto en PC con Windows de 64 bits: la descarga está en nuestro Discord. Después vendrá la beta oficial, que queremos lanzar en Steam. Todavía no hay fecha."
  ]
];
