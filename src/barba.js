import barba from "@barba/core";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsapAnimations } from "./gsap.js";

gsap.registerPlugin(ScrollTrigger);

// Musique
const musique = document.querySelector("#musique");
const boutonSon = document.querySelector("#bouton-son");

// Bouton Musique / Pause
if (musique && boutonSon) {
  boutonSon.addEventListener("click", () => {
    if (musique.paused) {
      musique.play();
      boutonSon.innerHTML = '<div class="icon-audio-lines-off"></div>';
    } else {
      musique.pause();
      boutonSon.innerHTML = '<div class="icon-audio-lines"></div>';
    }
  });
}

// Navbar active
function updateNavbar(namespace) {
  document.querySelectorAll("nav a").forEach((lien) => {
    const actif = lien.dataset.navlink === namespace;

    lien.classList.toggle("nav-active", actif);

    const parent = lien.closest("li");

    if (parent) {
      parent.classList.toggle("bg-primary", actif);
      parent.classList.toggle("text-primary-content", actif);
      parent.classList.toggle("rounded-lg", actif);
    }
  });
}

// Transitions Barba
barba.init({
  transitions: [
    {
      // 1. La page actuelle s'efface
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          ease: "linear",
        });
      },

      // 2. La nouvelle page apparaît
      enter(data) {
        data.current.container.remove(); // Retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
        window.scrollTo(0, 0); // Retourne en haut de la page

        return gsap.from(data.next.container, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          ease: "linear",
        });
      },

      // 3. Met à jour la navbar et les animations
      after(data) {
        ScrollTrigger.killAll();

        updateNavbar(data.next.namespace);

        gsapAnimations();
      },
    },
  ],
});

// Animations initiales
gsapAnimations();
