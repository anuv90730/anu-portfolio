const roles = ["Frontend Developer", "Designer", "Problem Solver","Freelancer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const element = document.getElementById("typing");
    const currentRole = roles[roleIndex];

    if (!isDeleting) {
        element.innerHTML = currentRole.substring(0, charIndex + 1);
        charIndex++;

        if (charIndex === currentRole.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1000); // pause before deleting
            return;
        }
    } else {
        element.innerHTML = currentRole.substring(0, charIndex - 1);
        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

window.onload = typeEffect;