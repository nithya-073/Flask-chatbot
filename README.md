# AI Chatbot using Flask and Groq

An AI-powered conversational chatbot built using Python, Flask, JavaScript, HTML, and CSS, integrated with the Groq API to generate intelligent, context-aware responses.

### Features
- AI-generated responses using Groq API.
- Context-aware conversations using conversation history.
- Interactive chat interface.
- Real-time communication between frontend and backend using Fetch API.
- Clear chat functionality.
- Secure API key management using environment variables.
- Error handling for failed API requests.

### Tech Stack
- **Backend:** Python, Flask
- **AI Integration:** Groq API
- **Frontend:** HTML, CSS, JavaScript
- **Communication:** REST API, JSON
- **Environment Management:** Python dotenv

### How It Works
The frontend sends user messages and conversation history to the Flask backend. The backend constructs the conversation context and sends it to the Groq API, which generates a response. The response is then returned to the frontend and displayed in the chat interface.

### Future Improvements
- Persistent conversation storage using SQLite.
- Multiple chat sessions.
- Streaming AI responses.
- Retrieval-Augmented Generation (RAG) for document-based question answering.