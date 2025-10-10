

const questionText = document.getElementById('questionText');
const questionAnswers = document.getElementById('questionAnswers');
const nextButton = document.getElementById('nextButton');
const result = document.getElementById('result');


let questionIndex = 0;

nextButton.addEventListener('click', () => {
    questionText.innerText = questions[questionIndex].qText;
    questionAnswers.innerText = '';
    questionAnswers.hidden = false;
    for (let i = 0; i < questions[questionIndex].qAnswers.length; i++) {
        let answerButton = document.createElement('button');
        answerButton.innerText = questions[questionIndex].qAnswers[i];
        answerButton.id = i;
        questionAnswers.appendChild(answerButton);
        nextButton.hidden = true;
        answerButton.addEventListener('click', () => {
            console.log(questions[questionIndex].qCorrectIndex);
            if (Number(answerButton.id) === questions[questionIndex].qCorrectIndex) {
                result.innerText = "Correct!";
            }
            else {
                result.innerText = "Incorrect";
            }
            questionAnswers.hidden = true;
            nextButton.innerText = "Next Question";
            nextButton.hidden = false;
            questionIndex++;
            if (questionIndex >= questions.length) {
                nextButton.hidden = true;
                questionAnswers.hidden = true;
                result.innerText += `
                Quiz Complete!`;
            }
        })
    }
})

//questions array of objects
let questions = [
    {
        qText: "What is 5 + 12?",
        qAnswers: [14, 17, 9, 7],
        qCorrectIndex: 1
    },
    {
        qText: "What is 9 * 7?",
        qAnswers: [45, 97, 63, 16],
        qCorrectIndex: 2
    },
    {
        qText: "What is 112 - 90?",
        qAnswers: [22, 90, 190, 76],
        qCorrectIndex: 0
    },
    {
        qText: "What is 14 / 2?",
        qAnswers: [6, 28, 7, 4],
        qCorrectIndex: 2
    }
];