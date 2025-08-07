const { render, screen, fireEvent } = require("@testing-library/react");
import Home from "./Home";
import 'whatwg-fetch';

const mockUsedNavigate = jest.fn();
jest.mock('react-router-dom', () => ({
   ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockUsedNavigate,
}));

describe("Home", () => {
  test("render correctamente el Home", () => {
    render(
        <Home></Home>
    );
    expect(screen.getByText("Cliente"));
  });

  test("Click a la tarjeta de cliente", () => {
    render(
        <Home></Home>
    );
    const cardClient = screen.getByText("Cliente");
    fireEvent.click(cardClient)
  });

  test("Click a la tarjeta de empleado", () => {
    render(
        <Home></Home>
    );
    const cardEmployee = screen.getByText("Empleado");
    fireEvent.click(cardEmployee)
    screen.queryByText("Inicio de sesion para empleados")
  });

  test("Click cancelar al proceso de inicio de sesion del empleado", async () => {
    render(
        <Home></Home>
    );
    const cardEmployee = screen.getByText("Empleado");
    fireEvent.click(cardEmployee)
    const cancelBtn = await screen.findByText("Cancelar")
    fireEvent.click(cancelBtn)
  });

  test("Se muestra mensaje de error al intentar iniciar sesion con datos vacios", async () => {
    render(
        <Home></Home>
    );
    const cardEmployee = screen.getByText("Empleado");
    fireEvent.click(cardEmployee)
    const loginBtn = await screen.findByText("Ingresar")
    fireEvent.click(loginBtn)
    screen.queryByText("Las credenciales no son validas, intente nuevamente")
  });
});
