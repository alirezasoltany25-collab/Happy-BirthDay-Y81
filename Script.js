/* =========================
   ستاره‌ها
========================= */

const stars = document.getElementById("stars");

function createStar() {

    const star = document.createElement("div");

    star.className = "star";

    star.textContent = "✦";

    star.style.left =
        Math.random() * 100 + "%";

    star.style.fontSize =
        Math.random() * 16 + 10 + "px";

    star.style.animationDuration =
        Math.random() * 4 + 4 + "s";

    stars.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 8000);
}

setInterval(createStar, 400);


/* =========================
   عناصر نامه
========================= */

const letterButton =
    document.getElementById("letterButton");

const envelopeContainer =
    document.getElementById("envelopeContainer");

const envelope =
    document.getElementById("envelope");

const letterPaper =
    document.getElementById("letterPaper");


/* =========================
   کلیک روی «نامه‌ای برای شما»
========================= */

letterButton.addEventListener("click", function () {

    envelopeContainer.classList.add("show");

});


/* =========================
   کلیک روی پاکت
========================= */

envelope.addEventListener("click", function (event) {

    event.stopPropagation();

    envelope.classList.add("open");

});


/* =========================
   کلیک روی خود نامه
========================= */

letterPaper.addEventListener("click", function (event) {

    event.stopPropagation();

    envelope.classList.remove("open");

});


/* =========================
   کلیک بیرون از پاکت
========================= */

envelopeContainer.addEventListener("click", function (event) {

    if (event.target === envelopeContainer) {

        envelope.classList.remove("open");

        envelopeContainer.classList.remove("show");

    }

});