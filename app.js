// التأكد من دعم Web Speech API
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const synth = window.speechSynthesis;

const micBtn = document.getElementById("mic-btn");
const chatBox = document.getElementById("chat-box");

let recognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.lang = "ar-SA";
    recognition.continuous = false; // يمكن تغييره إلى true إذا أردت استماع أطول
    recognition.interimResults = false;

    recognition.onstart = () => {
        micBtn.classList.add("listening");
        micBtn.textContent = "🎤 استمع الآن...";
    };

    recognition.onend = () => {
        micBtn.classList.remove("listening");
        micBtn.textContent = "🎤 اضغط وتحدث";
    };

    recognition.onerror = (event) => {
        addMessage("bot", "حدث خطأ في التعرف على الصوت: " + event.error);
    };

    recognition.onresult = async (event) => {
        const text = event.results[0][0].transcript;
        addMessage("user", text);

        try {
            const reply = await sendToServer(text);

            console.log("Gemini reply:", reply); // مهم جداً لمعرفة الأخطاء

            const botText = extractGeminiText(reply) || "لم أستطع فهم الطلب، حاول مرة أخرى.";
            addMessage("bot", botText);
            speak(botText);

        } catch (err) {
            console.error(err);
            addMessage("bot", "حدث خطأ أثناء الاتصال بالخادم، حاول مجدداً.");
        }
    };
} else {
    addMessage("bot", "متصفحك لا يدعم Web Speech API. جرّب Chrome أو Edge.");
}

// زر الميكروفون
micBtn.addEventListener("click", () => {
    if (!recognition) return;
    recognition.start();
});

// إضافة رسالة إلى واجهة الدردشة
function addMessage(sender, text) {
    const div = document.createElement("div");
    div.className = "message " + sender;
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// إرسال النص إلى ملف PHP
async function sendToServer(text) {
    const response = await fetch("api.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
    });

    if (!response.ok) {
        throw new Error("Server error: " + response.status);
    }

    return await response.json();
}

// استخراج النص من رد Gemini
function extractGeminiText(apiResponse) {
    try {
        // إذا الرد يحتوي على خطأ
        if (apiResponse.error) {
            // إذا يوجد رسالة خطأ
            if (apiResponse.error.message) {
                return "خطأ من خادم Gemini: " + apiResponse.error.message;
            }

            // إذا لا يوجد رسالة خطأ → نعرض كل الخطأ
            return "خطأ من خادم Gemini: " + JSON.stringify(apiResponse.error);
        }

        // إذا لا يوجد مرشحين
        const candidates = apiResponse.candidates;
        if (!candidates || candidates.length === 0) {
            return "لم يصل رد من Gemini.";
        }

        // استخراج النص
        const parts = candidates[0].content.parts;
        if (!parts || parts.length === 0) {
            return "رد غير مفهوم من Gemini.";
        }

        return parts.map(p => p.text).join(" ");
    } catch (e) {
        return "حدث خطأ أثناء تحليل رد Gemini.";
    }
}


// تحويل النص إلى كلام
function speak(text) {
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ar-SA";
    synth.speak(utter);
}
