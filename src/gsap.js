import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { Draggable } from "gsap/Draggable"
import { InertiaPlugin } from "gsap/InertiaPlugin"

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(MorphSVGPlugin);
gsap.registerPlugin(SplitText);
gsap.registerPlugin(Draggable, InertiaPlugin)

export function gsapAnimations() {
  // index.html et Jeu.html 
  const el = document.querySelectorAll(".texte");

  const s = new SplitText(el, { // animation SplitText du texte
    // Animation SplitText
    type: "lines,words",
    linesClass: "ts-line",
  });

  const tl = gsap.timeline({
    delay: 0.5,
  });

  // Apparition des mots
  tl.fromTo(
    s.words,
    {
      yPercent: 100,
      opacity: 0,
    },
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.6,
      ease: "circ.out",
      stagger: 0.04,
    },
  );


  // index.html
  gsap.set("#info1", {
    opacity: 0,
    xPercent: -150
  });

  gsap.set("#info2", {
    opacity: 0,
    xPercent: 150
  });

  gsap.set("#info3", {
    opacity: 0,
    yPercent: 50
  });

  let info = gsap.timeline ({ // animation ScrollTrigger - Section Lancement
    defaults: { ease: "power1.inOut", duration: 0.8 },

    scrollTrigger: {
      trigger: "#lancement", // QUOI : l'élément qui déclenche
      start: "top 75%", // QUAND : lorsque le haut de #lancement atteint 75% du viewport
      end: "+=850", // la séquence s'étale sur 850 px de défilement
      toggleActions: "play none none reverse", // Joue l'animation à l'entrée et la remet à l'envers lorsqu'on quitte la zone en remontant
    }
  });
  info.to("#info1", { opacity: 1, xPercent: 0 });
  info.to("#info2", { opacity: 1, xPercent: 0 });
  info.to("#info3", { opacity: 1, yPercent: 0 });


  // jeu.html  
  gsap.fromTo("#imgHome", { //animation de l'image home
    xPercent: 100,
  }, {
    xPercent: 0,
    duration: 3,
  });

  // État initial : zones invisibles et légèrement décalées - Animations des royaumes
  gsap.set(".zone1, .zone2, .zone3, .zone4, .zone5, .zone6, .zone7", {
    autoAlpha: 0,
    scale: 0.7,
    y: 20,
  });

  // Timeline
  let royaumes = gsap.timeline({ // animation scrollTrigger des royaumes
    scrollTrigger: {
      trigger: ".zones", // QUOI : l'élément qui déclenche
      start: "top 80%", // QUAND : lorsque le haut de .zones atteint 80% du viewport
      end: "bottom 20%", // Termine le déclenchement lorsque le bas de l'élément atteint 20 % de la hauteur du viewport.
      toggleActions: "play none none reverse", // Joue l'animation à l'entrée et la remet à l'envers lorsqu'on quitte la zone en remontant.
    },
  });

  // Apparition des zones
  royaumes.to(".zone1", {
    autoAlpha: 1,
    scale: 1,
    y: 0,
    duration: 0.6,
    ease: "back.out(1.7)",
  });
  royaumes.to(
    ".zone2",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );
  royaumes.to(
    ".zone3",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );
  royaumes.to(
    ".zone4",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );
  royaumes.to(
    ".zone5",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );
  royaumes.to(
    ".zone6",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );
  royaumes.to(
    ".zone7",
    { autoAlpha: 1, scale: 1, y: 0, duration: 0.6, ease: "back.out(1.7)" },
    "-=0.3",
  );

  // animation des commandes - Draggable
  Draggable.create("#kbd1, #kbd2, #kbd3, #kbd4 ", {
    bounds: "#commande1", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });

  Draggable.create("#kbd5", {
    bounds: "#commande2", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });

  Draggable.create("#kbd6", {
    bounds: "#commande3", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });

  Draggable.create("#kbd7", {
    bounds: "#commande4", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });
  
  Draggable.create("#kbd8", {
    bounds: "#commande5", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });

  Draggable.create("#kbd9", {
    bounds: "#commande6", // ne sort pas de cette zone
    inertia: true, // glisse un peu après le lâcher
  });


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
  boutonSon.addEventListener("click", () => { // animation MorphSVG - bouton musique du navbar
    // MorphSVG pour changer l'icône du bouton son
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
