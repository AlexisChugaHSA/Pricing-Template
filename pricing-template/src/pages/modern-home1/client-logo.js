import React, { useState, useEffect } from 'react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Col, Container, Row, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../../api/axionConfig';
import ClientLogo from '../../component/client-logo';

import ganga from '../../assets/images/icons/ganga.png'
import crecos from '../../assets/images/icons/crecos.png'
import computron from '../../assets/images/icons/computron.png'
import marcimex from '../../assets/images/icons/marcimex.png'
import superpaco from '../../assets/images/icons/superpaco.png'
import novicompu from '../../assets/images/icons/novicompu.png'
import point from '../../assets/images/icons/point.png'
import japon from '../../assets/images/icons/japon.png'
import orvehogar from '../../assets/images/icons/orvehogar.png'
import artefacta from '../../assets/images/icons/artefacta.png'

function ClientLogoSection() {
  const [empresas, setEmpresas] = useState([]);
  const [swiperInstance, setSwiperInstance] = useState(null);
  const [empresaIconMap, setEmpresaIconMap] = useState({});
  const navigate = useNavigate();

  // 1️⃣ Cargar empresas
  useEffect(() => {
    const loadEmpresas = async () => {
      try {
        const response = await axiosInstance.get('empresas/empresas/', {
          timeout: 40000,
        });
        setEmpresas(response.data);
      } catch (error) {
        console.error('Error loading empresas:', error);
      }
    };

    loadEmpresas();
  }, []);

  // 2️⃣ Asignar iconos cuando ya tengamos empresas
  useEffect(() => {
    if (empresas.length === 0) return;

    const iconMap = {
      'La Ganga': ganga,
      'Artefacta': artefacta,
      'Crecos': crecos,
      'Computron': computron,
      'Marcimex': marcimex,
      'Super Paco': superpaco,
      'Novicompu': novicompu,
      'Point': point,
      'Almacenes Japón': japon,
      'Orve Hogar': orvehogar,
    };

    const mapping = {};
    empresas.forEach(emp => {
      mapping[emp.empresa] = iconMap[emp.empresa] || null;
    });

    setEmpresaIconMap(mapping);
  }, [empresas]);

  // 3️⃣ Habilitar autoplay
  useEffect(() => {
    if (swiperInstance && empresas.length > 0) {
      swiperInstance.autoplay.start();
    }
  }, [swiperInstance, empresas]);

  const handleContactClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigate('/contactanos');
  };

  if(empresas.length!==0){
  return (
    <Container>
      <Row>
        <Col md={12}>
          <div className="divider-separator">
            <span className="separator-1"><span className="separator-line" /></span>
            <h4 className="separator-title">Tiendas analizadas</h4>
            <span className="separator-1"><span className="separator-line" /></span>
          </div>
        </Col>
      </Row>

      <Row>
        <Col>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView={4}
            loop={true}
            autoplay={{
              delay: 1000,
              disableOnInteraction: false,
            }}
            onSwiper={setSwiperInstance}
            breakpoints={{
              0: { slidesPerView: 2 },
              400: { slidesPerView: 2 },
              570: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
              992: { slidesPerView: 5 },
            }}
          >
            {empresas.map((empresa, ind) => (
              <SwiperSlide key={ind}>
                <ClientLogo
                  className="cl-size-md"
                  theme="logo-grayscale"
                  data={empresaIconMap[empresa.empresa]}
                  fondo={empresa.fondo}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Col>
      </Row>

      <Row className="justify-content-center mt-4">
        <Col md={6} className="text-center">
          <Button
            variant="primary"
            onClick={handleContactClick}
            style={{ padding: '10px 20px', fontSize: '16px', borderRadius: '8px' }}
          >
            Contáctanos
          </Button>
        </Col>
      </Row>
    </Container>
  );}
}

export default ClientLogoSection;
