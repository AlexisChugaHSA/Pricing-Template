import { FormCheck } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import './CarListingSidebar.css';
import { Form, InputGroup, FormControl, Button } from 'react-bootstrap';

import bannerImg1 from '../../src/assets/images/banner.png';
import bannerImg2 from '../../src/assets/images/banner2.png';

import axiosInstance from '../api/axionConfig';

function CarListingSidebar({ setFilters }) {
  const [openTabs, setOpenTabs] = useState({});
  const [selectedFilters, setSelectedFilters] = useState({});
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [numProductos, setNumProductos] = useState(0);
  const [searchListGroup, setSearchListGroup] = useState([]);
  const [active, setActive] = useState({});
  const [filterSearch, setFilterSearch] = useState({});
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [lastChangedFilter, setLastChangedFilter] = useState(null);


  useEffect(() => {
    setSelectedFilters({});
    setMinPrice('');
    setMaxPrice('');
    loadFiltros({});
  }, [params.get('producto')]);


  useEffect(() => {
    setFilters(selectedFilters);
  }, [selectedFilters, setFilters]);

  const handleToggleTab = (id, filterName, filterValue) => {

    setOpenTabs((prevOpenTabs) => {
      const newOpenTabs = { ...prevOpenTabs };
      if (newOpenTabs[id]) {
        delete newOpenTabs[id];
      } else {
        newOpenTabs[id] = true;
      }
      return newOpenTabs;
    });
    setLastChangedFilter(filterName);
    setSelectedFilters((prevSelectedFilters) => {
      const newSelectedFilters = { ...prevSelectedFilters };
      
      if (newSelectedFilters[filterName]) {
        const existingIndex = newSelectedFilters[filterName].findIndex(
          (filter) => filter.label === filterValue
        );
        if (existingIndex > -1) {
          newSelectedFilters[filterName].splice(existingIndex, 1);
          if (newSelectedFilters[filterName].length === 0) {
            delete newSelectedFilters[filterName];
          }
        } else {
          newSelectedFilters[filterName].push({ label: filterValue, type: filterName });
        }
      } else {
        newSelectedFilters[filterName] = [{ label: filterValue, type: filterName }];
      }

      return newSelectedFilters;
    });
  };

  const removeFilter = (filterName, filterValue) => {
    setSelectedFilters((prevSelectedFilters) => {
      const newSelectedFilters = { ...prevSelectedFilters };
      
      if (filterName === 'price') {
        delete newSelectedFilters[filterName];
      } else {
        newSelectedFilters[filterName] = newSelectedFilters[filterName].filter(
          (filter) => filter.label !== filterValue
        );

        if (newSelectedFilters[filterName].length === 0) {
          delete newSelectedFilters[filterName];
        }
      }

      const checkbox = document.getElementById(`${filterName}-${filterValue}`);
      if (checkbox) {
        checkbox.checked = false;
      }
      
      return newSelectedFilters;
    });
  };
  const extractNumericValue = (value) => {
  if (!value) return value;
  const match = value.match(/\d+(\.\d+)?/);
  return match ? match[0] : value;
};
  const loadFiltros = async (extraFilters = {}) => {
    const currentGroups = searchListGroup.reduce((acc, group) => {
  acc[group.item] = group.checklist;
  return acc;
}, {});

    try {
      const categoria = params.get('producto');
      const response_filtros = await axiosInstance.get(
        '/empresas/caracteristicas_por_categoria/',
        {
          params: {
            categoria,
            ...extraFilters
          }
        }
      );
      const filtros = response_filtros.data;
      console.log(filtros)
      const marcaChecklist = [];
      const caracteristicaChecklist = [];
      const empresaChecklist = [];
      const modeloChecklist = [];
      const finalMarcaChecklist =
  lastChangedFilter === 'Marcas'
    ? currentGroups['Marcas'] || marcaChecklist
    : marcaChecklist;

const finalEmpresaChecklist =
  lastChangedFilter === 'Empresas'
    ? currentGroups['Empresas'] || empresaChecklist
    : empresaChecklist;

const finalModeloChecklist =
  lastChangedFilter === 'Modelo'
    ? currentGroups['Modelo'] || modeloChecklist
    : modeloChecklist;

const finalCaracteristicaChecklist =
  lastChangedFilter === 'Características'
    ? currentGroups['Características'] || caracteristicaChecklist
    : caracteristicaChecklist;

      let id = 1;
      Object.entries(filtros).forEach(([key, value]) => {
        Object.keys(value).forEach((subKey) => {
          const subValue = value[subKey];
          if (subKey === 'caracteristicas') {
            subValue.forEach((caracteristica) => {
              caracteristicaChecklist.push({
                id: id++,
                name: 'Características',
                label: caracteristica,
                type: 'checkbox',
              });
            });
          } else if (subKey === 'marcas') {
            subValue.forEach((marca) => {
              marcaChecklist.push({
                id: id++,
                name: 'Marcas',
                label: marca,
                type: 'checkbox',
              });
            });
          } else if (subKey === 'empresas') {
            subValue.forEach((empresa) => {
              empresaChecklist.push({
                id: id++,
                name: 'Empresas',
                label: empresa,
                type: 'checkbox',
              });
            });
          } else if (subKey === 'modelo_homologado') {
            subValue.forEach((modelo_homologado) => {
              modeloChecklist.push({
                id: id++,
                name: 'Modelo',
                label: modelo_homologado,
                type: 'checkbox',
              });
            });
          }
        });
      });
      
   setSearchListGroup([
  {
    id: 1,
    item: 'Marcas',
    checklist: finalMarcaChecklist,
  },
  {
    id: 2,
    item: 'Características',
    checklist: finalCaracteristicaChecklist,
  },
  {
    id: 3,
    item: 'Empresas',
    checklist: finalEmpresaChecklist,
  },
  {
    id: 4,
    item: 'Modelo',
    checklist: finalModeloChecklist,
  },
]);

    } catch (err) {
      console.error(err);
    }
  };
      const buildQueryParamsFromFilters = (filters) => {
  const query = {};

  if (filters['Marcas']?.length === 1) {
    query.marca = filters['Marcas'][0].label;
  }

  if (filters['Empresas']?.length === 1) {
    query.empresa = filters['Empresas'][0].label;
  }

  if (filters['Modelo']?.length === 1) {
    query.modelo_homologado = filters['Modelo'][0].label;
  }
  if (filters['Características']?.length === 1) {
    const rawCaracteristica = filters['Características'][0].label;
    query.caracteristica = extractNumericValue(rawCaracteristica);
  }


  return query;
};



  useEffect(() => {
  const queryParams = buildQueryParamsFromFilters(selectedFilters);
  loadFiltros(queryParams);
}, [selectedFilters]);

  const handleFilterSearchChange = (e, groupId) => {
    setFilterSearch({
      ...filterSearch,
      [groupId]: e.target.value.toLowerCase(),
    });
  };

  const handlePriceFilter = () => {
    setSelectedFilters((prevSelectedFilters) => {
      const newSelectedFilters = { ...prevSelectedFilters };
      newSelectedFilters.price = {
        min: minPrice || '',
        max: maxPrice || ''
      };
      return newSelectedFilters;
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (minPrice && maxPrice) {
      handlePriceFilter();
    }
  };
  const AdvancedSearchList = [
    { id: 1, item: 'Total', icon: 'fa-solid fa-cart-shopping', number: `(${numProductos})` },
  ];
  
  return (
    <>
      <div className="selected-filters">
        <ul>
          {Object.entries(selectedFilters).flatMap(([key, filters]) => {
            if (key === 'price') {
              return (
                <li key={key} className="selected-filter-item">
                  {`Precio: ${filters.min} - ${filters.max}`}
                  <button onClick={() => removeFilter(key)} className="remove-filter-btn">X</button>
                </li>
              );
            }
            return filters.map((filter, index) => (
              <li key={`${key}-${index}`} className="selected-filter-item">
                {filter.label}
                <button onClick={() => removeFilter(key, filter.label)} className="remove-filter-btn">X</button>
              </li>
            ));
          })}
        </ul>
      </div>
      <div className="listing-sidebar">
        <div className="widget">
          <div className="widget-search">
            <h5 className="title">Filtrar</h5>
            {/* <ul className="advanced-search-list">
              {AdvancedSearchList.map((val, index) => (
                <li key={index}>
                  <i className={val.icon}></i>
                  {val.item}
                  <span className="number">{val.number}</span>
                </li>
              ))}
            </ul> */}
          </div>
          <div className="price-filter-container" style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px', marginBottom: '15px' }}>
              <h5 style={{ marginBottom: '10px' }}>Precio:</h5>
              <Form onSubmit={handleSubmit}>
                <InputGroup>
                  <InputGroup.Text>$</InputGroup.Text>
                  <FormControl
                    type="number"
                    placeholder="Desde"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    style={{
                      fontSize: 12,
                      borderColor: submitted && !minPrice ? 'red' : '',
                    }}
                    required
                  />

                  <InputGroup.Text>$</InputGroup.Text>
                  <FormControl
                    type="number"
                    placeholder="Hasta"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    style={{
                      fontSize: 12,
                      borderColor: submitted && !maxPrice ? 'red' : '',
                    }}
                    required
                  />

                  <Button type="submit" variant="danger">
                    <i className="fas fa-arrow-right"></i>
                  </Button>
                </InputGroup>
              </Form>

          </div>
          <div className="filters-container">
            <div className="search-list-group">
              <ul className="list-group">
                {searchListGroup.map((val, index) => (
                  <li
                    key={index}
                    className="list-group-item"
                    onClick={() => {
                      setActive(val.id);
                      const filterElement = document.getElementById(`filter-${val.id}`);
                      const parentElement = filterElement.parentNode;
                      parentElement.scrollTop = 0;
                    }}
                  >
                    <Link
                      to={{
                        search: params.toString(),
                      }}
                      className={active === val.id ? 'active' : ''}
                      style={{fontWeight: 'bold'}}
                    >
                      {val.item}
                    </Link>
                    <ul id={`filter-${val.id}`} style={{ maxHeight: '300px', overflowY: 'auto' }}>
                      <div className="filter-search-container">
                        <input 
                          type="text" 
                          placeholder={`Buscar ${val.item.toLowerCase()}`} 
                          className="filter-search-input"
                          value={filterSearch[val.id] || ''}
                          onChange={(e) => handleFilterSearchChange(e, val.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        {filterSearch[val.id] && (
                          <button 
                            className="filter-search-clear"
                            onClick={() => handleFilterSearchChange({ target: { value: '' } }, val.id)}
                          >
                            <i className="fas fa-times" />
                          </button>
                        )}
                      </div>
                      {val.checklist
                        .filter((checkItem) =>
                          checkItem.label.toLowerCase().includes(filterSearch[val.id] || '')
                        )
                        .map((checkItem, index) => (
                          <li
                            key={index}
                            className={`list-group-item ${openTabs[checkItem.id] ? 'open' : 'closed'}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleTab(checkItem.id, checkItem.name, checkItem.label);
                            }}
                          >
                            <label 
                              htmlFor={`${checkItem.name}-${checkItem.label}-${checkItem.id}`} 
                              style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleTab(checkItem.id, checkItem.name, checkItem.label);
                              }}
                            >
                              <FormCheck
                                
                                name={checkItem.name}
                                type={checkItem.type}
                                id={`${checkItem.name}-${checkItem.label}`}
                                checked={selectedFilters[checkItem.name]?.some(
                                  (filter) => filter.label === checkItem.label
                                ) || false}
                              />
                              <span style={{ marginLeft: '10px' }}>{checkItem.label}</span>
                            </label>
                          </li>
                        ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>            
          </div>
        </div>
        
        <div className="widget-banner">
          <a href="https://hsa.company/" target='_blank'>
            <img className="img-fluid" src={bannerImg2} alt="HSA Import Data" />
          </a>
        </div>

        <div className="widget-banner">
          <a href="https://importdata.hsa.com.ec" target='_blank'>
            <img className="img-fluid" src={bannerImg1} alt="HSA Import Data" />
          </a>
        </div>
      </div>
    </>
  );
}

export default CarListingSidebar;
