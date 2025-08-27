// === Inicialización de la App ===
document.addEventListener("DOMContentLoaded", () => {
  const model = new PreguntaModel();
  const view = new PreguntaView(document.getElementById("preguntasContainer"));
  const controller = new PreguntaController(model, view);

  document.getElementById("agregarPregunta").addEventListener("click", () => {
    const input = document.getElementById("preguntaInput");
    controller.agregarPregunta(input.value);
    input.value = "";
  });
});