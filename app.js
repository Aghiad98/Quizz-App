import { loadQuiz, getQuestionCount } from "./game.js";

import {
    createBullets,
    renderCurrentQuestion
} from "./ui.js";

import {
    handleSubmit,
    handleRestart,
    finishQuiz
} from "./events.js";

import { startTimer } from "./time.js";


init();

async function init() {

    try {

        await loadQuiz();

        renderCurrentQuestion();

        createBullets(getQuestionCount());

        handleSubmit();

        handleRestart();

        startTimer(finishQuiz);

    } catch (error) {

        console.error("Failed to initialize quiz:", error);

    }
}