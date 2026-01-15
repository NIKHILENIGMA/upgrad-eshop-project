import { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Snackbar,
  Alert,
  MenuItem,
} from '@mui/material';
import axios from 'axios';
import { useAuth } from '../../common/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [product, setProduct] = useState({
    name: '',
    category: '',
    manufacturer: '',
    availableItems: '',
    price: '',
    imageUrl: '',
    description: '',
  });
  const [toast, setToast] = useState({
    open: false,
    msg: '',
    type: 'info',
  });
  const { token } = useAuth();
  const navigate = useNavigate();

  const handleChange = (field) => (e) => {
    setProduct({ ...product, [field]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        name: product.name,
        category: product.category,
        manufacturer: product.manufacturer,
        description: product.description,
        price: parseFloat(product.price),
        availableItems: parseInt(
          product.availableItems,
          10
        ),
      };
      await axios.post(
        'https://dev-project-ecommerce.upgrad.dev/api/products',
        payload,
        {
          headers: { 'x-auth-token': token },
        }
      );
      setToast({
        open: true,
        msg: `Product ${product.name} added successfully`,
        type: 'success',
      });
      setProduct({
        name: '',
        category: '',
        manufacturer: '',
        availableItems: '',
        price: '',
        imageUrl: '',
        description: '',
      });
      setTimeout(() => {
        navigate('/products');
      }, 1500);
    } catch (error) {
      setToast({
        open: true,
        msg: `Failed to add product: ${error.message}`,
        type: 'error',
      });
    }
  };

  const CATEGORIES = [
    'Electronics',
    'Clothing',
    'Books',
    'Home Appliances',
  ];

  return (
    <Box
      maxWidth={420}
      mx="auto"
      mt={6}
      display="flex"
      flexDirection="column"
    >
      <Typography variant="h5" align="center" mb={3}>
        Add Product
      </Typography>

      <TextField
        label="Name *"
        value={product.name}
        onChange={handleChange('name')}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Category *"
        select
        value={product.category}
        onChange={handleChange('category')}
        sx={{ mb: 2 }}
      >
        {CATEGORIES.map((cat) => (
          <MenuItem key={cat} value={cat}>
            {cat}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="Manufacturer *"
        value={product.manufacturer}
        onChange={handleChange('manufacturer')}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Available Items *"
        type="number"
        value={product.availableItems}
        onChange={handleChange('availableItems')}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Price *"
        type="number"
        value={product.price}
        onChange={handleChange('price')}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Image URL"
        value={product.imageUrl}
        onChange={handleChange('imageUrl')}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Product Description"
        multiline
        rows={3}
        value={product.description}
        onChange={handleChange('description')}
        sx={{ mb: 3 }}
      />

      <Button
        variant="contained"
        size="large"
        onClick={handleSubmit}
      >
        SAVE PRODUCT
      </Button>

      {/* Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <Alert severity={toast.type} variant="filled">
          {toast.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddProduct;
