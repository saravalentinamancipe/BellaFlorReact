// Componente ListaProductos: recibe una lista de productos
// y muestra una tarjeta (componente Producto) por cada uno.
import Producto from './Producto'

function ListaProductos(props) {
  return (
    <div className="Catalogo">
      {props.productos.map((producto) => (
               <Producto
          key={producto.id}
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