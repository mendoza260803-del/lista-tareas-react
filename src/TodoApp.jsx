import { useState } from "react";

function TodoApp() {
  const [tareas, setTareas] = useState([]);
  const [texto, setTexto] = useState("");
  const [horario, setHorario] = useState("");
  const [editando, setEditando] = useState(null);

  const guardarTarea = (e) => {
    e.preventDefault();
    const horarioIngresado = e.currentTarget.elements.horario.value;

    if (texto.trim() === "") {
      return;
    }

    if (editando !== null) {
      const tareasActualizadas = tareas.map((tarea, index) =>
        index === editando
          ? { ...tarea, texto: texto.trim(), horario: horarioIngresado }
          : tarea
      );
      setTareas(tareasActualizadas);
      setEditando(null);
    } else {
      setTareas([
        ...tareas,
        { texto: texto.trim(), horario: horarioIngresado, completada: false },
      ]);
    }

    setTexto("");
    setHorario("");
  };

  const toggleTarea = (index) => {
    const nuevasTareas = [...tareas];
    nuevasTareas[index].completada = !nuevasTareas[index].completada;
    setTareas(nuevasTareas);
  };

  const editarTarea = (index) => {
    setTexto(tareas[index].texto);
    setHorario(tareas[index].horario || "");
    setEditando(index);
  };

  const cancelarEdicion = () => {
    setTexto("");
    setHorario("");
    setEditando(null);
  };

  const eliminarTarea = (index) => {
    const nuevasTareas = tareas.filter((_, i) => i !== index);
    setTareas(nuevasTareas);

    if (editando === index) {
      cancelarEdicion();
    }
  };

  return (
    <main className="todo-page">
      <section className="todo-panel">
        <div className="todo-header">
          <p>Organiza tu dia</p>
          <h1>Lista de Tareas</h1>
        </div>

        <form className="todo-form" onSubmit={guardarTarea}>
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe una tarea"
          />
          <input
            aria-label="Horario de la tarea"
            name="horario"
            type="time"
            value={horario}
            onChange={(e) => setHorario(e.target.value)}
          />
          <button type="submit">{editando !== null ? "Guardar" : "Agregar"}</button>
          {editando !== null && (
            <button className="button-secondary" type="button" onClick={cancelarEdicion}>
              Cancelar
            </button>
          )}
        </form>

        <ul className="todo-list">
          {tareas.map((t, i) => (
            <li className={t.completada ? "todo-item completed" : "todo-item"} key={i}>
              <label className="todo-check">
                <input
                  checked={t.completada}
                  onChange={() => toggleTarea(i)}
                  type="checkbox"
                />
                <span>
                  <strong>{t.texto}</strong>
                  <small>{t.horario ? `Horario: ${t.horario}` : "Sin horario"}</small>
                </span>
              </label>

              <div className="todo-actions">
                <button className="button-secondary" onClick={() => editarTarea(i)}>
                  Editar
                </button>
                <button
                  className="button-danger"
                  onClick={() => eliminarTarea(i)}
                  type="button"
                >
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>

        {tareas.length === 0 && (
          <p className="empty-state">Todavia no hay tareas. Agrega la primera.</p>
        )}
      </section>
    </main>
  );
}

export default TodoApp;
