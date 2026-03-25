import { useState } from "react";
import "../css/Tarefas.css";
import { Link } from "react-router-dom";
import perfil from "../img/perfil.jpg";
import logo from "../img/logo_2.png";
import { Button, Dropdown } from "react-bootstrap";
import ModaisUsuario from "../Components/ModaisUsuarios.jsx";

function Usuarios() {

  const logout = () => {
    console.log("Logout");
  };

  const validarProjeto = () => {
    console.log("Salvar projeto");
  };

  const cancelar = () => {
    console.log("Cancelar");
  };

  const [modais, setModais] = useState({
    perfil: false,
    editar: false,
    seguranca: false
  });

  const abrirModal = (modal) => {
    setModais({
      perfil: false,
      editar: false,
      seguranca: false,
      [modal]: true
    });
  };

  const fecharTodos = () => {
    setModais({
      perfil: false,
      editar: false,
      seguranca: false
    });
  };

  return (
    <div>

      <div className="topo">
        <img src={logo} className="logo" alt="Logo" />

        <nav className="menu-horizontal">
          <ul>
            <li>
              <Link to="/dashboard">
                <span className="material-icons">dashboard</span>
                Dashboard
              </Link>
            </li>

            <li>
              <Link to="/">
                <span className="material-icons">list_alt</span>
                Tarefas
              </Link>
            </li>

            <li>
              <Link to="/projetos">
                <span className="material-icons">share</span>
                Projetos
              </Link>
            </li>

            <li>
              <Link to="/usuarios" className="ativo">
                <span className="material-icons">group</span>
                Usuários
              </Link>
            </li>
          </ul>
        </nav>

        <div className="dropdown d-flex align-items-center">
          <img 
            src={perfil}
            className="rounded-circle me-2" 
            width="40" 
            height="40" 
            alt="Usuário"
          />

          <Dropdown>
            <Dropdown.Toggle variant="light">
              Emilly
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => abrirModal("perfil")}>
                Perfil
              </Dropdown.Item>

              <Dropdown.Item onClick={() => abrirModal("seguranca")}>
                Segurança
              </Dropdown.Item>

              <Dropdown.Item onClick={logout}>
                Logout
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      
      <div id="conteudo">
        <div id="conteudo-geral">

          <h1>Adicionar Novo Usuário</h1>

          <form className="form-container">
            
            <Button as={Link} to="/listausu" variant="success">
              <i className="fa-solid fa-user-plus"></i> Lista de Usuários
            </Button>

            <label>Nome:<span className="required">*</span></label>
            <input type="text" />

            <label>CPF:<span className="required">*</span></label>
            <input type="text" />

            <label>E-mail:</label>
            <input type="text" />

            <label>Data de Nascimento:</label>
            <input type="date" />

            <label>Status:</label>
            <select>
              <option>Ativo</option>
              <option>Inativo</option>
              <option>Pendente</option>
            </select>

            <label>Senha Temporária:</label>
            <input type="text" />

            <div className="d-grid gap-2 mt-3">
              <Button variant="success" onClick={validarProjeto}>
                Salvar
              </Button>

              <Button variant="outline-danger" onClick={cancelar}>
                Cancelar
              </Button>
            </div>

          </form>

        </div>
      </div>

      <ModaisUsuario
        modais={modais}
        abrirModal={abrirModal}
        fecharTodos={fecharTodos}
      />

    </div>
  );
}

export default Usuarios;