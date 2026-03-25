import { useState, useEffect } from "react";
import axios from "axios";

export function useProjetos() {
  const [projetosLista, setProjetosLista] = useState([]);
  const [erro, setErro] = useState(null);
  const [load, setLoad] = useState(true);

  useEffect(() => {
    axios
      .get("https://69c36b6fb780a9ba03e6bba1.mockapi.io/projetos")
      .then((response) => {
        setProjetosLista(response.data);
        setLoad(false);
      })
      .catch(() => {
        setErro("Erro ao buscar dados");
        setLoad(false);
      });
  }, []);

  return { projetosLista, erro, load };
}