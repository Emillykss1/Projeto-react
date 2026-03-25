import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";
import ListaDeUsuarios from "./ListaDeUsuarios";

function App() {
  const [usuariosLista, setUsuariosLista] = useState([]);
  const [erro, setErro] = useState(null);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsuariosLista(response.data);
        setLoad(false);
      })
      .catch(() => {
        setErro("Erro ao buscar dados");
        setLoad(false);
      });
  }, []);

  if (load) return <p>Carregando...</p>;
  if (erro) return <p>{erro}</p>;

  return (
    <>
      <Dashboard usuariosLista />
      <ListaDeUsuarios usuariosLista />
    </>
  );
}

export default App;