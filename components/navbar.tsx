'use client'
import { use } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function navbar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container fluid>
                <Navbar.Brand href="#">Siomay Dimsum MM'Engkim</Navbar.Brand>
                <Navbar.Toggle aria-controls="navbarScroll"></Navbar.Toggle>
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                        <Nav.Link href="#home">Beranda</Nav.Link>
                        <Nav.Link href="#about">Tentang Kami</Nav.Link>
                        <NavDropdown title="Paket" id="navbarScrollingDropDown">
                            <NavDropdown.Item href="#packages">Siap Makan</NavDropdown.Item>
                            <NavDropdown.Item href="#packages">Paket Beku</NavDropdown.Item>
                            <NavDropdown.Divider></NavDropdown.Divider>
                            <NavDropdown.Item href="#packages">Paket Pesta</NavDropdown.Item>
                        </NavDropdown>
                        <Nav.Link href="#contact">
                            Pesan Sekarang
                        </Nav.Link>
                    </Nav>
                    <Form className="d-flex">
                        <Form.Control
                            type="search"
                            placeholder="Cari..."
                            className="me-2"
                            aria-label="Search"
                        ></Form.Control>
                        <Button variant="outline-success">Cari</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export default navbar;

