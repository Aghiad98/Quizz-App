import {quizState} from "./state.js";

export async function loadQuiz() {

    const response = await fetch("./data/data.json");

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    quizState.data = data;
      console.log("Quiz data:", quizState.data);
    console.log("Categories:", Object.keys(data.quiz.categories));

}

export function getCurrentQuestion(){
    const categories = Object.keys ( quizState.data.quiz.categories ) ;

    const currentCategory = categories[quizState.categoryIndex];

    const question =
quizState.data.quiz
.categories
[currentCategory]
[
    quizState.questionIndex
];

    return question
}

export function getCurrentCategory(){
       const categories = Object.keys ( quizState.data.quiz.categories ) ;
     
    const currentCategory = categories[quizState.categoryIndex];

    return currentCategory;
}

export function getQuestionCount() {

    const categories =
        Object.keys(quizState.data.quiz.categories);

    const currentCategory =
        categories[quizState.categoryIndex];

    return quizState.data
        .quiz
        .categories[currentCategory]
        .length;

}
export function getTotalQuestions() {
    const categories = Object.values(quizState.data.quiz.categories);

    return categories.reduce((total, questions) => {
        return total + questions.length;
    }, 0);
}