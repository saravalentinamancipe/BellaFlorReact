// Componente principal de Bella Flor.
// Obtiene los productos y el carrito desde la API (Node + Express).
import { useState, useEffect } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ListaProductos from './components/ListaProductos'
import FormularioProducto from './components/FormularioProducto'

// Dirección base de la API
const API = 'http://localhost:3000/api'

function App() {
  // Estados: lista de productos, cantidad en el carrito y mensaje de error
  const [productos, setProductos] = useState([])
  const [cantidadCarrito, setCantidadCarrito] = useState(0)
  const [error, setError] = useState('')

  // Pide los productos a la API
  async function cargarProductos() {
    try {
      const respuesta = await fetch(API + '/productos')
      setProductos(await respuesta.json())
      setError('')
    } catch (e) {
      setError('No se pudo conectar con la API. Verifique que el servidor esté encendido.')
    }
  }

  // Pide el carrito a la API y suma las cantidades
  async function cargarCarrito() {
    try {
      const respuesta = await fetch(API + '/carrito')
      const datos = await respuesta.json()
      setCantidadCarrito(datos.items.reduce((suma, item) => suma + item.cantidad, 0))
    } catch (e) {
      setCantidadCarrito(0)
    }
  }

  // Al abrir la página, carga los datos una sola vez
  useEffect(() => {
    cargarProductos()
    cargarCarrito()
  }, [])

  // Agrega un producto al carrito mediante la API
  async function agregarAlCarrito(idProducto) {
    await fetch(API + '/carrito', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ idProducto: idProducto }),
    })
    cargarCarrito()
  }

  // Crea un producto nuevo mediante la API
  async function agregarProducto(nuevoProducto) {
    await fetch(API + '/productos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nombre: nuevoProducto.nombre,
        precio: nuevoProducto.precio,
        imagen: nuevoProducto.imagen,
      }),
    })
    cargarProductos()
  }

  return (
    <div>
      <Navbar cantidadCarrito={cantidadCarrito} />
      <h2>Catálogo de Productos</h2>
      {error && <p>{error}</p>}
      <FormularioProducto agregarProducto={agregarProducto} />
      <ListaProductos productos={productos} agregarAlCarrito={agregarAlCarrito} />
    </div>
  )
}

export default App