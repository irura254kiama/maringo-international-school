document.querySelectorAll(".slideshow").forEach(function (slideshow) {
    var slides = Array.from(slideshow.querySelectorAll(".slide"));
    var previousButton = slideshow.querySelector(".slide-prev");
    var nextButton = slideshow.querySelector(".slide-next");
    var counter = slideshow.querySelector(".slide-count");

    if (slides.length < 2 || !previousButton || !nextButton || !counter) {
        return;
    }

    var currentIndex = slides.findIndex(function (slide) {
        return slide.classList.contains("is-active");
    });

    if (currentIndex < 0) {
        currentIndex = 0;
    }

    function showSlide(index) {
        currentIndex = (index + slides.length) % slides.length;

        slides.forEach(function (slide, slideIndex) {
            var isActive = slideIndex === currentIndex;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        counter.textContent = (currentIndex + 1) + " / " + slides.length;
    }

    previousButton.addEventListener("click", function () {
        showSlide(currentIndex - 1);
    });

    nextButton.addEventListener("click", function () {
        showSlide(currentIndex + 1);
    });

    showSlide(currentIndex);

    window.setInterval(function () {
        showSlide(currentIndex + 1);
    }, 4000);
});
