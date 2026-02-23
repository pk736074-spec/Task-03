const quizData = [
    {
        type: "single",
        question: "Which language is used for web structure?",
        options: ["HTML", "CSS", "JavaScript", "Python"],
        answer: ["HTML"]
    },
    {
        type: "multi",
        question: "Which of the following are JavaScript frameworks?",
        options: ["React", "Laravel", "Angular", "Django"],
        answer: ["React", "Angular"]
    },
    {
        type: "fill",
        question: "Fill in the blank: CSS stands for ______ Style Sheets.",
        answer: ["Cascading"]
    }
];

let currentQuestion = 0;
let score = 0;

const quiz = document.getElementById("quiz");
const nextBtn = document.getElementById("nextBtn");
const result = document.getElementById("result");

function loadQuestion() {
    const q = quizData[currentQuestion];
    quiz.innerHTML = `<div class="question">${q.question}</div>`;
    const optionsDiv = document.createElement("div");
    optionsDiv.classList.add("options");

    if (q.type === "single") {
        q.options.forEach(option => {
            optionsDiv.innerHTML += `
                <label>
                    <input type="radio" name="option" value="${option}">
                    ${option}
                </label>
            `;
        });
    }

    if (q.type === "multi") {
        q.options.forEach(option => {
            optionsDiv.innerHTML += `
                <label>
                    <input type="checkbox" name="option" value="${option}">
                    ${option}
                </label>
            `;
        });
    }

    if (q.type === "fill") {
        optionsDiv.innerHTML += `
            <input type="text" id="fillInput" placeholder="Type your answer here">
        `;
    }

    quiz.appendChild(optionsDiv);
}

function getAnswer() {
    const q = quizData[currentQuestion];

    if (q.type === "single") {
        const selected = document.querySelector('input[name="option"]:checked');
        if (selected && q.answer.includes(selected.value)) {
            score++;
        }
    }

    if (q.type === "multi") {
        const selected = document.querySelectorAll('input[name="option"]:checked');
        const selectedValues = Array.from(selected).map(el => el.value);
        if (JSON.stringify(selectedValues.sort()) === JSON.stringify(q.answer.sort())) {
            score++;
        }
    }

    if (q.type === "fill") {
        const input = document.getElementById("fillInput").value.trim();
        if (q.answer.includes(input)) {
            score++;
        }
    }
}

nextBtn.addEventListener("click", () => {
    getAnswer();
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        quiz.innerHTML = "";
        nextBtn.style.display = "none";
        result.innerHTML = `Your Final Score: ${score} / ${quizData.length}`;
    }
});

loadQuestion();