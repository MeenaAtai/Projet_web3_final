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
  document.querySelectorAll("[data-navlink]").forEach((lien) => {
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
      name: "opacity-transition",
      sync: true,

      // Ancienne page
      leave(data) {
        return gsap.to(data.current.container, {
          opacity: 0,
          y: -15,
          duration: 0.6,
          ease: "linear",
        });
      },

      // Nouvelle page
      enter(data) {
        window.scrollTo(0, 0);

        return gsap.fromTo(
          data.next.container,
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "linear",
          }
        );
      },

      after(data) {
        ScrollTrigger.killAll();

        updateNavbar(data.next.namespace);

        gsapAnimations();
      },
    },
  ],
});

gsapAnimations();
