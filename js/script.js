"use strict";

/* ===== 1. Informations à compléter ===== */

// Coller ici l'adresse complète des profils.
// Tant qu'une adresse est vide, le lien reste caché sur le site.
const RESEAUX = {
  github: "https://github.com/elmarasyamine",
  linkedin: "https://www.linkedin.com/in/mohammed-amine-el-marasy/"
};

const EMAIL = "marasyamine@gmail.com";

// lien : adresse de la démo ou du code GitHub.
// Si le lien est vide, la carte propose de me contacter.
// categories : utilisées par les boutons de filtre.
const PROJETS = [
  {
    id: "boostetude",
    titre: "BoostEtude",
    contexte: "Freelance, Astral Digital, 2026",
    description: "Plateforme éducative marocaine qui réunit cours particuliers, orientation scolaire et annuaire d'écoles. J'ai contribué à son développement.",
    technologies: ["React", "TypeScript", "Vite", "Bootstrap"],
    categories: ["web", "freelance"],
    image: "images/boostetude.svg",
    alt: "Illustration : trois cartes pour les cours, l'orientation et les écoles",
    lien: ""
  },
  {
    id: "hostay",
    titre: "Hostay",
    contexte: "Stage de fin d'études, Astral",
    description: "Application de gestion des hébergements de courte durée. J'en ai conçu le frontend.",
    technologies: ["React", "Vite", "Tailwind CSS"],
    categories: ["web", "stage"],
    image: "images/hostay.svg",
    alt: "Illustration : un calendrier de réservations",
    lien: ""
  },
  {
    id: "demandes",
    titre: "Demandes administratives",
    contexte: "2026",
    description: "Application web pour déposer une demande administrative, suivre son état et la traiter côté administration. Un chatbot répond aux utilisateurs.",
    technologies: ["Spring Boot", "Vue.js", "MySQL", "Rasa", "Docker"],
    categories: ["web"],
    image: "images/demandes.svg",
    alt: "Illustration : une liste de demandes avec leur état et une bulle de discussion",
    lien: "https://github.com/elmarasyamine/application-de-gestion-de-demande-administrative"
  },
  {
    id: "yacool",
    titre: "Yacool",
    contexte: "Stage de fin d'études, Eysi Agency, 2025",
    description: "Application web de gestion des promotions, de la conception au développement.",
    technologies: ["React.js", "Django"],
    categories: ["web", "stage"],
    image: "images/yacool.svg",
    alt: "Illustration : trois étiquettes de promotion",
    lien: ""
  },
  {
    id: "echecs",
    titre: "Jeu d'échecs",
    contexte: "2025",
    description: "Jeu d'échecs à deux joueurs ou contre une IA, qui choisit ses coups avec l'algorithme NegaMax et l'élagage alpha-bêta.",
    technologies: ["Python", "Pygame"],
    categories: ["bureau"],
    image: "images/echecs.svg",
    alt: "Illustration : un échiquier avec deux pions et un coup possible",
    lien: "https://github.com/elmarasyamine/jeu-de-echec"
  },
  {
    id: "caisse",
    titre: "Caisse pour café et restaurant",
    contexte: "Stage, Harder Negoce Service, 2024",
    description: "Application de caisse pour café et restaurant, de la conception au développement.",
    technologies: ["VB.net"],
    categories: ["bureau", "stage"],
    image: "images/caisse.svg",
    alt: "Illustration : un écran de caisse et un ticket",
    lien: "https://github.com/elmarasyamine/cafee_systeme"
  }
];

/* ===== 2. Mode sombre / clair ===== */

const boutonTheme = document.querySelector("#bouton-theme");

function appliquerTheme(sombre) {
  document.documentElement.dataset.theme = sombre ? "sombre" : "clair";
  boutonTheme.setAttribute("aria-pressed", String(sombre));
}

// Choix enregistré, sinon réglage de l'appareil
const themeEnregistre = localStorage.getItem("theme");
appliquerTheme(
  themeEnregistre
    ? themeEnregistre === "sombre"
    : matchMedia("(prefers-color-scheme: dark)").matches
);

boutonTheme.addEventListener("click", () => {
  const sombre = document.documentElement.dataset.theme !== "sombre";
  appliquerTheme(sombre);
  localStorage.setItem("theme", sombre ? "sombre" : "clair");
});

/* ===== 3. Menu burger ===== */

const menu = document.querySelector("#menu");
const boutonMenu = document.querySelector("#bouton-menu");

function ouvrirMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
}

boutonMenu.addEventListener("click", () => {
  ouvrirMenu(!menu.classList.contains("ouvert"));
});

menu.addEventListener("click", (evenement) => {
  if (evenement.target.closest("a")) ouvrirMenu(false);
});

document.addEventListener("keydown", (evenement) => {
  if (evenement.key === "Escape" && menu.classList.contains("ouvert")) {
    ouvrirMenu(false);
    boutonMenu.focus();
  }
});

/* ===== 4. Liens vers les réseaux ===== */

document.querySelectorAll("[data-reseau]").forEach((lien) => {
  const adresse = RESEAUX[lien.dataset.reseau];
  if (adresse) {
    lien.href = adresse;
    lien.parentElement.hidden = false;
  }
});

/* ===== 5. Projets : affichage et filtre ===== */

const listeProjets = document.querySelector("#liste-projets");
const boutonsFiltre = document.querySelectorAll("#filtres button");

function creerCarte(projet) {
  const carte = document.createElement("article");
  carte.className = "projet";
  carte.id = `projet-${projet.id}`;
  carte.dataset.categories = projet.categories.join(" ");

  const lien = projet.lien
    ? `<a href="${projet.lien}">Voir le code sur GitHub<span class="lecteur-ecran"> : ${projet.titre}</span></a>`
    : `<a href="#contact">Demander une présentation de ce projet</a>`;

  carte.innerHTML = `
    <div class="projet-image">
      <img src="${projet.image}" alt="${projet.alt}" width="640" height="400" loading="lazy">
    </div>
    <h3>${projet.titre}</h3>
    <p class="date">${projet.contexte}</p>
    <p class="projet-description">${projet.description}</p>
    <ul class="technologies">${projet.technologies.map((nom) => `<li>${nom}</li>`).join("")}</ul>
    ${lien}`;
  return carte;
}

function filtrerProjets(filtre) {
  boutonsFiltre.forEach((bouton) => {
    bouton.setAttribute("aria-pressed", String(bouton.dataset.filtre === filtre));
  });
  listeProjets.querySelectorAll(".projet").forEach((carte) => {
    const categories = carte.dataset.categories.split(" ");
    carte.hidden = filtre !== "tous" && !categories.includes(filtre);
  });
}

listeProjets.append(...PROJETS.map(creerCarte));

boutonsFiltre.forEach((bouton) => {
  bouton.addEventListener("click", () => filtrerProjets(bouton.dataset.filtre));
});

// Un lien du ticket doit toujours trouver sa carte, même si elle est filtrée
document.querySelector(".ticket").addEventListener("click", (evenement) => {
  if (evenement.target.closest("a")) filtrerProjets("tous");
});

/* ===== 6. Animations au défilement ===== */

const observateur = new IntersectionObserver((entrees) => {
  entrees.forEach((entree) => {
    if (entree.isIntersecting) {
      entree.target.classList.add("revele");
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(".presentation, .parcours > div, .competences > div, .projet").forEach((element) => {
  element.classList.add("a-reveler");
  observateur.observe(element);
});

/* ===== 7. Bouton « retour en haut » ===== */

const retourHaut = document.querySelector("#retour-haut");

new IntersectionObserver(([entree]) => {
  retourHaut.classList.toggle("visible", !entree.isIntersecting);
}).observe(document.querySelector("#accueil"));

/* ===== 8. Formulaire de contact ===== */

const formulaire = document.querySelector("#formulaire");
const statut = document.querySelector("#statut");

// Nos messages remplacent ceux du navigateur
formulaire.noValidate = true;

const REGLES = {
  nom: (valeur) => valeur.length >= 2 ? "" : "Indiquez votre nom (2 caractères minimum).",
  email: (valeur) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur) ? "" : "Indiquez une adresse valide, par exemple nom@domaine.com.",
  message: (valeur) => valeur.length >= 10 ? "" : "Écrivez un message d'au moins 10 caractères."
};

function validerChamp(nom) {
  const champ = formulaire.elements[nom];
  const erreur = REGLES[nom](champ.value.trim());
  document.querySelector(`#erreur-${nom}`).textContent = erreur;
  champ.setAttribute("aria-invalid", String(erreur !== ""));
  return erreur === "";
}

Object.keys(REGLES).forEach((nom) => {
  // Après une première erreur, on revérifie pendant la saisie
  formulaire.elements[nom].addEventListener("input", (evenement) => {
    if (evenement.target.hasAttribute("aria-invalid")) validerChamp(nom);
  });
});

formulaire.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  statut.textContent = "";

  const invalides = Object.keys(REGLES).filter((nom) => !validerChamp(nom));
  if (invalides.length > 0) {
    formulaire.elements[invalides[0]].focus();
    return;
  }

  // Site statique, sans serveur : on ouvre la messagerie avec le message prêt
  const nom = formulaire.elements.nom.value.trim();
  const email = formulaire.elements.email.value.trim();
  const message = formulaire.elements.message.value.trim();
  const sujet = encodeURIComponent(`Portfolio : message de ${nom}`);
  const corps = encodeURIComponent(`${message}\n\n${nom}\n${email}`);

  window.location.href = `mailto:${EMAIL}?subject=${sujet}&body=${corps}`;
  statut.textContent = `Votre messagerie va s'ouvrir : il reste à appuyer sur Envoyer. Si rien ne s'ouvre, écrivez à ${EMAIL}.`;
});
