"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import Footer from "../components/footer";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

 
export default function Home() {
  return (
    <div>
      <Navbar />
      <main>
        <HeroSection></HeroSection>
        <Container className="my-5 py-5">
          <Row className="align-items-center">
            <Col md={6} className="mb-4 mb-md-0">
              <div style={{ borderRadius: '20px', overflow: 'hidden', boxShadow: '0 8px 25px rgba(0,0,0,0.15)' }}>
                <Image src="/images/somai3.jpg" alt="Tentang Kami" width={600} height={600} style={{ width: '100%', height: 'auto', objectFit: 'cover' }}></Image>
              </div>
            </Col>
            <Col md={6} className="ps-md-5">
              <h2 className="fw-bold mb-3" style={{ color: '#2c3e50' }}>Tentang Kami</h2>
              <h6 className="text-muted mb-4">Cerita Kami</h6>
              <p className="lead mb-4" style={{ lineHeight: '1.8', color: '#555' }}>
                Selama beberapa generasi, keluarga kami telah menyempurnakan seni membuat siomay autentik. Yang dimulai sebagai resep keluarga yang dicintai telah menjadi passion untuk menciptakan siomay buatan tangan yang paling lezat menggunakan metode tradisional. Kami hanya menggunakan bahan-bahan ter segar, 100% daging asli, dan resep saus kacang rahasia kami yang diturunkan selama bertahun-tahun.
              </p>
              <p className="mb-4" style={{ lineHeight: '1.8', color: '#555' }}>
                Setiap batch dibuat dengan penuh cinta dan perhatian pada detail, memastikan setiap potongan memenuhi standar kualitas dan rasa tinggi kami. Kami percaya pada pelestarian cita rasa autentik yang menjadikan siomay sebagai hidangan Indonesia yang berharga.
              </p>
              <Button variant="info" size="lg" className="px-4 py-2" style={{ borderRadius: '10px' }}>Pelajari Lebih Lanjut</Button>
            </Col>
          </Row>
        </Container>
        <section className="bg-dark">
          <WorkSection></WorkSection>
        </section>
        <ServiceSection></ServiceSection>
        <section id="contact">
          <ContactSection></ContactSection>
        </section>
        <Footer></Footer>
      </main>
    </div>
  );
}