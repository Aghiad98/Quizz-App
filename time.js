import { quizState } from "./state.js";
import { updateTimer } from "./ui.js";

let timerId = null;

export function startTimer(onTimeUp) {

    stopTimer();

    updateTimer(quizState.timeLeft);

    timerId = setInterval(() => {

        quizState.timeLeft--;

        updateTimer(quizState.timeLeft);

        if (quizState.timeLeft <= 0) {

            stopTimer();

            onTimeUp();
        }

    }, 1000);
}

export function stopTimer() {

    if (timerId !== null) {

        clearInterval(timerId);

        timerId = null;

    }
}