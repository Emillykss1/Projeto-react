import "../css/Tarefas.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import perfil from "../img/perfil.jpg";
import logo from "../img/logo_2.png";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Modal from "react-bootstrap/Modal";
import { Dropdown } from "react-bootstrap";
import ModaisUsuario from "../Components/ModaisUsuarios.jsx";

function ListaDeTarefas() {

  // 🔹 MODAL TAREFA (IGUAL PROJETO)
  const [show, setShow] = useState(false);
  const abrirModalTarefa = () => setShow(true);
  const fecharModalTarefa = () => setShow(false);

  // 🔹 STATES DA TAREFA
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataInicio, setDataInicio] = useState("");
  const [dataFim, setDataFim] = useState("");
  const [status, setStatus] = useState("");
  const [responsavel, setResponsavel] = useState("");

  const tarefa = {
    nome,
    descricao,
    dataInicio,
    dataFim,
    status,
    responsavel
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

  const logout = () => {
    console.log("Logout");
  };

  function salvarTarefa() {
    console.log(tarefa);
    setShow(false);
  }

  return (
    <div>

      {/* TOPO */}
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
            <Dropdown.Toggle variant="white">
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

          <div className="form-container">

            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3>
                <i className="fa-solid fa-list me-2"></i>
                Lista de Tarefas
              </h3>

              <div className="d-flex gap-2">
                <Button
                  style={{ backgroundColor: "#0d1b2a", border: "none" }}
                >
                  <i className="fa-solid fa-file-pdf me-2"></i>
                  Exportar PDF
                </Button>

                <Button variant="success" onClick={abrirModalTarefa}>
                  + Nova Tarefa
                </Button>
              </div>
            </div>

            <div className="filtros">
              <div className="filtros-linha">

                <div className="coluna">
                  <label>Nome da Tarefa</label>
                  <input type="text" placeholder="Filtrar pela tarefa" />
                </div>

                <div className="coluna">
                  <label>Responsável</label>
                  <input type="text" placeholder="Responsável" />
                </div>

                <div className="filtros-botoes">
                  <Button className="btn-limpar">
                    <i className="fa-solid fa-broom me-1"></i>
                    Limpar
                  </Button>

                  <Button className="btn-filtrar">
                    <i className="fa-solid fa-filter me-1"></i>
                    Filtrar
                  </Button>
                </div>

              </div>
            </div>

            <hr />


            <div className="d-flex justify-content-between align-items-center mt-3">
              <p>Mostrando 0 de 0 registros</p>

              <div className="d-flex gap-2">
                <Button variant="light">Anterior</Button>
                <Button variant="light">Próximo</Button>
              </div>
            </div>

          </div>

        </div>


        <ModaisUsuario
          modais={modais}
          abrirModal={abrirModal}
          fecharTodos={fecharTodos}
        />

        <Modal show={show} onHide={fecharModalTarefa} centered>
          <Modal.Header closeButton>
            <Modal.Title>Nova Tarefa</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>

              <Form.Group className="mb-2">
                <Form.Label>Nome da Tarefa</Form.Label>
                <Form.Control onChange={(e) => setNome(e.target.value)} />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Descrição</Form.Label>
                <Form.Control
                  as="textarea"
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Data de Início</Form.Label>
                <Form.Control
                  type="date"
                  onChange={(e) => setDataInicio(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Data de Fim</Form.Label>
                <Form.Control
                  type="date"
                  onChange={(e) => setDataFim(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Status</Form.Label>
                <Form.Select onChange={(e) => setStatus(e.target.value)}>
                  <option>Selecione</option>
                  <option>Pendente</option>
                  <option>Em andamento</option>
                  <option>Concluído</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Responsável</Form.Label>
                <Form.Control
                  onChange={(e) => setResponsavel(e.target.value)}
                />
              </Form.Group>

            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={fecharModalTarefa}>
              Cancelar
            </Button>

            <Button variant="success" onClick={salvarTarefa}>
              Salvar
            </Button>
          </Modal.Footer>
        </Modal>

      </div>
    </div>
  );
}

export default ListaDeTarefas;