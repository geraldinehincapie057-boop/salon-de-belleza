
import { useState } from 'react'
import './App.css'

// Servicios disponibles en el salon de belleza.
const servicios = [
  { id: 1, nombre: 'Manicure', precio: 25000 },
  { id: 2, nombre: 'Pedicure', precio: 30000 },
  { id: 3, nombre: 'Corte de cabello', precio: 35000 },
]

function App() {
  // Estados para almacenar los datos del formulario y las citas.
  const [nombre, setNombre] = useState('')
  const [servicio, setServicio] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [citas, setCitas] = useState([])
  const [mensaje, setMensaje] = useState('')

  // Registrar una nueva cita.
  const registrarCita = (e) => {
    e.preventDefault()

    if (!nombre.trim() || !servicio || !fecha || !hora) {
      setMensaje('Por favor complete todos los campos.')
      return
    }

    // Validar que el nombre contenga solamente letras y espacios.
    if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(nombre.trim())) {
      setMensaje('El nombre debe contener solamente letras y espacios.')
      return
    }

    // Evitar registrar fechas anteriores al día actual.
    const hoy = new Date()
    const fechaActual = new Date(
      hoy.getTime() - hoy.getTimezoneOffset() * 60000
    ).toISOString().split('T')[0]

    if (fecha < fechaActual) {
      setMensaje('No se permiten fechas anteriores a la fecha actual.')
      return
    }

    // Guardar la cita en la lista.
    const nuevaCita = {
      id: Date.now(),
      nombre: nombre.trim(),
      servicio,
      fecha,
      hora,
    }

    setCitas([...citas, nuevaCita])
    setMensaje('¡Cita registrada correctamente!')

    // Limpiar el formulario después del registro.
    setNombre('')
    setServicio('')
    setFecha('')
    setHora('')
  }

  return (
    <div className="contenedor">
      <header className="encabezado">
        <h1>Salón de Belleza</h1>
        <p>Realza tu belleza, resalta tu esencia</p>
      </header>

      <main>
        <section className="bienvenida">
          <h2>Bienvenida a nuestro salón</h2>
          <p>
            Agenda tus citas de belleza de manera fácil y rápida.
            Estamos aquí para cuidar de ti.
          </p>
        </section>

        <section className="servicios">
          <h2>Nuestros servicios</h2>
          <div className="lista-servicios">
            {servicios.map((item) => (
              <article className="tarjeta" key={item.id}>
                <h3>{item.nombre}</h3>
                <p>${item.precio.toLocaleString('es-CO')}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="formulario">
          <h2>Agendar una cita</h2>

          <form onSubmit={registrarCita}>
            <label htmlFor="nombre">Nombre del cliente</label>
            <input
              id="nombre"
              type="text"
              placeholder="Escribe tu nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />

            <label htmlFor="servicio">Selecciona un servicio</label>
            <select
              id="servicio"
              value={servicio}
              onChange={(e) => setServicio(e.target.value)}
              required
            >
              <option value="">Seleccionar servicio</option>
              {servicios.map((item) => (
                <option key={item.id} value={item.nombre}>
                  {item.nombre}
                </option>
              ))}
            </select>

            <label htmlFor="fecha">Fecha de la cita</label>
            <input
              id="fecha"
              type="date"
              min={new Date().toLocaleDateString('en-CA')}
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              required
            />

            <label htmlFor="hora">Hora de la cita</label>
            <input
              id="hora"
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
              required
            />

            <button type="submit">Registrar cita</button>
          </form>

          {mensaje && <p className="mensaje">{mensaje}</p>}
        </section>

        <section className="mis-citas">
          <h2>Mis citas registradas</h2>

          {citas.length === 0 ? (
            <p>Aún no tienes citas registradas.</p>
          ) : (
            citas.map((cita) => (
              <article className="cita" key={cita.id}>
                <p><strong>Cliente:</strong> {cita.nombre}</p>
                <p><strong>Servicio:</strong> {cita.servicio}</p>
                <p><strong>Fecha:</strong> {cita.fecha}</p>
                <p><strong>Hora:</strong> {cita.hora}</p>
              </article>
            ))
          )}
        </section>
      </main>

      <footer>
        <p>© 2026 Salón de Belleza - Todos los derechos reservados.</p>
      </footer>
    </div>
  )
}

export default App
