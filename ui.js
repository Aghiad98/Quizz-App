
import { getCurrentQuestion ,getCurrentCategory , getQuestionCount } from "./game.js";

export function renderCurrentQuestion() {

    const question =
        getCurrentQuestion();

    const category = getCurrentCategory();

     

    showCategory(category);

    showQuestion(question);

    showAnswers(question.options);
    showQuestionCount(question.id , getQuestionCount())

}

export function showQuestion(question) {

    const title =
        document.querySelector(".quiz-question h2");

    title.textContent =
        question.question;
      

}
export function showQuestionCount(id , length) {

    const count =
        document.querySelector(".count span");

    count.textContent = `${id} / ${length}`;

}
export function showCategory(categoryName) {

    const category =
        document.querySelector(".category span");

    category.textContent = categoryName;

}
let answerArea = document.querySelector(".answers-area")
export function showAnswers(options){
    answerArea.innerHTML="";
   options.forEach((option,index) => {
    let div = document.createElement("div");
    div.className = "answer" ;

    let radioInput = document.createElement("input");
    radioInput.name = 'question' ;

    radioInput.type = 'radio' ;

    radioInput.id= `answer${index}`;

    radioInput.value=index ;

    let label = document.createElement("label");

    label.htmlFor=`answer${index}`;

    label.textContent = option;

    answerArea.appendChild(div);

    div.appendChild(radioInput);

    div.appendChild(label)
   });
}

export function createBullets(count) {

    const bulletsContainer =
        document.querySelector(".bullet .spans");

    bulletsContainer.innerHTML = "";

    for (let i = 0; i < count; i++) {

        const span =
            document.createElement("span");

        bulletsContainer.appendChild(span);

    }

}


export function markBullet(index, isCorrect) {

    const bullets =
        document.querySelectorAll(".bullet .spans span");

    if (isCorrect) {

        bullets[index].classList.add("correct");

    } else {

        bullets[index].classList.add("wrong");

    }

}


export function updateTimer(timeLeft) {

    const minutes =
        document.querySelector(".minutes");

    const seconds =
        document.querySelector(".seconds");

    const minutesValue =
        Math.floor(timeLeft / 60);

    const secondsValue =
        timeLeft % 60;

    minutes.textContent =
        String(minutesValue).padStart(2, "0");

    seconds.textContent =
        String(secondsValue).padStart(2, "0");
}

export function showScore(results) {

    const result = document.querySelector(".result");

   
    document.querySelector(".quiz-info").style.display = "none";
    document.querySelector(".quiz-question").style.display = "none";
    document.querySelector(".answers-area").style.display = "none";
    document.querySelector(".submit-button").style.display = "none";
    document.querySelector(".bullet").style.display = "none";

   
    result.style.display = "block";

    document.querySelector(".final-score").textContent =
        `${results.correct} / ${results.total}`;

    document.querySelector(".percentage").textContent =
        `Percentage: ${results.percentage.toFixed(1)}%`;

    document.querySelector(".correct-answers").textContent =
        `Correct answers: ${results.correct}`;

    document.querySelector(".incorrect-answers").textContent =
        `Incorrect answers: ${results.incorrect}`;

    document.querySelector(".unanswered-questions").textContent =
        `Unanswered questions: ${results.unanswered}`;
}

export function showQuiz() {

    document.querySelector(".quiz-info").style.display = "flex";
    document.querySelector(".quiz-question").style.display = "block";
    document.querySelector(".answers-area").style.display = "block";
    document.querySelector(".submit-button").style.display = "block";
    document.querySelector(".bullet").style.display = "flex";

    document.querySelector(".result").style.display = "none";
}