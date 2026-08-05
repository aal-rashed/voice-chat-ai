# voice-chat-ai
# 🎤 Voice AI Assistant (Gemini 3.5 Flash)

A browser‑based voice assistant that uses **Web Speech API** for speech recognition and **Google Gemini 3.5 Flash REST API** for intelligent responses. The assistant listens to the user, sends the text to Gemini, displays the reply, and speaks it back using Speech Synthesis.

---

##  Features
- Voice recognition using Web Speech API  
- Smart responses powered by Gemini 3.5 Flash  
- Text‑to‑speech output  
- Clean and simple chat interface  
- Works on localhost or any PHP hosting  
- Secure backend communication using REST API Key

---

## Technologies Used
- HTML / CSS / JavaScript  
- Web Speech API (SpeechRecognition + SpeechSynthesis)  
- PHP (cURL)  
- Google Gemini 3.5 Flash REST API

---

## 📁 Project Structure

```
project-folder/
│── index.html
│── style.css
│── app.js
│── api.php
│── config.php   ← stores your API key
└── README.md
```

---

## Setup & Installation

### 1️⃣ Create a Gemini API Key
Go to:

https://aistudio.google.com

Then:
- Open **API Keys**
- Click **Create API Key**
- Choose **Server-side (REST API)**  
- Your key must start with: `AIzaSy`

---

### 2️⃣ Create `config.php`

Create a file named:

```
config.php
```

Add your API key:

```php
<?php
define("GEMINI_API_KEY", "YOUR_API_KEY_HERE");
```

⚠️ **Important:**  
Add this file to `.gitignore` so your API key is not uploaded to GitHub:

```
config.php
```

---

### 3️⃣ Update `api.php` to use the key

```php
require_once "config.php";
$apiKey = GEMINI_API_KEY;
```

---

### 4️⃣ Run on Localhost

Place the project inside:

```
htdocs/
```

Then open:

```
http://localhost/your-folder/
```

---

### 5️⃣ Run on PHP Hosting (InfinityFree, etc.)

Upload all files into:

```
/htdocs/
```

Open your website URL.

---

## 🎤 How to Use
1. Open the website  
2. Click the **🎤 Speak** button  
3. Talk clearly  
4. Your speech appears in the chat  
5. Gemini processes your message  
6. The assistant replies and speaks the answer

---

## 🔒 Important Notes
- Allow microphone access in your browser  
- HTTPS is required on hosting (not needed on localhost)  
- Chrome is recommended for best Web Speech API support

---

## 📜 License
This project is open
