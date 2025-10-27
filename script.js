document.addEventListener("DOMContentLoaded", function () {
  let navLinks = document.querySelector(".side-menu");
  let menuIcon = document.querySelector(".menu-icon");
  let cross = document.getElementById("crossbtn");

  menuIcon.addEventListener("click", function () {
    navLinks.classList.toggle("mobile-view");
  });
  cross.addEventListener("click", () => {
    navLinks.classList.remove("mobile-view");
  });
});

const questions = document.querySelectorAll(".faq1-1");

questions.forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.nextElementSibling;
    document.querySelectorAll(".answer").forEach((ans) => {
      if (ans !== answer) ans.style.display = "none";
    });
    answer.style.display = answer.style.display === "block" ? "none" : "block";
  });
});

$().slidedown("400");