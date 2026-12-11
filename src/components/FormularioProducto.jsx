// Componente FormularioProducto: permite escribir los datos de un producto nuevo.
// Usa estado para guardar lo que el usuario escribe en cada campo.
// Recibe por props la función agregarProducto, que viene de App.
import { useState } from 'react'

function FormularioProducto(props) {
  // Estados: uno por cada campo del formulario
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [imagen, setImagen] = useState('')

  // Se ejecuta cuando se envía el formulario
  function manejarEnvio(evento) {
    // Evita que la página se recargue
    evento.preventDefault()

    // Validación sencilla: nombre y precio son obligatorios
    if (nombre === '' || precio === '') {
      alert('Por favor escribe el nombre y el precio')
      return
    }

    // Creamos el objeto del producto nuevo
    const nuevoProducto = {
      id: Date.now(), // número único basado en la hora actual
      nombre: nombre,
      precio: Number(precio), // convertimos el texto a número
      imagen: imagen === '' ? '/img/Titulo Bella Flor.png' : imagen,
    }

    // Enviamos el producto a App
    props.agregarProducto(nuevoProducto)

    // Limpiamos los campos para poder escribir otro producto
    setNombre('')
    setPrecio('')
    setImagen('')
  }

  return (
    <form onSubmit={manejarEnvio}>
      <h3>Agregar producto</h3>

      <input
        type="text"
        placeholder="Nombre del producto"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
      />

      <input
        type="number"
        placeholder="Precio"
        value={precio}
        onChange={(evento) => setPrecio(evento.target.value)}
      />

      <input
        type="text"
        placeholder="Imagen (ej: /img/ramo24.png)"
        value={imagen}
        onChange={(evento) => setImagen(evento.target.value)}
      />

      <button type="submit">Guardar producto</button>
    </form>
  )
}

export default FormularioProducto