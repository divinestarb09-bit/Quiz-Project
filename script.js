const quizData = [
    {
        question: "Which state has the highest population in this naij that we are in?",
        options: ["lagos", "benin", "oyo", "abuja"],
        correctIndex: 0
    },
    {
        question: "what gender are you?",
        options: ["boy", "girl", "trans", "prefer not to say"],
        correctIndex: 0
    },
    {
        question: "what device is bro using to code ts?",
        options: ["tv", "z book firefly", "phone", "laptop"],
        correctIndex: 1
    },
    {
        question: "what song was bro listening to atp?",
        options: ["iwerewe love", "birning bridges", "tuwo my shinkafa", "kolapiano"],
        correctIndex: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;


const quizBody = document.getElementById('quiz-body');
const quizbox = document.getElementById('quiz-box');
const questionText = document.getElementById('question-text');
const optionsBox = document.getElementById('options-box');
const progressBox = document.getElementById('progress-box');

function loadQuestion() {
    quizBody.style.backgroundColor = '#f5f7fb'; 
    optionsBox.innerHTML = ''; 

    let currentData = quizData[currentQuestionIndex];
    questionText.textContent = currentData.question;
    progressBox.textContent = `Question ${currentQuestionIndex + 1} of 4`;

   
    currentData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        
        button.style.width = '100%';
        button.style.padding = '12px';
        button.style.margin = '5px 0';
        button.style.cursor = 'pointer';
        button.style.backgroundColor = 'white';
        button.style.border = '1px solid #ccc';
        button.style.borderRadius = '5px';

       
        button.onclick = function() {
            handleAnswer(index);
        };

        optionsBox.appendChild(button);
    });
}

function handleAnswer(selectedIndex) {
    let currentData = quizData[currentQuestionIndex];

    
    const allButtons = optionsBox.querySelectorAll('button');
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');

    if (selectedIndex === currentData.correctIndex) {
        score = score + 1;
        quizBody.style.backgroundColor = '#2ecc71'; 
    } else {
        quizBody.style.backgroundColor = '#e74c3c'; 
    }

    
    setTimeout(function() {
        currentQuestionIndex = currentQuestionIndex + 1;
        
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizBody.style.backgroundColor = '#f5f7fb';
    
    let remark = "good job!";
    if (score === 4) {
        remark = "excellent job little bro!";
    } else if (score >= 2) {
        remark = "keep trying harder lil bro...youll be aas succesful amd nonchalant as me someday";
    }

    
    quizBox.innerHTML = `
        <h2>quiz over!</h2>
        <h3 style="font-size: 2rem; color: #3498db;">your score is ${score} / 4</h3>
        <p>${remark}</p>
        <button onclick="location.reload()" style="padding: 10px 20px; background: blue; color: white; border: none; border-radius: 5px; cursor: pointer; margin-top: 15px;">Restart</button>
    `;
}


loadQuestion();
    

// my quiz project fiNnally worked




