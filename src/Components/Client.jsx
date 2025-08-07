import { useState } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

function Client() {
  const navigate = useNavigate();
  const [hasParent, setHasParent] = useState(true);
  const [name, setName] = useState("");
  const [numberId, setNumberId] = useState("");
  const [phone, setPhone] = useState(0);
  const [email, setEmail] = useState("");
  const [height, setHeight] = useState(0);
  const [age, setAge] = useState(0);
  const [parent, setParent] = useState("");
  const [numberIdToVerify, setNumberIdToVerify] = useState("");

  const changeAge = (evento) => {
    setAge(parseInt(evento.target.value));
    if (evento.target.value < 18) {
      setHasParent(false);
    } else {
      setHasParent(true);
    }
  };

  const saveClient = () => {
    const payload = {
      name,
      numberId,
      phone,
      email,
      height,
      age,
      parent,
      isActive: true
    };
    fetch("http://localhost:8080/api/client", {
      method: "POST",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert("ocurrio un error"))
      .then((response) => {
        if (response.id) {
          Swal.fire({
            title: "Proceso exitoso!",
            text: "El cliente se creo correctamente",
            icon: "success",
            confirmButtonText: "Ok",
          });
          changeClientStatus(response.id);
          navigate("principal", {
            state: {
              clientInfo: {
                name: response.name,
                numberId: response.numberId,
                phone: response.phone,
                email: response.email,
                height: response.height,
                age: response.age,
                parent: response.parent,
                numberOfTickets: response.numberOfTickets,
              },
            },
          });
        } else {
          Swal.fire({
            title: "Error en el proceso!",
            text: "El cliente ya existe",
            icon: "error",
            confirmButtonText: "Ok",
          });
        }
      });
  };

  const addVisitClient = () => {
    fetch(
      `http://localhost:8080/api/client/addVisitClient/${numberIdToVerify}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((res) => res.json())
      .catch((error) => console.error("no se aumento el registro de visita"))
      .then((response) => {});
  };

  const changeClientStatus = (clientId) => {
    console.log(clientId)
    fetch(`http://localhost:8080/api/client/changeStatus/${clientId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => console.error("Fallo en cambio de estado"))
      .then((response) => {});
  };

  const verifyClientExist = () => {
    fetch(`http://localhost:8080/api/client/${numberIdToVerify}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert("usuario no existe"))
      .then((response) => {
        if (response.id) {
          addVisitClient();
          changeClientStatus(response.id);
          navigate("principal", {
            state: {
              clientInfo: {
                name: response.name,
                numberId: response.numberId,
                phone: response.phone,
                email: response.email,
                height: response.height,
                age: response.age,
                parent: response.parent,
                numberOfTickets: response.numberOfTickets,
              },
            },
          });
        } else {
          alert("usuario no existe");
        }
      });
  };
  return (
    <>
      <div>
        <h3>Bienvenido a nuestro parque sixflags</h3>
        <p>Porfavor ingrese los datos de registro</p>
        <div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Nombre
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su nombre"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Cedula
            </label>
            <input
              type="number"
              value={numberId}
              onChange={(e) => setNumberId(e.target.value)}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su cedula"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Telefono
            </label>
            <input
              type="number"
              value={phone}
              onChange={(e) => setPhone(parseInt(e.target.value))}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su telefono"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su email"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Estatura
            </label>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(parseInt(e.target.value))}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su estatura en Cm"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Edad
            </label>
            <input
              value={age}
              onChange={changeAge}
              type="number"
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese su edad"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="exampleFormControlInput1" className="form-label">
              Nombre de un familiar
            </label>
            <input
              type="text"
              value={parent}
              onChange={(e) => setParent(e.target.value)}
              disabled={hasParent}
              className="form-control"
              id="exampleFormControlInput1"
              placeholder="Ingrese a su familiar"
            />
          </div>
          <button
            onClick={saveClient}
            type="button"
            className="btn btn-primary"
          >
            Enviar
          </button>
        </div>
        <div style={{ paddingTop: "2rem" }}>
          <a
            href="#"
            data-bs-toggle="modal"
            data-bs-target="#exampleModal"
            data-bs-whatever="@mdo"
          >
            <h6>Ya estoy registrado</h6>
          </a>
        </div>
      </div>

      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Ingreso de clientes
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="recipient-name" className="col-form-label">
                    Cedula:
                  </label>
                  <input
                    type="text"
                    onChange={(e) => setNumberIdToVerify(e.target.value)}
                    value={numberIdToVerify}
                    className="form-control"
                    id="recipient-name"
                    placeholder="Ingrese la cedula"
                  />
                </div>
              </form>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancelar
              </button>
              <button
                onClick={verifyClientExist}
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                Verificar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Client;
