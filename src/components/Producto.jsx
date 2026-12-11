// Componente Producto: muestra la tarjeta de un producto del catálogo.
// Recibe sus datos por props: nombre, precio, imagen y la función agregarAlCarrito.
function Producto(props) {
  // Función manejadora: se ejecuta cuando se hace clic en el botón
  function manejarClic() {
    // Avisa a App que se agregó un producto (App suma 1 al estado)
    props.agregarAlCarrito()
  }

  return (
    <div className="card">
      <img src={props.imagen} alt={props.nombre} />
      <h3>{props.nombre}</h3>
      <p className="precio">${props.precio.toLocaleString('es-CO')} COP</p>
      <button onClick={manejarClic}>Añadir al carrito</button>
    </div>
  )
}

export default Producto