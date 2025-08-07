import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function Home() {
  const navigate = useNavigate();
  const [numberId, setNumberId] = useState("");
  const [password, setPassword] = useState("");
  const roles = [
    {
      id: 1,
      name: "Cliente",
      description:
        "Por esta seccion podras ingresar al parque y disfrutar de sus atracciones",
      idModal: "",
    },
    {
      id: 2,
      name: "Empleado",
      description: "Solo puedes acceder por esta seccion si eres empleado",
      idModal: "#modalAccessToAdmin",
    },
  ];

  const selectRole = (role) => {
    if (role.id === 1) {
      navigate("/cliente");
    }
  };

  const login = () => {
    fetch(`http://localhost:8080/api/employees/${numberId}/${password}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => console.error("usuario no existe"))
      .then((response) => {
        if (response?.id) {
          navigate("empleado", {
            state: {
              employeeInfo: {
                name: response.name,
                numberId: response.numberId,
                phone: response.phone,
                schedule: response.schedule,
                role: response.role,
              },
            },
          });
        } else {
          setNumberId("");
          setPassword("");
          Swal.fire({
            title: "Error en el proceso!",
            text: "Las credenciales no son validas, intente nuevamente",
            icon: "error",
            confirmButtonText: "Ok",
          });
        }
      });
  };

  return (
    <>
      {roles.map((role) => (
        <div
          key={role.id}
          data-bs-toggle="modal"
          data-bs-target={role.idModal}
          data-bs-whatever="@mdo"
          onClick={() => selectRole(role)}
          className="card border-primary mb-3"
          style={{ maxWidth: "18rem", cursor: "pointer" }}
        >
          <div className="card-body">
            <h5 className="card-title">{role.name}</h5>
            <p className="card-text">{role.description}</p>
          </div>
        </div>
      ))}
      <div
        className="modal fade"
        id="modalAccessToAdmin"
        tabIndex="-1"
        aria-labelledby="modalAccessToAdminLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Inicio de sesion para empleados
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
                    Identificacion:
                  </label>
                  <input
                    type="number"
                    onChange={(e) => setNumberId(e.target.value)}
                    value={numberId}
                    className="form-control"
                    id="recipient-name1"
                    placeholder="Ingrese su identificacion"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="recipient-name" className="col-form-label">
                    Contraseña:
                  </label>
                  <input
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    className="form-control"
                    id="recipient-name"
                    placeholder="Ingrese su contraseña"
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
                onClick={login}
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                Ingresar
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
