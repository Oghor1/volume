let count = 0;
let intervalId = null;

const innerDiv = document.querySelector(".inner");
const incButton = document.querySelector(".inc-btn");
const decButton = document.querySelector(".dec-btn");

function startIncrease() {
  if (intervalId) return; //If an interval is already running, don’t start another one

    
        intervalId = setInterval(() => {
            if (count != 300) {
                count++;
                innerDiv.style.height = count + "px";
                // console.log(count);
                console.log(intervalId);
            }
        }, 10);
}

function startDecrease() {
  if (intervalId) return; //“If an interval is already running, don’t start another one

        intervalId = setInterval(() => {
             if (count != 0) {
            count--;
            innerDiv.style.height = count + "px";
             }
        }, 10);
}

function stopIncrease() {
  clearInterval(intervalId);
  intervalId = null;
}

// Increase Mouse events
incButton.addEventListener("mousedown", startIncrease);
incButton.addEventListener("mouseup", stopIncrease);
incButton.addEventListener("mouseleave", stopIncrease);

// Decrease Mouse events
decButton.addEventListener("mousedown", startDecrease);
decButton.addEventListener("mouseup", stopIncrease);
decButton.addEventListener("mouseleave", stopIncrease);

// Touch events
button.addEventListener("touchstart", (e) => {
  e.preventDefault(); // prevents ghost clicks
  startIncrease();
});
button.addEventListener("touchend", stopIncrease);
button.addEventListener("touchcancel", stopIncrease);
