// === Vista === (SRP: renderizado; OCP: escala configurable)
class PreguntaView {
  constructor(container, escala = null) {
    this.container = container;
    this.escala = escala || [
      { valor: 1, label: "Nunca" },
      { valor: 2, label: "Pocas Veces" },
      { valor: 3, label: "Algunas Veces" },
      { valor: 4, label: "Casi Siempre" },
      { valor: 5, label: "Siempre" },
    ];
  }

  // onRespuestaSeleccionada recibe: { index, valor, label }
  renderPregunta(pregunta, index, onRespuestaSeleccionada) {
    const card = document.createElement("div");
    card.className = "bg-white p-4 rounded-2xl shadow";

    const titulo = document.createElement("p");
    titulo.className = "font-semibold mb-3";
    titulo.textContent = pregunta.texto;
    card.appendChild(titulo);

    const opcionesContainer = document.createElement("div");
    opcionesContainer.className = "grid grid-cols-2 sm:grid-cols-5 gap-3";

    // Crear radios de la escala
    this.escala.forEach((op) => {
      const label = document.createElement("label");
      label.className =
        "border rounded-xl p-3 text-center cursor-pointer select-none hover:shadow transition";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `pregunta_${index}`;
      input.value = String(op.valor);
      input.className = "mb-2";

      const text = document.createElement("div");
      text.className = "text-sm font-medium";
      text.textContent = `${op.label} (${op.valor})`;

      label.appendChild(input);
      label.appendChild(text);
      opcionesContainer.appendChild(label);
    });

    // 🔑 Listener único por grupo de radios
    opcionesContainer.addEventListener("change", (e) => {
      if (e.target && e.target.name === `pregunta_${index}`) {
        const valor = Number(e.target.value);
        const label = this.escala.find((o) => o.valor === valor).label;
        onRespuestaSeleccionada({ index, valor, label });
      }
    });

    card.appendChild(opcionesContainer);
    this.container.appendChild(card);
  }

  clear() {
    this.container.innerHTML = "";
  }
}