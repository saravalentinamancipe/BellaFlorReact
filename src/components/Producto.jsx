// Componente Producto: tarjeta de un producto del catálogo.
// Recibe por props: id, nombre, precio, imagen y la función agregarAlCarrito.
function Producto(props) {
  // Al hacer clic, envía el id del producto a App para agregarlo al carrito
  function manejarClic() {
    props.agregarAlCarrito(props.id)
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