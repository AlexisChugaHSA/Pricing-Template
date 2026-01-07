import React, { useState, useEffect } from 'react';

// Libraries
import { Col, Container, Row } from 'react-bootstrap';

// Components
import ProductosType from '../../component/productos-type';

// template
import TypeData from '../../form/vehicles-type';

// Site Data
import axiosInstance from '../../api/axionConfig';

function ProductSearchSection() {
    const [electrodomesticos, setElectrodomesticos] = useState(null);

    useEffect(() => {
        loadCategorias();
      }, []);
        
    const loadCategorias = async () => {
    try {
        const response = await axiosInstance.get('/empresas/categorias_conteo/', {
          timeout: 30000,        }); // Aumentar timeout a 30 segundos    
        setElectrodomesticos(<TypeData type={response.data} />);
    } catch (err) {
        console.error(err);
    }
    };

    

    return (
        <Container>
            <Row>
                <Col sm={12}>
                <ProductosType
                    className="vehicles-type-style-2"
                    title="Busca por categoria"
                    tabActive="0"
                    showButton={false} 
                    tabsType={[
                        { id: 1, title: 'Electrodomésticos' },
                    ]}
                    tabsContent={[
                        {
                        id: 1,
                        content: (
                            <div>
                            {electrodomesticos}
                            </div>
                        ),
                        },
                    ]}
                    />
                </Col>
            </Row>
        </Container>
    );
}

export default ProductSearchSection;
