import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

function PrincipalClient() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [ticketHolders, setTickectHolders] = useState([]);
  const [attractions, setAttractions] = useState([]);
  const [numberOfTickets, setNumberOfTickets] = useState(0);
  const [clientInfo, setClientInfo] = useState({});
  const [attractionSelected, setAttractionSelected] = useState({});
  useEffect(() => {
    getClientByNumberId(state.clientInfo.numberId);
    getTicketHolders();
    getAttractions();
  }, []);

  const getClientByNumberId = (numberId) => {
    fetch(`http://localhost:8080/api/client/${numberId}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .catch((error) => alert("usuario no existe"))
      .then((response) => {
        if (response.id) {
          setClientInfo(response);
        }
      });
  };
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

  const confirmBuy = () => {
    fetch(
      `http://localhost:8080/api/ticket-holder/${clientInfo.numberId}/${numberOfTickets}`,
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
            title: "Proceso exitoso!",
            text: "Compra de tiquetes exitosa",
            icon: "success",
            confirmButtonText: "Ok",
          });
          getClientByNumberId(state.clientInfo.numberId);
        }
      });
  };

  const visitAttraction = () => {
    fetch(
      `http://localhost:8080/api/attractions/${clientInfo.numberId}/${attractionSelected.id}`,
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
            title: "Proceso exitoso!",
            text: "Disfrute su experiencia en la atracción, se le descontara un tiquete de su inventario",
            icon: "success",
            confirmButtonText: "Ok",
          });
          getClientByNumberId(state.clientInfo.numberId);
        }
      });
  };

  const changeClientStatus = (clientId) => {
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

  const goOut = () => {
    changeClientStatus(clientInfo.id);
    navigate("/");
  };
  return (
    <>
      <h2 className="text-center my-5">Gestion del cliente</h2>
      <div style={{ justifyContent: "center" }} className="row">
        <div
          style={{ justifyContent: "space-between" }}
          className="col-12 d-flex"
        >
          <h4>Cliente: {clientInfo.name} </h4>
          <h4>Identificacion: {clientInfo.numberId} </h4>
          <h4>Edad: {clientInfo.age} </h4>
          <h4>Estatura: {clientInfo.height} </h4>
          <h4>Email: {clientInfo.email} </h4>
          <h4>No. Tickets: {clientInfo.numberOfTickets} </h4>
        </div>
        <div className="col-6 mt-5 text-center">
          <h1>Comprar Ticket</h1>
          <hr />
          <p style={{ color: "orangered" }} className="px-5">
            Seleccione una tiquetera para iniciar el proceso de compra de
            tiquete, algunas estaran desahabilitadas por temas estacionales o de
            personal
          </p>
          <ul className="list-group p-5">
            {ticketHolders.map((ticketHolder) => (
              <a
                key={ticketHolder.id}
                data-bs-toggle="modal"
                data-bs-target="#modalBuyTicket"
                data-bs-whatever="@mdo"
                style={{ cursor: "pointer" }}
                className={
                  ticketHolder.isActive === 0
                    ? "list-group-item list-group-item-action disabled"
                    : "list-group-item list-group-item-action"
                }
              >
                Tiquetera No.: {ticketHolder.number} - Funcionario:{" "}
                {ticketHolder.employee.name}
              </a>
            ))}
          </ul>
        </div>
        <div className="col-6 mt-5 text-center">
          <h1>Ingresar a un juego</h1>
          <hr />
          <p style={{ color: "orangered" }} className="px-5">
            Seleccione un juego para validar su ingreso y que pueda disfrutar de
            el, algunos estaran deshaabilitados por temas de mantenimineto y
            operabilidad.
          </p>
          <ul className="list-group p-5">
            {attractions.map((attraction) => (
              <a
                key={attraction.id}
                data-bs-toggle="modal"
                data-bs-target="#modalAttraction"
                data-bs-whatever="@mdo"
                onClick={() => setAttractionSelected(attraction)}
                style={{ cursor: "pointer" }}
                className={
                  !attraction.isActive
                    ? "list-group-item list-group-item-action disabled"
                    : "list-group-item list-group-item-action"
                }
              >
                Atraccion: {attraction.name}
              </a>
            ))}
          </ul>
        </div>
        <button
          style={{ width: "5rem" }}
          onClick={goOut}
          type="button"
          className="btn btn-primary text-center"
        >
          Salir
        </button>
      </div>
      <div
        className="modal fade"
        id="modalBuyTicket"
        tabIndex="-1"
        aria-labelledby="modalBuyTicketLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Compra de Tiquetes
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
                    Cantidad de Tiquetes:
                  </label>
                  <input
                    type="number"
                    onChange={(e) =>
                      setNumberOfTickets(parseInt(e.target.value))
                    }
                    value={numberOfTickets}
                    className="form-control"
                    id="recipient-name"
                    placeholder="Ingrese la cantidad"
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
                onClick={confirmBuy}
                type="button"
                className="btn btn-primary"
                data-bs-dismiss="modal"
              >
                Comprar
              </button>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal fade"
        id="modalAttraction"
        tabIndex="-1"
        aria-labelledby="modalAttractionLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Ingreso a atracción
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <h6>
                <strong>Nombre:</strong> {attractionSelected.name}
              </h6>
              <h6>
                <strong>Descripción:</strong> {attractionSelected.description}
              </h6>
              <h6>
                <strong>Edad minima para ingreso:</strong>{" "}
                {attractionSelected.ageRestriction}
              </h6>
              <h6>
                <strong>Estatura minima para ingreso:</strong>{" "}
                {attractionSelected.heightRestriction}
              </h6>
              <p style={{ color: "orangered" }} className="">
                Debes cumplir con los requisitos especificados en la atracción
                para poder ingresar. Y debes tener tiquetes.
              </p>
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
                onClick={visitAttraction}
                type="button"
                disabled={
                  !(
                    clientInfo.age >= attractionSelected.ageRestriction &&
                    clientInfo.height >= attractionSelected.heightRestriction &&
                    clientInfo.numberOfTickets > 0
                  )
                }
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

export default PrincipalClient;
