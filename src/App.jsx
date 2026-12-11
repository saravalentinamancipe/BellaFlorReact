// Componente principal de Bella Flor
import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import ListaProductos from './components/ListaProductos'
import FormularioProducto from './components/FormularioProducto'

// Lista de productos del catálogo (datos de ejemplo)
const productosIniciales = [
  {
    id: 1,
    nombre: 'Cilindro de 24 rosas',
    precio: 90000,
    imagen: '/img/cilindro de 24 rosas.png',
  },
  {
    id: 2,
    nombre: 'Cilindro de 48 rosas',
    precio: 130000,
    imagen: '/img/cilindro48.png',
  },
  {
    id: 3,
    nombre: 'Cilindro de 72 rosas',
    precio: 180000,
    imagen: '/img/cilindro72.png',
  },
  {
    id: 4,
    nombre: 'Cilindro exótico 01',
    precio: 150000,
    imagen: '/img/cilindroexotico01.png',
  },
  {
    id: 5,
    nombre: 'Cilindro exótico 02',
    precio: 150000,
    imagen: '/img/cilindroexotico02.png',
  },
  {
    id: 6,
    nombre: 'Cilindro exótico 03',
    precio: 150000,
    imagen: '/img/cilindroexotico03.png',
  },
]

function App() {
  // Estado: cantidad de productos agregados al carrito
  const [cantidadCarrito, setCantidadCarrito] = useState(0)
  // Estado: lista de productos del catálogo (empieza con los iniciales)
  const [productos, setProductos] = useState(productosIniciales)

  // Función que suma 1 al carrito (se la pasaremos a los productos)
  function agregarAlCarrito() {
    setCantidadCarrito(cantidadCarrito + 1)
  }
  // Función que agrega un producto nuevo a la lista del catálogo
  function agregarProducto(nuevoProducto) {
    // Copiamos los productos actuales y sumamos el nuevo al final
    setProductos([...productos, nuevoProducto])
  }
  return (
    <div>
      {/* Navbar recibe la cantidad del carrito para mostrarla */}
      <Navbar cantidadCarrito={cantidadCarrito} />

      <h2>Catálogo de Productos</h2>
      {/* El formulario recibe la función para agregar productos */}
      <FormularioProducto agregarProducto={agregarProducto} />

      {/* ListaProductos recibe los productos y la función para agregar */}
      <ListaProductos
        productos={productos}
        agregarAlCarrito={agregarAlCarrito}
      />
    </div>
  )
}

export default App