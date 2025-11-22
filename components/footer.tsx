"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer id="footer" className="pt-md-5 pd-md-2 py-3 bg-light">
            <Container>
                <Row>
                    {/* Produk Kami */}
                    <Col md={3}>
                        <h3>Produk Kami</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#packages">Siap Makan (Hangat)</a></li>
                            <li className="mb-2"><a href="#packages">Paket Beku (10 pcs)</a></li>
                            <li className="mb-2"><a href="#packages">Paket Pesta</a></li>
                            <li className="mb-2"><a href="#contact">Pesan Sekarang</a></li>
                        </ul>
                    </Col>
                    {/* Tautan Cepat */}
                    <Col md={3}>
                        <h3>Tautan Cepat</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#home">Beranda</a></li>
                            <li className="mb-2"><a href="#about">Tentang Kami</a></li>
                            <li className="mb-2"><a href="#services">Layanan</a></li>
                            <li className="mb-2"><a href="#packages">Paket</a></li>
                            <li className="mb-2"><a href="#contact">Kontak</a></li>
                        </ul>
                    </Col>
                    {/* Kebijakan */}
                    <Col md={3}>
                        <h3>Kebijakan</h3>
                        <ul className="list-unstyled">
                            <li className="mb-2"><a href="#">Kebijakan Pengembalian</a></li>
                            <li className="mb-2"><a href="#">Kebijakan Privasi</a></li>
                            <li className="mb-2"><a href="#">Syarat & Ketentuan</a></li>
                        </ul>
                    </Col>
                {/* Pencarian + Media Sosial */}
                <Col md={3}>
                    <h3>Cari di Sini</h3>
                    <Form className="mb3">
                        <InputGroup>
                            <Form.Control type="text" placeholder="Cari di sini..." />
                            <Button variant="Info">Cari</Button>
                        </InputGroup>
                    </Form>
                    <h3>Ikuti Kami</h3>
                    <ul className="list-unstyled d-flex gap-3">
                        <li><a href="#"><i className="bi bi-facebook fs-4"></i></a></li>
                        <li><a href="#"><i className="bi bi-twitter fs-4"></i></a></li>
                        <li><a href="#"><i className="bi bi-instagram fs-4"></i></a></li>
                        <li><a href="#"><i className="bi bi-youtube fs-4"></i></a></li>
                        <li><a href="#"><i className="bi bi-pinterest fs-4"></i></a></li>
                    </ul>
                </Col>
                {/* Hak Cipta */}
                <Row className="mt-3">
                    <Col md={12} className="text-center">
                        <hr></hr>
                        <p className="mb-0">Hak cipta dilindungi oleh @ Mika Valentino</p>
                    </Col>
                </Row>
              </Row>
            </Container>
        </footer>   

    )
}