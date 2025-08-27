// === Loggers === (DIP)
class Logger {
  logRespuesta(pregunta, valor, label) {
    console.log(`Pregunta: ${pregunta} | Respuesta: ${label} (${valor})`);
  }
}

const logger = new Logger();

class ConsoleLogger extends Logger {
  logRespuesta(pregunta, valor, label) {
    console.log(`Pregunta: ${pregunta} | Respuesta: ${label} (${valor})`);
  }
}

// No hace nada
class NoopLogger extends Logger {
  logRespuesta() {}
}

// 🔧 Logger que guarda en localStorage la última respuesta por pregunta
class StorageLogger extends Logger {
  constructor(storageKey = "respuestasEstudiante") {
    super();
    this.storageKey = storageKey;

    // Inicializar almacenamiento si no existe
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify({}));
    }
  }

  logRespuesta(pregunta, valor, label, key) {
    const respuestas = JSON.parse(localStorage.getItem(this.storageKey));
    const k = key ?? pregunta;

    // Guardar/actualizar la respuesta de esa pregunta
    respuestas[k] = { pregunta, valor, label };

    // Persistir en localStorage
    localStorage.setItem(this.storageKey, JSON.stringify(respuestas));

    // Mostrar en consola siempre la última versión
    console.clear();
    Object.values(respuestas).forEach(r => {
      console.log(`Pregunta: ${r.pregunta} | Respuesta: ${r.label} (${r.valor})`);
    });
  }

  // Método para obtener todas las respuestas guardadas
  getRespuestas() {
    return JSON.parse(localStorage.getItem(this.storageKey)) || {};
  }
}