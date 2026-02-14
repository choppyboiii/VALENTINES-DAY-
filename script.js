const envelope = document.getElementById("envelope");
const envelopeContainer = document.getElementById("envelopeContainer");
const letterContainer = document.getElementById("letterContainer");
const floatingPhotos = document.getElementById("floatingPhotos");

const images = [
    "images/pic1.jpg",
    "images/pic2.jpg",
    "images/pic3.jpg",
    "images/pic4.jpg",
    "images/pic5.jpg",
    "images/pic6.jpg",
    "images/pic7.jpg",
    "images/pic8.jpg",
    "images/pic9.jpg",
    "images/pic10.jpg",
    "images/pic11.jpg",
    "images/pic12.jpg"
];

envelope.addEventListener("click", () => {
    envelope.style.transform = "scale(0)";
    envelope.style.transition = "transform 0.6s ease";

    setTimeout(() => {
        envelopeContainer.style.display = "none";
        letterContainer.style.display = "flex";
        startFloatingPhotos();
    }, 600);
});


function startFloatingPhotos() {
    images.forEach((src) => {
        const img = document.createElement("img");
        img.src = src;

        img.style.position = "fixed";
        img.style.width = "120px";
        img.style.borderRadius = "15px";
        img.style.opacity = "0.5";
        img.style.zIndex = "1";

        // Random starting position
        let x = Math.random() * (window.innerWidth - 120);
        let y = Math.random() * (window.innerHeight - 120);

        // Random speed
        let dx = (Math.random() - 0.5) * 2;
        let dy = (Math.random() - 0.5) * 2;

        img.style.left = x + "px";
        img.style.top = y + "px";

        floatingPhotos.appendChild(img);

        function animate() {
            x += dx;
            y += dy;

            // Bounce off edges
            if (x <= 0 || x >= window.innerWidth - 120) dx *= -1;
            if (y <= 0 || y >= window.innerHeight - 120) dy *= -1;

            img.style.left = x + "px";
            img.style.top = y + "px";

            requestAnimationFrame(animate);
        }

        animate();
    });

    createHearts();
}


function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.classList.add("heart");

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);

    }, 300);
}


