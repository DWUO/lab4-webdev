# Web Dev I — Lab Assignment 4: Prompt Quizzer (Console Quiz Game)

A lightweight JavaScript quiz game designed to run directly in the **browser developer console** using `prompt()` for input, `alert()` for immediate feedback and final score display, arrays of question objects, `for` loops, conditionals, and string normalization (`toLowerCase()` and `trim()`).

## Features
- **`quizQuestions` Array:** Stores 7 structured `{ question, answer }` objects covering general knowledge and web development basics.
- **`runQuiz()` Function:** Encapsulates score initialization, looping, input normalization, answer verification, and final summary.
- **Case & Whitespace Tolerant:** Normalizes answers with `.toLowerCase().trim()` so `"  paris  "` or `"PARIS"` matches `"Paris"`.
- **Null-Safe Handling:** Safely handles clicking **Cancel** on a prompt without throwing errors.
- **Immediate Feedback & Final Score:** Alerts `"Correct!"` or reveals the correct answer after every question, followed by a score-based summary at the end.

## How to Run in the Browser Console
1. Open any browser tab (Google Chrome, Microsoft Edge, or Firefox).
2. Open Developer Tools (`F12` or `Ctrl + Shift + I`) and switch to the **Console** tab.
3. Copy the entire contents of [`quiz.js`](./quiz.js), paste it into the console, and press **Enter**.
4. Answer each question in the popup prompt and view your final score at the end.
5. To play again without reloading, type `runQuiz()` in the console and press **Enter**.

## Files Included
- `quiz.js` — Complete JavaScript console quiz game
- `README.md` — Instructions and feature overview
