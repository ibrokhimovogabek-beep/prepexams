/* PrepExams — DELE A1 (v2020 formatida) tinglash va gapirish bazasi.
   Matnlar mualliflik: PrepExams uchun maxsus yozilgan, rasmiy imtihon matnlari emas.
   t1: [dialog, savol, [to'g'ri, xato, xato], izoh]
   t2: {m:[[xabar, to'g'ri variant], ...5], x:[3 ta ortiqcha variant]}
   t3: {who, intro, s:[[boshlanish, davomi], ...8], x:[3 ta ortiqcha davom]}
   t4: {intro, d:[[gapiruvchi, gap], ...], g:[[bo'sh joyli gap, javob], ...7], x:[3 ta ortiqcha so'z]} */
PX.dele = { listen: [
{ id: "L1", title: "1-variant · Kundalik hayot",
t1: [
 [[["A","Perdone, ¿dónde está la farmacia?"],["B","Está en la calle Mayor, al lado del banco."],["A","Muchas gracias."]], "¿Dónde está la farmacia?", ["Al lado del banco","Al lado del supermercado","Enfrente de la estación"], "\"al lado del banco\" — bank yonida."],
 [[["A","¿Qué quieres tomar?"],["B","Un zumo de naranja, por favor. No me gusta el café."]], "¿Qué va a tomar?", ["Un zumo de naranja","Un café","Un té con leche"], "Kofe yoqmaydi — apelsin sharbati."],
 [[["A","¿A qué hora sale el autobús para Toledo?"],["B","A las diez y media."],["A","¿Y el siguiente?"],["B","A las doce."]], "¿A qué hora sale el primer autobús?", ["A las 10:30","A las 12:00","A las 10:00"], "\"diez y media\" = 10:30."],
 [[["A","Hola, ¿cuánto cuestan estas manzanas?"],["B","Dos euros el kilo."],["A","Pues quiero dos kilos."]], "¿Cuánto paga la mujer?", ["Cuatro euros","Dos euros","Doce euros"], "2 kg × 2 € = 4 €."],
 [[["A","¿Vamos al cine esta tarde?"],["B","Hoy no puedo, tengo clase de inglés. ¿Mañana?"],["A","Vale, mañana."]], "¿Cuándo van al cine?", ["Mañana","Esta tarde","El sábado"], "Bugun ingliz tili darsi bor — ertaga."]
],
t2: { m: [
 ["Señores pasajeros, el tren con destino a Sevilla sale de la vía cuatro.", "Una estación de tren"],
 ["Hola, soy Marta. Estoy en el médico. Llego tarde a la reunión. Hasta luego.", "Una persona que llega tarde"],
 ["Atención, clientes: hoy toda la fruta tiene un veinte por ciento de descuento.", "Ofertas en un supermercado"],
 ["El museo cierra en quince minutos. Por favor, vayan a la salida.", "Un museo que va a cerrar"],
 ["Buenos días. Mañana no hay clase de matemáticas. El profesor está enfermo.", "Una clase cancelada"]
], x: ["Un restaurante nuevo", "Un vuelo con retraso", "Una tienda de ropa"] },
t3: { who: "Lucía", intro: "Lucía habla de su vida.", s: [
 ["Me llamo Lucía y", "soy de Valencia."],
 ["Ahora vivo en Madrid", "con dos amigas."],
 ["Trabajo en una escuela", "y soy profesora de música."],
 ["Todas las mañanas", "voy al trabajo en metro."],
 ["Por la tarde,", "estudio alemán en una academia."],
 ["Los fines de semana", "me gusta ir a la montaña."],
 ["Mi hermano Pablo", "vive en Londres."],
 ["En verano", "voy a la playa con mi familia."]
], x: ["trabaja en un hospital.", "como en un restaurante chino.", "tengo un perro pequeño."] },
t4: { intro: "Ana y Luis hablan de una fiesta.", d: [
 ["Ana","Hola, Luis. ¿Vienes a mi fiesta de cumpleaños?"],
 ["Luis","¡Claro! ¿Cuándo es?"],
 ["Ana","El sábado, a las ocho de la tarde."],
 ["Luis","¿Dónde? ¿En tu casa?"],
 ["Ana","No, en un restaurante italiano cerca de la plaza. Se llama Roma."],
 ["Luis","¡Qué bien! Me encanta la pizza. ¿Cuántas personas van?"],
 ["Ana","Unas quince: mis amigos de la universidad y mi familia."],
 ["Luis","¿Qué te regalo? ¿Un libro?"],
 ["Ana","No, tengo muchos libros. Me gusta mucho la música."],
 ["Luis","Entonces, un disco de jazz. ¿Voy con mi novia?"],
 ["Ana","Sí, claro. ¿Cómo se llama?"],
 ["Luis","Se llama Elena. Es médica y es muy simpática."],
 ["Ana","Perfecto. Y después de la cena vamos a bailar."],
 ["Luis","¿Necesitas ayuda con algo? Puedo llegar antes."],
 ["Ana","Sí, gracias. ¿Puedes traer unas velas para la tarta? La tarta es de chocolate y fresa."],
 ["Luis","Claro. ¿Cuántos años cumples?"],
 ["Ana","Veintiuno. Mis padres vienen desde Toledo para la fiesta."],
 ["Luis","¡Qué bonito! Entonces nos vemos allí. Elena y yo vamos en metro."],
 ["Luis","¡Genial! Hasta el sábado."]
], g: [
 ["La fiesta es el ___.", "sábado"],
 ["La fiesta empieza a las ___.", "ocho"],
 ["El restaurante es ___.", "italiano"],
 ["En la fiesta hay unas ___ personas.", "quince"],
 ["A Ana le gusta mucho la ___.", "música"],
 ["Luis va a regalar un disco de ___.", "jazz"],
 ["La novia de Luis es ___.", "médica"]
], x: ["domingo", "nueve", "profesora"] }
},
{ id: "L2", title: "2-variant · Shahar va xaridlar",
t1: [
 [[["A","¿Tienes hermanos?"],["B","Sí, tengo una hermana. Se llama Sara y tiene doce años."]], "¿Cuántos años tiene Sara?", ["12","2","20"], "\"doce\" = 12."],
 [[["A","Buenos días, quiero una camiseta."],["B","¿De qué color?"],["A","Azul, por favor. Talla mediana."]], "¿Qué compra el hombre?", ["Una camiseta azul","Una camisa blanca","Unos pantalones azules"], "Camiseta, ko'k rang."],
 [[["A","¿Cómo vas a la universidad?"],["B","Normalmente en bicicleta, pero cuando llueve, en autobús."]], "¿Cómo va normalmente a la universidad?", ["En bicicleta","En autobús","A pie"], "\"Normalmente\" — odatda velosipedda."],
 [[["A","¿Qué tiempo hace hoy en Barcelona?"],["B","Hace sol y mucho calor, treinta grados."]], "¿Qué tiempo hace en Barcelona?", ["Hace sol","Llueve","Hace frío"], "Quyoshli va issiq."],
 [[["A","Necesito comprar pan."],["B","Hay una panadería en la esquina, enfrente del parque."]], "¿Dónde está la panadería?", ["Enfrente del parque","Dentro del parque","Al lado del hospital"], "\"enfrente de\" — qarshisida."]
],
t2: { m: [
 ["Bienvenidos al vuelo seiscientos dos con destino a Roma. Por favor, apaguen los teléfonos.", "Un avión"],
 ["La biblioteca abre hoy a las diez porque hay una reunión de profesores.", "Cambio de horario en la biblioteca"],
 ["Pedro, soy mamá. La cena está en la nevera. Vuelvo a las once. Un beso.", "Un mensaje de una madre"],
 ["Se busca camarero para restaurante en el centro. Llame al seis, cero, dos...", "Una oferta de trabajo"],
 ["Atención, el partido de fútbol empieza en cinco minutos. Por favor, siéntense.", "Un estadio"]
], x: ["Una farmacia de guardia", "Un concierto de rock", "Un hotel con piscina"] },
t3: { who: "Javier", intro: "Javier habla de su día.", s: [
 ["Me levanto todos los días", "a las siete."],
 ["Primero me ducho", "y después desayuno café con tostadas."],
 ["Salgo de casa", "a las ocho menos cuarto."],
 ["Trabajo en una oficina", "en el centro de la ciudad."],
 ["A las dos", "como con mis compañeros."],
 ["Por la tarde", "juego al tenis con un amigo."],
 ["Ceno con mi mujer", "a las nueve de la noche."],
 ["Antes de dormir", "leo un libro en la cama."]
], x: ["voy al dentista.", "en el norte de España.", "a las seis de la mañana."] },
t4: { intro: "Carmen y Diego hablan de un piso.", d: [
 ["Diego","Carmen, ¿qué tal tu piso nuevo?"],
 ["Carmen","¡Muy bien! Es grande y tiene mucha luz."],
 ["Diego","¿Cuántas habitaciones tiene?"],
 ["Carmen","Tres habitaciones, un salón, una cocina y dos baños."],
 ["Diego","¿Y dónde está?"],
 ["Carmen","En el barrio de Salamanca, cerca del metro."],
 ["Diego","¿Vives sola?"],
 ["Carmen","No, vivo con mi prima Isabel. Ella estudia arquitectura."],
 ["Diego","¿Es caro?"],
 ["Carmen","Un poco. Pagamos novecientos euros al mes, pero entre dos personas está bien."],
 ["Diego","¿Tiene terraza?"],
 ["Carmen","Sí, una terraza pequeña. Allí desayunamos los domingos."],
 ["Diego","¡Qué bonito! ¿Cuándo hacemos una cena allí?"],
 ["Diego","¿Y los muebles? ¿El piso tiene muebles?"],
 ["Carmen","Sí, tiene camas, armarios y un sofá muy cómodo. Solo compramos una mesa para el salón."],
 ["Diego","¿Y los vecinos?"],
 ["Carmen","Son muy amables. Al lado vive una señora mayor con dos gatos."],
 ["Diego","Me alegro mucho. Yo todavía vivo con mis padres."],
 ["Carmen","El viernes, si quieres. Trae postre."]
], g: [
 ["El piso tiene ___ habitaciones.", "tres"],
 ["El piso está cerca del ___.", "metro"],
 ["Carmen vive con su ___.", "prima"],
 ["Isabel estudia ___.", "arquitectura"],
 ["El piso cuesta ___ euros al mes.", "novecientos"],
 ["Los domingos desayunan en la ___.", "terraza"],
 ["La cena es el ___.", "viernes"]
], x: ["dos", "hermana", "jardín"] }
},
{ id: "L3", title: "3-variant · O'qish va ish",
t1: [
 [[["A","¿Cuál es tu número de teléfono?"],["B","Es el seis, cuatro, cinco, treinta y dos, diecisiete."]], "¿Cuál es el final del número?", ["32 17","23 70","32 70"], "treinta y dos (32), diecisiete (17)."],
 [[["A","¿Qué haces los domingos?"],["B","Normalmente visito a mis abuelos y comemos juntos."]], "¿Qué hace los domingos?", ["Come con sus abuelos","Va al gimnasio","Trabaja en casa"], "Bobosi va buvisi bilan tushlik."],
 [[["A","Perdona, ¿la clase de español es en el aula tres?"],["B","No, hoy es en el aula siete, en el segundo piso."]], "¿Dónde es la clase hoy?", ["En el aula 7","En el aula 3","En el aula 2"], "Bugun 7-xonada."],
 [[["A","¿Qué te pasa?"],["B","Me duele la cabeza. Voy a tomar una aspirina."]], "¿Qué le pasa?", ["Le duele la cabeza","Le duele el estómago","Tiene frío"], "doler: me duele la cabeza — boshim og'riyapti."],
 [[["A","¿Quieres pescado o carne?"],["B","Pescado, por favor. Y una ensalada."]], "¿Qué va a comer?", ["Pescado y ensalada","Carne y ensalada","Pescado y patatas"], ""]
],
t2: { m: [
 ["Último aviso: la tienda cierra a las nueve. Por favor, pasen por caja.", "Una tienda que va a cerrar"],
 ["Hola, Ana. Soy Luis. No tengo las llaves de casa. ¿Dónde estás?", "Un problema con las llaves"],
 ["Este fin de semana, conciertos gratis en el parque del Retiro.", "Música en el parque"],
 ["El autobús número cinco no funciona hoy por obras en la calle.", "Un problema con el transporte"],
 ["Clase de yoga para principiantes los martes y jueves a las siete.", "Una actividad deportiva"]
], x: ["Una fiesta de cumpleaños", "Un restaurante italiano", "Un examen de español"] },
t3: { who: "Sofía", intro: "Sofía habla de sus estudios.", s: [
 ["Tengo veinte años y", "estudio medicina."],
 ["Mi universidad", "está en Salamanca."],
 ["Tengo clase", "de lunes a viernes."],
 ["Mi asignatura favorita", "es la biología."],
 ["En mi clase", "hay treinta estudiantes."],
 ["Mi mejor amiga", "se llama Clara y es de México."],
 ["Por la noche,", "estudio en la biblioteca."],
 ["En el futuro", "quiero trabajar en un hospital de niños."]
], x: ["juego al fútbol.", "está en Barcelona.", "es muy aburrida."] },
t4: { intro: "Raúl y Teresa hablan de las vacaciones.", d: [
 ["Teresa","Raúl, ¿adónde vas de vacaciones este verano?"],
 ["Raúl","Voy a Argentina con mi hermano."],
 ["Teresa","¡Qué bien! ¿Cuántos días?"],
 ["Raúl","Dos semanas. Primero vamos a Buenos Aires y luego a la montaña."],
 ["Teresa","¿Vais en avión?"],
 ["Raúl","Sí, claro, es muy lejos. El vuelo dura trece horas."],
 ["Teresa","¿Y dónde dormís?"],
 ["Raúl","En Buenos Aires, en casa de mi tía. En la montaña, en un hotel."],
 ["Teresa","¿Qué vais a hacer allí?"],
 ["Raúl","Visitar museos, comer carne y bailar tango."],
 ["Raúl","¿Y tú, Teresa?"],
 ["Teresa","Yo me quedo en Madrid. Tengo que trabajar en agosto."],
 ["Raúl","¿No tienes vacaciones en verano?"],
 ["Teresa","Sí, en septiembre. Voy a ir a la playa con mis amigas, a Valencia."],
 ["Raúl","Valencia es muy bonita. ¿Vais en coche?"],
 ["Teresa","No, en tren. Es más cómodo y no es caro."],
 ["Raúl","¡Qué pena que no vienes en agosto! Te traigo un regalo."]
], g: [
 ["Raúl va de vacaciones con su ___.", "hermano"],
 ["Las vacaciones duran dos ___.", "semanas"],
 ["Van a viajar en ___.", "avión"],
 ["El vuelo dura ___ horas.", "trece"],
 ["En Buenos Aires duermen en casa de su ___.", "tía"],
 ["Allí quieren bailar ___.", "tango"],
 ["Teresa trabaja en ___.", "agosto"]
], x: ["tren", "julio", "salsa"] }
},
{ id: "L4", title: "4-variant · Ovqat va bo'sh vaqt",
t1: [
 [[["A","¿A qué hora abre el banco?"],["B","A las ocho y media, y cierra a las dos."]], "¿A qué hora abre el banco?", ["8:30","2:00","8:00"], "ocho y media = 8:30."],
 [[["A","¿Qué deporte practicas?"],["B","Nado tres días a la semana en la piscina municipal."]], "¿Qué deporte practica?", ["Natación","Fútbol","Tenis"], "nadar — suzmoq."],
 [[["A","Mamá, ¿dónde están mis gafas?"],["B","Encima de la mesa de la cocina."]], "¿Dónde están las gafas?", ["En la mesa de la cocina","Debajo de la cama","En el baño"], "encima de — ustida."],
 [[["A","¿Cuánto es todo?"],["B","Son quince euros con cincuenta."]], "¿Cuánto cuesta?", ["15,50 €","50,15 €","5,50 €"], "quince (15) con cincuenta (50)."],
 [[["A","¿Vienes a la playa?"],["B","No, hoy hace mucho viento. Mejor vamos al museo."]], "¿Adónde van?", ["Al museo","A la playa","Al parque"], ""]
],
t2: { m: [
 ["Hoy, menú del día: sopa, pollo con patatas y postre, solo diez euros.", "Comida barata en un restaurante"],
 ["Atención: el ascensor no funciona. Por favor, usen la escalera.", "Un problema en un edificio"],
 ["Hola, Carlos. Esta noche no puedo ir al cine. Estoy enfermo. Lo siento.", "Un amigo cancela un plan"],
 ["El tren de las cinco llega con veinte minutos de retraso.", "Un tren que llega tarde"],
 ["Nueva tienda de bicicletas en la calle Sol. ¡Abierto todos los días!", "Una tienda nueva"]
], x: ["Una clase de cocina", "Un hospital", "Un hotel lleno"] },
t3: { who: "Marcos", intro: "Marcos habla de su tiempo libre.", s: [
 ["En mi tiempo libre", "me gusta mucho cocinar."],
 ["Mi plato favorito", "es la paella de mi abuela."],
 ["Los sábados por la mañana", "compro fruta en el mercado."],
 ["Los domingos", "hago una comida para mis amigos."],
 ["No me gusta", "ver la televisión."],
 ["También toco la guitarra", "en un grupo de música."],
 ["Mi grupo", "tiene cuatro personas."],
 ["El mes que viene", "tenemos un concierto en un bar."]
], x: ["es muy caro.", "trabajo en un banco.", "me levanto tarde."] },
t4: { intro: "Elena y Tomás preparan una cena.", d: [
 ["Elena","Tomás, el viernes vienen mis padres a cenar."],
 ["Tomás","¡Ah, muy bien! ¿Qué cocinamos?"],
 ["Elena","Mi padre no come carne. Es vegetariano."],
 ["Tomás","Entonces, una tortilla de patatas y una ensalada grande."],
 ["Elena","Buena idea. Y de postre, un pastel de chocolate."],
 ["Tomás","¿Qué compramos?"],
 ["Elena","Necesitamos huevos, patatas, tomates y una botella de vino."],
 ["Tomás","¿Vamos al supermercado mañana?"],
 ["Elena","Mejor al mercado, las verduras son más frescas."],
 ["Tomás","De acuerdo. ¿A qué hora vienen tus padres?"],
 ["Elena","A las nueve. Mi madre trae flores, como siempre."],
 ["Tomás","¿Y tu hermano? ¿Viene también?"],
 ["Elena","No, mi hermano está en Londres. Trabaja allí en un hotel."],
 ["Tomás","Qué pena. ¿Y qué bebemos? Tu madre no bebe vino."],
 ["Elena","Para ella, agua con gas o un zumo de manzana."],
 ["Tomás","Vale, lo apunto en la lista. Huevos, patatas, tomates, vino y zumo."],
 ["Tomás","Perfecto. Yo pongo la mesa."]
], g: [
 ["Los padres de Elena cenan con ellos el ___.", "viernes"],
 ["El padre de Elena es ___.", "vegetariano"],
 ["Van a cocinar una tortilla de ___.", "patatas"],
 ["El postre es un pastel de ___.", "chocolate"],
 ["Prefieren comprar en el ___.", "mercado"],
 ["Los padres llegan a las ___.", "nueve"],
 ["La madre de Elena trae ___.", "flores"]
], x: ["sábado", "pescado", "supermercado"] }
},
{ id: "L5", title: "5-variant · Sayohat va transport",
t1: [
 [[["A","Un billete para Granada, por favor."],["B","¿Ida y vuelta?"],["A","No, solo ida."]], "¿Qué billete compra?", ["Solo ida","Ida y vuelta","Dos billetes"], "\"solo ida\" — faqat borish."],
 [[["A","¿En qué piso vives?"],["B","En el quinto, pero el edificio tiene ascensor."]], "¿En qué piso vive?", ["En el quinto","En el cuarto","En el primero"], "quinto = beshinchi."],
 [[["A","¿Dónde nos vemos?"],["B","En la puerta del cine, a las seis."]], "¿Dónde se ven?", ["En la puerta del cine","En el bar","En la estación"], ""],
 [[["A","Hola, quiero una habitación para dos noches."],["B","¿Individual o doble?"],["A","Doble, por favor."]], "¿Qué habitación quiere?", ["Doble para dos noches","Individual para dos noches","Doble para una noche"], ""],
 [[["A","¿De dónde eres?"],["B","Soy de Uzbekistán, de Samarcanda."]], "¿De qué ciudad es?", ["Samarcanda","Taskent","Bujará"], ""]
],
t2: { m: [
 ["El vuelo IB tres, cuatro, cinco a Londres sale por la puerta doce.", "Información en un aeropuerto"],
 ["Próxima estación: Sol. Salida por el lado derecho.", "Un viaje en metro"],
 ["Hotel Mar: habitaciones libres con vistas al mar. Desayuno incluido.", "Un hotel con habitaciones"],
 ["Hola, soy Isabel. Estoy en el taxi. Llego en diez minutos.", "Una amiga que va en taxi"],
 ["Por favor, no dejen maletas solas en la estación.", "Un aviso de seguridad"]
], x: ["Una clase de baile", "Un supermercado", "Una película nueva"] },
t3: { who: "Andrea", intro: "Andrea habla de su ciudad.", s: [
 ["Vivo en Sevilla,", "en el sur de España."],
 ["Mi ciudad", "es muy bonita y tiene mucho sol."],
 ["En verano", "hace mucho calor."],
 ["Mi barrio", "es antiguo y tranquilo."],
 ["Cerca de mi casa", "hay un parque muy grande."],
 ["Para ir al trabajo", "uso la bicicleta."],
 ["Me gustan", "los bares pequeños del centro."],
 ["Por la noche,", "paseo por el río con mi perro."]
], x: ["en el norte de Francia.", "nieva mucho.", "voy en coche."] },
t4: { intro: "Pablo llama a un hotel.", d: [
 ["Recepción","Hotel Sol, buenos días."],
 ["Pablo","Buenos días. Quiero reservar una habitación para el fin de semana."],
 ["Recepción","¿Para cuántas personas?"],
 ["Pablo","Para dos: mi mujer y yo."],
 ["Recepción","Tenemos una habitación doble con balcón. Son ochenta euros por noche."],
 ["Pablo","¿El desayuno está incluido?"],
 ["Recepción","Sí, el desayuno es de siete a diez."],
 ["Pablo","Perfecto. ¿El hotel tiene aparcamiento? Vamos en coche."],
 ["Recepción","Sí, es gratis para los clientes."],
 ["Pablo","Muy bien. Llegamos el viernes por la tarde."],
 ["Recepción","¿Su nombre, por favor?"],
 ["Pablo","Pablo Ruiz. R, u, i, zeta."],
 ["Pablo","Una pregunta más: ¿el hotel está lejos de la playa?"],
 ["Recepción","No, está muy cerca, a cinco minutos a pie. Y el centro está a diez minutos."],
 ["Pablo","¿Hay restaurante en el hotel?"],
 ["Recepción","Sí, el restaurante abre para la cena de ocho a once. La comida es típica de la zona."],
 ["Pablo","Muy bien, muchas gracias. ¿Necesita mi teléfono?"],
 ["Recepción","Sí, por favor. … Gracias, señor Ruiz. Hasta el viernes."]
], g: [
 ["Pablo quiere la habitación para el fin de ___.", "semana"],
 ["Pablo viaja con su ___.", "mujer"],
 ["La habitación tiene ___.", "balcón"],
 ["Cuesta ___ euros por noche.", "ochenta"],
 ["El desayuno termina a las ___.", "diez"],
 ["Van al hotel en ___.", "coche"],
 ["El aparcamiento es ___.", "gratis"]
], x: ["hijo", "piscina", "tren"] }
},
{ id: "L6", title: "6-variant · Oila va do'stlar",
t1: [
 [[["A","¿Cómo es tu novio?"],["B","Es alto, moreno y tiene los ojos verdes."]], "¿Cómo son los ojos de su novio?", ["Verdes","Azules","Marrones"], ""],
 [[["A","¿Qué estás haciendo?"],["B","Estoy escribiendo un correo a mi profesor."]], "¿Qué está haciendo?", ["Escribe un correo","Lee un libro","Habla por teléfono"], "estar + gerundio: escribiendo."],
 [[["A","¿Cuándo es tu cumpleaños?"],["B","El veintiocho de marzo."]], "¿Cuándo es su cumpleaños?", ["28 de marzo","18 de mayo","28 de mayo"], "veintiocho = 28, marzo = mart."],
 [[["A","¿Tienes mascota?"],["B","Sí, tengo un gato negro. Se llama Luna."]], "¿Qué mascota tiene?", ["Un gato","Un perro","Un pájaro"], ""],
 [[["A","¿Qué haces esta noche?"],["B","Voy a ver un partido de fútbol con mi padre."]], "¿Qué va a hacer esta noche?", ["Ver un partido de fútbol","Jugar al fútbol","Ir al teatro"], "ir a + infinitivo — kelasi reja."]
],
t2: { m: [
 ["Hola, abuela. Soy Nuria. El domingo vamos a tu casa a comer. Besos.", "Una visita familiar"],
 ["Atención: hoy la piscina está cerrada por limpieza.", "Una piscina cerrada"],
 ["Se vende coche rojo, muy barato, en buen estado.", "Un anuncio de venta"],
 ["Señores clientes: en la planta tres tienen ropa de niños.", "Unos grandes almacenes"],
 ["Mañana va a llover en el norte y hace sol en el sur.", "El pronóstico del tiempo"]
], x: ["Un museo gratis", "Un vuelo cancelado", "Una clase de piano"] },
t3: { who: "Miguel", intro: "Miguel habla de su familia.", s: [
 ["Mi familia", "es bastante grande."],
 ["Tengo dos hermanos", "y una hermana."],
 ["Mi padre", "es taxista en Bilbao."],
 ["Mi madre", "trabaja en una tienda de ropa."],
 ["Mi hermana mayor", "está casada y tiene un hijo."],
 ["Mi sobrino", "tiene tres años y es muy divertido."],
 ["Los domingos", "comemos todos juntos en casa de mis padres."],
 ["En Navidad", "viajamos al pueblo de mis abuelos."]
], x: ["es muy pequeña.", "estudia en Madrid.", "no tengo hermanos."] },
t4: { intro: "Laura y Óscar hablan de una amiga nueva.", d: [
 ["Laura","Óscar, ¿conoces a la chica nueva de la clase?"],
 ["Óscar","¿Quién? ¿La chica rubia?"],
 ["Laura","Sí. Se llama Nadia y es de Ucrania."],
 ["Óscar","¿Habla bien español?"],
 ["Laura","Sí, muy bien. También habla ruso, inglés y un poco de francés."],
 ["Óscar","¡Qué interesante! ¿Qué estudia?"],
 ["Laura","Economía, como nosotros. Vive en una residencia de estudiantes."],
 ["Óscar","¿Qué le gusta hacer?"],
 ["Laura","Le gusta mucho correr. Corre en el parque todas las mañanas."],
 ["Óscar","¿Y si la invitamos al cine el jueves?"],
 ["Laura","Buena idea. Hay una película mexicana a las ocho."],
 ["Laura","¿Cuánto cuestan?"],
 ["Óscar","Siete euros cada una, pero los estudiantes pagan cinco."],
 ["Laura","¡Qué bien! Después podemos cenar algo en la plaza."],
 ["Óscar","Vale. Yo invito a Nadia mañana en clase. Tengo su número de teléfono."],
 ["Laura","Perfecto. Seguro que está contenta, aquí no conoce a mucha gente."],
 ["Óscar","Entonces está decidido. Yo compro las entradas por internet."]
], g: [
 ["La chica nueva se llama ___.", "Nadia"],
 ["Nadia es de ___.", "Ucrania"],
 ["Nadia habla un poco de ___.", "francés"],
 ["Nadia estudia ___.", "economía"],
 ["Nadia vive en una ___ de estudiantes.", "residencia"],
 ["Nadia corre en el ___.", "parque"],
 ["Van al cine el ___.", "jueves"]
], x: ["alemán", "gimnasio", "martes"] }
}
],

/* ---------- GAPIRISH ---------- */
speak: {
t1: { title: "Tarea 1 · Presentación personal", time: "1–2 daqiqa", items: ["Nombre", "Edad", "Nacionalidad", "Ciudad", "Lenguas", "Estudios / trabajo", "Familia", "Aficiones"],
 tips: ["Har bir bandga 1–2 ta gap — jami 8–12 gap yetarli.", "Tez emas, aniq gapiring. Sekin va to'g'ri — A1 uchun eng yaxshi strategiya.", "\"Me llamo…\", \"Tengo … años\", \"Soy de…\", \"Vivo en…\", \"Hablo…\", \"Estudio…\" — tayyor qoliplar."] },
t2: [
 { id: "familia", t: "Mi familia", a: ["¿Cuántas personas hay en su familia?", "¿Cómo son? (físico, carácter)", "¿Qué hacen? (trabajo, estudios)", "¿Dónde viven?", "¿Qué hacen juntos?"],
   m: "En mi familia somos cinco personas: mi padre, mi madre, mis dos hermanos y yo. Mi padre se llama Rustam, tiene cincuenta años y es ingeniero. Es alto y muy trabajador. Mi madre se llama Dilnoza, es profesora de matemáticas y es muy simpática. Mi hermano pequeño tiene diez años y estudia en el colegio. Le gusta mucho el fútbol. Mi hermana tiene diecisiete años y quiere estudiar medicina. Vivimos todos juntos en una casa en Taskent. Los fines de semana comemos juntos, vemos películas y a veces visitamos a mis abuelos en el pueblo. Quiero mucho a mi familia.",
   v: [["el padre / la madre", "ota / ona"], ["el hermano mayor / pequeño", "aka / uka"], ["los abuelos", "bobo va buvi"], ["los tíos / los primos", "amaki-xola / amakivachchalar"], ["trabajador, simpático, divertido", "mehnatkash, yoqimli, quvnoq"], ["vivir juntos", "birga yashamoq"]],
   q: ["¿Tienes hermanos?", "¿Cómo se llama tu madre?", "¿Qué hace tu padre?", "¿Dónde viven tus abuelos?", "¿Qué haces con tu familia los domingos?", "¿Te pareces a tu padre o a tu madre?"] },
 { id: "casa", t: "Mi casa", a: ["¿Dónde está? (ciudad, barrio)", "¿Es una casa o un piso?", "¿Cuántas habitaciones tiene?", "¿Cómo es su habitación?", "¿Qué le gusta de su casa?"],
   m: "Vivo en un piso en el centro de Taskent, cerca de la universidad. El piso está en el cuarto piso y tiene ascensor. Tiene tres habitaciones, un salón grande, una cocina y un baño. Mi habitación es pequeña pero muy bonita. Tiene una cama, un escritorio, una silla y una estantería con muchos libros. La ventana es grande y tiene mucha luz. En el salón hay un sofá, una televisión y una mesa grande para comer. Lo que más me gusta de mi casa es la cocina, porque allí cocinamos y hablamos toda la familia. Lo que no me gusta es el ruido de la calle.",
   v: [["un piso / una casa", "kvartira / uy"], ["el salón, la cocina, el baño", "mehmonxona, oshxona, hammom"], ["la cama, el escritorio, la estantería", "karavot, yozuv stoli, javon"], ["cerca de / lejos de", "yaqinida / uzoqda"], ["hay + ot", "… bor"], ["está en el cuarto piso", "to'rtinchi qavatda"]],
   q: ["¿Vives en una casa o en un piso?", "¿Cuántas habitaciones tiene?", "¿Qué hay en tu habitación?", "¿Tu casa está cerca de la universidad?", "¿Con quién vives?", "¿Qué te gusta de tu barrio?"] },
 { id: "dia", t: "Un día normal", a: ["¿A qué hora se levanta?", "¿Qué hace por la mañana?", "¿Dónde come y qué come?", "¿Qué hace por la tarde?", "¿A qué hora se acuesta?"],
   m: "Normalmente me levanto a las siete. Primero me ducho y después desayuno con mi familia: té, pan y queso. A las ocho voy a la universidad en metro. Mis clases empiezan a las ocho y media y terminan a la una. A la una y media como en la cafetería de la universidad con mis amigos. Por la tarde estudio en la biblioteca o hago deporte. Tres días a la semana voy al gimnasio. Vuelvo a casa a las siete, ceno con mi familia y después hago los deberes. Antes de dormir leo un poco o veo una serie. Me acuesto a las once y media.",
   v: [["levantarse / acostarse", "turmoq / yotmoq"], ["ducharse, desayunar", "dush qabul qilmoq, nonushta qilmoq"], ["primero, después, luego", "avval, keyin, so'ng"], ["a las ocho y media", "sakkiz yarimda"], ["normalmente, a veces, siempre", "odatda, ba'zan, doim"], ["hacer los deberes", "uy vazifasini qilmoq"]],
   q: ["¿A qué hora te levantas?", "¿Qué desayunas?", "¿Cómo vas a la universidad?", "¿Dónde comes?", "¿Qué haces por la tarde?", "¿A qué hora te acuestas?"] },
 { id: "libre", t: "Mi tiempo libre", a: ["¿Qué le gusta hacer?", "¿Practica algún deporte?", "¿Qué hace los fines de semana?", "¿Con quién?", "¿Qué no le gusta hacer?"],
   m: "En mi tiempo libre me gusta mucho leer, escuchar música y hacer deporte. Juego al fútbol con mis amigos dos veces a la semana. También me gusta ir al gimnasio. Los fines de semana normalmente quedo con mis amigos: vamos al cine, paseamos por el parque o tomamos un café en el centro. Los domingos a veces voy al campo con mi familia. Me encanta la música: escucho música española para aprender el idioma. No me gusta nada ver la televisión porque es aburrido. Prefiero las películas en internet.",
   v: [["me gusta / me encanta + inf.", "yoqadi / juda yoqadi"], ["jugar al fútbol, nadar, correr", "futbol o'ynash, suzish, yugurish"], ["quedar con amigos", "do'stlar bilan uchrashmoq"], ["dos veces a la semana", "haftada ikki marta"], ["no me gusta nada", "umuman yoqmaydi"], ["prefiero…", "… ni afzal ko'raman"]],
   q: ["¿Qué te gusta hacer en tu tiempo libre?", "¿Practicas algún deporte?", "¿Qué haces los sábados?", "¿Te gusta la música? ¿Qué música escuchas?", "¿Vas mucho al cine?", "¿Qué no te gusta hacer?"] },
 { id: "ciudad", t: "Mi ciudad", a: ["¿Dónde está y cómo es?", "¿Qué hay en la ciudad?", "¿Qué tiempo hace?", "¿Qué se puede hacer allí?", "¿Qué le gusta y qué no?"],
   m: "Soy de Taskent, la capital de Uzbekistán. Es una ciudad muy grande y moderna, con más de tres millones de personas. Hay muchos parques, museos, restaurantes y centros comerciales. El metro de Taskent es muy bonito y barato. En verano hace mucho calor, unos cuarenta grados, y en invierno hace frío pero no mucho. En la ciudad se puede visitar la plaza Amir Timur, el bazar Chorsu y comer plov. Me gusta mi ciudad porque la gente es muy amable y hay muchas cosas para hacer. No me gusta el tráfico, hay muchos coches.",
   v: [["la capital", "poytaxt"], ["grande, moderna, antigua, bonita", "katta, zamonaviy, qadimiy, chiroyli"], ["hay parques, museos…", "bog'lar, muzeylar bor"], ["hace calor / frío / sol", "issiq / sovuq / quyoshli"], ["se puede + inf.", "… mumkin"], ["el tráfico, la gente", "tirbandlik, odamlar"]],
   q: ["¿De dónde eres?", "¿Cómo es tu ciudad?", "¿Qué tiempo hace en verano?", "¿Qué podemos visitar en tu ciudad?", "¿Cuál es tu lugar favorito?", "¿Prefieres la ciudad o el campo?"] },
 { id: "vacaciones", t: "Las vacaciones", a: ["¿Cuándo tiene vacaciones?", "¿Adónde va normalmente?", "¿Con quién va?", "¿En qué transporte?", "¿Qué hace allí?"],
   m: "Tengo vacaciones en verano, en julio y agosto, y también dos semanas en invierno. Normalmente voy a Samarcanda, a casa de mis abuelos, con mis padres y mis hermanos. Vamos en tren, el Afrosiyob, porque es rápido y cómodo: solo dos horas. En Samarcanda visitamos el Registán y paseamos por la ciudad antigua. También comemos mucho: mi abuela cocina muy bien. A veces voy a las montañas de Chimgán con mis amigos. Allí hace fresco y caminamos mucho. En el futuro quiero viajar a España para practicar español.",
   v: [["en verano / en invierno", "yozda / qishda"], ["ir en tren / en avión / en coche", "poyezd / samolyot / mashinada bormoq"], ["visitar, pasear, descansar", "ziyorat qilmoq, sayr qilmoq, dam olmoq"], ["la playa, la montaña", "plyaj, tog'"], ["quiero viajar a…", "… ga sayohat qilmoqchiman"], ["rápido y cómodo", "tez va qulay"]],
   q: ["¿Cuándo tienes vacaciones?", "¿Adónde vas normalmente?", "¿Con quién viajas?", "¿Prefieres la playa o la montaña?", "¿Qué país quieres visitar?", "¿Qué haces en vacaciones?"] },
 { id: "comida", t: "La comida", a: ["¿Qué come normalmente?", "¿Cuál es su comida favorita?", "¿Dónde come?", "¿Sabe cocinar?", "¿Qué comida no le gusta?"],
   m: "Normalmente desayuno té verde, pan, queso y huevos. A mediodía como en la universidad: sopa, ensalada o carne con arroz. Ceno en casa con mi familia a las ocho. Mi comida favorita es el plov, un plato típico de Uzbekistán con arroz, carne, zanahoria y cebolla. Mi madre cocina el mejor plov. Yo sé cocinar un poco: preparo huevos, ensaladas y pasta. Me gusta mucho la fruta, sobre todo los melones y las uvas. No me gusta el pescado y no bebo café, prefiero el té. Quiero probar la paella española.",
   v: [["desayunar, comer, cenar", "nonushta, tushlik, kechki ovqat"], ["el arroz, la carne, la verdura", "guruch, go'sht, sabzavot"], ["un plato típico", "milliy taom"], ["sé cocinar", "ovqat pishira olaman"], ["sobre todo", "ayniqsa"], ["probar", "tatib ko'rmoq"]],
   q: ["¿Qué desayunas normalmente?", "¿Cuál es tu plato favorito?", "¿Sabes cocinar?", "¿Comes en casa o en restaurantes?", "¿Qué comida no te gusta?", "¿Qué bebes normalmente?"] },
 { id: "estudios", t: "Mis estudios", a: ["¿Qué estudia y dónde?", "¿Cómo es su universidad?", "¿Qué asignaturas tiene?", "¿Cuál le gusta más?", "¿Qué quiere hacer en el futuro?"],
   m: "Estudio economía en la Universidad de Economía Mundial y Diplomacia de Taskent. Estoy en segundo curso. Mi universidad es grande y moderna, tiene una biblioteca muy buena y una cafetería. Tengo clases de lunes a sábado. Mis asignaturas son microeconomía, gestión, matemáticas, programación en Python, inglés y español. Mi asignatura favorita es el español porque es un idioma muy bonito y los profesores son muy simpáticos. Las matemáticas son un poco difíciles para mí. En el futuro quiero trabajar en una empresa internacional y viajar mucho.",
   v: [["estudio economía", "iqtisodiyotda o'qiyman"], ["estoy en segundo curso", "ikkinchi kursdaman"], ["la asignatura", "fan"], ["fácil / difícil / interesante", "oson / qiyin / qiziqarli"], ["de lunes a sábado", "dushanbadan shanbagacha"], ["en el futuro quiero…", "kelajakda … xohlayman"]],
   q: ["¿Qué estudias?", "¿En qué curso estás?", "¿Cuál es tu asignatura favorita?", "¿Por qué estudias español?", "¿Cuántas horas estudias al día?", "¿Qué quieres hacer en el futuro?"] },
 { id: "amigo", t: "Mi mejor amigo / amiga", a: ["¿Cómo se llama y cuántos años tiene?", "¿Cómo es físicamente?", "¿Cómo es su carácter?", "¿Desde cuándo son amigos?", "¿Qué hacen juntos?"],
   m: "Mi mejor amigo se llama Sardor y tiene diecinueve años. Estudiamos juntos en la universidad. Es alto, delgado, tiene el pelo negro y los ojos marrones. Lleva gafas. Es muy inteligente, divertido y generoso. Siempre me ayuda con las matemáticas. Somos amigos desde el colegio, desde hace diez años. Los fines de semana jugamos al fútbol, vamos al cine o tomamos un té en el centro. También estudiamos juntos para los exámenes. Me gusta mucho hablar con él porque siempre tiene buenas ideas.",
   v: [["alto, bajo, delgado", "baland, past, ozg'in"], ["tiene el pelo negro", "sochi qora"], ["lleva gafas", "ko'zoynak taqadi"], ["inteligente, generoso, divertido", "aqlli, saxiy, quvnoq"], ["desde hace diez años", "o'n yildan beri"], ["me ayuda", "menga yordam beradi"]],
   q: ["¿Cómo se llama tu mejor amigo?", "¿Cómo es?", "¿Dónde conociste a tu amigo?", "¿Qué hacéis juntos?", "¿Tenéis las mismas aficiones?", "¿Habláis por teléfono todos los días?"] },
 { id: "compras", t: "De compras / la ropa", a: ["¿Dónde compra normalmente?", "¿Qué ropa lleva normalmente?", "¿Qué ropa le gusta?", "¿Compra por internet?", "¿Cuánto dinero gasta?"],
   m: "Normalmente compro la ropa en un centro comercial cerca de mi casa. A veces compro por internet porque es más barato y fácil. Para ir a la universidad llevo pantalones, camisa y chaqueta. Los fines de semana prefiero ropa cómoda: vaqueros, camisetas y zapatillas. Mis colores favoritos son el azul y el negro. No me gusta comprar ropa con mucha gente, prefiero ir de compras por la mañana. La comida la compramos en el bazar porque la fruta y la verdura son frescas. No gasto mucho dinero en ropa, unos cincuenta euros al mes.",
   v: [["los pantalones, la camisa, la chaqueta", "shim, ko'ylak, kurtka"], ["los vaqueros, las zapatillas", "jinsi, krossovka"], ["llevar (ropa)", "kiymoq (kiyib yurmoq)"], ["barato / caro", "arzon / qimmat"], ["¿cuánto cuesta?", "qancha turadi?"], ["el centro comercial", "savdo markazi"]],
   q: ["¿Dónde compras la ropa?", "¿Qué ropa llevas hoy?", "¿Cuál es tu color favorito?", "¿Compras por internet?", "¿Te gusta ir de compras?", "¿Qué compraste la última vez?"] }
],
ask: ["¿Y tú, de dónde eres?", "¿Tienes hermanos?", "¿Qué haces en tu tiempo libre?", "¿Te gusta la comida uzbeka?", "¿Dónde vives?", "¿Cuál es tu comida favorita?", "¿Adónde vas de vacaciones?", "¿Hablas otros idiomas?"],
phr: [["¿Puede repetir, por favor?", "Iltimos, takrorlay olasizmi?"], ["Más despacio, por favor.", "Sekinroq, iltimos."], ["No entiendo la pregunta.", "Savolni tushunmadim."], ["¿Cómo se dice … en español?", "… ispanchada qanday bo'ladi?"], ["Un momento, por favor.", "Bir daqiqa, iltimos."], ["Bueno… / Pues…", "Xo'sh… (o'ylash uchun vaqt)"], ["En mi opinión…", "Menimcha…"], ["Por ejemplo…", "Masalan…"]]
}
};
