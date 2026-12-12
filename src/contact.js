import emailjs from "@emailjs/browser"

const formulaire = document.querySelector("#formulaire-contact")
const effetSonore = document.querySelector("#effetSonore"); // Récupère l'effet sonore

if (formulaire) {
  // Initialisation
  emailjs.init({ publicKey: "AHn3iFwua4R-dPpNi" })

  const SERVICE_ID = "service_yk97r0n"
  const TEMPLATE_ID = "template_6bt1hcf"

  const bouton = formulaire.querySelector("button[type='submit']")
  const retour = document.querySelector("#retour-envoi")

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault() // évite le rechargement de la page
    bouton.disabled = true // évite les envois en double

    const templateParams = {
      mon_sujet: formulaire.sujet.value,     // <input name="msujet">
      mon_message: formulaire.message.value, // <textarea name="message">
      email: formulaire.courriel.value,      // <input name="email">
    }

    emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams)
      .then(() => {
        // ✅ Succès
        retour.className = "alert alert-success"
        retour.textContent = "Merci ! Votre message a bien été envoyé."
        formulaire.reset()
        effetSonore.play(); // EFFET SONORE - envoi du formulaire
        // + son, animation 🤷
      })
      .catch(() => {
        // ❌ Erreur
        retour.className = "alert alert-error"
        retour.textContent = "Oups ! L'envoi a échoué. Veuillez réessayer plus tard."
      })
      .finally(() => {
        bouton.disabled = false
      })
  })
}



