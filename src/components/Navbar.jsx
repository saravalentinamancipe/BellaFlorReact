// Componente Navbar: muestra la barra de navegación superior de Bella Flor.
// Recibe por props la cantidad de productos que hay en el carrito.
function Navbar(props) {
  return (
    <nav>
      <h2>Bella Flor 🌸</h2>
      <ul>
        <li>Inicio</li>
        <li>Catálogo</li>
        <li>Carrito ({props.cantidadCarrito})</li>
        <li>Contacto</li>
      </ul>
    </nav>
  )
}

export default Navbar