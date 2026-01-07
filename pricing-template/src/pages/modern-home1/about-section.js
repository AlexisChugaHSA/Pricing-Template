// Libraries
import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

// Components
import SectionTitle from '../../component/section-title/section-title';
import List from '../../component/list';

// Site Data
import aboutImg from '../../assets/images/modern-demo/about-info-image.svg';

function AboutSection(props) {

  const listItems = [
    { id: 1, item: 'Productos Homologados.', url: ''},
    { id: 2, item: 'Análitica de precios.', url: '',},
    { id: 3, item: 'Datos confiables y actualizados.', url: '',},
    { id: 4, item: 'Histórico diario de precios.', url: '',},
    { id: 5, item: 'Redirígete al comercio y compra en linea.', url: ''},
  ];

  return (
    <>
      <Container>
        <Row className="align-items-center">
          <Col lg={6}>
            <div className="section-col-left col-image">
              <div className="image-overlay-text">
                <img className="img-fluid" src={aboutImg} alt="" />
                <h3 className="overlay-textbox">Quieres que agreguemos una nueva tienda, escríbenos, es gratis.</h3>
              </div>
            </div>
          </Col>
          <Col lg={6} className="mt-5 mt-lg-0">
            <div className="section-col-right col-content">
              <SectionTitle
                extraClass="section-title-new"
                title="Ahorrar, Analizar y Competir"
                content="Tu herramienta inteligente clave para ahorrar, analizar y competir."
              />
              <List className="list-new mb-3 pb-2" icon="fas fa-check" data={listItems} />
              {/* <Button btnClass="btn-lg me-3" btnText="Our Services" btnURL="/about-us" /> */}
              <div className="call-box call-box-custom d-inline-flex align-items-center">
                <div className="icon"><i className="fa fa-envelope"></i></div>
                <div className="msj-box-text">
                  <div className="content">Contáctanos</div>
                  <Link to="#"><h6>info@hsa.com.ec</h6></Link>
                </div>
              </div>

            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}
export default AboutSection;
