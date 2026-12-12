import barba from "@barba/core"; // Importe Barba.js pour gérer les transitions entre les pages
import { gsap } from "gsap"; // Importe GSAP pour créer des animations
import { ScrollTrigger } from "gsap/ScrollTrigger"; // Importe ScrollTrigger pour gérer les animations liées au défilement
import { gsapAnimations } from "./gsap.js"; // Importe les animations personnalisées du fichier gsap.js

gsap.registerPlugin(ScrollTrigger); // Active le plugin ScrollTrigger dans GSAP


// MUSIQUE D'AMBIANCE - navbar
const musique = document.querySelector("#musique"); // Récupère l'élément audio dans le HTML
const boutonSon = document.querySelector("#bouton-son"); // Récupère le bouton qui contrôle la musique

// Vérifie si les deux éléments existent dans la page
if (musique && boutonSon) {
  boutonSon.addEventListener("click", () => { // Détecte un clic sur le bouton

    if (musique.paused) { // Vérifie si la musique est en pause
      musique.play(); // Lance la musique
    } else {
      musique.pause(); // Met la musique en pause
    }
  });
}


// NAVBAR
function updateNavbar(namespace) { // Fonction qui met à jour le lien actif dans la navbar
  document.querySelectorAll("[data-navlink]").forEach((lien) => { // Récupère tous les liens de navigation
    const actif = lien.dataset.navlink === namespace; // Vérifie si le lien correspond à la page actuelle
    const parent = lien.closest("li"); // Récupère le <li> qui contient le lien
    lien.classList.toggle("nav-active", actif); // Ajoute ou retire la classe nav-active

    if (parent) { // Vérifie si le parent existe
      parent.classList.toggle("bg-primary", actif); // Ajoute ou retire la couleur de fond
      parent.classList.toggle("text-primary-content", actif); // Ajoute ou retire la couleur du texte
      parent.classList.toggle("rounded-lg", actif); // Ajoute ou retire les coins arrondis
    }
  });
}


// VIDÉOS
function relancerVideos(container) { // Fonction qui relance les vidéos de la page
  const videos = container.querySelectorAll("video"); // Récupère toutes les vidéos du conteneur

  videos.forEach((video) => { // Parcourt chaque vidéo
    video.play().catch((error) => { // Essaie de relancer la vidéo
      console.log("Erreur vidéo :", error); // Affiche une erreur si la vidéo ne démarre pas
    });
  });
}


// Récupère le conteneur Barba dès le chargement initial ou un rafraîchissement de la page
const initialContainer = document.querySelector('[data-barba="container"]');

if (initialContainer) { // Vérifie si le conteneur existe
  updateNavbar(initialContainer.dataset.barbaNamespace); // Applique la couleur active dès l'ouverture du site
  relancerVideos(initialContainer); // Lance les vidéos au chargement initial
}


// TRANSITIONS BARBA

// Initialise Barba.js et configure les transitions entre les pages
barba.init({

  transitions: [{ // Définit les transitions utilisées sur le site

    leave(data) { // Animation de sortie de la page actuelle

      return gsap.to(data.current.container, { // Fait disparaître l'ancienne page

        opacity: 0, // Rend la page transparente

        y: -20, // Déplace légèrement la page vers le haut

        duration: 0.4, // Durée de l'animation en secondes
      });
    },

    // Fonction exécutée juste avant l'entrée de la nouvelle page
    beforeEnter(data) {

      // Met à jour le lien actif de la navbar immédiatement dès l'arrivée de la nouvelle page
      updateNavbar(data.next.namespace);

      // Supprime les anciens ScrollTriggers
      ScrollTrigger.killAll();
    },

    // Animation d'entrée de la nouvelle page
    enter(data) {

      window.scrollTo(0, 0); // Replace la page en haut

      return gsap.from(data.next.container, { // Fait apparaître la nouvelle page

        // Commence avec une transparence de 0
        opacity: 0,

        // Commence légèrement plus bas
        y: 20,

        // Durée de l'animation en secondes
        duration: 0.4,
      });

    },

    // Fonction exécutée après la transition
    after(data) {
      // Actualise les ScrollTriggers après les nouvelles animations
      ScrollTrigger.refresh();

      // Relance les animations de la nouvelle page
      gsapAnimations();

      // Relance les vidéos de la nouvelle page
      relancerVideos(data.next.container);

    },
  }],
});


// Lance les animations GSAP au chargement initial du site
gsapAnimations();
