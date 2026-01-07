import React, { useState, useEffect  } from 'react';
import { Link } from 'react-router-dom';
import './carlist.scss';
import Lightbox from 'react-18-image-lightbox';
import { Modal } from 'react-bootstrap';
import { Tabs, Tab } from 'react-bootstrap';

import Button from '../../component/button/button';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import axiosInstance from '../../api/axionConfig';
import PriceTrendChart from './grafica';
import DetailButton from '../../component/button_detail/detail_button';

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
 


function VehicleShowcase3(props) {
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showImageZoom, setShowImageZoom] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const [activeKey, setActiveKey] = useState(props.P_cuotas ? 'creditoDirecto' : 'precios');
  const [showChart, setShowChart] = useState(false);
  const [empresaIcon, setEmpresaIcon] = useState(null);

  useEffect(() => {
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

    // Normaliza el texto por si viene con mayúsculas/minúsculas diferentes
    const empresa = props.P_empresa?.trim();

    if (empresa && iconMap[empresa]) {
      setEmpresaIcon(iconMap[empresa]);
    } else {
      setEmpresaIcon(null); // o un icono por defecto si quieres
    }

    //console.log("🚀 Empresa:", empresa);
    //console.log("🎨 Icono de empresa asignado:", iconMap[empresa]);
  }, [props.P_empresa]);


  const cardClassName = props.variacion_porcentual < 0 
    ? 'card-discount' 
    : props.variacion_porcentual > 0 
    ? 'card-price-increase' 
    : '';
  useEffect(() => {
    if (showImageZoom) {
      fetchRecommendations();
    }
  }, [showImageZoom]);
   
  const fetchRecommendations = async () => {
    try {
      
      const params = new URLSearchParams({
        categoria: props.PRODUCTO,
        caracteristicas: props.P_Caracteristica,
        precio_contado: props.P_precio_contado,
        producto: props.P_producto,
        // Puedes agregar más parámetros aquí si es necesario
      });

      const response = await axiosInstance.get(`/empresas/recomendaciones?${params.toString()}`);
      setRecommendations(response.data);
      console.log(recommendations)

    } catch (error) {
      console.error('Error fetching recommendations:', error);
    }
  };
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('card-visible');
        } else {
          entry.target.classList.remove('card-visible');
        }
      });
    }, {
      threshold: 0.3  
    });

    const cardElements = document.querySelectorAll(`.car-item.vehicle-showcase-3`);
    cardElements.forEach(card => {
      observer.observe(card);
    });

    return () => {
      cardElements.forEach(card => {
        observer.unobserve(card);
      });
    };
  }, []);

  const openModal = () => {
    setSelectedProduct({
      marca: props.P_marca,
      modelo: props.modelo_homologado,
      empresa: props.P_empresa,
      precioContado: props.P_precio_contado,
      cuotas: props.P_cuotas,
      precioCredito: props.P_precio_credito,
      producto: props.P_producto,
      caracteristica: props.P_Caracteristica
    });
    setShowModal(true);
  };

  const shareOnWhatsApp = () => {
    const url = encodeURIComponent(props.P_URL);
    const text = encodeURIComponent(`Mira este producto: ${props.P_producto}`);
    const whatsappURL = `https://wa.me/?text=${text}%20${url}`;
    window.open(whatsappURL, '_blank');
  };

  const openImageZoom = () => {
    setShowImageZoom(true);
  };
  const handleShowChart = () => {
    setShowChart(true);
  };
  return (
    <>
      <div 
        className={`car-item vehicle-showcase-3 ${props.className || ''} ${cardClassName}`} 
        style={{ position: 'relative', height: '100%' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', paddingLeft: '10px', paddingRight: '5px' }}>
          <div style={{ textAlign: 'left' }}>
            <strong style={{ fontSize: '1rem' }}>{props.P_marca}</strong>
            <br />
            <span style={{ fontSize: '0.7rem', color: '#555' }}>{props.modelo_homologado}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            {/* <span style={{ fontSize: '0.9rem', color: '#555' }}>{props.P_empresa}</span> */}
            <div 
              style={{ 
                textAlign: 'right', 
                background: `${props.P_empresa_fondo_icon} no-repeat center center`, // Fondo de la empresa
                backgroundSize: 'cover' // Ajusta el tamaño del fondo para cubrir el contenedor
              }}
            >

              <img
                src={empresaIcon}
                //src={point}
                alt={`${props.P_empresa} logo`}
                style={{
                  width: '110px',    // Ancho fijo
                  height: 'auto',   // Mantiene la proporción de la imagen
                  maxHeight: '50px', // Altura máxima para asegurar consistencia
                  objectFit: 'contain', // Asegura que la imagen no se distorsione
                  marginLeft: '10px', // Espacio entre el texto y la imagen
                  verticalAlign: 'middle' // Alinea verticalmente la imagen con el texto
                }}
              />

            </div>
            
            <br />
            {props.variacion_porcentual !== 0 && props.variacion_porcentual !== null && (
              <div className={`variacion-porcentual ${props.variacion_porcentual > 0 ? 'up' : 'down'}`}>
                <i className={`fa-solid fa-arrow-${props.variacion_porcentual > 0 ? 'up' : 'down'}`} style={{ marginRight: '5px' }}></i>
                {props.variacion_porcentual > 0 ? 'Subió' : 'Bajó'} {Math.abs(props.variacion_porcentual).toFixed(2)}%
              </div>
            )}
          </div>
        </div>
        
        <div className="car-image" onClick={openImageZoom} style={{ cursor: 'pointer' }}>
          <img 
            className="img-fluid" 
            src={props.P_img} 
            alt={props.P_producto} 
            style={{ width: '100%', height: '200px', objectFit: 'contain', marginTop: '10px'}} 
          />
          <div className="price-container" style={{ display: 'flex', alignItems: 'center' }}>
            <div className="price-box">
              <div className="price">
                <span className="new-price">
                  <i className="fa-solid fa-dollar-sign"></i>
                  {new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(props.P_precio_contado)}                  
                </span>
              </div>          
            </div>            
          </div>
        </div>
        

        <div className="car-details" style={{ paddingBottom: '0px' }}>
        <div className="car-details" style={{ paddingBottom: '0px' }}>
      <div className="car-content">
            <div
              className="text-muted mb-2 mt-3"
              style={{
                fontSize: '0.9rem',
                fontWeight: 'bold',
                textAlign: 'center'
              }}
            >
            {props.P_producto.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join(' ')}
        </div>
        <div>
      <Tabs
        id="controlled-tab-example"
        activeKey={activeKey}
        onSelect={(k) => setActiveKey(k)}
        className="mb-2"
        style={{
          '--bs-nav-link-padding-x': '0.3rem',
        }}
      >
        {props.P_cuotas && (<Tab eventKey="creditoDirecto" className="car-attribute-column" title={<span style={{
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  color: '#db2d2e',
                  borderRadius: '5px',
                  textAlign: 'center',
                }}> <i className="fa-solid fa-credit-card" style={{ fontSize: '0.9rem' }}></i> Crédito* </span>}>
          
          <div className="car-attribute-columns">
            {props.P_cuotas && (
              <div className="car-attribute-column">
                <div className="car-attribute-column-title">Plazo</div>
                <div className="car-attribute-column-value">{props.P_cuotas}</div>
              </div>
            )}
            {props.P_precio_credito && (
              <div className="car-attribute-column">
                <div className="car-attribute-column-title">Cuotas</div>
                <div className="car-attribute-column-value">$ {props.P_precio_credito}</div>
              </div>
            )}
            {props.P_precio_credito && (
              <div className="car-attribute-column">
                <div className="car-attribute-column-title">Total</div>
                <div className="car-attribute-column-value">
                  $ {new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(props.P_precio_credito * props.P_cuotas)}
                </div>
              </div>
            )}
          </div>
          {props.P_precio_credito && (
            <p
              style={{
                fontSize: '0.7rem',
                
                marginTop: '10px',
                fontStyle: 'italic',
                textAlign: 'center',
              }}
            >
              *Plazo y cuotas depende de cada empresa, revisar la página respectiva.
            </p>
          )}
        </Tab>)}

        <Tab eventKey="precios" title={<span style={{
                  fontSize: '0.9rem',
                  fontWeight: 'bold',
                  color: 'rgb(0, 123, 255)',
                  borderRadius: '5px',
                  textAlign: 'center',
                }}> <i className="fa-solid fa-chart-line" style={{ fontSize: '0.9rem' }}></i> Tendencia</span>}>
                  <div>
                    {showChart ? (
                      <PriceTrendChart 
                        categoria={props.PRODUCTO}
                        caracteristica={props.P_Caracteristica}
                        producto={props.P_producto}
                        empresa={props.P_empresa}
                      />
                    ) : (
                      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                        <Button 
                          onClick={handleShowChart} 
                          style={{
                            backgroundColor: '#007bff',  // Mantén el fondo azul
                            color: '#fff',
                            border: 'none',
                            borderRadius: '5px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '5px 10px',  // Añade un poco de relleno para mejorar el aspecto
                            fontSize: '0.9rem',   // Aumenta un poco el tamaño de la fuente
                            boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',  // Añade una sombra para darle un efecto más moderno
                            transition: 'background-color 0.3s ease',  // Transición suave al pasar el ratón sobre el botón
                          }}
                          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}  // Oscurece el azul al pasar el ratón
                          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}   // Vuelve al azul original cuando el ratón sale
                        >
                          <i className="fa-solid fa-robot" style={{ fontSize: '1rem', marginRight: '5px' }}></i>
                          Analizar
                        </Button>
                      </div>

                    )}
                  </div>
        </Tab>
      </Tabs>
    </div>
        </div>
      </div>


        <div style={{ 
          position: 'absolute', 
          bottom: '10px', 
          paddingLeft: '8px',
          paddingRight: '8px',
          width: '100%', 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center' 
        }}>
            <DetailButton 
              url={props.P_URL}
              label="Detalles"
              iconClass="fa fa-search"
              buttonStyle={{
                
                color: '#fff',
                padding: '8px',
                border: 'none',
                borderRadius: '0 0 0 5px',
                width: '100%'
              }}
            />
            <Button 
              className="button w-50" 
              onClick={shareOnWhatsApp}
              style={{
                backgroundColor: '#25D366', 
                color: '#fff',
                padding: '8px',
                border: 'none',
                borderRadius: '0 0 5px 0',
                fontSize: '0.9rem',
                width: '100%'
              }}
            >
              <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: '8px' }} />
              Compartir
            </Button>
            
          </div>
        </div>
      </div>

      {/* Modal para mostrar la imagen con zoom */}
      <Modal show={showImageZoom} onHide={() => setShowImageZoom(false)} centered size="lg">
          <Modal.Header closeButton>
            <Modal.Title>
              {props.P_marca} - {props.modelo_homologado} - {props.P_empresa}
            </Modal.Title>          
          </Modal.Header>
          
          <div style={{ display: 'flex', bottom: '0', width: '100%', justifyContent: 'center'}}>
            <h6 style={{ paddingLeft: '10px', paddingRight: '10px', fontSize: '1.1rem'}}>
              {props.P_producto}  
            </h6>
          </div>
          
          <div style={{ display: 'flex', bottom: '0', width: '100%', justifyContent: 'center', paddingBottom: '10px'}}>
            <DetailButton 
              url={props.P_URL}
              label="Detalles"
              iconClass="fa fa-search"
              buttonStyle={{
                
                color: '#fff',
                padding: '8px',
                border: 'none',
                borderRadius: '0 0 0 5px',
              }}
            />
            <Button 
              className="button w-50" 
              onClick={shareOnWhatsApp}
              style={{
                backgroundColor: '#25D366', 
                color: '#fff',
                padding: '8px',
                border: 'none',
                borderRadius: '0 0 5px 0',
              }}
            >
              <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: '8px' }} />
              Compartir
            </Button>
          </div>
          
          <Modal.Body style={{ display: 'flex', padding: '0', height: '250px', justifyContent: 'center', alignItems: 'center' }}>
            {/* Sección de la imagen que ocupa el 70% */}
            <div style={{ width: '100%', position: 'relative', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              {/* Imagen del producto */}
              <img 
                src={props.P_img} 
                alt={props.P_producto} 
                style={{ 
                  maxWidth: '100%', 
                  maxHeight: '100%', 
                  objectFit: 'contain', // Cambiado a 'contain' para evitar distorsión
                  marginLeft: 10,
                  marginRight: 10,
                }} 
              />
              
              {/* Precio inclinado en la esquina superior izquierda */}
              <div style={{
                position: 'absolute',
                top: '30px',
                left: '10px',
                transform: 'rotate(-35deg)', 
                color: '#fff',
                backgroundColor: '#dc3545', 
                padding: '10px 20px',
                fontSize: '2rem',
                fontWeight: 'bold',
                borderRadius: '5px', 
                zIndex: 10, 
              }}>
                <i className="fa-solid fa-dollar-sign"></i> {props.P_precio_contado}
              </div>
            </div>
          </Modal.Body>

          
          {/* Sección de la lista de productos que ocupa el 30% */}
          <div style={{
              width: '100%',
              padding: '10px',
              overflowX: 'auto', 
              borderLeft: '1px solid #ccc', 
              maxHeight: '100%', 
              display: 'flex',
              flexDirection: 'column',
            }}>
              <h6 style={{ textAlign: 'center', marginBottom: '5px' }}>Recomendados</h6> 

              <ul style={{ 
                listStyleType: 'none', 
                padding: '0', 
                margin: '0', 
                display: 'flex', 
                flexDirection: 'row', // Cambiado a fila
                overflowX: 'auto', // Permitir el scroll horizontal
                width: '100%',
              }}>
                {recommendations.map((product, index) => (
                  <li
                    key={index}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      padding: '15px 10px',
                      border: '1px solid #e0e0e0',
                      marginRight: '15px',
                      minWidth: '150px', // Ajuste del ancho para cada item
                      fontFamily: 'Arial, sans-serif',
                      position: 'relative',
                    }}
                  >
                    {/* Imagen del producto */}
                    {product.P_img && (
                      <div style={{ marginBottom: '10px' }}>
                        <img
                          src={product.P_img}
                          alt={product.P_producto}
                          style={{
                            width: '100%',
                            height: '100px',
                            objectFit: 'contain',
                          }}
                        />
                      </div>
                    )}

                    {/* Logotipo de la empresa en la parte superior derecha */}
                    {product.P_empresa_icon && (
                      <div style={{ position: 'absolute', top: '1px', right: '1px', zIndex: 1, background: `${product.P_empresa_fondo_icon} no-repeat center center` }}>
                        <img
                          src={product.P_empresa_icon}
                          alt={product.P_empresa}
                          style={{
                            width: '60px',
                            height: '30px',
                            objectFit: 'contain',
                            borderRadius: '5px',
                          }}
                        />
                      </div>
                    )}

                    {/* Nombre del producto */}
                      {product.P_producto && (
                        <div
                          style={{
                            fontWeight: 'bold',
                            fontSize: '0.6rem',
                            color: '#007185',
                            textAlign: 'center',
                            marginBottom: '5px',
                            lineHeight: '1.2em',
                            maxHeight: '5.4em', // Limita la altura a dos líneas
                            maxWidth: '100%', // Asegura que no exceda el 100% del ancho del contenedor
                            overflowY: 'auto', // Permite el scroll vertical si el texto es largo
                            whiteSpace: 'normal', // Permite que el texto se divida en varias líneas
                          }}
                        >
                          {product.P_producto}
                        </div>
                      )}

                    {/* Opción de empresa (si existe) */}
                    {/* {product.P_empresa && (
                      <div
                        style={{
                          backgroundColor: '#FF9900',
                          color: '#fff',
                          fontWeight: 'bold',
                          fontSize: '0.7rem',
                          padding: '2px 4px',
                          borderRadius: '3px',
                          marginBottom: '5px',
                          textAlign: 'center',
                        }}
                      >
                        {product.P_empresa}
                      </div>
                    )} */}

                    {/* Precio del producto */}
                    {product.P_precio_contado && (
                      <div style={{ fontWeight: 'bold', fontSize: '1.3rem', marginBottom: '5px' }}>
                        US${product.P_precio_contado.toFixed(2)}
                      </div>
                    )}

                    {/* Botones en el centro de la fila */}
                    <div style={{ marginTop: '5px', width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                      <DetailButton 
                        url={product.P_URL}
                        label="Ver"
                        iconClass="fa fa-search"
                        buttonStyle={{
                          
                          color: '#fff',
                          padding: '4px 6px',
                          border: 'none',
                          borderRadius: '3px',  // Borde redondeado completo
                          width: '100%',  // Ancho completo del contenedor
                          fontSize: '0.7rem',
                          marginBottom: '5px',  // Espacio entre los botones
                          textAlign: 'center',
                        }}
                      />
                      <Button
                        className="button w-50"
                        onClick={() => shareOnWhatsApp(product.P_URL)}
                        style={{
                          backgroundColor: '#25D366',
                          color: '#fff',
                          padding: '4px 6px',
                          border: 'none',
                          borderRadius: '3px',  // Borde redondeado completo
                          width: '100%',  // Ancho completo del contenedor
                          fontSize: '0.8rem',
                          textAlign: 'center',
                        }}
                      >
                        <FontAwesomeIcon icon={faWhatsapp} style={{ marginRight: '3px', fontSize: '0.8rem' }} />
                        Compartir
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Modal.Footer style={{ display: 'flex', justifyContent: 'center' }}>
              <Button variant="secondary" onClick={() => setShowImageZoom(false)}>
                Cerrar
              </Button>
          </Modal.Footer>
        </Modal>


      {/* Modal para mostrar la gráfica y análisis */}
      {selectedProduct && (
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>Inteligencia de Precios</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div style={{ marginBottom: '10px' }}>
              <p style={{ color: '#007bff', fontWeight: 'bold' }}>
                {selectedProduct.producto}
              </p>
              <p>
                <span style={{ color: '#28a745', fontWeight: 'bold' }}>Marca: </span>
                <span style={{ color: '#555' }}>{selectedProduct.marca}</span>
              </p>
              <p>
                <span style={{ color: '#28a745', fontWeight: 'bold' }}>Modelo: </span>
                <span style={{ color: '#555' }}>{selectedProduct.modelo}</span>
              </p>
              <p>
                <span style={{ color: '#dc3545', fontWeight: 'bold' }}>Precio Contado: </span>
                <span style={{ color: '#555' }}>${selectedProduct.precioContado}</span>
              </p>
            </div>

            <div className="chart-container" style={{ height: '300px', marginBottom: '20px' }}>
              {/* Gráfica va aquí */}
            </div>
            
            <h5>Análisis</h5>
            <p>
              Análisis del producto <span style={{ fontWeight: 'bold' }}>{selectedProduct.producto}</span> de la marca <span style={{ fontWeight: 'bold' }}>{selectedProduct.marca}</span>, modelo <span style={{ fontWeight: 'bold' }}>{selectedProduct.modelo}</span>.
              Precio al contado: <span style={{ fontWeight: 'bold', color: '#dc3545' }}>${selectedProduct.precioContado}</span>. Precio a crédito: <span style={{ fontWeight: 'bold', color: '#007bff' }}>${selectedProduct.precioCredito}</span>. Plazo de {selectedProduct.cuotas} cuotas.
            </p>
            
            <h5>Recomendación</h5>
            <p>
              Basado en el análisis, recomendamos que consideres este producto si...
            </p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>
              Cerrar
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </>
  );
}

function CarItemList(props) {
  // Open Lightbox
  const [photoIndex, setPhotoIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className={`car-item ${props.className || ''}`}>
        <div className="car-image">
          <img className="img-fluid" src={props.imgSrc} alt={props.title} />
          <div className="car-overlay-banner">
            <ul>
              <li>
                <Link to={{ pathname: `/car-details/${props.id}` }}>
                  <i className="fas fa-link"></i>
                </Link>
              </li>
              <li>
                <Link to="#">
                  <i className="fas fa-exchange-alt"></i>
                </Link>
              </li>
              {props.lightboxImages ? (
                <li>
                  <Link type="button" onClick={() => setIsOpen(true)}>
                    <i className="fas fa-expand"></i>
                  </Link>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
        <div className="car-details">
          <div className="car-content">
            <div className="car-title">
              <Link to={{ pathname: `/car-details/${props.id}` }}>
                {props.carName}
              </Link>
              {props?.description && <p>{props.description}</p>}
            </div>
            <div className="price-box">
              <div className="price">
                <span className="old-price">
                  <i className="fa-solid fa-dollar-sign"></i>
                  {props.carPrice}
                </span>
                <span className="new-price">
                  <i className="fa-solid fa-dollar-sign"></i>
                  {props.carNewPrice}
                </span>
              </div>
              <Link
                className="button"
                to={{ pathname: `/car-details/${props.id}` }}
              >
                Details
              </Link>
            </div>

            <div className="car-list">
              {props.attri && (
                <ul>
                  {props.attri.map((val, index) => {
                    if ([3, 4, 9].includes(val.id)) {
                      return (
                        <li key={index}>
                          <i className={val.icon}></i> {val.specification}
                        </li>
                      );
                    }
                    return null;
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
      {isOpen && (
        <Lightbox
          imagePadding={50}
          mainSrc={props.lightboxImages[photoIndex].image}
          imageTitle={props.lightboxImages[photoIndex].carName}
          nextSrc={
            props.lightboxImages[(photoIndex + 1) % props.lightboxImages.length]
          }
          prevSrc={
            props.lightboxImages[
              (photoIndex + props.lightboxImages.length - 1) %
                props.lightboxImages.length
            ]
          }
          onCloseRequest={() => setIsOpen(false)}
          onMovePrevRequest={() =>
            setPhotoIndex(
              (photoIndex + props.lightboxImages.length - 1) %
                props.lightboxImages.length
            )
          }
          onMoveNextRequest={() =>
            setPhotoIndex((photoIndex + 1) % props.lightboxImages.length)
          }
        />
      )}
    </>
  );
}

function CarSlider(props) {
  return (
    <>
      <img className="img-fluid" src={props.imgSrc} alt={props.title} />
    </>
  );
}

export { VehicleShowcase3, CarItemList, CarSlider };
