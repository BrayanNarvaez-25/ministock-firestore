import { useState } from 'react'
import { FormularioProducto } from './componentes/FormularioProducto'
import { ListaProductos } from './componentes/ListaProductos'

function App() {
  const [version, setVersion] = useState(0)
  const recargarProductos = () => setVersion((actual) => actual + 1)

  return (
    <main>
      <h1>MiniStock</h1>
      <p>Sistema de inventario con Cloud Firestore</p>
      <FormularioProducto alRegistrar={recargarProductos} />
      <ListaProductos version={version} alModificar={recargarProductos} />
    </main>
  )
}

export default App
