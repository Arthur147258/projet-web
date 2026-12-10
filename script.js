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