import React from 'react';
import Button from '../../component/button/button';

const DetailButton = ({ url, label = 'Detalles', iconClass = 'fa fa-search', buttonStyle = {}, onClick }) => {
  return (
    <Button 
      className="button w-50" 
      onClick={onClick ? onClick : () => window.open(url, '_blank')} 
      style={{
        ...buttonStyle
      }}
    >
      <i className={iconClass} style={{ marginRight: '3px' }}></i>
      {label}
    </Button>
  );
};

export default DetailButton;