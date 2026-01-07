import React from 'react';
import './client-logo.scss';

function ClientLogo(props) {
  return (
    <>
      <div
        className={`our-clients ${props.className || ''} ${props.theme || ''}`}
      >
        <div
          className="our-clients-img"
          style={{
            backgroundColor: `${props.fondo}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '80px', // Altura fija para los logos
            padding: '10px', // Espacio alrededor del logo
            borderRadius: '8px', // Borde suave alrededor del contenedor
            overflow: 'hidden', // Asegura que el logo no se salga del contenedor
          }}
        >
          <img
            className="img-fluid"
            src={props.data}
            alt=""
            style={{
              maxHeight: '100%',
              maxWidth: '100%',
              objectFit: 'contain', // Asegura que la imagen mantenga su proporción
            }}
          />
        </div>
      </div>
    </>
  );
}


export default ClientLogo;
