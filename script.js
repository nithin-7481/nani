// 3D CARD EFFECT
const card = document.getElementById("card");

card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateX = -(y - rect.height/2) / 15;
    const rotateY = (x - rect.width/2) / 15;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
});

card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateX(0) rotateY(0)";
});

// SCROLL ANIMATION
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        if (section.getBoundingClientRect().top < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});

// SKILL ANIMATION
const bars = document.querySelectorAll(".bar");

window.addEventListener("scroll", () => {
    if (document.getElementById("skills").getBoundingClientRect().top < window.innerHeight) {
        bars.forEach(bar => {
            bar.style.width = bar.classList.contains("html") ? "90%" :
                              bar.classList.contains("css") ? "85%" :
                              bar.classList.contains("js") ? "75%" :
                              bar.classList.contains("react") ? "60%" : "50%";
        });
    }
});