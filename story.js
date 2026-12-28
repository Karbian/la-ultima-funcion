const opening=[
 ['phone','Puerto Bruma  ·  23:17','La llamada','«Detective, soy Julián Leal. Estoy en el palco seis del Rialto. Tengo la foto entera. Se la voy a dar a…»','Oigo un golpe seco. Luego, el ruido de algo que cae al agua. Al otro lado de la línea, un público rompe en aplausos.'],
 ['lluvia','Cine Rialto  ·  23:31','La última función','Llego empapado. El portero ya ha dejado salir al público. Le enseño mi placa y cierra la reja.','En el palco encuentro a Julián, fotógrafo de El Faro, muerto de un golpe en la sien. El cable del auricular dibuja una espiral negra sobre la alfombra.'],
 ['cine','Palco seis  ·  23:42','Un secreto bajo el hielo','Saco un caballo de bronce de la cubitera de champaña. Hay sangre en la base. Lo fotografío sobre el terciopelo antes de guardarlo.','Solo yo sé dónde estaba el arma. También recojo un sobre roto y una foto. En la cabina descubro un extraño empalme en la película. Tres personas siguen en el cine.']
]
const clues=[
 ['Sobre rasgado','Lleva un beso de carmín y una frase escrita a lápiz. «Si la publicas, te juro que te mato». Estaba en el bolsillo de Julián.'],
 ['Caballo de bronce','La base encaja con la herida. Lo encontré sumergido en la cubitera del palco. Al mostrar la foto del caballo, mantendré en secreto dónde lo hallé.'],
 ['Película empalmada','Una cinta adhesiva une el final del tercer rollo con el inicio del cuarto. La hoja de proyección marca el cambio a las 23:17.'],
 ['Foto del incendio','Una bodega del puerto en llamas. La foto está recortada por la derecha. Al dorso, con letra de Julián, se lee «El negativo completo está aquí».']
]
const cast=[
 {name:'Vera Solís',role:'Cantante',place:'Camerino',intro:'¿Le importa si me quito los zapatos? Llevo dos horas cantando en el bar y ahora tengo que aprender a decir «Julián ha muerto» sin que se me quiebre la voz.',
 questions:['¿Dónde estaba a las 23:17?','¿Qué relación tenía con Julián?'],
 answers:[
 'Cantaba el último bolero en el bar. La emisora lo transmitió en vivo. A mitad del estribillo se me cayó un arete y lo oí rebotar en el piano. Eso también salió al aire.',
 'Íbamos a casarnos. Una noche me enseñó dos copias de la misma fotografía. En una había un hombre que en la otra desaparecía. Le pregunté cuánto le pagaban por hacer magia.',
 'Sí, el beso es mío. La amenaza también. Le mandé ese sobre hace un mes, cuando quiso vender una foto de mi hermana saliendo de la clínica. Destruimos el negativo juntos.',
 'Es el premio de Inés. De niña lo montaba a escondidas por el escritorio. Esta tarde lo vi sujetando una pila de papeles en la cabina de proyección.',
 'Durante la prueba de sonido oí a Tomás pedirle al acomodador que lo dejara solo. Tenía dos rollos en el suelo. Me llamó la atención porque siempre regaña a quien deja una película en el piso.',
 'Es la foto que salió en El Faro. En la copia grande se veía a Inés saliendo con una lata de gasolina. Julián se quedó con el dinero y un vigilante acabó en la cárcel.'
 ],follow:'¿Por qué iba a entregar la foto esta noche?',extra:'Esta mañana murió el vigilante en prisión. Julián llegó al bar con los ojos hinchados. Dijo que iba a devolverle su apellido a una familia. A veces el remordimiento también llega tarde.'},
 {name:'Tomás Ríos',role:'Proyeccionista',place:'Cabina de proyección',intro:'No toque esa bobina, detective. Cuando se desenrolla una película, uno se pasa la noche de rodillas tratando de poner todo en su sitio.',
 questions:['¿Dónde estaba a las 23:17?','¿Conocía al fotógrafo?'],
 answers:[
 'Aquí, entre los dos proyectores. A las 23:17 hice el cambio del tercer rollo al cuarto, a mano, como siempre. Si me hubiera ido, la pantalla habría quedado en blanco.',
 'Conocía su firma. En mi casa recortábamos sus fotos del periódico. Mi madre aún tiene una guardada en el cajón de los cubiertos, con los cuchillos.',
 'Vera le gritó eso mismo hace un mes en la escalera. El viejo se rio en su cara. Si me pregunta a mí, de todos los que estamos aquí, ella era la única que todavía lo quería.',
 'Lo usábamos de pisapapeles. No se haga ilusiones con las huellas, detective. Con tanto hielo, a estas horas el agua ya se las habrá llevado.',
 'Bueno, sí, los uní en una bobina grande. El segundo proyector está averiado. Pero me quedé vigilando la cinta. Un empalme malo puede quemar la película en un segundo.',
 'El vigilante era mi hermano Simón. Lo condenaron con esa foto y hoy me devolvieron su ropa en una bolsa. Julián me citó en el palco. Le dije que no iría.'
 ],follow:'¿Quién le habló del hielo?',extra:'Yo… Desde aquí se ven los palcos. Pude ver la cubitera. Bueno, el seis queda detrás de esa columna, pero en todos sirven champaña. ¿Podemos abrir una ventana?'},
 {name:'Inés Vidal',role:'Gerente',place:'Oficina de gerencia',intro:'La policía siempre llega cuando ya se ha vendido la última entrada. Tome asiento. Va a querer saber por qué un hombre al que detestaba tenía un palco gratis.',
 questions:['¿Dónde estaba a las 23:17?','¿Por qué le regaló un palco?'],
 answers:[
 'En la taquilla, con el portero. Contamos los billetes dos veces porque faltaban veinte pesos. Cuando aplaudieron seguíamos buscando. Estaban debajo de la caja.',
 'Me lo pidió a cambio de su silencio. Llevaba cinco años pagando por ese silencio. Esta noche me llamó para decirme que habíamos terminado.',
 'Vera sella así hasta las cuentas de la lavandería. Hace un mes tuve que separarlos. Esta noche no la vi salir del bar hasta que se encendieron las luces.',
 'Mi primer premio como exhibidora. Se lo presté a Tomás cuando se dañó el ventilador de la cabina y hubo que abrir las ventanas. Si no, los partes de taquilla salían volando.',
 'El segundo proyector lleva tres días sin lámpara. Yo misma firmé la orden. Con los dos rollos unidos, la cabina podía quedarse sola casi cuarenta minutos. El palco seis está a doce pasos.',
 'Aquella bodega era mía. Julián cortó un pedazo de la foto y cobró por ello. Usted ha venido a investigar una muerte, detective. Si quiere hablar del seguro, llame a mi abogado.'
 ],follow:'¿Quién sabía que Julián iba al palco seis?',extra:'Tomás. Le entregué la llave de servicio a las diez para que le llevara un teléfono a Julián. Hace un rato encontré la llave en mi escritorio, envuelta en un pañuelo mojado.'}
]
const endings=[
 ['La voz en el disco','El sobre basta para que ordene detener a Vera. Al salir, se agacha a recoger algo entre los adoquines. Es el segundo arete.','Al amanecer llega la grabación de la radio. Oigo su voz, el golpecito sobre el piano y, al fondo, los mismos aplausos que escuché por teléfono.','Cuando vuelvo al cine, la cabina está vacía. Vera sale libre al mediodía. Durante años, cada vez que canta aquel bolero en la radio, apago el aparato.'],
 ['El último fotograma','Le pido a Tomás que me enseñe el cambio de rollo. La película pasa sola de una escena a otra. En el silencio de la cabina, dejo el caballo sobre la mesa.','«Iba a decirme que lo sentía. Cinco años esperando esas palabras y, cuando las dijo, le pegué. Hundí el caballo en el hielo. Pensé que me daría tiempo de volver antes de los aplausos».','Tomás entrega el negativo escondido en la bobina. La imagen completa abre una investigación contra Inés y limpia el nombre de Simón Ríos. En la primera plana de El Faro, por fin, cabe la fotografía entera.'],
 ['El precio del silencio','Inés escucha mi acusación sin pestañear. Pide un cigarrillo, una hoja y una pluma. Al acabar ha firmado una confesión de tres páginas.','Leo dos veces. Admite que incendió su bodega para cobrar el seguro y que pagó a Julián para recortar la foto. Del golpe en el palco, ni una palabra. El portero confirma que estaba con él.','Al volver a la cabina huelo a película quemada. Entre las cenizas queda un pedazo de negativo. Se ve la mano de una mujer con una lata de gasolina. He resuelto un crimen de hace cinco años. El de esta noche sigue abierto.']
]
