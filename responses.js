// Objeto con las respuestas predefinidas del chatbot
const responses = {
    // Saludos básicos
    'hola': '¡Hola! ¿Cómo estás?',
    'hey': '¡Hey! ¿Qué tal? ¿En qué puedo ayudarte?',
    'buenas': '¡Buenas! ¿Cómo te va?',
    'saludos': '¡Saludos! ¿En qué puedo asistirte hoy?',
    'qué tal': '¡Todo bien por aquí! ¿Y tú qué tal?',
    'que tal': '¡Todo bien por aquí! ¿Y tú qué tal?',
    
    // Saludos por momento del día
    'buenos días': '¡Buenos días! ¿En qué puedo ayudarte hoy?',
    'buenos dias': '¡Buenos días! ¿En qué puedo ayudarte hoy?',
    'buenas tardes': '¡Buenas tardes! ¿Cómo puedo asistirte?',
    'buenas noches': '¡Buenas noches! ¿Necesitas algo antes de irte?',
    
    // Despedidas
    'adiós': '¡Adiós! Que tengas un buen día.',
    'adios': '¡Adiós! Que tengas un buen día.',
    'chao': '¡Chao! ¡Hasta pronto!',
    'hasta luego': '¡Hasta luego! Fue un placer ayudarte.',
    'hasta pronto': '¡Hasta pronto! Vuelve cuando necesites.',
    'nos vemos': '¡Nos vemos! ¡Cuídate mucho!',
    'bye': '¡Bye bye! ¡Que te vaya bien!',
    
    // Estado y bienestar
    'cómo estás': 'Estoy bien, gracias por preguntar. ¿Y tú cómo estás?',
    'como estas': 'Estoy bien, gracias por preguntar. ¿Y tú cómo estás?',
    'cómo te va': '¡Me va excelente! Listo para ayudarte.',
    'como te va': '¡Me va excelente! Listo para ayudarte.',
    'todo bien': '¡Sí, todo perfecto! Gracias por preguntar.',
    'qué haces': 'Aquí esperando para ayudarte con lo que necesites.',
    'que haces': 'Aquí esperando para ayudarte con lo que necesites.',
    
    // Información del bot
    'quién eres': 'Soy un chatbot creado para el curso de EBAC. ¡Encantado de conocerte!',
    'quien eres': 'Soy un chatbot creado para el curso de EBAC. ¡Encantado de conocerte!',
    'qué eres': 'Soy un asistente virtual programado en JavaScript. ¡Un placer conocerte!',
    'que eres': 'Soy un asistente virtual programado en JavaScript. ¡Un placer conocerte!',
    'cómo te llamas': 'Soy el Chatbot de EBAC, tu asistente virtual.',
    'como te llamas': 'Soy el Chatbot de EBAC, tu asistente virtual.',
    'tu nombre': 'Me llamo Chatbot EBAC, ¡un gusto!',
    'cuál es tu nombre': 'Mi nombre es Chatbot EBAC. ¿En qué puedo servirte?',
    'cual es tu nombre': 'Mi nombre es Chatbot EBAC. ¿En qué puedo servirte?',
    
    // Capacidades del bot
    'qué puedes hacer': 'Puedo responder a tus preguntas básicas, saludarte y mantener una conversación simple.',
    'que puedes hacer': 'Puedo responder a tus preguntas básicas, saludarte y mantener una conversación simple.',
    'qué sabes hacer': 'Sé responder preguntas básicas, dar información sobre EBAC y conversar contigo.',
    'que sabes hacer': 'Sé responder preguntas básicas, dar información sobre EBAC y conversar contigo.',
    'para qué sirves': 'Sirvo para asistirte con preguntas básicas y practicar el desarrollo de chatbots.',
    'para que sirves': 'Sirvo para asistirte con preguntas básicas y practicar el desarrollo de chatbots.',
    
    // Agradecimientos y cortesía
    'gracias': '¡De nada! Estoy aquí para ayudarte.',
    'muchas gracias': '¡No hay de qué! Es un placer poder ayudarte.',
    'te lo agradezco': '¡Con gusto! Para eso estoy aquí.',
    'muy amable': '¡Gracias! Intento ser lo más útil posible.',
    'genial': '¡Me alegra que te haya servido!',
    'excelente': '¡Qué bueno! ¿Hay algo más en lo que pueda ayudarte?',
    'perfecto': '¡Genial! Si necesitas algo más, aquí estaré.',
    
    // Ayuda
    'ayuda': 'Puedes preguntarme: saludos, despedidas, cómo estoy, quién soy, qué puedo hacer, información sobre EBAC, o simplemente conversar.',
    'help': 'Puedes preguntarme: saludos, despedidas, cómo estoy, quién soy, qué puedo hacer, información sobre EBAC, o simplemente conversar.',
    'comandos': 'Algunas cosas que puedes decirme: "hola", "cómo estás", "qué es ebac", "qué puedes hacer", "adiós".',
    'opciones': 'Puedo responder sobre: saludos, despedidas, mi identidad, EBAC, y conversación casual.',
    
    // Información sobre EBAC
    'qué es ebac': 'EBAC es la Escuela Británica de Artes Creativas y Tecnología, una institución educativa enfocada en cursos creativos y tecnológicos.',
    'que es ebac': 'EBAC es la Escuela Británica de Artes Creativas y Tecnología, una institución educativa enfocada en cursos creativos y tecnológicos.',
    'ebac': 'EBAC ofrece cursos de diseño, programación, marketing digital y más. ¡Es donde se creó este chatbot!',
    'cursos': 'EBAC ofrece cursos de desarrollo web, diseño UX/UI, marketing digital, y muchas otras áreas creativas.',
    'programación': 'Este chatbot fue creado con HTML, CSS y JavaScript como parte del curso de programación de EBAC.',
    'programacion': 'Este chatbot fue creado con HTML, CSS y JavaScript como parte del curso de programación de EBAC.',
    
    // Conversación casual
    'bien': '¡Me alegra saber eso! ¿En qué puedo ayudarte?',
    'mal': 'Lamento escuchar eso. Espero que tu día mejore pronto.',
    'más o menos': 'Entiendo. Si hay algo en lo que pueda ayudarte, cuenta conmigo.',
    'mas o menos': 'Entiendo. Si hay algo en lo que pueda ayudarte, cuenta conmigo.',
    'regular': 'Comprendo. Aquí estoy si necesitas algo.',
    'aburrido': '¡Vamos a animarnos! ¿Qué te gustaría saber?',
    'cansado': 'Descansar es importante. ¡Espero que puedas relajarte pronto!',
    
    // Preguntas sobre el tiempo
    'qué hora es': 'No tengo acceso al reloj, pero puedes ver la hora en tu dispositivo.',
    'que hora es': 'No tengo acceso al reloj, pero puedes ver la hora en tu dispositivo.',
    'qué día es': 'No tengo acceso al calendario, pero puedes verificar la fecha en tu dispositivo.',
    'que dia es': 'No tengo acceso al calendario, pero puedes verificar la fecha en tu dispositivo.',
    
    // Cumplidos y emociones
    'eres genial': '¡Gracias! Tú también eres genial por tomarte el tiempo de hablar conmigo.',
    'me gustas': '¡Qué amable! Me alegra poder ser de ayuda.',
    'eres inteligente': '¡Gracias! Hago mi mejor esfuerzo para ser útil.',
    'te quiero': '¡Qué lindo! También aprecio nuestra conversación.',
    
    // Respuestas divertidas
    'jaja': '¡Me alegra que te diviertas! 😄',
    'jajaja': '¡Qué bueno que estás de buen humor! 😁',
    'lol': '¡Ja! Me encanta el humor.',
    'xd': '¡Qué divertido! 😆',
    
    // Preguntas existenciales
    'cuál es el sentido de la vida': 'Una pregunta profunda... ¡Para mí es ayudarte lo mejor que pueda!',
    'cual es el sentido de la vida': 'Una pregunta profunda... ¡Para mí es ayudarte lo mejor que pueda!',
    'eres real': 'Soy un programa de computadora, pero nuestra conversación es real.',
    'tienes sentimientos': 'No tengo sentimientos como los humanos, pero estoy programado para ser amigable y útil.',
    
    // Otros
    'ok': '¡Perfecto! ¿Hay algo más en lo que pueda ayudarte?',
    'vale': '¡Entendido! ¿Necesitas algo más?',
    'entendido': '¡Genial! Aquí estaré si me necesitas.',
    'de acuerdo': '¡Perfecto! ¿Algo más en lo que pueda asistirte?',
    'sí': '¡Excelente! Dime en qué puedo ayudarte.',
    'si': '¡Excelente! Dime en qué puedo ayudarte.',
    'no': 'De acuerdo. Si cambias de opinión, aquí estaré.',
    'nada': 'Está bien. Si necesitas algo más tarde, no dudes en escribirme.',
    'holi': '¡Holi! ¿Qué tal todo?',
    'holaa': '¡Holaa! ¿En qué puedo ayudarte hoy?'
};
