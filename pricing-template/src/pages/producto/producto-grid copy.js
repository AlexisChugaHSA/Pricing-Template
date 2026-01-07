import React, { useState, useEffect } from 'react'; 
import CarListingSidebar from '../../template/car-listing-sidebar';
import filterBG from '../../assets/images/modern-demo/section-bg-pattern-2.webp';

import ProductSearchSection from '../modern-home1/product-search-section';


import { Col, Container, Row, Card, Badge, Button } from 'react-bootstrap';
import { useLocation } from 'react-router-dom';
import PageHeader from '../../layouts/page-header/PageHeader';
import axiosInstance from '../../api/axionConfig';

function CarGrid() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const producto = params.get('producto');
  const title = producto ? `Mejor precio para ${producto}` : 'Mejor precio';
  
  const [carList, setCarList] = useState([]); 
  const [filters, setFilters] = useState({}); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilteredCars();
  }, [filters]);

  useEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
  }, [title]);

  const fetchFilteredCars = async () => {
    setLoading(true);
    try {
      const categoria = producto;
      const marcas = filters.Marcas ? filters.Marcas.map(filter => filter.label) : [];
      const caracteristicas = filters.Caracteristicas ? filters.Caracteristicas.map(filter => filter.label) : [];
      const empresas = filters.Empresas ? filters.Empresas.map(filter => filter.label) : [];

      const response = await axiosInstance.get('/empresas/productos_por_categoria/', {
        params: {
          categoria: categoria,
          marcas: marcas,
          caracteristicas: caracteristicas,
          empresas: empresas
        },
        paramsSerializer: params => {
          return Object.entries(params)
            .map(([key, value]) => {
              if (Array.isArray(value)) {
                return value.map(val => `${key}=${encodeURIComponent(val)}`).join('&');
              }
              return `${key}=${encodeURIComponent(value)}`;
            })
            .join('&');
        }
      });

      setCarList(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error al obtener los datos filtrados:', error);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="site-content">
        <PageHeader
          title={title}
          breadCrumbItems={[
            { label: 'Home', path: '/' },
            { label: 'Productos', path: '#', active: true },
          ]}
        />
        <div className="content-wrapper">
          <section className="blog section-ptb">
            <Container>
              {/* Filter Section */}
              <section className="section-sm-ptb bg-gradient-grey">
                    <div className="section-overlay" data-overlay-opacity="0.2" style={{backgroundImage: `url(${filterBG})`}}></div>
                    <ProductSearchSection />
                </section>
              <Row>
                <Col lg={3} md={4}>
                  <CarListingSidebar setFilters={setFilters} />
                </Col>
                
                <Col lg={9} md={8}>
                  <div className="grid-wrapper">
                    {loading ? (
                      <div className="loading-message">
                        <p>Cargando...</p>
                        <div className="spinner-border text-primary" role="status">
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    ) : (
                      carList.length > 0 ? (
                        <Row>
                          {carList.map((car, index) => (
                          <Col md={4} key={index} className="mb-4">
                            <Card className="h-100 d-flex flex-column">
                              <Card.Body className="d-flex flex-column p-2">
                                <div className="d-flex justify-content-between">
                                  <strong>{car.P_marca} ({car.P_Caracteristica})</strong>
                                  <span>{car.P_empresa}</span>
                                </div>
                                <Card.Img 
                                  src={car.P_img} 
                                  alt={car.P_producto} 
                                  style={{ width: '100%', height: '180px', objectFit: 'contain', marginTop: '10px' }} 
                                />
                                <Card.Title className="text-muted mb-2 mt-3" style={{ fontSize: '1rem', fontWeight: 'bold', textAlign: 'center' }}>
                                  {car.P_producto}
                                </Card.Title>
                                <div className="mt-auto">
                                  <div className="d-flex justify-content-between mb-2">
                                    <span style={{ color: '#f00', fontWeight: 'bold', fontSize: '1.3rem' }}>
                                      ${car.P_precio_contado}
                                    </span>
                                    {car.P_precio_credito && (
                                      <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                                        {car.P_cuotas} cuotas de ${car.P_precio_credito}
                                      </span>
                                    )}
                                  </div>
                                  <button 
                                    className="button w-100" 
                                    onClick={() => window.open(car.P_URL, '_blank')}
                                    style={{ backgroundColor: '#007bff', color: '#fff', padding: '8px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
                                  >
                                    Ver en {car.P_empresa}
                                  </button>
                                </div>
                              </Card.Body>
                            </Card>
                          </Col>
                          
                          ))}
                        </Row>
                      ) : (
                        <div className="no-data-message">
                          <p>No se encontraron resultados.</p>
                        </div>
                      )
                    )}
                  </div>
                </Col>
              </Row>
            </Container>
          </section>
        </div>
      </div>
    </>
  );
}

export default CarGrid;
