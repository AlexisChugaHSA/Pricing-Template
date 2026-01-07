import React, { useState, useEffect } from 'react';
import CarListingSidebar from '../../template/car-listing-sidebar';
import filterBG from '../../assets/images/modern-demo/section-bg-pattern-2.webp';

import ProductSearchSection from '../modern-home1/product-search-section';

import { VehicleShowcase3 } from '../../component/car-list';
import Image404 from '../../assets/images/car/error2.svg';

import { Col, Container, Row, Button, Form } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import PageHeader from '../../layouts/page-header/PageHeader';
import axiosInstance from '../../api/axionConfig';

function CarGrid() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const producto = params.get('producto');
  const title = producto ? `Mejor precio para ${producto}` : 'Mejor precio';
  const [search, setSearch] = useState("");
  useEffect(() => {
    const searchParam = params.get('search');
    if (searchParam) {
      setSearch(searchParam);  // Establecer el valor de `search` en el estado
    }
  }, [location.search]);
  const [carList, setCarList] = useState([]);
  const [filters, setFilters] = useState({});
  const [loading, setLoading] = useState(true);
  const [visibleProducts, setVisibleProducts] = useState(12); // Inicialmente mostramos 12 productos
  const [loadingMore, setLoadingMore] = useState(false); // Estado para manejar la carga de más productos
  const handleSearchChange = (e) => {
    const newSearch = e.target.value;
    setSearch(newSearch);

    // Actualizar la URL con el nuevo valor de 'search'
    const newParams = new URLSearchParams(location.search);
    if (newSearch) {
      newParams.set('search', newSearch); // Si hay búsqueda, actualizar
    } else {
      newParams.delete('search'); // Si no hay búsqueda, eliminar el parámetro
    }

    // Cambiar la URL sin recargar la página
    navigate({
      pathname: location.pathname,
      search: newParams.toString()
    });
  };
  const fetchFilteredCars = async () => {
    const searchParam = params.get('search');
    if (searchParam) {
      setSearch(searchParam);  // Establecer el valor de `search` en el estado
    }
    setLoading(true);
    try {
      const precio_min = filters.price?.min !== undefined ? filters.price.min : null;
      const precio_max = filters.price?.max !== undefined ? filters.price.max : null;
      const categoria = producto;
      const marcas = filters.Marcas ? filters.Marcas.map(filter => filter.label) : [];
      const caracteristicas = filters.Características ? filters.Características.map(filter => filter.label) : [];
      const empresas = filters.Empresas ? filters.Empresas.map(filter => filter.label) : [];
      const modelos = filters.Modelo ? filters.Modelo.map(filter => filter.label) : [];

      const response = await axiosInstance.get('/empresas/productos_por_categoria/', {
        params: {
          categoria: categoria,
          marcas: marcas,
          caracteristicas: caracteristicas,
          empresas: empresas,
          modelos: modelos,
          precio_min: precio_min,
          precio_max: precio_max,
          search: search
        },
        paramsSerializer: params => {
          return Object.entries(params)
            .map(([key, value]) => {
              if (value === null || value === undefined) {
                return ''; // No devolver nada si el valor es null o undefined
              }
              if (Array.isArray(value)) {
                return value.map(val => `${key}=${encodeURIComponent(val)}`).join('&');
              }
              if (typeof value === 'number') {
                return `${key}=${encodeURIComponent(value.toFixed(2))}`;
              }
              return `${key}=${encodeURIComponent(value)}`;
            })
            .filter(param => param !== '') // Filtrar los parámetros vacíos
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

  const loadMoreItems = () => {
    setLoadingMore(true);
    setTimeout(() => {
      setVisibleProducts(prevVisible => prevVisible + 12); // Cargar 12 productos más
      setLoadingMore(false);
    }, 500);
  };
  useEffect(() => {
    // Limpiar el campo de búsqueda solo cuando cambie el producto
    setSearch("");
  }, [producto]);
  useEffect(() => {

    fetchFilteredCars();
    document.title = title;

    //console.log(title)
    //fetchFilteredCars();
  }, [filters]);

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
                <div className="section-overlay" data-overlay-opacity="0.2" style={{ backgroundImage: `url(${filterBG})` }}></div>
                <ProductSearchSection />
              </section>

              <Row>

                <Col lg={3} md={4}>
                  <CarListingSidebar setFilters={setFilters} />
                </Col>

                <Col lg={9} md={8}>
                  <div className="d-flex align-items-center mb-3">
                    <Form.Control
                      type="text"
                      placeholder="Buscar por ejemplo: Televisor Led Smart..."
                      value={search}
                      onChange={handleSearchChange}
                      className="me-2" // Añade margen a la derecha para separar el campo del botón
                    />
                    <Button
                      variant="primary"
                      onClick={fetchFilteredCars}
                      className="d-flex align-items-center"
                    >
                      <i className="fa fa-search mr-2" /> {/* Icono de búsqueda */}

                    </Button>
                  </div>
                  <div className="grid-wrapper grid-lg-3 grid-md-1">
                    {loading ? (
                      <div className="loading-message">
                        <p>Buscando los mejores precios...</p>
                        <div className="spinner-border text-primary" role="status">
                          <span className="sr-only">Loading...</span>
                        </div>
                      </div>
                    ) : (
                      carList.length > 0 ? (
                        <>
                          {carList.slice(0, visibleProducts).map((val, index) => {
                            return (
                              <VehicleShowcase3
                                className="car-item-grid"
                                key={index}
                                P_marca={val.P_marca}
                                penultimo_precio={val.penultimo_precio} // penultimo_precio
                                variacion_porcentual={val.variacion_porcentual} // variacion_porcentual
                                P_img={val.P_img} // Imagen del producto
                                P_producto={val.P_producto} // Nombre del producto
                                P_precio_contado={val.P_precio_contado} // Precio contado
                                P_precio_credito={val.P_precio_credito} // Precio a crédito
                                P_cuotas={val.P_cuotas} // Cuotas
                                P_empresa={val.P_empresa} // Empresa
                                modelo_homologado={val.MODELO_HOMOLOGADO} // Empresa
                                P_empresa_icon={val.P_empresa_icon}
                                P_Caracteristica={val.P_Caracteristica}
                                P_empresa_fondo_icon={val.P_empresa_fondo_icon}
                                P_URL={val.P_URL} // URL
                                PRODUCTO={val.PRODUCTO} // Producto
                                id={val.id} // ID para la ruta de detalles
                              //lightboxImages={val.gallery} // Galería de imágenes para el Lightbox
                              />
                            );
                          })}
                          <span></span>
                          {carList.length > visibleProducts && (
                            <div className="d-flex justify-content-center mt-4">
                              <Button
                                variant="primary"
                                onClick={loadMoreItems}
                                disabled={loadingMore}
                              >
                                {loadingMore ? (
                                  <>
                                    <span
                                      className="spinner-border spinner-border-sm me-2"
                                      role="status"
                                      aria-hidden="true"
                                    />
                                    Cargando...
                                  </>
                                ) : (
                                  'Cargar más'
                                )}
                              </Button>
                            </div>
                          )}

                        </>
                      ) : (
                        <div className="content-wrapper">
                          <section className="section-ptb">
                            <Container>
                              <Row className="justify-content-center align-items-center" style={{ minHeight: '400px' }}>
                                <Col md={12}>
                                  <div className="error-content text-center">
                                    {/* <h2 className="error-number" style={{ fontSize: '10rem', fontWeight: 'bold' }}>404</h2> */}
                                    <img className="img-fluid" src={Image404} alt="" style={{ maxWidth: '800px', marginBottom: '20px' }} />
                                    <h3 className="title" style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '10px' }}>Ooopps:</h3>
                                    <strong style={{ fontSize: '1.5rem' }}>
                                      No encontramos resultados con esos filtros
                                    </strong>
                                  </div>
                                </Col>
                              </Row>
                            </Container>
                          </section>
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
