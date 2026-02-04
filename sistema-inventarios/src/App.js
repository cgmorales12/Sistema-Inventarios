import React, { useState } from 'react';

function App() {
  // Estado para almacenar los productos
  const [productos, setProductos] = useState([]);
  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: '',
    cantidad: 0,
    lote: '',
    fechaCaducidad: ''
  });

  // Función para manejar los cambios en los campos del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNuevoProducto({
      ...nuevoProducto,
      [name]: value
    });
  };

  // Función para agregar un producto al "inventario" (estado local)
  const handleSubmit = (e) => {
    e.preventDefault();
    setProductos([...productos, nuevoProducto]);
    setNuevoProducto({
      nombre: '',
      cantidad: 0,
      lote: '',
      fechaCaducidad: ''
    });
  };

  return (
    <div className="App">
      <h1>Formulario de Inventario</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Nombre:
            <input
              type="text"
              name="nombre"
              value={nuevoProducto.nombre}
              onChange={handleChange}
              placeholder="Nombre del producto"
            />
          </label>
        </div>
        <div>
          <label>
            Cantidad:
            <input
              type="number"
              name="cantidad"
              value={nuevoProducto.cantidad}
              onChange={handleChange}
              placeholder="Cantidad"
            />
          </label>
        </div>
        <div>
          <label>
            Lote:
            <input
              type="text"
              name="lote"
              value={nuevoProducto.lote}
              onChange={handleChange}
              placeholder="Lote del producto"
            />
          </label>
        </div>
        <div>
          <label>
            Fecha de caducidad:
            <input
              type="date"
              name="fechaCaducidad"
              value={nuevoProducto.fechaCaducidad}
              onChange={handleChange}
            />
          </label>
        </div>
        <button type="submit">Agregar Producto</button>
      </form>

      <h2>Lista de Productos</h2>
      <ul>
        {productos.map((producto, index) => (
          <li key={index}>
            {producto.nombre} - {producto.cantidad} - {producto.lote} - {producto.fechaCaducidad}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

