
// =====================================
// WA3OODTY ❤️
// Made with Love by: برتقالتك 🍊
// =====================================

// رابط استقبال الإجابات في Google Sheets
const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbzyxrGLs_ShUvneHz8nDa5jdCHalCwPkgTcSjtdS7_hZR8Q8AoXXwMEOy0-mp0YiEsX_g/exec";

// عناصر الشاشات
const loginScreen = document.getElementById("login-screen");
const loveScreen = document.getElementById("love-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const username = document.getElementById("username");
const password = document.getElementById("password");
const loginBtn = document.getElementById("login-btn");
const errorMessage = document.getElementById("error-message");

const bigHeart = document.getElementById("big-heart");
const loveTitle = document.getElementById("love-title");
const messageContainer = document.getElementById("message-container");
const loveMessage = document.getElementById("love-message");
const quizStart = document.getElementById("quiz-start");

// بيانات الدخول
const correctUsername = "Wa3oodty";
const correctPassword = "2707";

// الرسالة
const message = `إنتِ عارفة إني مش بحب أضايقك، بس بردو إنتِ عارفة إني مش بقولك على حاجة غلط، ومن حقي أغير عليكي، عشان إنتِ غالية عندي أوي.

وعامةً أنا مش شايف نفسي غلطان في كل حاجة، وأنا كمان زعلان ومضايق، بس ده عمره ما يمنع إني أحبك وأتمسك بيكي.

مينفعش تبقي مرات مهندس ومعملكيش Website مخصوص ليكي 😂❤️

أنا بجد بحبك، ومش عايز نوصل لمرحلة إننا نخسر بعض بسبب حاجات ممكن تتحل من تكة زرار. إحنا لو بنزعل من الحاجات الصغيرة دي، أمال الحاجات الكبيرة هنعمل فيها إيه؟

إنتِ حبيبتي وصاحبتي وكل حاجة حلوة في حياتي.

وبصراحة أنا لسه مضايق منك، فشوفي لك حل عشان أنا زعلان جدًا 😂❤️

بس مهما حصل، عايزك تعرفي إني بحبك أوي أوي، ومش عايز أي حاجة من الدنيا غيرك.

بحبك يا وعودتي.. يا أجمل حاجة حصلتلي ❤️

— برتقالتك 🍊❤️`;

// =====================================
// تسجيل الدخول
// =====================================

loginBtn.addEventListener("click", login);

function login() {
    const enteredName = username.value.trim();
    const enteredPassword = password.value.trim();

    if (
        enteredName.toLowerCase() === correctUsername.toLowerCase() &&
        enteredPassword === correctPassword
    ) {
        errorMessage.textContent = "";

        loginScreen.classList.add("hidden");
        loveScreen.classList.remove("hidden");

        startHeartAnimation();
    } else {
        errorMessage.textContent =
            "مش دي كلمة السر يا وعودتي ❤️";
    }
}

// Enter للدخول
password.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        login();
    }
});

// =====================================
// انفجار القلب
// =====================================

function startHeartAnimation() {
    setTimeout(() => {
        bigHeart.classList.add("explode");

        createHearts();

        setTimeout(() => {
            bigHeart.style.display = "none";

            loveTitle.classList.remove("hidden");
            messageContainer.classList.remove("hidden");

            typeMessage();
        }, 900);

    }, 1200);
}

// إنشاء القلوب
function createHearts() {
    const hearts = ["❤️", "💗", "💕", "💖", "💘", "💝"];

    for (let i = 0; i < 65; i++) {
        const heart = document.createElement("div");

        heart.className = "small-heart";
        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 100 + "vh";

        heart.style.setProperty(
            "--x",
            (Math.random() - 0.5) * 500 + "px"
        );

        heart.style.setProperty(
            "--y",
            (Math.random() - 0.5) * 700 + "px"
        );

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 3000);
    }
}

// =====================================
// كتابة الرسالة تدريجياً
// =====================================

function typeMessage() {
    let index = 0;
    loveMessage.textContent = "";

    const timer = setInterval(() => {
        loveMessage.textContent += message[index];
        index++;

        if (index >= message.length) {
            clearInterval(timer);
            quizStart.classList.remove("hidden");
        }
    }, 45);
}

// =====================================
// اختبار الحب - 10 أسئلة ❤️
// =====================================

const questions = [
    {
        question: "إيه أكتر حاجة بتحبيها في برتقالتك؟ 🍊",
        answers: [
            "اهتمامه بيا ❤️",
            "ضحكته 😂",
            "غيرته عليا 🥹",
            "كل حاجة فيه 💗"
        ]
    },
    {
        question: "لو برتقالتك زعلك، هتعملي إيه؟",
        answers: [
            "أصالحه ❤️",
            "أسيبه شوية يهدى",
            "أزعله أكتر 😂",
            "أحضنه وأنسى الزعل"
        ]
    },
    {
        question: "مين فينا بيصالح التاني أسرع؟",
        answers: [
            "أنا 🥰",
            "هو ❤️",
            "على حسب الخناقة 😂",
            "إحنا الاتنين"
        ]
    },
    {
        question: "لو خرجنا يوم كامل لوحدنا، تختاري نروح فين؟",
        answers: [
            "البحر 🌊",
            "مكان هادي ورومانسي 🌹",
            "نتفسح ونضحك طول اليوم",
            "أي مكان طول ما إحنا مع بعض"
        ]
    },
    {
        question: "إيه أكتر حاجة بتخوفك في علاقتنا؟",
        answers: [
            "إننا نبعد عن بعض",
            "إننا نفهم بعض غلط",
            "إن الزعل يطول",
            "مفيش حاجة طول ما إحنا متمسكين ببعض"
        ]
    },
    {
        question: "لو رجع بيكي الزمن، هتختاري برتقالتك تاني؟",
        answers: [
            "أكيد ❤️",
            "من غير تفكير",
            "كل مرة وكل يوم",
            "هو في اختيار غيره؟ 😂"
        ]
    },
    {
        question: "إيه أكتر حاجة نفسك برتقالتك يعملها عشانك؟",
        answers: [
            "يهتم بيا أكتر",
            "يسمعني ويفهمني",
            "يفاجئني بحاجات حلوة",
            "كل اللي فوق ❤️"
        ]
    },
    {
        question: "لما بتكوني زعلانة، بتحبي أعمل إيه؟",
        answers: [
            "أسمعك وأفهمك",
            "أهزر معاكي وأضحكك",
            "أسيبلك مساحة شوية",
            "أصالحك وأطبطب عليكي"
        ]
    },
    {
        question: "شايفة نفسنا فين بعد كام سنة؟",
        answers: [
            "مع بعض وبيتنا مليان حب ❤️",
            "بنحقق أحلامنا سوا",
            "لسه بنحب بعض أكتر",
            "كل اللي فوق 🥹"
        ]
    },
    {
        question: "آخر سؤال.. بتحبي برتقالتك قد إيه؟ 🍊",
        answers: [
            "قد الدنيا كلها ❤️",
            "أكتر ما هو متخيل",
            "حب ملوش آخر",
            "مش هسيبه أبدًا 🥹"
        ]
    }
];

// تخزين الإجابات
let currentQuestion = 0;
let answersGiven = [];
let answersSent = false;

// بدء الاختبار
quizStart.addEventListener("click", function() {
    loveScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
});

// =====================================
// عرض السؤال
// =====================================

function showQuestion() {
    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `السؤال ${currentQuestion + 1} من 10`;

    document.getElementById("question-text").textContent =
        q.question;

    document.getElementById("quiz-progress").textContent =
        `❤️ ${currentQuestion + 1} / 10`;

    const answersContainer = document.getElementById("answers");
    answersContainer.innerHTML = "";

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", function() {
            answersGiven.push({
                question: q.question,
                answer: answer
            });

            currentQuestion++;

            if (currentQuestion < questions.length) {
                showQuestion();
            } else {
                showResult();
            }
        });

        answersContainer.appendChild(button);
    });
}

// =====================================
// إرسال الإجابات إلى Google Sheets
// =====================================

async function sendAnswersToGoogleSheets() {
    if (answersSent) return;

    answersSent = true;

    const finalScore = document.getElementById("final-score");

    finalScore.textContent =
        "جاري إرسال إجاباتك لبرتقالتك... ❤️";

    const report = {
        website: "Wa3oodty",
        title: "إجابات اختبار الحب",
        date: new Date().toLocaleString("ar-EG"),
        answers: answersGiven
    };

    try {
        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify(report)
        });

        finalScore.textContent =
            "تم إرسال طلب حفظ إجاباتك ❤️ افتحي قلبك، وخلّي برتقالتك تراجع الجدول 🍊";

    } catch (error) {
        console.error("خطأ في إرسال الإجابات:", error);

        finalScore.textContent =
            "حصلت مشكلة أثناء إرسال الإجابات. تقدري تنزلي نسخة منها من زر تحميل الإجابات ❤️";
    }
}

// =====================================
// عرض النتيجة والإجابات
// =====================================

function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        "جاوبتي على الـ 10 أسئلة يا وعودتي ❤️";

    const review = document.getElementById("answers-review");
    review.innerHTML = "";

    answersGiven.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "review-item";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent =
            `السؤال ${index + 1}: ${item.question}`;

        const answerText = document.createElement("p");
        answerText.textContent =
            `إجابتك: ${item.answer}`;

        card.appendChild(questionTitle);
        card.appendChild(answerText);

        review.appendChild(card);
    });

    createHearts();

    // إرسال الإجابات تلقائياً
    sendAnswersToGoogleSheets();
}

// =====================================
// تحميل الإجابات في ملف JSON
// =====================================

document.getElementById("download-answers")
.addEventListener("click", function() {

    const report = {
        website: "Wa3oodty",
        title: "إجابات اختبار الحب",
        date: new Date().toLocaleString("ar-EG"),
        answers: answersGiven
    };

    const file = new Blob(
        [JSON.stringify(report, null, 2)],
        { type: "application/json;charset=utf-8" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Wa3oodty-answers.json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
});
