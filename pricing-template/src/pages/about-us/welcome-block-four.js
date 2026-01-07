// Libraries
import { Col, Container, Row } from 'react-bootstrap';
import { Navigation, A11y } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// Components
import SectionTitle from '../../component/section-title/section-title';
import FeatureInfo from '../../component/feature-info';
import { CarSlider } from '../../component/car-list';

// Site Data
import { CarSliderList } from '../../data/car-list';


function AboutWelcomeBlock(props) {
  return (
    <>
      <section className="section-ptb welcome-4">
        <Container>
          <Row className="justify-content-center">
            <Col md={10}>
              <SectionTitle
                extraClass="text-center"
                subtitle="Acerca de"
                title="La Plataforma de Comparación de Precios Online"
                separator="separator"
                content="Nuestra plataforma es la mejor herramienta para comparar precios de electrodomésticos homologados. 
                Desarrollada pensando en facilitar el ahorro y la compra inteligente, te permite analizar, comparar, y tomar decisiones informadas con datos actualizados y confiables. 
                Podrás encontrar las mejores ofertas y ser redirigido a la tienda en línea de la empresa para completar tu compra."
              />
            </Col>
          </Row>
          <Row className="mb-4 mb-md-5">
            <Col md={12}>
              <Swiper
                modules={[Navigation, A11y]}
                navigation
                spaceBetween={30}
                slidesPerView={1}
                loop={true}
              >
                {CarSliderList.map((val, index) => {
                  if (index >= 0) {
                    return (
                      <SwiperSlide key={index}>
                        <CarSlider
                          key={index}
                          imgSrc={val.imgSrc}
                          id={val.id}
                        />
                      </SwiperSlide>
                    );
                  }
                  return null;
                })}
              </Swiper>
            </Col>
          </Row>
          <Row>
            <Col sm={12}>
              <div className="feature-wrapper grid-wrapper grid-lg-4 grid-md-2 grid-sm-2 grid-xs-1">
                <FeatureInfo
                  className="feature-box-style-01"
                  icon="fa-solid fa-bookmark"
                  title="Todas las marcas"
                  content="Compara productos de múltiples marcas y elige la mejor opción para ti."
                />
                <FeatureInfo
                  className="feature-box-style-01"
                  icon="fa-solid fa-comment"
                  title="Soporte gratuito"
                  content="Nuestro equipo está disponible para ayudarte en cualquier consulta."
                />
                <FeatureInfo
                  className="feature-box-style-01"
                  icon="fa-solid fa-shop"
                  title="Comercios confiables"
                  content="Compra directamente desde las tiendas más confiables."
                />
                <FeatureInfo
                  className="feature-box-style-01"
                  icon="fa-solid fa-gears"
                  title="Productos Homologados"
                  content="Realiza análisis de mercado con productos homologados, perfectos para estudios de competencia y estrategias comerciales."
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}
export { AboutWelcomeBlock };
