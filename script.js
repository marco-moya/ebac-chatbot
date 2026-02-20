// Obtener referencias a los elementos del DOM
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

/**
 * Función para agregar un mensaje al contenedor de chat
 * @param {string} message - El texto del mensaje
 * @param {string} sender - 'user' o 'bot'
 */
function addMessage(message, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    
    const messageParagraph = document.createElement('p');
    messageParagraph.textContent = message;
    
    messageDiv.appendChild(messageParagraph);
    chatMessages.appendChild(messageDiv);
    
    // Hacer scroll hacia abajo para mostrar el último mensaje
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Función para generar la respuesta del chatbot basada en el mensaje del usuario
 * @param {string} userMessage - El mensaje enviado por el usuario
 * @returns {string} - La respuesta del chatbot
 */
function generateBotResponse(userMessage) {
    // Convertir el mensaje a minúsculas y eliminar espacios extra
    const normalizedMessage = userMessage.toLowerCase().trim();
    
    // Buscar una respuesta en el objeto de respuestas predefinidas
    if (responses[normalizedMessage]) {
        return responses[normalizedMessage];
    }
    
    // Si no se encuentra una respuesta exacta, buscar palabras clave
    for (const key in responses) {
        if (normalizedMessage.includes(key)) {
            return responses[key];
        }
    }
    
    // Respuesta por defecto si no se encuentra coincidencia
    return 'Lo siento, no entiendo tu mensaje. Intenta preguntarme algo como "hola", "cómo estás" o "qué puedes hacer".';
}

/**
 * Función principal para enviar el mensaje del usuario y obtener respuesta del bot
 */
function sendMessage() {
    const message = userInput.value.trim();
    
    // No hacer nada si el mensaje está vacío
    if (message === '') {
        return;
    }
    
    // Agregar el mensaje del usuario al chat
    addMessage(message, 'user');
    
    // Limpiar el campo de input
    userInput.value = '';
    
    // Generar y agregar la respuesta del bot con un pequeño retraso
    setTimeout(() => {
        const botResponse = generateBotResponse(message);
        addMessage(botResponse, 'bot');
    }, 500);
}

// Event listener para el botón de enviar
sendButton.addEventListener('click', sendMessage);

// Event listener para enviar mensaje con la tecla Enter
userInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// Enfocar el campo de input al cargar la página
userInput.focus();
