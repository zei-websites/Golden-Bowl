document.querySelectorAll(".menu-card a").forEach(item => {
    item.addEventListener("click", () => {
        console.log(item.textContent);
    });
});