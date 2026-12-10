// Le script de tout le site, chargé par chaque page avec defer.
// Mémorise le thème choisi par l'utilisateur dans le navigateur.
const savedTheme = localStorage.getItem("theme");

// Applique automatiquement le mode sombre au chargement de la page.
if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// Sélectionne le bouton permettant de changer le thème.
const themeButton = document.querySelector("#theme-button");

// Vérifie que le bouton existe sur la page.
if (themeButton) {
  // Affiche le texte correspondant au thème déjà enregistré.
  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Mode clair";
  } else {
    themeButton.textContent = "Mode sombre";
  }

  // Écoute le clic sur le bouton sans utiliser onclick dans le HTML.
  themeButton.addEventListener("click", function () {
    // Ajoute ou retire la classe dark-mode sur toute la page.
    document.body.classList.toggle("dark-mode");

    // Vérifie si le mode sombre est maintenant actif.
    if (document.body.classList.contains("dark-mode")) {
      themeButton.textContent = "Mode clair";
      localStorage.setItem("theme", "dark");
    } else {
      themeButton.textContent = "Mode sombre";
      localStorage.setItem("theme", "light");
    }
  });
}
// Sélectionne tous les boutons qui ouvrent une fenêtre pop-up.
const popupButtons = document.querySelectorAll("[data-popup]");

// Écoute le clic sur chaque bouton de position.
popupButtons.forEach(function (popupButton) {
  popupButton.addEventListener("click", function () {
    // Recherche la fenêtre dont l'identifiant correspond au bouton.
    const popupId = popupButton.dataset.popup;
    const popup = document.querySelector("#" + popupId);

    // Affiche la fenêtre si elle existe dans la page.
    if (popup) {
      popup.showModal();
    }
  });
});

// Sélectionne tous les boutons permettant de fermer une fenêtre.
const closeButtons = document.querySelectorAll("[data-close]");

// Ferme la fenêtre associée au bouton Fermer.
closeButtons.forEach(function (closeButton) {
  closeButton.addEventListener("click", function () {
    const popup = closeButton.closest("dialog");
    popup.close();
  });
});