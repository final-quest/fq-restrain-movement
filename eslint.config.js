import js from "@eslint/js";

// Les noms que le code peut utiliser sans les déclarer ni les importer. Tout
// autre nom libre est une erreur (`no-undef`) : une faute de frappe dans un nom
// de variable est arrêtée ici au lieu d'échouer en pleine partie.
//
// Les listes sont tenues à la main, et courtes exprès. La liste complète des
// noms d'un navigateur laisserait passer `name`, `event`, `status`, `top`… qui
// existent tous sur la page : l'oubli d'une déclaration ne se verrait pas.
// Un nouveau global s'ajoute ici, dans la liste de celui qui le fournit.

/** Fournis par le navigateur. */
const BROWSER = ["console"];

/** Fournis par Foundry. */
const FOUNDRY = ["game", "ui", "canvas", "Hooks", "CONFIG", "CONST"];

/**
 * Déclare une liste de noms comme globaux.
 *
 * @param {string[]} names  - Les noms.
 * @param {string}   access - "readonly" : le code les lit ; "writable" : il peut aussi les remplacer.
 *
 * @returns {Object<string, string>} Les globaux, au format d'ESLint.
 */
const globalsOf = (names, access) => Object.fromEntries(names.map(name => [name, access]));

export default [
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: globalsOf([...BROWSER, ...FOUNDRY], "readonly"),
    },
  },

  // Les suites de tests remplacent les globaux de Foundry par des doublures.
  {
    files: ["tests/**/*.js"],
    languageOptions: {
      globals: globalsOf([...BROWSER, ...FOUNDRY], "writable"),
    },
  },

  js.configs.recommended,

  {
    rules: {
      "no-unused-vars": [
        "error",
        {
          argsIgnorePattern: "^_*",
          varsIgnorePattern: "^_*",
          caughtErrorsIgnorePattern: "^_*",
        },
      ],
      "no-prototype-builtins": "off",
      indent: ["error", 2, { ignoredNodes: ["TemplateLiteral *"] }],
      quotes: ["error", "double", { allowTemplateLiterals: true }],
      semi: ["error", "always"],
    },
  },
];
