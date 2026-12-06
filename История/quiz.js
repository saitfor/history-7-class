document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.querySelector("[data-start-topic]");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      const topic = startBtn.dataset.startTopic;
      localStorage.setItem("quiz_topic", topic);
      localStorage.setItem("quiz_answers", JSON.stringify({}));
      localStorage.setItem("quiz_choices", JSON.stringify({}));
    });
  }

  const qIndex = document.body.dataset.q;
  const buttons = document.querySelectorAll(".option-btn");
  const nextBtn = document.getElementById("next-btn");

  if (nextBtn) {
    nextBtn.classList.remove("hidden");
    nextBtn.classList.add("disabled");
  }

  const applyAnswer = (chosenIndex) => {
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (b.dataset.correct === "true") {
        b.classList.add("correct");
      }
      if (i === chosenIndex && b.dataset.correct !== "true") {
        b.classList.add("wrong");
      }
    });

    if (nextBtn) {
      nextBtn.classList.remove("disabled");
    }
  };

  if (qIndex && buttons.length > 0) {
    const savedChoices = JSON.parse(localStorage.getItem("quiz_choices") || "{}");
    if (savedChoices[qIndex] !== undefined) {
      applyAnswer(savedChoices[qIndex]);
    }

    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const isCorrect = btn.dataset.correct === "true";

        const answers = JSON.parse(localStorage.getItem("quiz_answers") || "{}");
        answers[qIndex] = isCorrect ? 1 : 0;
        localStorage.setItem("quiz_answers", JSON.stringify(answers));

        const choices = JSON.parse(localStorage.getItem("quiz_choices") || "{}");
        choices[qIndex] = idx;
        localStorage.setItem("quiz_choices", JSON.stringify(choices));

        applyAnswer(idx);
      });
    });
  }

  const resultScore = document.getElementById("result-score");
  if (resultScore) {
    const answers = JSON.parse(localStorage.getItem("quiz_answers") || "{}");
    const total = 10;
    const score = Object.values(answers).reduce((sum, val) => sum + val, 0);
    const percent = Math.round((score / total) * 100);

    let grade = 2;
    if (percent > 85) {
      grade = 5;
    } else if (percent >= 65) {
      grade = 4;
    } else if (percent >= 45) {
      grade = 3;
    }

    resultScore.textContent = `${score} из ${total} (${percent}%)`;
    document.getElementById("result-grade").textContent = `Оценка: ${grade}`;

    const topic = localStorage.getItem("quiz_topic") || "1";
    document.getElementById("retry-btn").href = topic === "2" ? "button2.html" : "button1.html";
  }
  document.addEventListener("copy", (e) => e.preventDefault());
  document.addEventListener("cut", (e) => e.preventDefault());
  document.addEventListener("selectstart", (e) => e.preventDefault());
  document.addEventListener("contextmenu", (e) => e.preventDefault());
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "F12" ||
      (e.ctrlKey && e.shiftKey && ["I", "J", "C", "i", "j", "c"].includes(e.key)) ||
      (e.ctrlKey && ["U", "u", "S", "s", "C", "c", "A", "a"].includes(e.key))
    ) {
      e.preventDefault();
    }
  });
});