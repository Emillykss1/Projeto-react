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
import { useProjetos } from "../hooks/useProjetos.js";

function ListaDeProjetos() {
  const { projetosLista, erro, load } = useProjetos();

  
  const [show, setShow] = useState(false);
  const acionarfechar = () => setShow(false);
  const acionarExibir = () => setShow(true);

  const [nomeFiltro, setNomeFiltro] = useState("");
  const [responsavelFiltro, setResponsavelFiltro] = useState("");
  const [statusFiltro, setStatusFiltro] = useState("");
  const [projetosFiltrados, setProjetosFiltrados] = useState([]);
  const [filtrou, setFiltrou] = useState(false);

  const listaMostrarProj = filtrou ? projetosFiltrados : projetosLista;

  function filtrarProjetos() {
    const resultado = projetosLista.filter((projeto) => {
      const nomeOk =
        nomeFiltro.trim() === "" ||
        projeto.nomeProj?.toLowerCase().includes(nomeFiltro.toLowerCase());

      const responsavelOk =
        responsavelFiltro.trim() === "" ||
        projeto.responsavel?.toLowerCase().includes(responsavelFiltro.toLowerCase());

      const statusOk =
        statusFiltro.trim() === "" ||
        projeto.status?.toLowerCase().includes(statusFiltro.toLowerCase());

      return nomeOk && responsavelOk && statusOk;
    });

    setProjetosFiltrados(resultado);
    setFiltrou(true);
  }

  function limparFiltros() {
    setNomeFiltro("");
    setResponsavelFiltro("");
    setStatusFiltro("");
    setFiltrou(false);
    setProjetosFiltrados([]);
  }

  const [nomeProj, setNomeProj] = useState("");
  const [descricao, setDescricao] = useState("");
  const [dataCriacao, setDataCriacao] = useState("");
  const [dataConclusao, setDataConclusao] = useState("");
  const [status, setStatus] = useState("");
  const [responsavel, setResponsavel] = useState("");

  const projeto = {
    nomeProj,
    descricao,
    dataCriacao,
    dataConclusao,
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

  function salvar() {
    console.log("Projeto salvo:", projeto);

    setNomeProj("");
    setDescricao("");
    setDataCriacao("");
    setDataConclusao("");
    setStatus("");
    setResponsavel("");

    setShow(false);
  }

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
              <Link to="/projetos" className="ativo">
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
            <Dropdown.Toggle variant="white">Emilly</Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => abrirModal("perfil")}>
                Perfil
              </Dropdown.Item>

              <Dropdown.Item onClick={() => abrirModal("seguranca")}>
                Segurança
              </Dropdown.Item>

              <Dropdown.Item onClick={logout}>Logout</Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      <div id="conteudo">
        <div id="conteudo-geral">
          <div className="form-container">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h3>
                <i className="fa-solid fa-diagram-project me-2"></i>
                Lista de Projetos
              </h3>

              <div className="d-flex gap-2">
                <Button
                  variant="dark"
                  style={{ backgroundColor: "#0d1b2a", border: "none" }}
                >
                  <i className="fa-solid fa-file-pdf me-2"></i>
                  Exportar PDF
                </Button>

                <Button variant="success" onClick={acionarExibir}>
                  + Novo Projeto
                </Button>
              </div>
            </div>

            <div className="filtros">
              <div className="filtros-linha">
                <div className="coluna">
                  <label>Nome do Projeto</label>
                  <input
                    type="text"
                    placeholder="Filtrar pelo projeto"
                    value={nomeFiltro}
                    onChange={(e) => setNomeFiltro(e.target.value)}
                  />
                </div>

                <div className="coluna">
                  <label>Responsável</label>
                  <input
                    type="text"
                    placeholder="Responsável"
                    value={responsavelFiltro}
                    onChange={(e) => setResponsavelFiltro(e.target.value)}
                  />
                </div>

                <div className="coluna">
                  <label>Status</label>
                  <input
                    type="text"
                    placeholder="Status"
                    value={statusFiltro}
                    onChange={(e) => setStatusFiltro(e.target.value)}
                  />
                </div>

                <div className="filtros-botoes">
                  <Button className="btn-limpar" onClick={limparFiltros}>
                    <i className="fa-solid fa-broom me-1"></i>
                    Limpar
                  </Button>

                  <Button className="btn-filtrar" onClick={filtrarProjetos}>
                    <i className="fa-solid fa-filter me-1"></i>
                    Filtrar
                  </Button>
                </div>
              </div>
            </div>

            <hr />

            {load && <p>Carregando projetos...</p>}
            {erro && <p style={{ color: "red" }}>{erro}</p>}

            {!load && !erro && (
              <>
                <table>
                  <thead>
                    <tr className="tabela-usuarios">
                      <th>Nome</th>
                      <th>Descrição</th>
                      <th>Data Criação</th>
                      <th>Data Conclusão</th>
                      <th>Status</th>
                      <th>Responsável</th>
                    </tr>
                  </thead>

                  <tbody>
                    {listaMostrarProj.length > 0 ? (
                      listaMostrarProj.map((projeto) => (
                        <tr key={projeto.id}>
                          <td>{projeto.nomeProj}</td>
                          <td>{projeto.descricao}</td>
                          <td>{projeto.dataCriacao}</td>
                          <td>{projeto.dataConclusao}</td>
                          <td>{projeto.status}</td>
                          <td>{projeto.responsavel}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" style={{ textAlign: "center" }}>
                          Nenhum projeto encontrado.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>

                <div className="d-flex justify-content-between align-items-center mt-3">
                  <p>
                    Mostrando {listaMostrarProj.length} de {projetosLista.length} registros
                  </p>

                  <div className="d-flex gap-2">
                    <Button variant="light">
                      <i className="fa-solid fa-chevron-left"></i>
                      Anterior
                    </Button>

                    <Button variant="light">
                      Próximo
                      <i className="fa-solid fa-chevron-right"></i>
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <ModaisUsuario
          modais={modais}
          abrirModal={abrirModal}
          fecharTodos={fecharTodos}
        />
        <Modal show={show} onHide={acionarfechar} centered>
          <Modal.Header closeButton>
            <Modal.Title>Novo Projeto</Modal.Title>
          </Modal.Header>

          <Modal.Body>
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Nome do Projeto</Form.Label>
                <Form.Control
                  value={nomeProj}
                  onChange={(e) => setNomeProj(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Descrição</Form.Label>
                <Form.Control
                  as="textarea"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Data de Criação</Form.Label>
                <Form.Control
                  type="date"
                  value={dataCriacao}
                  onChange={(e) => setDataCriacao(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Data de Conclusão</Form.Label>
                <Form.Control
                  type="date"
                  value={dataConclusao}
                  onChange={(e) => setDataConclusao(e.target.value)}
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Status</Form.Label>
                <Form.Select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="">Selecione</option>
                  <option value="Pendente">Pendente</option>
                  <option value="Em andamento">Em andamento</option>
                  <option value="Concluído">Concluído</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Responsável</Form.Label>
                <Form.Control
                  value={responsavel}
                  onChange={(e) => setResponsavel(e.target.value)}
                />
              </Form.Group>
            </Form>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={acionarfechar}>
              Cancelar
            </Button>

            <Button variant="success" onClick={salvar}>
              Salvar
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
}

export default ListaDeProjetos;