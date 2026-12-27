// Your code here.
const slider = document.querySelector(".items");

let isDown = false;
let startX;
let scrollLeft;

// Mouse button pressed
slider.addEventListener("mousedown", (e) => {
    isDown = true;
    slider.classList.add("active");

    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

// Mouse leaves the slider
slider.addEventListener("mouseleave", () => {
    isDown = false;
    slider.classList.remove("active");
});

// Mouse button released
slider.addEventListener("mouseup", () => {
    isDown = false;
    slider.classList.remove("active");
});

// Mouse moves while dragging
slider.addEventListener("mousemove", (e) => {
    if (!isDown) return;

    e.preventDefault();

    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;

    slider.scrollLeft = scrollLeft - walk;
});