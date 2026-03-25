import { useState } from "react";
import "../css/Tarefas.css";
import { Link } from "react-router-dom";
import perfil from "../img/perfil.jpg";
import logo from "../img/logo_2.png";
import { Button, Modal, Form, Image, Dropdown } from "react-bootstrap";
import ModaisUsuario from "../Components/ModaisUsuarios.jsx";


function Tarefas() {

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

  const [senha, setSenha] = useState("");
  const [senhanv, setSenhanv] = useState("");
  const [confirmar, setConfirmar] = useState("");

  function salvarSenha() {
    console.log({ senha, senhanv, confirmar });
  }

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [cpf, setCPF] = useState("");
  const [idade, setIdade] = useState("");
  const [status, setStatus] = useState("ativo");

  const [lembrete, setLembrete] = useState(false);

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
              <Link to="/" className="ativo">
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

      

      <div id="conteudo">
        <div id="conteudo-geral">

          <h1>Adicionar Nova Tarefa</h1>

          <form className="form-container">

            <Button as={Link} to="/listatare" variant="success">
              <i className="fa-regular fa-rectangle-list"></i> Lista de Tarefas
            </Button>

            <label>Título:<span className="required">*</span></label>
            <input type="text" placeholder="Digite o título da tarefa" />

            <div className="duas-colunas">
              <div className="coluna">
                <label>Prioridade:<span className="required">*</span></label>
                <select>
                  <option disabled selected>Selecione</option>
                  <option>Alta</option>
                  <option>Média</option>
                  <option>Baixa</option>
                </select>
              </div>

              <div className="coluna">
                <label>Responsável:<span className="required">*</span></label>
                <input type="text" />
              </div>
            </div>

            <label>Descrição:</label>
            <textarea placeholder="Descreva a tarefa"></textarea>

            <div className="coluna">
              <label>Data de criação:<span className="required">*</span></label>
              <input type="date" />
            </div>

            <div className="duas-colunas">
              <div className="coluna">
                <label>Status:<span className="required">*</span></label>
                <select>
                  <option disabled selected>Selecione</option>
                  <option>Pendente</option>
                  <option>Em andamento</option>
                  <option>Concluído</option>
                  <option>Entregue</option>
                </select>
              </div>

              <div className="coluna">
                <label>Projeto:<span className="required">*</span></label>
                <select>
                  <option disabled selected>Selecione</option>
                  <option>Website</option>
                  <option>Aplicativo</option>
                  <option>Sistema Interno</option>
                  <option>Outro</option>
                </select>
              </div>
            </div>

            <div className="lembrete-container">
              <input 
                type="checkbox" 
                id="lembrete"
                checked={lembrete}
                onChange={() => setLembrete(!lembrete)}
              />
              <label htmlFor="lembrete">Definir Lembrete</label>
            </div>

            <div className="d-grid gap-2 mt-3">
              <Button variant="success" size="lg">
                Salvar
              </Button>

              <Button variant="outline-danger" size="lg">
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

export default Tarefas;