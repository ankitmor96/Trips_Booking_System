import { useContext } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import { authContext } from "../../context/authContext";
import { signOut } from "firebase/auth";
import { firebaseAuth } from "../../config/firebase";
import Button from "react-bootstrap/Button";

function NavbarComponents() {

  const { user } = useContext(authContext);

  const handleLogout = async () => {
    await signOut(firebaseAuth);
  }

  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">Wanderly</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={NavLink} to="/">
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/trips">
              Trips
            </Nav.Link>

            {user ? (
              <>

                <Nav.Link as={NavLink} to="/MyBooking">
                  MyBooking
                </Nav.Link>

                <button variant="danger" className="rounded-pill px-4 ms-2" onClick={() => handleLogout()} >Logout</button>
              </>
            ) : (
              <Nav.Link as={NavLink} to="/auth">Login</Nav.Link>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponents;