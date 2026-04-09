// =====================================
// MODERN QUIZ SYSTEM - JAVASCRIPT LOGIC
// =====================================

// 1. Quiz Data Definition
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Preprocessor",
            "Hyper Text Markup Language",
            "Hyper Text Multiple Language",
            "Hyper Tool Multi Language"
        ],
        correct: 1 // index of the correct option
    },
    {
        question: "Which of the following is NOT a fundamental JavaScript framework/library?",
        options: [
            "React",
            "Angular",
            "Django",
            "Vue"
        ],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Colorful Style Sheets",
            "Computer Style Sheets",
            "Creative Style Sheets"
        ],
        correct: 0
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<script>",
            "<css>",
            "<style>",
            "<link>"
        ],
        correct: 2
    },
    {
        question: "How do you write 'Hello World' in an alert box in JS?",
        options: [
            "msg('Hello World');",
            "alert('Hello World');",
            "msgBox('Hello World');",
            "console.log('Hello World');"
        ],
        correct: 1
    }
];

// 2. State Variables
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = new Array(quizData.length).fill(null);
let timer;
let totalTime = 150; // 2 minutes 30 seconds
const TOTAL_QUESTIONS = quizData.length;

// 3. DOM Elements Setup
const sections = {
    home: document.getElementById('home'),
    quiz: document.getElementById('quiz'),
    result: document.getElementById('result'),
    review: document.getElementById('review')
};

const questionCountEl = document.getElementById('question-count');
const progressBarEl = document.getElementById('progress-bar');
const timeLeftEl = document.getElementById('time-left');
const timerIconEl = document.getElementById('timer');
const questionTextEl = document.getElementById('question-text');
const optionsContainerEl = document.getElementById('options');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');

// 4. Initialization & Event Listeners
document.addEventListener("DOMContentLoaded", () => {
    // Handle contact form submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // In a real app, this would send an API request
            alert('Thank you! Your message has been successfully sent.');
            contactForm.reset();
        });
    }
});

// 5. Navigation & UI Functions
function showSection(sectionName) {
    // Hide all sections
    Object.values(sections).forEach(section => {
        if (section) section.classList.remove('active');
    });
    // Show targeted section
    if (sections[sectionName]) {
        sections[sectionName].classList.add('active');
    }
}

// 6. Core Quiz Mechanics
function startQuiz() {
    // Reset state variables
    currentQuestionIndex = 0;
    score = 0;
    userAnswers.fill(null);
    totalTime = 150; 
    
    // Reset Timer Styling
    if(timerIconEl) timerIconEl.classList.remove('warning');
    
    showSection('quiz');
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    questionCountEl.innerText = `Question ${currentQuestionIndex + 1}/${TOTAL_QUESTIONS}`;
    
    // Update Progress Bar
    const progressPercent = ((currentQuestionIndex) / TOTAL_QUESTIONS) * 100;
    progressBarEl.style.width = `${progressPercent}%`;

    // Set Question Text
    questionTextEl.innerText = currentQuiz.question;
    optionsContainerEl.innerHTML = '';

    // Create Option Elements dynamically
    currentQuiz.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.classList.add('option');
        
        const textSpan = document.createElement('span');
        textSpan.innerText = option;
        
        const iconContainer = document.createElement('div');
        iconContainer.classList.add('icon-container');
        
        optionDiv.appendChild(textSpan);
        optionDiv.appendChild(iconContainer);
        
        // Disable Options if already answered
        if (userAnswers[currentQuestionIndex] !== null) {
            optionDiv.classList.add('locked'); // visual cue that it is locked
            
            // Highlight user's choice and the correct answer
            if (index === userAnswers[currentQuestionIndex]) {
                if (index === currentQuiz.correct) {
                    optionDiv.classList.add('correct');
                    iconContainer.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
                } else {
                    optionDiv.classList.add('wrong');
                    iconContainer.innerHTML = '<i class="fa-solid fa-circle-xmark"></i>';
                }
            }
            
            // Reveal the correct answer to the user if they were wrong
            if (index === currentQuiz.correct && userAnswers[currentQuestionIndex] !== currentQuiz.correct) {
                optionDiv.classList.add('correct');
                iconContainer.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
            }
        } else {
            // Option remains clickable
            optionDiv.addEventListener('click', () => selectOption(index));
        }

        optionsContainerEl.appendChild(optionDiv);
    });

    // Update Control Buttons (Prev/Next/Submit)
    prevBtn.disabled = currentQuestionIndex === 0;

    if (currentQuestionIndex === TOTAL_QUESTIONS - 1) {
        nextBtn.classList.add('d-none');
        submitBtn.classList.remove('d-none');
    } else {
        nextBtn.classList.remove('d-none');
        submitBtn.classList.add('d-none');
    }
}

function selectOption(selectedIndex) {
    // Prevent changing answer if already locked
    if (userAnswers[currentQuestionIndex] !== null) return;
    
    userAnswers[currentQuestionIndex] = selectedIndex;
    const currentQuiz = quizData[currentQuestionIndex];
    
    // Evaluate if user is correct
    if (selectedIndex === currentQuiz.correct) {
        score++;
    }
    
    // Reload UI immediately to show visual feedback
    loadQuestion();
}

function nextQuestion() {
    if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
        currentQuestionIndex++;
        loadQuestion();
    }
}

function prevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// 7. Timer Mechanics
function startTimer() {
    clearInterval(timer);
    updateTimerDisplay();

    timer = setInterval(() => {
        totalTime--;
        updateTimerDisplay();

        // Visual warning when 30 seconds are left
        if (totalTime <= 30 && timerIconEl) {
            timerIconEl.classList.add('warning'); 
        }

        if (totalTime <= 0) {
            clearInterval(timer);
            autoSubmit();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(totalTime / 60);
    const seconds = totalTime % 60;
    timeLeftEl.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function autoSubmit() {
    alert("Time is up! Submitting your quiz automatically.");
    submitQuiz();
}

// 8. Result Calculation and Review System
function submitQuiz() {
    // Stop Timer
    clearInterval(timer);
    
    // Calculate Score robustly
    let calculatedScore = 0;
    userAnswers.forEach((ans, idx) => {
        if (ans === quizData[idx].correct) calculatedScore++;
    });
    score = calculatedScore;
    
    // Update Score Board
    document.getElementById('score').innerText = score;
    document.getElementById('total-score').innerText = TOTAL_QUESTIONS;
    
    const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
    document.getElementById('percentage').innerText = percentage;
    
    // Update Feedback Message & Icon based on Passing Threshold (60%)
    const resultMessageEl = document.getElementById('result-message');
    const resultIconEl = document.getElementById('result-icon');
    
    if (percentage >= 60) {
        resultMessageEl.innerText = "Excellent work! You have successfully passed the quiz.";
        resultMessageEl.style.color = "var(--success-color)";
        resultIconEl.innerHTML = '<i class="fa-solid fa-trophy"></i>';
        resultIconEl.className = "result-icon pass";
    } else {
        resultMessageEl.innerText = "Keep practicing! Review your answers to learn more.";
        resultMessageEl.style.color = "var(--error-color)";
        resultIconEl.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>';
        resultIconEl.className = "result-icon fail";
    }
    
    // Snap progress bar to 100% just for visual completion
    progressBarEl.style.width = '100%';
    
    showSection('result');
}

function showFeedback() {
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = '';
    
    quizData.forEach((item, index) => {
        // Create review block for each question
        const reviewItem = document.createElement('div');
        reviewItem.classList.add('review-item');
        
        // Add Question text
        const questionTitle = document.createElement('h3');
        questionTitle.innerText = `${index + 1}. ${item.question}`;
        reviewItem.appendChild(questionTitle);
        
        const userAnswerIndex = userAnswers[index];
        
        // Analyze Options
        item.options.forEach((opt, optIndex) => {
            const optDiv = document.createElement('div');
            optDiv.classList.add('review-option');
            
            let htmlText = opt;
            
            if (optIndex === item.correct) {
                optDiv.classList.add('correct');
                htmlText += ' <span><i class="fa-solid fa-check"></i> Correct</span>';
            } else if (optIndex === userAnswerIndex && userAnswerIndex !== item.correct) {
                optDiv.classList.add('wrong');
                htmlText += ' <span><i class="fa-solid fa-xmark"></i> Your Answer</span>';
            }
            
            optDiv.innerHTML = htmlText;
            reviewItem.appendChild(optDiv);
        });
        
        // Handle skipped questions
        if(userAnswerIndex === null) {
            const skippedMsg = document.createElement('p');
            skippedMsg.style.color = 'var(--text-muted)';
            skippedMsg.style.fontStyle = 'italic';
            skippedMsg.style.marginTop = '0.5rem';
            skippedMsg.innerText = "You skipped this question.";
            reviewItem.appendChild(skippedMsg);
        }
        
        reviewContainer.appendChild(reviewItem);
    });
    
    showSection('review');
}

function restartQuiz() {
    showSection('home');
}
