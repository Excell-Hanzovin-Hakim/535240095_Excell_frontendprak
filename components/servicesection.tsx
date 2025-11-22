"use client";
import { Container, Row, Col, Image } from 'react-bootstrap';

function ServiceSection() {
    return (
        <Container className='my-5 py-5'>
            <Row className='mb-5'>
                <Col md={12} className="text-center">
                    <h2 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>Mengapa Memilih Kami?</h2>
                    <p className="lead text-muted">Kami bangga menghadirkan siomay berkualitas terbaik yang membawa cita rasa autentik Indonesia ke meja Anda.</p>
                </Col>
            </Row>
            <Row>
                <Col md={4} className="mb-4 text-center">
                    <div className="mb-3" style={{ overflow: 'hidden', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                        <Image src="/images/somai1.jpg" alt="100% Daging Asli" fluid style={{ maxHeight: '300px', objectFit: 'cover', transition: 'transform 0.3s' }}></Image>
                    </div>
                    <h3 className="mt-3 fw-bold" style={{ color: '#2c3e50' }}>100% Daging Asli</h3>
                    <p className="text-muted">Siomay kami dibuat dengan daging berkualitas premium, memastikan setiap potongan penuh dengan rasa autentik yang kaya. Tanpa pengisi, tanpa kompromi - hanya kelezatan murni di setiap suapan.</p>
                </Col>
                <Col md={4} className="mb-4 text-center">
                    <div className="mb-3" style={{ overflow: 'hidden', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                        <Image src="/images/somai2.jpg" alt="Tanpa Pengawet" fluid style={{ maxHeight: '300px', objectFit: 'cover', transition: 'transform 0.3s' }}></Image>
                    </div>
                    <h3 className="mt-3 fw-bold" style={{ color: '#2c3e50' }}>Tanpa Pengawet</h3>
                    <p className="text-muted">Kami percaya pada bahan alami saja. Siomay kami dibuat segar setiap hari tanpa pengawet buatan, memberikan kebaikan alami yang baik untuk keluarga Anda.</p>
                </Col>
                <Col md={4} className="mb-4 text-center">
                    <div className="mb-3" style={{ overflow: 'hidden', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
                        <Image src="/images/somai4.jpg" alt="Saus Kacang Rahasia" fluid style={{ maxHeight: '300px', objectFit: 'cover', transition: 'transform 0.3s' }}></Image>
                    </div>
                    <h3 className="mt-3 fw-bold" style={{ color: '#2c3e50' }}>Saus Kacang Rahasia</h3>
                    <p className="text-muted">Pelengkap sempurna untuk siomay kami - saus kacang legendaris kami dibuat dari resep keluarga rahasia. Krimi, gurih, dan sedikit manis, meningkatkan setiap suapan menjadi sempurna.</p>
                </Col>
            </Row>
        </Container>
    )
}

export default ServiceSection;