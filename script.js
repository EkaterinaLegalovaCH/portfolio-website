// Language switch EN / DE. English text lives in the HTML;
// German translations live here. Choice is remembered in localStorage.

var translations = {
  de: {
    nav_about: "Über mich",
    nav_projects: "Projekte",
    nav_skills: "Kenntnisse",
    nav_background: "Werdegang",
    nav_contact: "Kontakt",

    intro_hello: "Hallo, ich bin",
    intro_role: "Software Engineer — Full-Stack / Applied AI",
    intro_text: "Ich baue Webanwendungen in Python und TypeScript, meistens rund um Dokumente und Text: aus unordentlichen PDFs strukturierte Daten machen und Antworten geben, die man an der Quelle prüfen kann. Ich lebe in der Schweiz und suche hier eine Stelle als Software Engineer.",
    intro_location: "Lützelflüh, Bern, Schweiz",
    intro_permit: "B-Bewilligung — Arbeitsbewilligung für die Schweiz",
    intro_languages: "Englisch C1 · Deutsch A2, Vorbereitung auf B1",
    btn_cv: "Lebenslauf herunterladen (PDF)",
    btn_email: "E-Mail",

    projects_title: "Projekte",

    docchat_sub: "Fragen zu Dokumenten, mit Quellenangaben",
    docchat_text: "Man lädt PDFs hoch und stellt Fragen. Die Antworten kommen nur aus den eigenen Dokumenten, und jede Antwort zeigt ihre Quellen: Dokument, Seite und die genaue Textstelle. Ich habe das gebaut, weil man einer normalen Chatbot-Antwort schwer trauen kann — hier kann man prüfen, woher jeder Satz kommt.",
    docchat_fact1: "Backend: Python/FastAPI, Textextraktion und Chunking mit PyMuPDF, OpenAI Embeddings, PostgreSQL mit pgvector-Suche",
    docchat_fact2: "Konten mit eigenen Dokumenten pro Nutzer und Rate Limiting (Supabase Auth)",
    docchat_fact3: "Frontend: React und TypeScript, deployed auf Vercel und Render",
    docchat_fact4: "21 automatisierte Backend-Tests; Einschränkungen stehen ehrlich in der README",
    docchat_note: "Hinweis: Die Demo braucht manchmal etwa 30 Sekunden zum Aufwachen und fragt nach einer Anmeldung.",

    wortgut_sub: "App zum Deutschlesen",
    wortgut_text: "Ich lerne Deutsch für die Schweizer Einbürgerung, und Lesen ist meine beste Lernmethode. In Wortgut fügt man einen deutschen Text ein und tippt auf ein Wort, um die Übersetzung zu sehen. Die App merkt sich, welche Wörter man kennt, zeigt, wie viel von einem Text man schon lesen kann, und schlägt vor, was man als Nächstes lesen kann. Ich benutze sie selbst.",
    wortgut_fact1: "Nach der Einrichtung komplett offline: Wörterbuch, Häufigkeitsdaten und Texte sind lokal",
    wortgut_fact2: "Einstufungstest und ein Modell bekannter Wörter (neu → lernend → vertraut → bekannt)",
    wortgut_fact3: "Abdeckung pro Text und eine „Was als Nächstes lesen“-Rangliste über eine Public-Domain-Bibliothek",
    wortgut_fact4: "216 Tests, CI auf GitHub Actions, Demo in etwa zwei Minuten startbar",

    read_more: "Mehr lesen",
    show_less: "Weniger anzeigen",
    link_demo: "Live-Demo",
    link_backend: "Backend-Code",
    link_frontend: "Frontend-Code",
    link_code: "Code auf GitHub",

    skills_title: "Kenntnisse",
    skills_languages: "Sprachen",
    skills_data: "Daten & KI",
    skills_tools: "Werkzeuge",
    skills_familiar: "Grundkenntnisse",

    background_title: "Werdegang",
    bg_intern_title: "Frontend Developer Intern, Codes-Commanders",
    bg_intern_text: "React-Komponenten für eine Dating-App gebaut und mit FastAPI-Backend-Services verbunden. Code Reviews und agile Arbeit mit Backend-Entwicklern.",
    bg_school_title: "Software Engineering Certificate, Masterschool",
    bg_school_text: "Vollzeit-Programm für Software Engineering: Python, Webentwicklung, Datenbanken, Testing.",
    bg_break_title: "Berufspause",
    bg_break_text: "Reisen und Englisch lernen.",
    bg_rosneft_title: "Geologin und Datenanalystin, Rosneft",
    bg_rosneft_text: "13 Jahre Arbeit mit grossen, unordentlichen Betriebsdaten: Produktionsanalyse, Prognosemodelle und Optimierungsempfehlungen, in Teams mit Ingenieuren und Betrieb.",
    bg_degree_title: "Specialist Degree in Engineering",
    bg_degree_text: "Staatliche Universität für Öl und Gas Tjumen (entspricht einem Masterabschluss).",

    contact_title: "Kontakt",
    contact_text: "Am besten erreicht man mich per E-Mail. Ich antworte meistens innerhalb eines Tages.",
    contact_phone: "telefon",

    footer_text: "Einfaches HTML, CSS und ein wenig JavaScript. Kein Tracking."
  }
};

// Store the original English text on first load.
var english = {};
document.querySelectorAll("[data-i18n]").forEach(function (el) {
  english[el.getAttribute("data-i18n")] = el.textContent;
});

function setLanguage(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    var key = el.getAttribute("data-i18n");
    if (lang === "de" && translations.de[key]) {
      el.textContent = translations.de[key];
    } else if (english[key]) {
      el.textContent = english[key];
    }
  });
  document.getElementById("lang-en").classList.toggle("active", lang === "en");
  document.getElementById("lang-de").classList.toggle("active", lang === "de");
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
}

document.getElementById("lang-en").addEventListener("click", function () { setLanguage("en"); });
document.getElementById("lang-de").addEventListener("click", function () { setLanguage("de"); });

var saved = null;
try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
if (saved === "de") { setLanguage("de"); }

document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the nav link of the section currently in view.
var navLinks = document.querySelectorAll(".main-nav a");
var sections = [];
navLinks.forEach(function (link) {
  var target = document.querySelector(link.getAttribute("href"));
  if (target) { sections.push({ link: link, target: target }); }
});
if ("IntersectionObserver" in window && sections.length) {
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        sections.forEach(function (item) {
          item.link.classList.toggle("active", item.target === entry.target);
        });
      }
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach(function (item) { observer.observe(item.target); });
}

// Expand / collapse project cards.
document.querySelectorAll(".toggle-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    var details = btn.parentElement.querySelector(".project-details");
    var open = details.hidden;
    details.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    var lang = document.documentElement.lang;
    if (open) {
      btn.textContent = lang === "de" ? translations.de.show_less : "Show less";
      btn.setAttribute("data-i18n", "show_less");
    } else {
      btn.textContent = lang === "de" ? translations.de.read_more : "Read more";
      btn.setAttribute("data-i18n", "read_more");
    }
    english.show_less = "Show less";
    english.read_more = "Read more";
  });
});

// Clicking a project screenshot also expands/collapses the card.
document.querySelectorAll(".project-shot").forEach(function (shot) {
  shot.style.cursor = "pointer";
  shot.addEventListener("click", function () {
    var btn = shot.parentElement.querySelector(".toggle-btn");
    if (btn) { btn.click(); }
  });
});
