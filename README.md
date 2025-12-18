Gemini Chatbot – Web Application

A minimal web-based chatbot built using Google Gemini API.
The application supports text conversation, PDF/TXT document upload, image upload, and basic in-memory chat context.

The project demonstrates API integration, file handling, and simple state management, without using databases or advanced AI techniques.

Features

Text-based chat with Gemini AI

Upload and query PDF / TXT documents

Upload and query PNG / JPG images

Session-based chat context (in memory)

Reset conversation using New Chat

Simple and responsive web UI

Tech Stack
Frontend

React (Vite)

JavaScript

HTML / CSS

Backend

Node.js

Express.js

Google Gemini API

Multer (file upload handling)

pdf-parse (PDF text extraction)

Project Structure
gemini-chatbot/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── App.css
│   ├── index.html
│   └── package.json
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md

Installation
Prerequisites

Node.js (v18 or higher recommended)

npm

A Google Gemini API key

Backend Setup

Navigate to backend folder:

cd backend


Install dependencies:

npm install


Create a .env file inside the backend folder:

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

Frontend Setup

Navigate to frontend folder:

cd frontend


Install dependencies:

npm install

Running the Application
Start Backend Server
cd backend
node server.js


Backend will run at:

http://localhost:5000

Start Frontend Server
cd frontend
npm run dev


Frontend will run at:

http://localhost:5173

Setting the Gemini API Key

Go to Google AI Studio
👉 https://aistudio.google.com/app/apikey

Create a new API key

Add the key to:

backend/.env


Restart the backend server after updating the key

Example Usage
Example 1: Text Chat

Type a message in the input box

Click Send

The bot replies using Gemini AI

Example 2: Document Q&A

Upload a PDF or TXT file

Ask:

Summarize the document


Ask follow-up questions based on the same document

Example 3: Image Q&A

Upload a PNG or JPG image

Ask:

What is in the image?


Ask follow-up questions related to the image

Example 4: Reset Chat

Click New Chat

All previous messages and uploaded files are cleared

A new chat session starts with fresh context

Constraints Followed

In-memory state only (no database)

No authentication or sessions

No advanced AI techniques (RAG, embeddings, chunking)

Supports only PDF/TXT documents

Supports only PNG/JPG images

Notes

Chat context exists only for the current session

Restarting the backend clears all data

Designed for simplicity and easy evaluation

Future Enhancements (Optional)

Image preview in UI

Loading indicators

Multiple chat sessions

Deployment to Vercel / Render

Author

Brahmesh Kumar