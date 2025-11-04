"use strict";

const guessGame = function () {
  const checkBtn = document.querySelector(".check"); // confirm button to check
  const restart = document.querySelector(".again"); // restart button
  let secretNumber = Math.floor(Math.random() * 20) + 1;
  let score = 20;

  const displaySecretNum = function (theSecretNum) {
    document.querySelector(".number").textContent = theSecretNum;
  };

  // Toast notification function
  function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.textContent = "";
        toast.className = "toast";
      }, 300);
    }, 3000);
  }

  const highScore = function (checkHighestScore) {
    let currHighestScore = document.querySelector(".hiscore");
    if (checkHighestScore > Number(currHighestScore.textContent)) {
      currHighestScore.textContent = checkHighestScore;
    }
  };

  const curScore = function (scoreNumber) {
    document.querySelector(".curScore").textContent = scoreNumber;
  };

  const userGuess = function () {
    const getUserGuess = document.querySelector(".guess");
    return Number(getUserGuess.value);
  };

  const userGuessClear = function () {
    const getUserGuess = document.querySelector(".guess");
    getUserGuess.value = "";
  };

  const message = function (currentMessage) {
    document.querySelector(".status").textContent = currentMessage;
  };

  checkBtn.addEventListener("click", function () {
    if (userGuess()) {
      if (secretNumber === userGuess()) {
        message("🎉 Congrats you win");
        highScore(score);
        displaySecretNum(secretNumber);
        showToast(
          "🎉 Congratulations! You have successfully guessed the secret number!",
          "success"
        );
      } else if (secretNumber !== userGuess()) {
        if (score > 1) {
          const guessMessage =
            userGuess() > secretNumber ? "📈 Too High" : "📉 Too Low";
          const toastMessage =
            userGuess() > secretNumber
              ? "📈 Your guess is too high! Try a lower number."
              : "📉 Your guess is too low! Try a higher number.";
          message(guessMessage);
          showToast(toastMessage, "warning");
          score--;
          curScore(score);
        } else {
          message("🚩 Game Over");
          showToast(
            "🚩 Game Over! You have run out of attempts. Better luck next time!",
            "error"
          );
        }
      }
    } else {
      message("⛔ Not a number");
      showToast("⛔ Please enter a valid number to continue playing!", "error");
    }
  });

  restart.addEventListener("click", function () {
    score = 20;
    secretNumber = Math.floor(Math.random() * 20) + 1;
    message("Start guessing...");
    curScore(score);
    displaySecretNum("?");
    userGuessClear();
  });
};

guessGame();

// Orientation Detection for Mobile - Show overlay for landscape on small screens
function checkOrientation() {
  const overlay = document.getElementById("orientationOverlay");
  const isMobile = window.innerWidth <= 768;
  const isLandscape = window.matchMedia("(orientation: landscape)").matches;

  // Show overlay for landscape mode on mobile (encourage portrait)
  if (isMobile && isLandscape) {
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
  } else {
    overlay.classList.remove("show");
    document.body.style.overflow = "";
  }
}

// Check orientation on load
checkOrientation();

// Listen for orientation changes
window.addEventListener("orientationchange", function () {
  setTimeout(checkOrientation, 100);
});

// Also listen for resize events (for devices that support it)
window.addEventListener("resize", checkOrientation);
