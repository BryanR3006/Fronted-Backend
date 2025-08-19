import { useState } from 'react';
import './App.css';
function App() {
  const[documentoCliente,setDocumentoCliente] = useState("");
  const[nombreCliente, setnombreCliente] = useState("");
  const[apellidoCliente,setapellidoCliente] = useState("");
  const[telefonoCliente,settelefonoCliente] = useState("");
  const[correoCliente, setCorreoCliente] = useState("");

  const mostraDatos =() => {
      console.log("Documento"+documentoCliente);
      console.log("Nombre"+nombreCliente);
      console.log("Apellido"+apellidoCliente);
      console.log("Telefono"+telefonoCliente);
      console.log("Correo"+correoCliente);
  }
  return (
    <div className="App">
      <div className="datos">
        <label htmlFor="documentoCliente">
          Documento: 
          <input type="text" id="documentoCliente" name="documentoCliente"
          value={documentoCliente} 
          onChange={(e) => setDocumentoCliente(e.target.value)}
          placeholder="Digita el documento del cliente" />
        </label>

        <label htmlFor="nombreCliente">
          Nombre: 
          <input type="text" id="nombreCliente" name="nombreCliente" 
          value={nombreCliente}
          onChange={(e) => setnombreCliente(e.target.value)}
          placeholder="Digita el nombre del cliente" />
        </label>

        <label htmlFor="apellidoCliente">
          Apellido: 
          <input type="text" id="apellidoCliente" name="apellidoCliente"
          value={apellidoCliente}
          onChange={(e) => setapellidoCliente(e.targetvalue)}
          placeholder="Digita el apellido del cliente" />
        </label>

        <label htmlFor="telefonoCliente">
          Teléfono: 
          <input type="text" id="telefonoCliente" name="telefonoCliente"
          value={telefonoCliente}
          onChange={(e) =>settelefonoCliente(e.target.value)}
          placeholder="Digita el teléfono del cliente" />
        </label>

        <label htmlFor="correoCliente">
          Correo: 
          <input type="text" id="correoCliente" name="correoCliente" 
          value={correoCliente}
          onChange={(e) => setCorreoCliente(e.target.value)}
          placeholder="Digita el correo del cliente" />
        </label>
        <button type='submit' id='btnRegistrarCliente' name='btnRegistrarCliente' onClick={mostraDatos}>Registrar</button>
      </div>
    </div>
  );
}

export default App;
