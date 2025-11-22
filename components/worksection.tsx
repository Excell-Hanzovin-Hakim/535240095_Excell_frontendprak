'use client'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {
    return (
        <Container className="py-5">
            <Row className='mb-5'>
                <Col md={12} className="text-center">
                    <h2 className="fw-bold mb-3 text-white">Paket Kami</h2>
                    <p className="lead text-white-50">Pilih dari berbagai pilihan penyajian kami untuk memuaskan keinginan siomay Anda</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-lg" style={{ borderRadius: '20px', transition: 'transform 0.3s' }}>
                        <div style={{ overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
                            <Card.Img variant="top" src="/images/somai4.jpg" style={{ height: '250px', objectFit: 'cover' }}></Card.Img>
                        </div>
                        <Card.Body className="p-4">
                            <Card.Title className="fw-bold mb-3" style={{ color: '#2c3e50' }}>
                                Siap Makan (Hangat)
                            </Card.Title>
                            <Card.Text className="text-muted mb-4" style={{ lineHeight: '1.7' }}>
                                Siomay yang baru dikukus disajikan hangat dan siap dinikmati segera. Sempurna untuk makanan cepat dan memuaskan. Dilengkapi dengan saus kacang signature kami dan bumbu pelengkap.
                            </Card.Text>
                            <Button variant="primary" className="w-100 py-2" style={{ borderRadius: '10px', fontWeight: '600' }}>Pesan Sekarang</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-lg" style={{ borderRadius: '20px', transition: 'transform 0.3s' }}>
                        <div style={{ overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
                            <Card.Img variant="top" src="/images/somai5.jpg" style={{ height: '250px', objectFit: 'cover' }}></Card.Img>
                        </div>
                        <Card.Body className="p-4">
                            <Card.Title className="fw-bold mb-3" style={{ color: '#2c3e50' }}>
                                Paket Beku (10 pcs)
                            </Card.Title>
                            <Card.Text className="text-muted mb-4" style={{ lineHeight: '1.7' }}>
                                Bawa pulang paket siomay beku premium kami. Sempurna untuk disimpan di freezer dan dinikmati kapan saja. Cukup kukus saat siap dimakan. Setiap paket berisi 10 potong siomay buatan tangan kami.
                            </Card.Text>
                            <Button variant="primary" className="w-100 py-2" style={{ borderRadius: '10px', fontWeight: '600' }}>Pesan Sekarang</Button>
                        </Card.Body>
                    </Card>
                </Col>
                <Col md={4} className="mb-4">
                    <Card className="h-100 border-0 shadow-lg" style={{ borderRadius: '20px', transition: 'transform 0.3s' }}>
                        <div style={{ overflow: 'hidden', borderRadius: '20px 20px 0 0' }}>
                            <Card.Img variant="top" src="/images/somai1.jpg" style={{ height: '250px', objectFit: 'cover' }}></Card.Img>
                        </div>
                        <Card.Body className="p-4">
                            <Card.Title className="fw-bold mb-3" style={{ color: '#2c3e50' }}>
                                Paket Pesta
                            </Card.Title>
                            <Card.Text className="text-muted mb-4" style={{ lineHeight: '1.7' }}>
                                Pilihan sempurna untuk acara kumpul-kumpul dan kesempatan khusus! Paket pesta kami mencakup porsi siomay yang banyak dengan saus kacang ekstra, sempurna untuk dibagikan dengan keluarga dan teman. Dibuat sesuai pesanan untuk acara Anda.
                            </Card.Text>
                            <Button variant="primary" className="w-100 py-2" style={{ borderRadius: '10px', fontWeight: '600' }}>Pesan Sekarang</Button>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    )
}

export default WorkSection;