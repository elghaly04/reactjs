import React from "react";
import { Navbar, Nav, Container , Button , Card } from "react-bootstrap";

function App() {
    return (
        <>
            <div className="App">
                {/* NavBar */}
                <Navbar bg="dark" variant="dark">
                    <Container>
                        <Navbar.Brand href="#">My App</Navbar.Brand>
                        <Nav className="me-auto">
                            <Nav.Link href="#">Home</Nav.Link>
                            <Nav.Link href="#">Features</Nav.Link>
                            <Nav.Link href="#">Pricing</Nav.Link>
                        </Nav>
                    </Container>
                </Navbar>

                <Card style={{ width: '18rem' }}>
                    <Card.Body>
                        <Card.Title>Card Title</Card.Title>
                        <Card.Text>
                            Some quick example text to build on the card title and make up the
                            bulk of the card's content.
                        </Card.Text>
                        <Button variant="primary">Go somewhere</Button>
                    </Card.Body>
                </Card>
            </div>
            <div>
                
            </div>
        </>
    )
}

export default App; 