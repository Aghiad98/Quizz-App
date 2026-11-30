import { getCurrentQuestion ,getCurrentCategory ,getQuestionCount } from "./game.js";
import { quizState } from "./state.js";
import { markBullet , renderCurrentQuestion ,createBullets, showScore ,showQuiz} from "./ui.js";
import { stopTimer ,startTimer } from "./time.js";
import { getTotalQuestions } from "./game.js";
export function handleSubmit(){
    const submit =
    document.querySelector(".submit-button");

    submit.addEventListener("click", () => {
        
         checkAnswer();
});
}

function checkAnswer() {
    if (quizState.isFinished) return;
    const checkedAnswer = document.querySelector(
        'input[name="question"]:checked'
    );

    if (!checkedAnswer) return;

    const question = getCurrentQuestion();

    const selectedAnswer = Number(checkedAnswer.value);

    const isCorrect = selectedAnswer === question.correctAnswer;

    quizState.answeredCount++;

    if (isCorrect) {
        quizState.score++;
    }

    markBullet(quizState.questionIndex, isCorrect);

    moveToNextQuestion();
}

function moveToNextQuestion() {

    quizState.questionIndex++;

    const questionCount = getQuestionCount();

    if (quizState.questionIndex >= questionCount) {

        quizState.questionIndex = 0;
        quizState.categoryIndex++;

        const category = getCurrentCategory();

        if (!category) {
            finishQuiz();
            return;
        }

        createBullets(getQuestionCount());
    }

    renderCurrentQuestion();
}
export function getScore(){
    
    return quizState.score;
}




export function calculateResults() {

    const total = getTotalQuestions();

    const correct = quizState.score;

    const answered = quizState.answeredCount;

    const incorrect = answered - correct;

    const unanswered = total - answered;

    const percentage = (correct / total) * 100;

    return {
        total,
        answered,
        correct,
        incorrect,
        unanswered,
        percentage
    };
}



export function handleRestart() {

    const restartButton = document.querySelector(".restart-button");

    restartButton.addEventListener("click", restartQuiz);
}

function restartQuiz() {


    quizState.categoryIndex = 0;
    quizState.questionIndex = 0;
    quizState.score = 0;
    quizState.answeredCount = 0;
    quizState.selectedAnswer = null;
    quizState.timeLeft = 600;
    quizState.isFinished = false;


    showQuiz();

    
    renderCurrentQuestion();

    createBullets(getQuestionCount());

   
    startTimer(finishQuiz);
}


export function finishQuiz() {

    if (quizState.isFinished) return;

    quizState.isFinished = true;

    stopTimer();

    showScore(calculateResults());
}