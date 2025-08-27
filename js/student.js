// student.js
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("preguntasContainer");
  const view = new PreguntaView(container);
  const model = new PreguntaModel();  
  const logger = new StorageLogger();
  const controller = new PreguntaController(model, view, logger);
    const lista = [
    { texto: "Socializa al inicio el contenido del plan de desarrollo de módulo" },
    { texto: "Demuestra conocimientos sobre los temas a enseñar" },
    { texto: "Responde las dudas de los estudiantes en clase" },
  ];

  controller.renderDesdeLista(lista);
});