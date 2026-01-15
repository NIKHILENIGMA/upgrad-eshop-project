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
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const CATEGORIES = [
  'Apparel',
  'Electronics',
  'Personal Care',
  'Furniture',
];

export default function ProductForm() {
  const params = useParams();
  const { productId } = params;
  const navigate = useNavigate();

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

  const handleChange = (field) => (e) => {
    setProduct({ ...product, [field]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      // Clean payload to send to API
      const payload = {
        name: product.name,
        category: product.category,
        manufacturer: product.manufacturer,
        availableItems: parseInt(
          product.availableItems,
          10
        ),
        price: parseFloat(product.price),
        description: product.description,
        id: productId, // Add product ID for update requests
      };

      const response = await axios.put(
        `https://dev-project-ecommerce.upgrad.dev/api/products/${productId}`,
        payload,
        {
          headers: {
            'x-auth-token': localStorage.getItem('token'),
          },
        }
      );

      const productName =
        response.data?.name || product.name;
      setToast({
        open: true,
        msg: `Product ${productName} modified successfully`,
        type: 'success',
      });

      setTimeout(() => {
        navigate('/products');
      }, 1500);
    } catch (error) {
      console.error(`Failed to modify product:`, error);
      setToast({
        open: true,
        msg:
          error.response?.data?.message ||
          `Failed to modify product`,
        type: 'error',
      });
    }
  };

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(
          `https://dev-project-ecommerce.upgrad.dev/api/products/${productId}`,
          {
            headers: {
              'x-auth-token': localStorage.getItem('token'),
            },
          }
        );
        setProduct(response.data);
      } catch (error) {
        console.error(
          'Failed to fetch product details:',
          error
        );
      }
    };

    if (productId) {
      // Ensure productId exists before fetching
      fetchProductDetails();
    }
  }, [productId]); // productId is the only dependency as it determines if we are in modify mode

  return (
    <Box
      maxWidth={420}
      mx="auto"
      mt={6}
      display="flex"
      flexDirection="column"
    >
      <Typography variant="h5" align="center" mb={3}>
        Modify Product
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
        MODIFY PRODUCT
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
}
