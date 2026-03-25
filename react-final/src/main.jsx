import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Tarefas from './Components/Tarefas.jsx';
import Dashboard from './Components/Dashboard.jsx';
import Projetos from './Components/Projetos.jsx';
import Usuarios from './Components/Usuarios.jsx';
import ListaDeProjetos from './Components/ListaDeProjetos.jsx';
import ListaDeUsuarios from './Components/ListaDeUsuarios.jsx';
import ListaDeTarefas from './Components/ListaDeTarefas.jsx';


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/" element={<Tarefas />} />
      <Route path="/projetos" element={<Projetos />} />
      <Route path="/usuarios" element={<Usuarios />} />
      <Route path="/listaproj" element={<ListaDeProjetos />} />
      <Route path="/listausu" element={<ListaDeUsuarios />} />
      <Route path="/listatare" element={<ListaDeTarefas />} />
    </Routes>
  </BrowserRouter>
);
