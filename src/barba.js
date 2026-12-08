import barba from "@barba/core"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { gsapAnimations } from "./gsap.js"

const musique = document.querySelector("#musique");
const boutonSon = document.querySelector("#bouton-son");

// Bouton Musique / Pause
boutonSon.addEventListener("click", () => {
  if (musique.paused) {
    musique.play();
    boutonSon.textContent = "⏸ Pause";
  } else {
    musique.pause();
    boutonSon.textContent = "▶ Musique";
  }
});

barba.init({
  transitions: [{

    leave(data) {
      return gsap.to(data.current.container, { opacity: 0, duration: 0.4 })
    },

    enter(data) {
      data.current.container.remove() // Retire l'ancienne page (sinon elle pousse la nouvelle vers le bas)
      window.scrollTo(0, 0) // Retourne en haut de la page
      return gsap.from(data.next.container, { opacity: 0, duration: 0.4 })
    },

    after() {
      ScrollTrigger.killAll()
      // Recréer ici les animations de la nouvelle page. Exemple : 
      document.querySelectorAll("ul li a").forEach((lien) => {
          lien.classList.toggle(
            "nav-active",
            lien.dataset.navlink === data.next.namespace,
          );
        });
      gsapAnimations() 
    }

  }]
})

gsapAnimations()