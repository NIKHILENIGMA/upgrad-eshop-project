import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const CategoryTabs = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] =
    useState('ALL');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(
          'https://dev-project-ecommerce.upgrad.dev/api/products/categories'
        );
        setCategories(['ALL', ...response.data]);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryChange = (event, newCategory) => {
    if (newCategory !== null) {
      setSelectedCategory(newCategory);
      navigate(`/products?category=${newCategory}`);
    }
  };

  return (
    <ToggleButtonGroup
      value={selectedCategory}
      exclusive
      onChange={handleCategoryChange}
      aria-label="product categories"
    >
      {categories.map((category) => (
        <ToggleButton
          key={category}
          value={category}
          aria-label={category}
        >
          {category}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
};

export default CategoryTabs;
