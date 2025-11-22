"use client"
import { Container, Row, Col, Form, Button, Card } from 'react-bootstrap';

function ContactSection() {
    return (
        <Container className='py-5'>
            <Row className='justify-content-center'>
                <Col md={10} lg={8}>
                    <Card className="text-center p-5 shadow-lg border-0" style={{ borderRadius: '20px' }}>
                        <h2 className="mb-3 fw-bold" style={{ color: '#2c3e50' }}>Pesan Siomay Anda Sekarang</h2>
                        <p className="text-muted mb-4">Lakukan pemesanan atau hubungi kami untuk permintaan khusus dan pertanyaan</p>
                        <Form className="mt-3 text-start">
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-4" controlId="formName">
                                        <Form.Label className="fw-semibold">Nama</Form.Label>
                                        <Form.Control 
                                            type="text" 
                                            placeholder="Masukkan nama lengkap Anda" 
                                            required
                                            style={{ borderRadius: '10px', padding: '12px' }}
                                        ></Form.Control>
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-4" controlId="formEmail">
                                        <Form.Label className="fw-semibold">Email</Form.Label>
                                        <Form.Control 
                                            type="email" 
                                            placeholder="Masukkan alamat email Anda" 
                                            required
                                            style={{ borderRadius: '10px', padding: '12px' }}
                                        ></Form.Control>
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Form.Group className="mb-4" controlId="formMessage">
                                <Form.Label className="fw-semibold">Detail Pesanan</Form.Label>
                                <Form.Control 
                                    as="textarea" 
                                    rows={8} 
                                    placeholder="Beritahu kami apa yang ingin Anda pesan: jenis paket, jumlah, waktu pengambilan/pengiriman yang diinginkan, dan permintaan khusus apapun..." 
                                    required
                                    style={{ borderRadius: '10px', padding: '12px' }}
                                ></Form.Control>
                            </Form.Group>
                            <div className="text-center">
                                <Button 
                                    variant="primary" 
                                    type="submit"
                                    size="lg"
                                    className="px-5 py-3 fw-semibold"
                                    style={{ borderRadius: '10px', fontSize: '1.1rem' }}
                                >
                                    Kirim Pesanan
                                </Button>
                            </div>
                        </Form> 
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default ContactSection;