import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(MorphSVGPlugin);
let play = true;

export function gsapAnimations() {
  // index.html

  // jeu.html

  // contact.html

  // all

  // État de la musique
  let play = true;

  // Fonction pour animer le bouton son

  // Récupère le bouton de la page actuelle
  const boutonSon = document.querySelector("#bouton-son");

  // Vérifie si le bouton existe
  if (!boutonSon) return;

  // Évite d'ajouter plusieurs événements au même bouton
  if (boutonSon.dataset.initialise) return;
  boutonSon.dataset.initialise = "true";

  // Animation au clic
  boutonSon.addEventListener("click", () => {
    if (play) {
      // Transforme pause en lecture
      gsap.to("#pause", {
        morphSVG: "#lecture",
        fill: "#28B4E2",
        duration: 0.5,
      });
    } else {
      // Transforme lecture en pause
      gsap.to("#pause", {
        morphSVG: "#pause",
        fill: "#2E3D4E",
        duration: 0.5,
      });
    }

    // Inverse l'état
    play = !play;
  });
}
