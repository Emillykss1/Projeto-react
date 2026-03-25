import { useEffect, useState } from "react";
import "../css/Tarefas.css";
import { Link } from "react-router-dom";
import perfil from "../img/perfil.jpg";
import logo from "../img/logo_2.png";
import { Button, Dropdown, Modal, Form, Image } from "react-bootstrap";
import { useUsuarios } from "../hooks/useUsuarios.js";
import ModaisUsuario from "../Components/ModaisUsuarios.jsx";

function Dashboard() {

  const { usuariosLista, load, erro } = useUsuarios();

  const logout = () => {
    console.log("Logout");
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




  if(load) return <p>Carregando...</p>
  if(erro) return <p>{erro}</p>

  return (
    <div>

      <div className="topo">
        <img src={logo} className="logo" alt="Logo" />

        <nav className="menu-horizontal">
          <ul>
            <li>
              <Link to="/dashboard" className="ativo">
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
              <Link to="/usuarios">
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

      <nav className="navbar navbar-dark bg-custom-primary">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">
            <i className="bi bi-kanban"></i> Dashboard de Projetos
          </span>
        </div>
      </nav>

      <div className="container-fluid mt-4">

        <div className="row mb-4">

          <div className="col-md-3">
            <div className="stat-card bg-success text-center text-white p-3 rounded">
              <i className="bi bi-check-circle fs-1"></i>
              <div className="value fs-3">{usuariosLista.length}</div>
              <div className="label">Pessoas cadastradas</div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="stat-card bg-info text-center text-white p-3 rounded">
              <i className="bi bi-arrow-repeat fs-1"></i>
              <div className="value fs-3">0</div>
              <div className="label">Em Andamento</div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="stat-card bg-warning text-center text-white p-3 rounded">
              <i className="bi bi-exclamation-triangle fs-1"></i>
              <div className="value fs-3">0</div>
              <div className="label">Pendentes</div>
            </div>
          </div>

          <div className="col-md-3">
            <div className="stat-card bg-danger text-center text-white p-3 rounded">
              <i className="bi bi-x-circle fs-1"></i>
              <div className="value fs-3">0</div>
              <div className="label">Cancelados</div>
            </div>
          </div>

        </div>

        <div className="row">

          <div className="col-md-6 mb-4">
            <div className="card">
              <div className="card-header bg-custom-primary text-white">
                <i className="bi bi-pie-chart"></i> Distribuição por Status
              </div>
              <div className="card-body">
                <canvas></canvas>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card">
              <div className="card-header bg-custom-primary text-white">
                <i className="bi bi-calendar-event"></i> Projetos por Mês
              </div>
              <div className="card-body">
                <canvas></canvas>
              </div>
            </div>
          </div>

        </div>

        <div className="row">
          <div className="col-md-12 mb-4">
            <div className="card">
              <div className="card-header bg-custom-primary text-white">
                <i className="bi bi-people"></i> Projetos por Responsável
              </div>
              <div className="card-body">
                <canvas></canvas>
              </div>
            </div>
          </div>
        </div>

        <ModaisUsuario 
        modais={modais}
        abrirModal={abrirModal}
        fecharTodos={fecharTodos}
        />

      </div>


    </div>
  );
}

export default Dashboard;