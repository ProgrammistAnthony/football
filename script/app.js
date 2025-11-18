document.addEventListener("DOMContentLoaded", () => {
    const btn = document.querySelector(".header_btn");

    btn.addEventListener("click", () => {
        btn.classList.toggle("active");

        if (btn.classList.contains("active")) {
        btn.style.setProperty("--lang-text", '"Eng"');
        } else {
        btn.style.setProperty("--lang-text", '"Рус"');
        }
    });
});


