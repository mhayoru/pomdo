document.addEventListener("DOMContentLoaded", () => {
  const progressBar = document.getElementById("progress-bar");
  if (progressBar) {
    window.addEventListener("scroll", () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${progress}%`;
    });
  }

  const quizButtons = document.querySelectorAll(".quiz-toggle-btn");
  quizButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const answerBox = btn.nextElementSibling;
      const isVisible = answerBox.style.display === "block";
      answerBox.style.display = isVisible ? "none" : "block";
      btn.textContent = isVisible ? "查看解析與建議" : "收合解析";
    });
  });
});
