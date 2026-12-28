export default {
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.js"],
    coverage: {
      provider: "v8",
      include: ["src/**/*.js"],
      // Plancher de couverture, en pourcentage : une mesure (`--coverage`) qui
      // passe dessous échoue, en CI comme en local. Posé un point sous la
      // couverture du jour où il a été fixé (79 % des instructions et des lignes, 80 % des branches, 63 % des fonctions) : il n'exige rien de plus, il
      // empêche de reculer sans le voir. À relever quand la couverture monte.
      thresholds: { statements: 78, branches: 79, functions: 62, lines: 78 },
    },
  },
};
