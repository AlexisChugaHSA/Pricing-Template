import React from 'react';
import { Link } from 'react-router-dom';
import './button.scss';

function Button(props) {
  return (
    <>
      {props.onClick ? (
        <button
          className={`button ${props.btnClass || ''}`}
          onClick={props.onClick}
          style={{
            border: 'none',
            ...props.style, // Permitir que se apliquen estilos personalizados
          }}
        >
          {props.children || 'Button'}
        </button>
      ) : (
        <Link
          className={`button ${props.btnClass || ''}`}
          to={`${props.btnURL || '#'}`}
          style={{
            border: 'none',
            ...props.style, // Permitir que se apliquen estilos personalizados
          }}
        >
          {props.children || 'Button'}
        </Link>
      )}
    </>
  );
}

export default Button;
