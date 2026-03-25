import { Modal, Button, Form, Image, FloatingLabel } from "react-bootstrap";
import { useState } from "react";
import perfil from "../img/perfil.jpg";

function ModaisUsuario({ modais, abrirModal, fecharTodos }) {

  const [nomeModal, setNomeModal] = useState("");
  const [emailModal, setEmailModal] = useState("");
  const [cpfModal, setCPFModal] = useState("");
  const [idadeModal, setIdadeModal] = useState("");
  const [statusModal, setStatusModal] = useState("ativo");

  const [senha, setSenha] = useState("");
  const [senhanv, setSenhanv] = useState("");
  const [confirmar, setConfirmar] = useState("");

  function salvarSenha() {
    console.log({ senha, senhanv, confirmar });
  }

  const [nome, setNome] = useState("");
  const [descricao, setDesc] = useState("");
  const [dataCriacao, setDataCriacao] = useState("");
  const [dataConclusao, setDataConclusao] = useState("");
  const [status, setStatus] = useState("");
  const [responsavel, setResponsavel] = useState("");

  function salvarTarefa() {
    console.log({
      nome,
      descricao,
      dataCriacao,
      dataConclusao,
      status,
      responsavel
    });
    fecharTodos();
  }

  return (
    <>

      <Modal show={modais.perfil} onHide={fecharTodos} centered>
        <Modal.Header closeButton>
          <Modal.Title>Perfil do Usuário</Modal.Title>
        </Modal.Header>

        <Modal.Body className="text-center">
          <Image 
            src={perfil} 
            roundedCircle 
            width="90" 
            height="90" 
            className="mb-2"
          />
          <h4 className="mt-2">Emilly Kaiane</h4>
          <p>Email: emilly@gmail.com</p>
          <p>CPF: 001.000.000-00</p>
          <p>Idade: 22</p>
          <p>Status: Ativo</p>

          <Button variant="success" onClick={() => abrirModal("editar")}>
            Editar Perfil
          </Button>
        </Modal.Body>
      </Modal>
 
      <Modal show={modais.editar} onHide={fecharTodos} centered>
        <Modal.Header closeButton>
          <Modal.Title>Editar Perfil</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Nome</Form.Label>
              <Form.Control 
                value={nomeModal} 
                onChange={(e) => setNomeModal(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>E-mail</Form.Label>
              <Form.Control 
                value={emailModal} 
                onChange={(e) => setEmailModal(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>CPF</Form.Label>
              <Form.Control 
                value={cpfModal} 
                onChange={(e) => setCPFModal(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Idade</Form.Label>
              <Form.Control 
                type="number"
                value={idadeModal} 
                onChange={(e) => setIdadeModal(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Status</Form.Label>
              <Form.Select 
                value={statusModal} 
                onChange={(e) => setStatusModal(e.target.value)}
              >
                <option value="ativo">Ativo</option>
                <option value="inativo">Inativo</option>
                <option value="pendente">Pendente</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Foto de perfil</Form.Label>
              <Form.Control type="file" />
            </Form.Group>

            <div className="d-flex justify-content-end gap-2">
              <Button variant="secondary" onClick={fecharTodos}>
                Cancelar
              </Button>

              <Button variant="success">
                Salvar
              </Button>
            </div>

          </Form>
        </Modal.Body>
      </Modal>

      <Modal show={modais.seguranca} onHide={fecharTodos} centered>
        <Modal.Header closeButton>
          <Modal.Title>Alterar Senha</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Senha atual</Form.Label>
              <Form.Control 
                type="password" 
                value={senha} 
                onChange={(e) => setSenha(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Nova senha</Form.Label>
              <Form.Control 
                type="password" 
                value={senhanv} 
                onChange={(e) => setSenhanv(e.target.value)} 
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Confirmar senha</Form.Label>
              <Form.Control 
                type="password" 
                value={confirmar} 
                onChange={(e) => setConfirmar(e.target.value)} 
              />
            </Form.Group>

            <Button variant="success" onClick={salvarSenha}>
              Salvar
            </Button>

          </Form>
        </Modal.Body>
      </Modal>

      <Modal show={modais.tarefa} onHide={fecharTodos} centered>
        <Modal.Header closeButton>
          <Modal.Title>Nova Tarefa</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>

            <FloatingLabel label="Nome da Tarefa" className="mb-3">
              <Form.Control value={nome} onChange={(e) => setNome(e.target.value)} />
            </FloatingLabel>

            <FloatingLabel label="Descrição" className="mb-3">
              <Form.Control value={descricao} onChange={(e) => setDesc(e.target.value)} />
            </FloatingLabel>

            <Form.Control 
              type="date" 
              className="mb-3" 
              value={dataCriacao} 
              onChange={(e) => setDataCriacao(e.target.value)} 
            />

            <Form.Control 
              type="date" 
              className="mb-3" 
              value={dataConclusao} 
              onChange={(e) => setDataConclusao(e.target.value)} 
            />

            <Form.Select 
              className="mb-3" 
              value={status} 
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>Selecione o status</option>
              <option value="andamento">Em andamento</option>
              <option value="pendente">Pendente</option>
              <option value="concluido">Concluído</option>
            </Form.Select>

            <FloatingLabel label="Responsável">
              <Form.Control value={responsavel} onChange={(e) => setResponsavel(e.target.value)} />
            </FloatingLabel>

          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={fecharTodos}>
            Fechar
          </Button>
          <Button variant="success" onClick={salvarTarefa}>
            Salvar
          </Button>
        </Modal.Footer>
      </Modal>

    </>
  );
}

export default ModaisUsuario;