// All the site's translations.
//
// The French is written directly in index.html (it's the default language).
// Each translated element there has a key, e.g. <h2 data-i18n="how.title">,
// and `en` below holds its English. data-i18n-alt, data-i18n-label and
// data-i18n-href do the same for an image's alt text, a button's aria-label
// and a link's address (used for the English CV).
// If a key is missing here, that text simply stays in French.
const i18n = {
  en: {
    title: "Bhoomika Ramphul, Software QA Engineer (Bordeaux)",

    "nav.role": "Software QA Engineer",
    "nav.project": "Project",
    "nav.experience": "Experience",
    "nav.switch": "Français",
    "nav.switchShort": "FR",

    "hero.title": "I find the bugs before your users do.",
    "hero.role": "Software QA Engineer, Bordeaux, France",
    "hero.lead":
      "Over 13 years in web and IT, including nearly 5 in quality assurance. I started as a webmaster, so I know how a site is built, and where it can break.",
    "hero.email": "Email me",
    "hero.cv": "Download my CV",
    "cv.file": "assets/cv/Bhoomika.RAMPHUL-CV_%5Ben%5D.pdf",
    "hero.project": "See my testing project",

    "game.title": "This shop has 5 bugs. Your turn to test.",
    "game.stamp": "bugs found",
    "game.show": "Show the bugs",
    "game.again": "Start again",

    "shop.cart": "Cart: 3 items",
    "shop.mugPic": "Picture: mug",
    "shop.mug": "Mug",
    "shop.notebookPic": "Picture: notebook",
    "shop.notebook": "Notebook",
    "shop.plantPic": "Picture: green plant",
    "shop.lamp": "Lamp",
    "shop.price12": "€12",
    "shop.price8": "€8",
    "shop.price16": "€16",
    "shop.priceNegative": "-€35",
    "shop.addToCart": "Add to cart",
    "shop.addToCartTypo": "Add to crat",
    "shop.lineMug": "1 mug",
    "shop.lineNotebooks": "2 notebooks",
    "shop.total": "€82",
    "shop.delivery": "Delivery on 31 February",

    "how.title": "How I work",
    "how.plan": "Plan",
    "how.planText":
      "I read the requirements, spot the risks and write the test plans and test cases.",
    "how.test": "Test",
    "how.testText":
      "Functional, exploratory, cross-browser and REST API tests with Postman.",
    "how.report": "Report",
    "how.reportText":
      "Every defect gets its steps, impact and evidence, in Jira or Mantis.",
    "how.check": "Check again",
    "how.checkText":
      "I confirm the fix, then run the regression tests before the release.",

    "project.title": "A real demo shop, tested from start to finish",
    "project.text":
      "A personal project on Sauce Demo, a public site made for testing practice: test plan, 22 test cases, bug reports and automated tests with Playwright, on desktop and mobile.",
    "project.bug":
      "The bug to remember: the shop accepts an order with an empty cart.",
    "project.link": "See the project on GitHub",
    "project.imageAlt":
      'Sauce Demo: empty cart, but the backpack still says "Remove"',
    "project.caption":
      'Another bug I found: after "Reset App State", the cart is empty, but the backpack still says "Remove".',

    "jobs.title": "Experience",
    "jobs.mauritius": "Mauritius",
    "jobs.qa": "Software QA Engineer",
    "jobs.qaText":
      "Quality of client web platforms (Sitecore, Contentful, Salesforce): planning, test cases, regression, defect tracking and progress reports to clients.",
    "jobs.senior": "Senior Webmaster",
    "jobs.seniorText":
      "Client sites, microsites and newsletters, SEO audits, and my first software tests.",
    "jobs.webmasterText": "Site updates, new pages and regular backups.",

    "tools.title": "My tools",
    "tools.code": "Code and data",
    "tools.cms": "CMS and CRM",
    "tools.methods": "Methods",
    "tools.learning": "Learning",
    "tools.languages": "Languages",
    "tools.languagesList": "French and English",

    "edu.title": "Education",
    "edu.licence":
      "Bachelor's level degree in Software Engineering (Licence, mention Bien)",
    "edu.diploma": "Diploma in Information Systems",

    "contact.title": "Does your team need a tester?",
    "contact.text":
      "I'm looking for a QA role, in the Bordeaux area or remote. Write to me, or download my CV right away.",
    "contact.cv": "My CV",
  },

  // The game's messages are written by main.js, not index.html,
  // so they need both languages here: [French, English].
  game: {
    say: {
      start: [
        "Cliquez sur ce qui vous semble faux.",
        "Click anything that looks wrong.",
      ],
      ok: [
        "Ici, tout va bien. Continuez à chercher.",
        "This part works. Keep looking.",
      ],
      found: [
        "Trouvé ! Votre rapport est ci-dessous.",
        "Found it! Your report is below.",
      ],
      win: [
        "5 sur 5 : vous avez l'œil d'une testeuse. Imaginez à deux !",
        "5 out of 5: you have a tester's eye. Imagine the two of us!",
      ],
      shown: [
        "Les voici tous les cinq. En QA, c'est mon travail de les voir en premier.",
        "Here are all five. In QA, seeing them first is my job.",
      ],
    },
    // The five bugs: [report in French, in English, severity in French, in English].
    bugs: {
      typo: [
        "Faute de frappe : « panire » au lieu de « panier ».",
        'Typo: "crat" instead of "cart".',
        "Mineur",
        "Minor",
      ],
      pic: [
        "Mauvaise image : une plante à la place d'une lampe.",
        "Wrong picture: a plant instead of a lamp.",
        "Majeur",
        "Major",
      ],
      neg: [
        "Prix négatif : la boutique paierait le client.",
        "Negative price: the shop would pay the customer.",
        "Critique",
        "Critical",
      ],
      sum: [
        "Total faux : 12 + 16 font 28, pas 82.",
        "Wrong total: 12 + 16 makes 28, not 82.",
        "Critique",
        "Critical",
      ],
      date: [
        "Date impossible : le 31 février n'existe pas.",
        "Impossible date: 31 February does not exist.",
        "Majeur",
        "Major",
      ],
    },
  },
};
