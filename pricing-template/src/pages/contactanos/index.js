import React from 'react';

// Libraries
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Layouts
import PageHeader from '../../layouts/page-header/PageHeader';

// Components
import SectionTitle from '../../component/section-title/section-title';
import InfoBox from '../../component/infobox';
import Googlemap from '../../component/googlemap/googlemap';

// Form
import ContactForm3 from '../../form/contact-form/index-3';

function ModernContact() {

  const SocialItem = [
    { id: 1,
      icon: 'fab fa-facebook-f',
      title: 'Facebook',
      url: "#"
    },
    { id: 2, 
      icon: 'fab fa-linkedin', 
      title: 'Linkedin',
      url: "#"
    },
    { id: 3,
      icon: 'fab fa-instagram',
      title: 'Instagram',
      url: "#"
    },
    { id: 4,
      icon: 'fas fa-link',
      title: 'HSA Web',
      url: "https://hsa.company"
    },
    // { id: 3,
    //   icon: 'fab fa-youtube',
    //   title: 'You-Tube',
    //   url: "#"
    // },
  ];

  const ContactInfoItems = [
    { id: 1,
      icon: 'fa-regular fa-clock',
      title: 'Horario',
      description: '8:00am a 5:00pm'
    },
    { id: 2, 
      icon: 'fa-solid fa-life-ring', 
      title: 'Centro de Soporte',
      description: 'Nuestro equipo está disponible para ayudarte en cualquier duda o problema relacionado con la comparación de precios y redirección a los comercios asociados.'
    },
    { id: 3,
      icon: 'fas fa-headset',
      title: 'Información General',
      description: 'Comparamos los precios de los mejores productos y te redirigimos a las tiendas oficiales. También ofrecemos un módulo de análisis de tendencias y comportamiento del mercado.'
    },
  ];

  return (
    <>
      <div className="site-content">
        <PageHeader
          title="Contáctanos"
          description=""
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Contáctanos', path: '#', active: true },
          ]}
        />
        <div className="content-wrapper">
          
          <section className="section-ptb contact-main-info">
            <Container>
              <Row className="title-section align-items-end">
                <Col lg={8} md={7} className="mb-4 mb-lg-0">
                  <SectionTitle
                    extraClass="section-title-new mb-0"
                    title=" ¿Tiene preguntas? ¡Ponte en contacto!"
                  />
                </Col>
                <Col lg={4} md={5}>
                  <p className="mb-0">¡Excelente! Estamos emocionados de saber de Ti y comencemos algo especial juntos. Escríbenos para cualquier consulta.</p>
                </Col>
              </Row>
              <Row className="section-pt">
                <Col xl={8} lg={7} md={6}>
                  <div className="contact-form-wrapper">
                    <SectionTitle
                      extraClass="section-title-new"
                      tag="h3"
                      title="Enviar un mensaje"
                      subtitle="Ponte en contacto"
                      content="¿Quieres que agreguemos una nueva empresa o producto? Escríbenos"
                    />
                    <ContactForm3 />
                  </div>
                </Col>
                <Col xl={4} lg={5} md={6}>
                  <div className="contact-details mt-5 mt-md-0">
                    <h5 className="text-white mb-4">Detalles de contacto</h5>
                    <div className="contact-information">
                      <div className="contact-info-item">
                        <p>Quito - Ecuador</p>
                      </div>
                      <div className="contact-info-item">
                        <span>Enviar Correo</span>
                        <h6>info@hsa.com.ec</h6>
                      </div>
                      {/* <div className="contact-info-item">
                        <span>Call anytime</span>
                        <h6>(007) 123 456 7890</h6>
                      </div> */}
                    </div>
                    <div className="social-icon">
                      {SocialItem.map((item, index) =>
                        <Link key={index} to={item.url} title={item.title}><i className={item.icon}></i></Link>
                      )}
                    </div>
                  </div>
                </Col>
              </Row>
              </Container>
          </section>

          <section className="section-ptb contact-info">
            <Container>
              <Row>
                {ContactInfoItems.map((item, index) =>
                  <Col lg={4} md={6} key={index} className="mt-4">
                    <InfoBox
                      infoStyle="style-3"
                      icontype="border"
                      iconshape="round"
                      icon={item.icon}
                      title={item.title}
                      description={item.description}
                      linkurl={item.url}
                    />
                  </Col>
                )}
              </Row>
            </Container>
          </section>

          {/* <section>
            <Container fluid className="p-0">
              <Row className="g-0">
                <Col>
                  <div className="contact-map">
                    <Googlemap />
                  </div>
                </Col>
              </Row>
            </Container>
          </section> */}
        </div>
      </div>
    </>
  );
}

export default ModernContact;
