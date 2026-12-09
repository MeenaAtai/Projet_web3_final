import './style.css'
import "./contact.js"
import "./barba.js"

import { gsapAnimations } from './gsap.js'


const interrupteur = document.querySelector("#theme")

// Au chargement, on vérifie le contenu du localStorage
// et on coche le theme controller selon la condition
if (localStorage.getItem('theme') === 'night') {
  interrupteur.checked = true
}

// Au changement, on sauvegarde
interrupteur.addEventListener("change", () => {
  if (interrupteur.checked) {
    localStorage.setItem('theme', 'night')
  } else {
    localStorage.setItem('theme', 'light')
  }
});


document.querySelector('#app').innerHTML = `
`

gsapAnimations()

