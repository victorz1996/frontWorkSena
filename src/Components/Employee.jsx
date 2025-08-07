import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const limiteVisitantes = 50;

function Employee() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [attractions, setAttractions] = useState([]);
  const [clients, setClients] = useState([]);
  const [attractionSelected, setAttractionSelected] = useState({});
  const [ageMin, setAgeMin] = useState(0);
  const [heightMin, setHeightMin] = useState(0);
  const [ticketHolders, setTickectHolders] = useState([]);
  useEffect(() => {
    getAttractions();
    getTicketHolders();
    getClients();
  }, []);

  const getTicketHolders = () => {
    fetch("http://localhost:8080/api/ticket-holder", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response.length) {
          setTickectHolders(response);
        }
      });
  };

  const getAttractions = () => {
    fetch("http://localhost:8080/api/attractions", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response.length) {
          setAttractions(response);
        }
      });
  };

  const getClients = () => {
    fetch("http://localhost:8080/api/client", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response.length) {
          setClients(response);
        }
      });
  };

  const editAttraction = () => {
    const payload = {
      id: attractionSelected.id,
      name: attractionSelected.name,
      description: attractionSelected.description,
      ageRestriction: ageMin,
      heightRestriction: heightMin,
      isActive: attractionSelected.isActive,
      numberOfVisits: attractionSelected.numberOfVisits,
    };
    fetch("http://localhost:8080/api/attractions", {
      method: "PUT",
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response) {
          Swal.fire({
            title: "Exito en el proceso!",
            text: "Se editaron las condiciones de uso de la atraccion",
            icon: "success",
            confirmButtonText: "Ok",
          });
          getAttractions();
        }
      });
  };
  const goOut = () => {
    navigate("/");
  };

  const changeTicketHolderStatus = (ticketHolder) => {
    fetch(
      `http://localhost:8080/api/ticket-holder/changeStatus/${ticketHolder.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response) {
          Swal.fire({
            title: "Exito en el proceso!",
            text: "Se cambio el estado de la tiquetera",
            icon: "success",
            confirmButtonText: "Ok",
          });
          getTicketHolders();
        }
      });
  };

  const changeAttractionStatus = (attraction) => {
    fetch(
      `http://localhost:8080/api/attractions/changeStatus/${attraction.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      }
    )
      .then((res) => res.json())
      .catch((error) => alert(error))
      .then((response) => {
        if (response) {
          Swal.fire({
            title: "Exito en el proceso!",
            text: "Se cambio el estado de la atraccion y ha sido notificado a todas las estaciones y operadores",
            icon: "success",
            confirmButtonText: "Ok",
          });
          getAttractions();
        }
      });
  };
  return (
    <>
      {state.employeeInfo.role === "ADMIN" && (
        <div>
          <h2 className="text-center my-5">Gestion del Administrador</h2>
          <div style={{ justifyContent: "center" }} className="row">
            <div
              style={{ justifyContent: "space-between" }}
              className="col-12 d-flex"
            >
              <h4>Nombre: {state.employeeInfo.name} </h4>
              <h4>Identificacion: {state.employeeInfo.numberId} </h4>
              <h4>Telefono: {state.employeeInfo.phone} </h4>
              <h4>
                Cantidad de visitantes:{" "}
                {clients.filter((cliente) => cliente.isActive).length}{" "}
              </h4>
              <h4>Limite de visitantes: {limiteVisitantes} </h4>
              <h4>
                Ocupacion del parque (%):{" "}
                {(clients.filter((cliente) => cliente.isActive).length / 100) *
                  limiteVisitantes}{" "}
              </h4>
            </div>
            <div className="col-12 col-lg-6 mt-5 text-center">
              <h1>Reporte y edicion atracciones</h1>
              <hr />
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Descripcion</th>
                    <th scope="col">Edad minima</th>
                    <th scope="col">Estatura minima</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Visitas</th>
                    <th scope="col">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {attractions.map((attraction) => (
                    <tr key={attraction.id}>
                      <td>{attraction.name}</td>
                      <td>{attraction.description}</td>
                      <td>{attraction.ageRestriction}</td>
                      <td>{attraction.heightRestriction}</td>
                      <td>{attraction.isActive ? "Activa" : "No activa"}</td>
                      <td>{attraction.numberOfVisits}</td>
                      <td>
                        <button
                          style={{ width: "5rem" }}
                          data-bs-toggle="modal"
                          data-bs-target="#modalEditAttraction"
                          data-bs-whatever="@mdo"
                          onClick={() => {
                            setAttractionSelected(attraction);
                            setAgeMin(attraction.ageRestriction);
                            setHeightMin(attraction.heightRestriction);
                          }}
                          type="button"
                          className="btn btn-primary text-center"
                        >
                          Editar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="col-12 col-lg-6 mt-5 text-center">
              <h1>Gestion de tiqueteras</h1>
              <hr />
              <p style={{ color: "orangered" }} className="px-5">
                Toque una tiquetera para activarla o desactivarla. Las rojas se
                encuentran deshabilitadas y las verdes se encuentra activas
              </p>
              <ul className="list-group p-5">
                {ticketHolders.map((ticketHolder) => (
                  <a
                    key={ticketHolder.id}
                    onClick={() => changeTicketHolderStatus(ticketHolder)}
                    style={{ cursor: "pointer" }}
                    className={
                      ticketHolder.isActive === 0
                        ? "list-group-item list-group-item-action bg-danger"
                        : "list-group-item list-group-item-action bg-success"
                    }
                  >
                    Tiquetera No.: {ticketHolder.number} - Funcionario:{" "}
                    {ticketHolder.employee.name}
                  </a>
                ))}
              </ul>
            </div>
          </div>
          <div
            className="modal fade"
            id="modalEditAttraction"
            tabIndex="-1"
            aria-labelledby="modalEditAttractionLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title" id="exampleModalLabel">
                    Editar atraccion - {attractionSelected.name}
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
                      <label
                        htmlFor="recipient-name"
                        className="col-form-label"
                      >
                        Edad minima:
                      </label>
                      <input
                        type="number"
                        onChange={(e) => setAgeMin(parseInt(e.target.value))}
                        value={ageMin}
                        className="form-control"
                        id="recipient-name"
                        placeholder="Ingrese la edad"
                      />
                    </div>
                    <div className="mb-3">
                      <label
                        htmlFor="recipient-name"
                        className="col-form-label"
                      >
                        Estatura minima:
                      </label>
                      <input
                        type="number"
                        onChange={(e) => setHeightMin(parseInt(e.target.value))}
                        value={heightMin}
                        className="form-control"
                        id="recipient-name"
                        placeholder="Ingrese la estatura"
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
                    onClick={editAttraction}
                    type="button"
                    className="btn btn-primary"
                    data-bs-dismiss="modal"
                  >
                    Editar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {state.employeeInfo.role === "PUBLICISTA" && (
        <div>
          <h2 className="text-center my-5">Gestion del Publicista</h2>
          <div style={{ justifyContent: "center" }} className="row">
            <div
              style={{ justifyContent: "space-between" }}
              className="col-12 d-flex"
            >
              <h4>Nombre: {state.employeeInfo.name} </h4>
              <h4>Identificacion: {state.employeeInfo.numberId} </h4>
              <h4>Telefono: {state.employeeInfo.phone} </h4>
            </div>
            <div className="col-10 mt-5 text-center">
              <h1>Gestion promociones a clientes</h1>
              <hr />
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Edad</th>
                    <th scope="col">Identificacion</th>
                    <th scope="col">Estatura</th>
                    <th scope="col">Visitas</th>
                    <th scope="col">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {clients.map((cliente) => (
                    <tr key={cliente.id}>
                      <td>{cliente.name}</td>
                      <td>{cliente.age}</td>
                      <td>{cliente.numberId}</td>
                      <td>{cliente.height}</td>
                      <td>{cliente.numberOfVisits}</td>
                      <td className="w-50">
                        <button
                          disabled={cliente.age < 18}
                          style={{ width: "30%" }}
                          onClick={() => {
                            Swal.fire({
                              title: "Publicidad enviada !",
                              text: `Se ha enviado publicidad a el usuario ${cliente.name}`,
                              icon: "success",
                              confirmButtonText: "Ok",
                            });
                          }}
                          type="button"
                          className="btn btn-primary text-center"
                        >
                          Enviar publicidad
                        </button>
                        <button
                          disabled={cliente.numberOfVisits < 3}
                          style={{ width: "30%", marginLeft: "1rem" }}
                          onClick={() => {
                            Swal.fire({
                              title: "Promocion activada !",
                              text: `Se ha activado la promocion para el usuario ${cliente.name}`,
                              icon: "success",
                              confirmButtonText: "Ok",
                            });
                          }}
                          type="button"
                          className="btn btn-primary text-center"
                        >
                          Activar promocion
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      {state.employeeInfo.role === "MANTENIMIENTO" && (
        <div>
          <h2 className="text-center my-5">Gestion de Mantenimiento</h2>
          <div style={{ justifyContent: "center" }} className="row">
            <div
              style={{ justifyContent: "space-between" }}
              className="col-12 d-flex"
            >
              <h4>Nombre: {state.employeeInfo.name} </h4>
              <h4>Identificacion: {state.employeeInfo.numberId} </h4>
              <h4>Telefono: {state.employeeInfo.phone} </h4>
            </div>
            <div className="col-10 mt-5 text-center">
              <h1>Gestion estado de las atracciones</h1>
              <hr />
              <table className="table">
                <thead>
                  <tr>
                    <th scope="col">Nombre</th>
                    <th scope="col">Descripcion</th>
                    <th scope="col">Estado</th>
                    <th scope="col">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {attractions.map((atraccion) => (
                    <tr key={atraccion.id}>
                      <td>{atraccion.name}</td>
                      <td>{atraccion.description}</td>
                      <td>{atraccion.isActive ? "Activo" : "Inactivo"}</td>
                      <td className="w-50">
                        <button
                          style={{ width: "30%" }}
                          onClick={() => changeAttractionStatus(atraccion)}
                          type="button"
                          className={
                            atraccion.isActive
                              ? "btn btn-danger text-center"
                              : "btn btn-primary text-center"
                          }
                        >
                          {atraccion.isActive ? "Desactivar" : "Activar"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
      <button
        style={{ width: "5rem" }}
        onClick={goOut}
        type="button"
        className="btn btn-primary text-center"
      >
        Salir
      </button>
    </>
  );
}

export default Employee;
