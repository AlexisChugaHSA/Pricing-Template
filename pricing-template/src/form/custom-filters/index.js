import { Col, Container, Row } from 'react-bootstrap';
import Select from 'react-select';
import { useNavigate } from 'react-router-dom'; // Importa useNavigate en lugar de useHistory
import React, { useState, useEffect } from 'react';

import '../../component/search/search.scss';
import axiosInstance from '../../api/axionConfig';

function CustomFilters(props) {
  const [electrodomesticos, setElectrodomesticos] = useState(null);
  const [productoOptions, setProductoOptions] = useState([]);
  const [marcaOptions, setMarcaOptions] = useState([]);
  // const [caracteristicaOptions, setCaracteristicaOptions] = useState([]);
  // const [empresaOptions, setEmpresaOptions] = useState([]);

  const [selectedProducto, setSelectedProducto] = useState(null);
  const [selectedMarca, setSelectedMarca] = useState(null);
  // const [selectedCaracteristica, setSelectedCaracteristica] = useState(null);
  // const [selectedEmpresa, setSelectedEmpresa] = useState(null);
  const navigate = useNavigate(); // Utiliza useNavigate en lugar de useHistory

  // const { cat } = useParams(); // Obtiene el parámetro cat de la URL

  useEffect(() => {
    loadCategorias();
  }, []);

  const loadCategorias = async () => {
    try {
      const response = await axiosInstance.get('/empresas/categorias_conteo/', {
          timeout: 30000, // Aumentar timeout a 30 segundos
        });
      setElectrodomesticos(response.data);
      const productoOptions = response.data.map((item) => ({
        value: item.id,
        label: item.title,
      }));
      setProductoOptions(productoOptions);
    } catch (err) {
      console.error(err);
    } finally {
      //console.log('Categorias cargadas');
    }
  };

  const handleProductoChange = (selectedOption) => {
    setSelectedProducto(selectedOption);
    const selectedProductoId = selectedOption.value;
    const marcaOptions = electrodomesticos.find((item) => item.id === selectedProductoId).marcas.map((marca) => ({
      value: marca,
      label: marca,
    }));
    setMarcaOptions(marcaOptions);
    // setCaracteristicaOptions([]);
    // setEmpresaOptions([]);
  };

  const handleMarcaChange = (selectedOption) => {
    setSelectedMarca(selectedOption);
    const selectedMarcaName = selectedOption.value;
    const electrodomestico = electrodomesticos.find((item) => item.marcas.includes(selectedMarcaName));
    if (electrodomestico) {
      const empresaOptions = electrodomestico.empresas.map((empresa) => ({
        value: empresa,
        label: empresa,
      }));
      // setEmpresaOptions(empresaOptions);
    }
  };
  const handleBuscar = () => {
    const params = {
      producto: selectedProducto ? selectedProducto.label : '',
      marca: selectedMarca ? selectedMarca.value : '',      
    };
    const queryString = Object.keys(params).map((key) => `${key}=${params[key]}`).join('&');
    navigate(`/producto-grid?${queryString}`); // Utiliza navigate en lugar de history.push
  };

  return (
    <>
      <section className="search car-search-block">
        <Container >
          <div className={`search-block ${props.className || ''}`}>
            <Row className="justify-content-center">

                <form className="search-box row">
                  <Col md={6} >
                    <label>Producto</label>
                    <Select
                      options={productoOptions}
                      onChange={handleProductoChange}
                      placeholder="Producto"
                      menuPlacement="auto"
                      autoScroll={false}
                    />
                  </Col>
                  <Col md={6}>
                    <label>Marca</label>
                    <Select
                      options={marcaOptions}
                      onChange={handleMarcaChange}
                      placeholder="Marca"
                      menuPlacement="auto"
                      autoScroll={false}
                      maxMenuHeight={1000} // ajusta la altura del menú
                    />
                  </Col>                  
                </form>
              
            </Row>
            <Col>                    
              <div className="text-center">
                <button className="button" onClick={handleBuscar}>
                  Buscar mejor precio
                </button>
              </div>
            </Col>
          </div>
        </Container>
      </section>
    </>
  );
}

export default CustomFilters;