import React, { useState } from 'react';
import Input from '@mui/material/Input';
import SearchIcon from '@mui/icons-material/Search';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../common/AuthContext.jsx';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import './Navbar.css';
import { Button } from '@mui/material';

const Navbar = () => {
  const { token, user, isAdmin, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSearch = () => {
    // Navigate to products page with search query
    navigate(`/products?search=${searchQuery}`);
  };

  return (
    <header className="navbar-root">
      <div className="navbar-logo">
        <Link to="/">
          <ShoppingCartIcon />
          upGrad E-shop
        </Link>
      </div>

      <div className="navbar-links">
        {token ? (
          <>
            <div className="search-bar">
              <Input
                type="text"
                placeholder="Search... "
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                className="search-bar-input"
                sx={{
                  '& input::placeholder': {
                    color: 'white', // Change the color
                    opacity: 1, // Ensure full opacity in Firefox
                  },
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none', // Removes the default border in all states
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline':
                    {
                      border: 'none', // Ensures it stays removed on focus
                    },
                }}
              />
              <SearchIcon
                onClick={handleSearch}
                style={{ cursor: 'pointer' }}
                className="search-icon"
              />
            </div>
            <Link to="/products" className="navbar-link">
              Home
            </Link>
            {isAdmin && (
              <Link
                to="/add-product"
                className="navbar-link"
              >
                Add Product
              </Link>
            )}
            <Button onClick={handleLogout}>Logout</Button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">
              Login
            </Link>
            <Link to="/signup" className="navbar-link">
              Sign Up
            </Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
