// Le script de tout le site, chargé par chaque page avec defer.
// Sélectionne le bouton permettant de changer le thème.
const themeButton = document.querySelector("#theme-button");

// Écoute le clic sur le bouton sans utiliser onclick dans le HTML.
themeButton.addEventListener("click", function () {
  // Ajoute ou retire la classe dark-mode sur toute la page.
  document.body.classList.toggle("dark-mode");

  // Change le texte du bouton selon le thème actif.
  if (document.body.classList.contains("dark-mode")) {
    themeButton.textContent = "Mode clair";
  } else {
    themeButton.textContent = "Mode sombre";
  }
});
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