import { useState, useEffect } from "react";
import axios from "axios";

export function useUsuarios() {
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

  return { usuariosLista, erro, load };
}