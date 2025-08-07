module.exports = {
testEnvironment: 'jest-environment-jsdom',
  setupFiles: ['./jest.setup.js'],
  // Asegúrate de que Jest encuentre tus archivos de prueba (si no lo hace por defecto)
  testMatch: ["<rootDir>/src/**/*.test.js", "<rootDir>/src/**/*.spec.js"],

  // --- CONFIGURACIÓN PARA EL REPORTE DE COBERTURA ---
  collectCoverage: true, // Habilita la recolección de información de cobertura
  coverageDirectory: 'coverage', // Especifica el directorio donde se guardarán los informes
  coverageReporters: ['json-summary', 'html', 'text'], // Define los formatos de los informes
  // 'html': Genera un informe interactivo en HTML que puedes abrir en el navegador.
  // 'json-summary': Genera un resumen en formato JSON.
  // 'text': Muestra un resumen de cobertura en la consola.

  // Opcional: Especifica qué archivos quieres incluir en el cálculo de cobertura
  // Esto es útil para excluir archivos que no necesitas testear (ej. index.js, App.js si solo es un wrapper)
  collectCoverageFrom: [
    "src/**/*.{js,jsx}", // Incluye todos los archivos .js y .jsx dentro de src/
    "!src/main.jsx", // Excluye archivos específicos si es necesario
    "!src/index.js", // Excluye archivos específicos si es necesario
    // Puedes añadir más exclusiones si hay archivos que no son lógica de negocio o componentes testeables
  ],
};