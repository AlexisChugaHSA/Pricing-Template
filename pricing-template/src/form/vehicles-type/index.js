import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './TypeData.css';

function TypeData(props) {
  const scrollContainerRef = useRef(null);
  const intervalRef = useRef(null);
  const navigate = useNavigate(); // Para navegar a la nueva URL

  // const buildQueryString = (producto) => {
  //   const params = {
  //     producto: producto.nombre,
  //   };
    
  //   return `/producto-grid?${Object.keys(params)
  //     .map((key) => `${key}=${encodeURIComponent(params[key])}`)
  //     .join('&')}`;
  // };
  const buildQueryString = (producto) => {
    //console.log(producto)
    return `/producto-grid?producto=${encodeURIComponent(producto.nombre)}`;
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      clearInterval(intervalRef.current); 
      scrollContainerRef.current.scrollLeft -= 200;
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      clearInterval(intervalRef.current);
      scrollContainerRef.current.scrollLeft += 200;
    }
  };

  const startAutoScroll = () => {
    intervalRef.current = setInterval(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollLeft += 1;

        if (scrollContainerRef.current.scrollLeft >= scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth) {
          //scrollContainerRef.current.scrollLeft = 0; // Volver al principio cuando llega al final
        }
      }
    }, 150); // Reducir el tiempo para que se desplace más rápido
  };

  useEffect(() => {
    startAutoScroll();

    return () => clearInterval(intervalRef.current);
  }, []);

  const handleCategoryClick = (producto) => {
    const queryString = buildQueryString(producto);
    //console.log(queryString)
    navigate(queryString); // Navegar a la nueva URL
    // window.location.reload(); // Recargar la página con la nueva categoría
  };

  return (
    <div className="category-carousel">
      <button className="scroll-button left" onClick={scrollLeft}>◀</button>
      <div 
        className="scroll-container d-flex align-items-center" 
        ref={scrollContainerRef} 
      >
        {props.type.map((item) => (
          <div
            key={item.id}
            className="category-item d-inline-block text-center p-2 m-2"
            onClick={() => handleCategoryClick({ nombre: item.title })}
            style={{ cursor: 'pointer' }}
          >
            <span className="total-item">{item.totalItem}</span>
            <img 
              className="img-fluid mb-2" 
              src={item.icon} 
              alt={item.title} 
            />
            <h6 className="type-lable">{item.title}</h6>
          </div>
        ))}
      </div>
      <button className="scroll-button right" onClick={scrollRight}>▶</button>
    </div>
  );
}

export default TypeData;
