import "./App.css";

import {
  Container,
  Row,
  Col,
  Navbar,
  Nav,
  NavItem,
  NavLink,
  ListGroup,
  ListGroupItem
} from "reactstrap";

function App() {
  return (
    <Container fluid>
      <Row>

        <Col md="2" className="sidebar">
          <h3>Menu</h3>

          <ListGroup flush>
            <ListGroupItem>Home</ListGroupItem>
            <ListGroupItem>About</ListGroupItem>
            <ListGroupItem>Pages</ListGroupItem>
            <ListGroupItem>Portfolio</ListGroupItem>
            <ListGroupItem>Contact</ListGroupItem>
          </ListGroup>

        </Col>

        <Col md="10">

          <Navbar color="light" light>
            <Nav>
              <NavItem>
                <NavLink href="#">Page 1</NavLink>
              </NavItem>

              <NavItem>
                <NavLink href="#">Page 2</NavLink>
              </NavItem>

              <NavItem>
                <NavLink href="#">Page 3</NavLink>
              </NavItem>
            </Nav>
          </Navbar>

          <div className="content">
            <h2>Main Content</h2>
            <p>Reactstrap Homework</p>
          </div>

        </Col>

      </Row>
    </Container>
  );
}

export default App;