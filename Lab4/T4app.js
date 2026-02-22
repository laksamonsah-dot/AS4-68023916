const images = document.querySelectorAll(".img-container img");
const modal = document.querySelector(".modal");
const fullImage = document.querySelector(".full-image");


images.forEach((img) => {
    img.addEventListener("click", () => {
        modal.classList.add("open");
        fullImage.src = img.getAttribute("src");
    });
});


modal.addEventListener("click", (e) => {
    if (e.target !== fullImage) {
        modal.classList.remove("open");
    }
});