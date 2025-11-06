// const questions = [
//     {
//         question: "Which is the largest animal in the world?",
//         answers: [
//             { text: "Shark", correct: false },
//             { text: "Blue whale", correct: true },
//             { text: "Elephant", correct: false },
//             { text: "Giraffe", correct: false },
//         ]
//     },
//     {
//         question: "Which is the largest animal in the world?",
//         answers: [
//             { text: "Shark", correct: false },
//             { text: "Blue whale", correct: true },
//             { text: "Elephant", correct: false },
//             { text: "Giraffe", correct: false },
//         ]
//     },
//     {
//         question: "Which is the smallest continent in the world?",
//         answers: [
//             { text: "Asia", correct: false },
//             { text: "Australia", correct: true },
//             { text: "Arctic", correct: false },
//             { text: "Africa", correct: false },
//         ]
//     }
// ];




const questions = [
    // HTML QUESTIONS
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyperlinks and Text Markup Language", correct: false },
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyperlinking Text Management Language", correct: false },
        ]
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        answers: [
            { text: "&lt;style&gt;", correct: true },
            { text: "&lt;css&gt;", correct: false },
            { text: "&lt;script&gt;", correct: false },
            { text: "&lt;link&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used to create a hyperlink in HTML?",
        answers: [
            { text: "&lt;a&gt;", correct: true },
            { text: "&lt;link&gt;", correct: false },
            { text: "&lt;href&gt;", correct: false },
            { text: "&lt;url&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used to insert a line break in HTML?",
        answers: [
            { text: "&lt;break&gt;", correct: false },
            { text: "&lt;br&gt;", correct: true },
            { text: "&lt;lb&gt;", correct: false },
            { text: "&lt;line&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used for inserting an image in HTML?",
        answers: [
            { text: "&lt;img&gt;", correct: true },
            { text: "&lt;image&gt;", correct: false },
            { text: "&lt;src&gt;", correct: false },
            { text: "&lt;pic&gt;", correct: false },
        ]
    },
    {
        question: "Which attribute is used to provide an image source?",
        answers: [
            { text: "href", correct: false },
            { text: "src", correct: true },
            { text: "link", correct: false },
            { text: "alt", correct: false },
        ]
    },
    {
        question: "What is the correct HTML element for inserting a line?",
        answers: [
            { text: "&lt;hr&gt;", correct: true },
            { text: "&lt;line&gt;", correct: false },
            { text: "&lt;break&gt;", correct: false },
            { text: "&lt;rule&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used to create an unordered list?",
        answers: [
            { text: "&lt;ul&gt;", correct: true },
            { text: "&lt;ol&gt;", correct: false },
            { text: "&lt;li&gt;", correct: false },
            { text: "&lt;list&gt;", correct: false },
        ]
    },
    {
        question: "HTML files are saved with which extension?",
        answers: [
            { text: ".htl", correct: false },
            { text: ".html", correct: true },
            { text: ".web", correct: false },
            { text: ".css", correct: false },
        ]
    },
    {
        question: "Which tag is used to display a table in HTML?",
        answers: [
            { text: "&lt;td&gt;", correct: false },
            { text: "&lt;table&gt;", correct: true },
            { text: "&lt;tr&gt;", correct: false },
            { text: "&lt;th&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used to define a table row?",
        answers: [
            { text: "&lt;td&gt;", correct: false },
            { text: "&lt;tr&gt;", correct: true },
            { text: "&lt;th&gt;", correct: false },
            { text: "&lt;row&gt;", correct: false },
        ]
    },
    {
        question: "What is the purpose of the alt attribute in an &lt;img&gt; tag?",
        answers: [
            { text: "Sets image size", correct: false },
            { text: "Specifies image location", correct: false },
            { text: "Displays alternative text", correct: true },
            { text: "Defines caption", correct: false },
        ]
    },
    {
        question: "Which doctype is used for HTML5?",
        answers: [
            { text: "&lt;!DOCTYPE html&gt;", correct: true },
            { text: "&lt;!HTML5&gt;", correct: false },
            { text: "&lt;!DOCTYPE HTML PUBLIC&gt;", correct: false },
            { text: "&lt;doctype html5&gt;", correct: false },
        ]
    },
    {
        question: "Which tag is used to make text bold in HTML?",
        answers: [
            { text: "&lt;bold&gt;", correct: false },
            { text: "&lt;b&gt;", correct: true },
            { text: "&lt;strong&gt;", correct: false },
            { text: "&lt;em&gt;", correct: false },
        ]
    },
    {
        question: "What does the &lt;title&gt; tag do?",
        answers: [
            { text: "Displays a heading", correct: false },
            { text: "Sets the webpage title in the browser tab", correct: true },
            { text: "Inserts a caption", correct: false },
            { text: "Adds tooltips", correct: false },
        ]
    },

    // CSS QUESTIONS
    {
        question: "What does CSS stand for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Computer Style Sheets", correct: false },
            { text: "Creative Style Syntax", correct: false },
            { text: "Colorful Style Sheets", correct: false },
        ]
    },
    {
        question: "Which property changes the background color?",
        answers: [
            { text: "color", correct: false },
            { text: "background-color", correct: true },
            { text: "bgcolor", correct: false },
            { text: "background", correct: false },
        ]
    },
    {
        question: "Which CSS property controls text size?",
        answers: [
            { text: "font-style", correct: false },
            { text: "text-size", correct: false },
            { text: "font-size", correct: true },
            { text: "text-style", correct: false },
        ]
    },
    {
        question: "Which symbol is used for ID selector in CSS?",
        answers: [
            { text: ".", correct: false },
            { text: "#", correct: true },
            { text: "*", correct: false },
            { text: "@", correct: false },
        ]
    },
    {
        question: "How do you write a comment in CSS?",
        answers: [
            { text: "// comment", correct: false },
            { text: "&lt;!-- comment --&gt;", correct: false },
            { text: "/* comment */", correct: true },
            { text: "** comment **", correct: false },
        ]
    },
    {
        question: "What is the default position value in CSS?",
        answers: [
            { text: "relative", correct: false },
            { text: "absolute", correct: false },
            { text: "static", correct: true },
            { text: "fixed", correct: false },
        ]
    },
    {
        question: "Which property is used to change font in CSS?",
        answers: [
            { text: "font", correct: false },
            { text: "font-family", correct: true },
            { text: "text-family", correct: false },
            { text: "font-style", correct: false },
        ]
    },
    {
        question: "How do you make text italic in CSS?",
        answers: [
            { text: "font-weight: italic;", correct: false },
            { text: "style: italic;", correct: false },
            { text: "font-style: italic;", correct: true },
            { text: "text-style: italic;", correct: false },
        ]
    },
    {
        question: "Which property adds space inside an element?",
        answers: [
            { text: "margin", correct: false },
            { text: "border", correct: false },
            { text: "padding", correct: true },
            { text: "spacing", correct: false },
        ]
    },
    {
        question: "Which CSS unit is relative to the parent element?",
        answers: [
            { text: "em", correct: true },
            { text: "px", correct: false },
            { text: "%", correct: false },
            { text: "pt", correct: false },
        ]
    },

    // JAVASCRIPT QUESTIONS
    {
        question: "What is JavaScript used for?",
        answers: [
            { text: "Styling webpages", correct: false },
            { text: "Structuring webpages", correct: false },
            { text: "Adding interactivity", correct: true },
            { text: "Database management", correct: false },
        ]
    },
    {
        question: "Which keyword is used to define a variable in JS?",
        answers: [
            { text: "var", correct: true },
            { text: "int", correct: false },
            { text: "string", correct: false },
            { text: "letvar", correct: false },
        ]
    },
    {
        question: "How do you write a comment in JavaScript?",
        answers: [
            { text: "/* comment */", correct: false },
            { text: "// comment", correct: true },
            { text: "&lt;!-- comment --&gt;", correct: false },
            { text: "# comment", correct: false },
        ]
    },
    {
        question: "What is the output of 2 + '2' in JS?",
        answers: [
            { text: "4", correct: false },
            { text: "'22'", correct: true },
            { text: "NaN", correct: false },
            { text: "undefined", correct: false },
        ]
    },
    {
        question: "Which function is used to display alerts?",
        answers: [
            { text: "show()", correct: false },
            { text: "display()", correct: false },
            { text: "alert()", correct: true },
            { text: "popup()", correct: false },
        ]
    },
    {
        question: "What is the correct syntax to call a function in JS?",
        answers: [
            { text: "function()", correct: true },
            { text: "call function", correct: false },
            { text: "function[]", correct: false },
            { text: "run(function)", correct: false },
        ]
    },
    {
        question: "Which method is used to add content at the end of an array?",
        answers: [
            { text: "add()", correct: false },
            { text: "append()", correct: false },
            { text: "push()", correct: true },
            { text: "insert()", correct: false },
        ]
    },
    {
        question: "How to check the data type of a variable?",
        answers: [
            { text: "typeof()", correct: false },
            { text: "checkType()", correct: false },
            { text: "typeof", correct: true },
            { text: "getType()", correct: false },
        ]
    },
    {
        question: "What is the result of Boolean(0)?",
        answers: [
            { text: "true", correct: false },
            { text: "false", correct: true },
            { text: "0", correct: false },
            { text: "null", correct: false },
        ]
    },
    {
        question: "Which of the following is a loop in JavaScript?",
        answers: [
            { text: "for", correct: true },
            { text: "if", correct: false },
            { text: "switch", correct: false },
            { text: "function", correct: false },
        ]
    }
];


const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    // answerButton.innerHTML = ""; // ✅ Clear previous answers

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}
function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectBtn = e.target;
    const isCorrect = selectBtn.dataset.correct === 'true';
    if (isCorrect) {
        selectBtn.classList.add("correct");
        score++;
    } else {
        selectBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add("coorect");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});


function showScore() {
    resetState();
    questionElement.innerHTML = `You scores ${score} out of ${questions.length} ! `;
    nextButton.innerHTML = "Play Again ";
    nextButton.style.display = "block";
}
startQuiz();
