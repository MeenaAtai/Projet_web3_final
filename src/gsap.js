import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(MorphSVGPlugin);
gsap.registerPlugin(SplitText);

export function gsapAnimations() {
  // index.html et Jeu.html
  const el = document.querySelectorAll(".texte");

  const s = new SplitText(el, {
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
  gsap.set("#info1, #info2, #info3", {
    autoAlpha: 0,
  });

let info = gsap.timeline ({
  scrollTrigger: {
    trigger: "#info",
    start: "top top",
    
    pin: true,
    scrub: 1,
    markers: true,
  }
});
  // jeu.html
  // État initial : zones invisibles et légèrement décalées - Animations des royaumes
  gsap.set(".zone1, .zone2, .zone3, .zone4, .zone5, .zone6, .zone7", {
    autoAlpha: 0,
    scale: 0.7,
    y: 20,
  });

  // Timeline
  let royaumes = gsap.timeline({
    scrollTrigger: {
      trigger: ".zones",
      start: "top 80%",
      end: "bottom 20%",
      toggleActions: "play none none reverse",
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
