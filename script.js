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
      themeButton.textContent = document.documentElement.lang === "en" ? "Light mode" : "Mode clair";
      localStorage.setItem("theme", "dark");
    } else {
      themeButton.textContent = document.documentElement.lang === "en" ? "Dark mode" : "Mode sombre";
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
    const popup = document.getElementById(popupId);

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

// Sélectionne le contrôle permettant de modifier la taille des textes.
const fontSizeRange = document.querySelector("#font-size-range");
const fontSizeValue = document.querySelector("#font-size-value");

if (fontSizeRange && fontSizeValue) {
  document.body.style.zoom = "";

  const textElements = document.querySelectorAll("h1, h2, h3, p, a, button, li, label, output, strong, span");
  const baseFontSizes = [];

  textElements.forEach(function (element) {
    baseFontSizes.push({
      element: element,
      size: parseFloat(window.getComputedStyle(element).fontSize)
    });
  });

  function applyFontSize(percent) {
    const scale = Number(percent) / 100;

    fontSizeValue.textContent = percent + "%";
    baseFontSizes.forEach(function (item) {
      item.element.style.fontSize = (item.size * scale) + "px";
    });
  }

  const savedFontSize = localStorage.getItem("fontSize") || "100";
  fontSizeRange.value = savedFontSize;
  applyFontSize(savedFontSize);

  fontSizeRange.addEventListener("input", function () {
    const fontSize = fontSizeRange.value;
    applyFontSize(fontSize);
    localStorage.setItem("fontSize", fontSize);
  });
}

// Change tous les textes du site entre français et anglais.
const languageButton = document.querySelector("#language-button");

const translations = {
  "Accueil": "Home",
  "Maps": "Maps",
  "Sources": "Sources",
  "English": "Français",
  "Français": "English",
  "Taille :": "Size:",
  "100%": "100%",
  "Les smokes de Counter-Strike 2 pour les débutants": "Counter-Strike 2 smokes for beginners",
  "Choix maps": "Choose map",
  "Les grenades et les smokes": "Grenades and smokes",
  "Les grenades sont des éléments essentiels dans Counter-Strike 2. Il en existe cinq types, chacun ayant un rôle tactique spécifique.": "Grenades are essential elements in Counter-Strike 2. There are five types, each with a specific tactical role.",
  "La grenade incendiaire permet de déloger les adversaires d'une zone ou de leur infliger des dégâts. La grenade flash aveugle temporairement les joueurs, ce qui peut faciliter une attaque, tout en pouvant également aveugler les alliés.": "The incendiary grenade can clear enemies from an area or deal damage. The flashbang temporarily blinds players, making an attack easier, but it can also blind teammates.",
  "La grenade explosive inflige des dégâts importants dans une zone restreinte. La grenade leurre imite, quant à elle, les bruits d'une arme équipée au moment de son lancement.": "The explosive grenade deals heavy damage in a limited area. The decoy grenade imitates the sound of an equipped weapon when it is thrown.",
  "Enfin, la smoke est souvent considérée comme la grenade la plus importante sur le plan tactique. Elle bloque momentanément la vue des joueurs et permet à une équipe d'avancer sur la carte ou de contrôler une zone sans être repérée.": "The smoke is often considered the most important grenade tactically. It temporarily blocks players' vision and allows a team to advance or control an area without being seen.",
  "Dust 2": "Dust 2",
  "Mirage": "Mirage",
  "Inferno": "Inferno",
  "Nuke": "Nuke",
  "CT": "CT",
  "T": "T",
  "outside mid": "outside mid",
  "main": "main",
  "double porte mid": "double door mid",
  "double porte B": "double door B",
  "window B": "window B",
  "longue A": "long A",
  "Outside mid": "Outside mid",
  "Main": "Main",
  "Double porte mid": "Double door mid",
  "Double porte B": "Double door B",
  "Window B": "Window B",
  "Longue A": "Long A",
  "Place-toi à la position indiquée, vise le point précis puis lance la smoke.": "Go to the indicated position, aim at the exact spot, then throw the smoke.",
  "Place-toi à la position indiquée, vise le point précis puis saute et fais clique gauche en même temps.": "Go to the indicated position, aim at the exact spot, then jump and left-click at the same time.",
  "Escalier A depuis la rampe": "A stairs from ramp",
  "En dessous des escaliers A": "Under the A stairs",
  "Ct depuis la rampe A": "CT from ramp A",
  "Window depuis T": "Window from T",
  "Connecteur depuis T": "Connector from T",
  "Short depuis T": "Short from T",
  "Short depuis apps": "Short from apartments",
  "Kitchen 1 depuis apps": "Kitchen 1 from apartments",
  "Kitchen 2 depuis apps": "Kitchen 2 from apartments",
  "CT 3 depuis banane": "CT 3 from banana",
  "Boost depuis banane": "Boost from banana",
  "Church depuis banane": "Church from banana",
  "Place-toi sur la rampe, vise le point indiqué puis lance la smoke.": "Stand on the ramp, aim at the indicated point, then throw the smoke.",
  "Place-toi sous les escaliers A, vise le point indiqué puis lance la smoke.": "Stand under the A stairs, aim at the indicated point, then throw the smoke.",
  "Place-toi à la position indiquée depuis la rampe, vise précisément puis lance la smoke.": "Stand at the indicated position on the ramp, aim precisely, then throw the smoke.",
  "Place-toi du côté T, vise la fenêtre puis lance la smoke.": "Stand on the T side, aim at the window, then throw the smoke.",
  "Place-toi depuis T, vise le point de départ puis ajuste la visée comme indiqué.": "Stand on the T side, aim at the starting point, then adjust your aim as indicated.",
  "Place-toi depuis T, vise le point précis puis lance la smoke vers le short.": "Stand on the T side, aim at the exact spot, then throw the smoke toward short.",
  "Place-toi depuis apps, vise la position indiquée puis lance la smoke.": "Stand at apartments, aim at the indicated position, then throw the smoke.",
  "Place-toi depuis apps, vise le premier point indiqué puis lance la smoke.": "Stand at apartments, aim at the first indicated point, then throw the smoke.",
  "Place-toi depuis apps, vise le deuxième point indiqué puis lance the smoke.": "Stand at apartments, aim at the second indicated point, then throw the smoke.",
  "Place-toi depuis la banane, vise précisément puis lance la smoke.": "Stand by banana, aim precisely, then throw the smoke.",
  "Place-toi depuis la banane, vise le boost puis lance la smoke.": "Stand by banana, aim at the boost, then throw the smoke.",
  "Place-toi depuis la banane, vise le point indiqué puis lance la smoke vers church.": "Stand by banana, aim at the indicated point, then throw the smoke toward church.",
  "Il n'y a pas de smokes pour le camp CT sur Mirage, car les smokes sont principalement utilisées par le camp T pour prendre le contrôle des zones de la carte.": "There are no smokes for the CT side on Mirage, as smokes are mainly used by the T side to take control of areas on the map.",
  "Fermer": "Close",
  "Mode sombre": "Dark mode",
  "Mode clair": "Light mode",
  "Sources": "Sources",
  "Vidéo": "Video",
  "Image": "Image",
  "Texte": "Text",
  "Les informations sur les règles du jeu proviennent de la vidéo publiée sur YouTube et intégrée à la page d'accueil.": "The game rules information comes from the YouTube video embedded on the home page.",
  "Les informations sur les règles du jeu proviennent de la vidéo publiée sur YouTube par le créateur français Shox.": "The game rules information comes from the YouTube video published by the French creator Shox.",
  "Voir la vidéo source": "Watch the source video",
  "Les illustrations du jeu et les captures utilisées pour montrer les positions des smokes proviennent du jeu Counter-Strike 2.": "The game illustrations and screenshots used to show smoke positions come from Counter-Strike 2.",
  "Les explications sur les grenades, les smokes et les différentes positions ont été adaptées à partir de connaissances générales sur Counter-Strike 2.": "The explanations of grenades, smokes and positions have been adapted from general knowledge of Counter-Strike 2.",
  "Page officielle de Counter-Strike 2 :": "Official Counter-Strike 2 page:",
  "counter-strike.net/cs2": "counter-strike.net/cs2",
  "Steam Community Counter-Strike 2 :": "Steam Community Counter-Strike 2:",
  "Voir sur Steam": "View on Steam",
  "!! Skins gratuit": "!! Free skins",
  "Cliquer ici": "Click here",
  "Dark pattern détecté": "Dark pattern detected",
  "Ce bloc utilise un dark pattern nommé": "This block uses a dark pattern named",
  "Faux cadeau ou fausse gratuité": "False gift or false gratuity",
  "Il cherche à attirer ton attention avec une offre trop belle pour être vraie afin que tu cliques sur le bouton.": "It tries to attract your attention with an offer that is too good to be true so you click the button.",
  "Prénom Nom · 3MOCINF1 · Gymnase du Bugnon": "First Name Last Name · 3MOCINF1 · Gymnase du Bugnon",
  "Photo 1": "Photo 1",
  "Photo 2": "Photo 2",
  "Photo 3": "Photo 3"
};

const originalTextNodes = [];
const textNodeWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (textNodeWalker.nextNode()) {
  const node = textNodeWalker.currentNode;
  const text = node.textContent.trim();
  if (text && !node.parentElement.closest("[data-fr][data-en]")) {
    originalTextNodes.push({ node: node, originalFullText: node.textContent, french: text });
  }
}

const originalTitle = document.title;

function applyLanguage(language) {
  document.documentElement.lang = language;

  document.querySelectorAll("[data-fr][data-en]").forEach(function (element) {
    element.textContent = language === "en" ? element.dataset.en : element.dataset.fr;
  });

  originalTextNodes.forEach(function (item) {
    const english = translations[item.french];
    const targetText = language === "en" && english ? english : item.french;

    if (item.originalFullText === item.originalFullText.trim()) {
      item.node.textContent = targetText;
    } else {
      item.node.textContent = item.originalFullText.replace(item.french, targetText);
    }
  });

  document.querySelectorAll("img[alt]").forEach(function (image) {
    if (!image.dataset.originalAlt) {
      image.dataset.originalAlt = image.getAttribute("alt");
    }

    let alt = image.dataset.originalAlt;
    if (language === "en") {
      alt = alt
        .replace("Illustration du jeu Counter-Strike 2", "Counter-Strike 2 illustration")
        .replace("première étape", "first step")
        .replace("deuxième étape", "second step")
        .replace("troisième étape", "third step");
    }
    image.alt = alt;
  });

  document.title = originalTitle;
  if (language === "en") {
    document.title = originalTitle
      .replace("Accueil", "Home")
      .replace("Cartes", "Maps");
  }

  if (themeButton) {
    const darkMode = document.body.classList.contains("dark-mode");
    themeButton.textContent = language === "en"
      ? (darkMode ? "Light mode" : "Dark mode")
      : (darkMode ? "Mode clair" : "Mode sombre");
  }
}

if (languageButton) {
  const savedLanguage = localStorage.getItem("language") || "fr";
  applyLanguage(savedLanguage);

  languageButton.addEventListener("click", function () {
    const newLanguage = document.documentElement.lang === "fr" ? "en" : "fr";
    localStorage.setItem("language", newLanguage);
    applyLanguage(newLanguage);
  });
}