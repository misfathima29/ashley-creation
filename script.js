
const images = document.querySelectorAll(".gallery img");
images.forEach((img) => {
    img.addEventListener("click", () => {
        const popup = document.createElement("div");
        popup.style.position = "fixed";
        popup.style.top = 0;
        popup.style.left = 0;
        popup.style.width = "100%";
        popup.style.height = "100%";
        popup.style.backgroundColor = "rgba(0,0,0,0.8)";
        popup.style.display = "flex";
        popup.style.justifyContent = "center";
        popup.style.alignItems = "center";
        popup.innerHTML = `<img src="${img.src}" style="max-width: 80%; max-height: 80%;">`;
        popup.onclick = () => popup.remove();
        document.body.appendChild(popup);
    });
});


