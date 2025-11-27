const counterSpan = document.getElementById("counter");
const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn = document.getElementById("resetBtn");


let count = 0;

decreaseBtn.addEventListener("click", () => {
  count--;
  counterSpan.textContent = count;
});

increaseBtn.addEventListener("click", () => {
  count++;
  counterSpan.textContent = count;
});

resetBtn.addEventListener("click", () => {
  count = 0;
  counterSpan.textContent = count;
});

