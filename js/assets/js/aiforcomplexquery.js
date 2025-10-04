
document.addEventListener('DOMContentLoaded', function () {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');
    const modelSelect = document.getElementById('model-select');

    // OpenRouter API key
    const apiKey = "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";

    // Function to add a message to the chat
    function addMessage(content, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;

        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';

        // If content is an object with text property, use that
        if (typeof content === 'object' && content.text) {
            messageContent.innerHTML = `<p>${content.text}</p>`;

            // If there's a result, add it in a special div
            if (content.result) {
                const resultDiv = document.createElement('div');
                resultDiv.className = 'math-result';
                resultDiv.textContent = content.result;
                messageContent.appendChild(resultDiv);
            }
        } else {
            messageContent.innerHTML = `<p>${content}</p>`;
        }

        messageDiv.appendChild(messageContent);
        chatMessages.appendChild(messageDiv);

        // Scroll to the bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to show loading indicator
    function showLoading() {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'message ai loading';
        loadingDiv.id = 'loading-indicator';

        const loadingContent = document.createElement('div');
        loadingContent.className = 'message-content';

        const loadingDots = document.createElement('div');
        loadingDots.className = 'loading-dots';

        for (let i = 0; i < 3; i++) {
            const dot = document.createElement('span');
            loadingDots.appendChild(dot);
        }

        loadingContent.appendChild(loadingDots);
        loadingDiv.appendChild(loadingContent);
        chatMessages.appendChild(loadingDiv);

        // Scroll to the bottom
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Function to hide loading indicator
    function hideLoading() {
        const loadingIndicator = document.getElementById('loading-indicator');
        if (loadingIndicator) {
            loadingIndicator.remove();
        }
    }

    // Function to send message to AI
    async function sendToAI(message) {
        const selectedModel = modelSelect.value;

        showLoading();

        try {
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${apiKey}`,
                    'HTTP-Referer': window.location.href,
                    'X-Title': 'AI Complex Calculator'
                },
                body: JSON.stringify({
                    model: selectedModel,
                    messages: [
                        {
                            role: "system",
                            content: "You are an AI specialized in solving complex mathematical calculations and problems. Provide step-by-step solutions when possible. For calculations, clearly show the final result."
                        },
                        {
                            role: "user",
                            content: message
                        }
                    ]
                })
            });

            const data = await response.json();

            hideLoading();

            if (data.choices && data.choices.length > 0) {
                const aiResponse = data.choices[0].message.content;
                addMessage(aiResponse, 'ai');
            } else {
                addMessage("Sorry, I couldn't process that request. Please try again.", 'ai');
            }
        } catch (error) {
            hideLoading();
            addMessage("Error connecting to the AI service. Please check your connection and try again.", 'ai');
            console.error('Error:', error);
        }
    }

    // Event listener for send button
    sendButton.addEventListener('click', function () {
        const message = userInput.value.trim();

        if (message) {
            addMessage(message, 'user');
            userInput.value = '';
            sendToAI(message);
        }
    });

    // Event listener for Enter key
    userInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendButton.click();
        }
    });

    // Auto-resize textarea
    userInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight < 100) ?
            (this.scrollHeight) + 'px' : '100px';
    });
});