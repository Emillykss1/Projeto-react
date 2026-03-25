import "../css/Tarefas.css";
import { Link } from "react-router-dom";
import perfil from "../img/perfil.jpg";
import logo from "../img/logo_2.png";
import Button from "react-bootstrap/Button";
import { useState } from "react";
import { Dropdown } from "react-bootstrap";
import { useUsuarios } from "../hooks/useUsuarios";
import ModaisUsuario from "../Components/ModaisUsuarios.jsx";
import Modal from "react-bootstrap/Modal";
import Form from "react-bootstrap/Form";

function ListaDeUsuarios() {

  const { usuariosLista } = useUsuarios();

  const [nomeFiltro, setNomeFiltro] = useState("");
  const [usuariosFiltrados, setUsuariosFiltrados] = useState([]);
  const [filtrou, setFiltrou] = useState(false);

  const listaParaMostrar = filtrou ? usuariosFiltrados : usuariosLista;

  function pessoasFiltrar() {
    if (nomeFiltro.trim() === "") {
      setFiltrou(false);
      return;
    }

    const resultado = usuariosLista.filter((usuario) =>
      usuario.name.toLowerCase().includes(nomeFiltro.toLowerCase())
    );

    setUsuariosFiltrados(resultado);
    setFiltrou(true);
  }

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

  const [showNovo, setShowNovo] = useState(false);

  const [nome, setNome] = useState("");
  const [cpf, setCPF] = useState("");
  const [data, setData] = useState("");
  const [status, setStatus] = useState("");
  const [email, setEmail] = useState("");
  const [senhaTemp, setSenhaT] = useState("");
  const [senhaConfir, setSenhaC] = useState("");

  function salvarUsuario() {
    console.log({
      nome,
      cpf,
      data,
      status,
      email,
      senhaTemp,
      senhaConfir
    });

    setShowNovo(false);
  }

  const logout = () => {
    console.log("Logout");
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
          <img src={perfil} className="rounded-circle me-2" width="40" height="40" />

          <Dropdown>
            <Dropdown.Toggle variant="white">Emilly</Dropdown.Toggle>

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
              <h3>Lista de Usuários</h3>

              <div className="d-flex gap-2">
                <Button style={{ backgroundColor: "#0d1b2a", border: "none" }}>
                  Exportar PDF
                </Button>

                <Button variant="success" onClick={() => setShowNovo(true)}>
                  + Novo Usuário
                </Button>
              </div>
            </div>

            <div className="filtros">
              <div className="filtros-linha">

                <div className="coluna">
                  <label>Nome</label>
                  <input
                    type="text"
                    placeholder="Filtrar por nome"
                    value={nomeFiltro}
                    onChange={(e) => setNomeFiltro(e.target.value)}
                  />
                </div>

                <div className="filtros-botoes">
                  <Button onClick={() => {
                    setNomeFiltro("");
                    setFiltrou(false);
                  }}>
                    <i className="fa-solid fa-broom me-1"></i>
                    Limpar
                  </Button>

                  <Button className="btn-filtrar" onClick={pessoasFiltrar}>
                    <i className="fa-solid fa-filter me-1"></i>
                    Filtrar
                  </Button>
                </div>

              </div>
            </div>

            <hr />

            <table>
              <thead>
                <tr className="tabela-usuarios">
                  <th>Nome</th>
                  <th>Username</th>
                  <th>E-mail</th>
                  <th>Cidade</th>
                  <th>Telefone</th>
                  <th>Website</th>
                </tr>
              </thead>

              <tbody>
                {listaParaMostrar.map((usuario) => (
                  <tr key={usuario.id}>
                    <td>{usuario.name}</td>
                    <td>{usuario.username}</td>
                    <td>{usuario.email}</td>
                    <td>{usuario.address.city}</td>
                    <td>{usuario.phone}</td>
                    <td>{usuario.website}</td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        </div>

        <ModaisUsuario
          modais={modais}
          abrirModal={abrirModal}
          fecharTodos={fecharTodos}
        />

        
        <Modal show={showNovo} onHide={() => setShowNovo(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Novo Usuário</Modal.Title>
          </Modal.Header>

          <Modal.Body>
  <Form>

    <Form.Group className="mb-2">
      <Form.Label>Nome</Form.Label>
      <Form.Control 
        type="text"
        onChange={(e) => setNome(e.target.value)} 
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>CPF</Form.Label>
      <Form.Control 
        type="text"
        onChange={(e) => setCPF(e.target.value)} 
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>Data de Nascimento</Form.Label>
      <Form.Control 
        type="date"
        onChange={(e) => setData(e.target.value)} 
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>Email</Form.Label>
      <Form.Control 
        type="email"
        onChange={(e) => setEmail(e.target.value)} 
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>Senha</Form.Label>
      <Form.Control 
        type="password"
        onChange={(e) => setSenhaT(e.target.value)} 
      />
    </Form.Group>

    <Form.Group className="mb-2">
      <Form.Label>Confirmar Senha</Form.Label>
      <Form.Control 
        type="password"
        onChange={(e) => setSenhaC(e.target.value)} 
      />
    </Form.Group>

  </Form>
</Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowNovo(false)}>
              Cancelar
            </Button>

            <Button variant="success" onClick={salvarUsuario}>
              Salvar
            </Button>
          </Modal.Footer>
        </Modal>

      </div>
    </div>
  );
}

export default ListaDeUsuarios;