let flap1 = document.querySelector(".flap1");
let letter = document.querySelector(".letter");
let hearts = document.querySelectorAll(".heart");
let text = document.querySelector(".letter .h2");
function ouvre() {
  flap1.style.transform = "rotateX(180deg)";
  setTimeout(() => {
    letter.style.bottom = "150px";
    letter.style.transition = "all 0.6s ease";
  }, 1000);
  letter.style.zIndex = 1002;
  hearts.forEach((heart) => {
    heart.style.bottom = "200%";
    heart.style.opacity = 1;
    setTimeout(() => {
      heart.style.opacity = 0;
    }, 1000);
  });
  text.classList.remove("startTyping");
  setTimeout(() => {
    text.classList.add("startTyping");
  }, 1000);

  setTimeout(() => {
    text.style.width = "90%";
  }, 3000);
}

function closes() {
  setTimeout(() => {
    flap1.style.transform = "rotateX(0deg)";
  }, 1000);

  letter.style.bottom = "0px";
  setTimeout(() => {
    letter.style.zIndex = 1000;
  }, 800);
  hearts.forEach((heart) => {
    heart.style.bottom = "5%";
    heart.style.opacity = 0;
  });
}
