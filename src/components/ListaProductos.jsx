// Componente ListaProductos: muestra una tarjeta por cada producto recibido.
import Producto from './Producto'

function ListaProductos(props) {
  return (
    <div className="Catalogo">
      {props.productos.map((producto) => (
        <Producto
          key={producto.id}
          id={producto.id}
          nombre={producto.nombre}
          precio={producto.precio}
          imagen={producto.imagen}
          agregarAlCarrito={props.agregarAlCarrito}
        />
      ))}
    </div>
  )
}

export default ListaProductos