import React, { useEffect, useState } from 'react';
import { Col, Container, Row, Button, Form } from 'react-bootstrap';
import SectionTitle from '../../component/section-title/section-title';
import { VehicleShowcase3 } from '../../component/car-list';
import filterBG from '../../assets/images/modern-demo/section-bg-pattern-2.webp';
import ProductSearchSection from './product-search-section';
import ModernBanner1 from '../../banner/modern-banner-1';
import AboutSection from './about-section';
import ClientLogoSection from './client-logo';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate
import axiosInstance from '../../api/axionConfig';
import './home.scss';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

function ModernHome1() {
  const [carList, setCarList] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate(); // Hook para redirigir

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  const handleSearchSubmit = () => {
    // Redirigir a la página de producto-grid con los parámetros producto y search
    navigate(`/producto-grid?producto=${selectedCategory}&search=${search}`);
  };

  useEffect(() => {
    productosHome();
    loadCategorias(); // Cargar las categorías cuando el componente se monta
  }, []);

  const productosHome = async () => {
    setLoading(true);
    try {
      const response = await axiosInstance.get('/empresas/productos_home/', {
          timeout: 30000, // Aumentar timeout a 30 segundos
        });
      setCarList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error al obtener los datos filtrados:', error);
      setLoading(false);
    }
  };

  const loadCategorias = async () => {
    try {
      const response = await axiosInstance.get('/empresas/categorias_conteo/', {
          timeout: 30000,        }); // Aumentar timeout a 30 segundos
      setCategories(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <>
      <div className="site-content homepage">
        <div className="content-wrapper">
          
          {/* Main Banner */}
          <ModernBanner1 /> 

          {/* Búsqueda Principal */}
          <Container className="mt-5">
            <section className="search-block search-block-new text-center">
              <div className="search-container">
                <div className="d-flex justify-content-center align-items-center">
                  
                  {/* Combo de Categorías */}
                  <Form.Select
                    value={selectedCategory}
                    onChange={handleCategoryChange}
                    className="form-control-lg me-3"
                    style={{
                      maxWidth: '250px',
                      borderRadius: '30px',
                      height: '50px',
                      fontSize: '1.1rem',
                      paddingLeft: '15px',
                      paddingRight: '15px',
                      backgroundColor: '#f8f9fa',  // Color de fondo suave
                      border: '1px solid #ced4da', // Borde suave
                    }}
                  >
                    {categories.map((category, index) => (
                      <option key={index} value={category.title}>
                        {category.title}
                        {/* ({category.totalItem}) */}
                      </option>
                    ))}
                  </Form.Select>

                  {/* Campo de Búsqueda */}
                  <Form.Control
                    type="text"
                    placeholder="Buscar por ejemplo: Televisor Led Smart..."
                    value={search}
                    onChange={handleSearchChange}
                    className="form-control-lg me-3"
                    style={{
                      maxWidth: '600px',
                      borderRadius: '30px',
                      height: '50px',
                      fontSize: '1.1rem',
                      paddingLeft: '20px',
                      paddingRight: '20px',
                      backgroundColor: '#f8f9fa', // Color de fondo suave
                      border: '1px solid #ced4da', // Borde suave
                    }}
                  />

                  {/* Botón de Búsqueda */}
                  <Button
                    variant="primary"
                    onClick={handleSearchSubmit}  // Ejecutar la búsqueda al hacer clic
                    className="button flat"
                    style={{
                      borderRadius: '30px',
                      height: '50px',
                      fontSize: '1.1rem',
                      paddingLeft: '25px',
                      paddingRight: '25px',
                      backgroundColor: '#007bff',
                      borderColor: '#007bff',
                      boxShadow: '0 4px 8px rgba(0, 123, 255, 0.3)', // Suave sombra
                    }}
                  >
                    <i className="fa fa-search mr-2" style={{ marginRight: '8px' }} />
                    Buscar
                  </Button>
                </div>
              </div>
            </section>
          </Container>

          <Container >
            
            <section className="" >
                <div className="section-overlay" data-overlay-opacity="0.2" style={{backgroundImage: `url(${filterBG})`}}></div>
                <ProductSearchSection />
            </section>
          </Container> 
          {/* Feature Car section */}
          <section className="feature-car">
            <Container>
              <Row>
                <Col lg={8} md={12} className="offset-lg-2">
                  <SectionTitle
                    extraClass="section-title-new text-center mb-2"
                    title="Mejor precio"
                    content=""
                  />
                </Col>
              </Row>
              <Row>
                <Col lg={12}>
                  <div className="grid-wrapper grid-lg-3 grid-md-2 grid-sm-2 grid-xs-1">
                    {loading ? (
                      <div className="loading-message">
                        <p>Buscando los mejores precios...</p>
                        <div className="spinner-border text-primary" role="status">
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    ) : (
                      carList.map((val, index) => (
                        <VehicleShowcase3
                          className="car-item-grid"
                          key={index}
                          P_marca={val.P_marca}
                          penultimo_precio={val.penultimo_precio}
                          variacion_porcentual={val.variacion_porcentual}
                          P_img={val.P_img}
                          P_producto={val.P_producto}
                          P_precio_contado={val.P_precio_contado}
                          P_precio_credito={val.P_precio_credito}
                          P_cuotas={val.P_cuotas}
                          P_empresa={val.P_empresa}
                          modelo_homologado={val.MODELO_HOMOLOGADO}
                          P_empresa_icon={val.P_empresa_icon}
                          P_Caracteristica={val.P_Caracteristica}
                          P_empresa_fondo_icon={val.P_empresa_fondo_icon}
                          P_URL={val.P_URL}
                          PRODUCTO={val.PRODUCTO}
                          id={val.id}
                        />
                      ))
                    )}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>

          <section style={{ paddingBottom: '50px' }} className="section-ptb-home provides-best-solution">
            <AboutSection />
          </section>

          {/* Client Logo section */}
          <section className="section-pb">
            <ClientLogoSection />
          </section>
        </div>
      </div>
    </>
  );
}

export default ModernHome1;
