"use client"
import Carousel from 'react-bootstrap/Carousel';

interface Slide {
    title: string;
    subtitle: string;
    imageUrl: string;
}

const HeroSection = () => {
    const slides: Slide[] = [
        {
            title: "Siomay Homemade Premium",
            subtitle: "Dibuat dengan resep autentik yang diturunkan dari generasi ke generasi. Setiap suapan memberikan perpaduan rasa dan tekstur yang sempurna.",
            imageUrl: "/images/somai1.jpg",
        },
        {
            title: "Rasakan Keasliannya",
            subtitle: "Nikmati tradisi kaya kuliner Indonesia dengan siomay buatan tangan kami, dibuat segar setiap hari dengan bahan-bahan terbaik.",
            imageUrl: "/images/somai2.jpg",
        },
    ]

    return (
        <Carousel fade interval={4000} data-bs-theme="dark">
            {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                    <div
                        style={{
                            backgroundImage: `url(${slide.imageUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            height: "60vh",
                        }}>
                    </div>
                    <Carousel.Caption>
                        <h1 className="display-4 fw-bold">{slide.title}</h1>
                        <p className="lead">{slide.subtitle}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            )
            )}
        </Carousel>
    )
}

export default HeroSection;