import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../common/AuthContext.jsx';
import {
  Box,
  Grid,
  Typography,
  Chip,
  TextField,
  Button,
} from '@mui/material';

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();

  const fetchProductDetails = useCallback(async () => {
    try {
      const response = await axios.get(
        `https://dev-project-ecommerce.upgrad.dev/api/products/${id}`,
        {
          headers: {
            'x-auth-token': token,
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
  }, [id, token]);

  useEffect(() => {
    fetchProductDetails();
  }, [id, token, navigate]);

  const handlePlaceOrder = () => {
    // Navigate to the order page with product and quantity
    navigate(`/order?productId=${id}&quantity=${quantity}`);
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <Box px={6} py={5}>
      <Grid container spacing={6}>
        {/* Image Section */}
        <Grid item xs={12} md={5}>
          <Box
            component="img"
            src={
              product.imageUrl ||
              'https://via.placeholder.com/400x400?text=No+Image'
            }
            alt={product.name}
            sx={{
              width: '100%',
              maxHeight: 420,
              objectFit: 'contain',
            }}
          />
        </Grid>

        {/* Details Section */}
        <Grid item xs={12} md={7}>
          {/* Name + Quantity */}
          <Box display="flex" alignItems="center" gap={2}>
            <Typography variant="h4" fontWeight={600}>
              {product.name}
            </Typography>

            <Chip
              label={`Available Quantity : ${product.availableItems}`}
              color="primary"
              size="small"
            />
          </Box>

          {/* Category */}
          <Typography mt={2} color="text.secondary">
            Category: <strong>{product.category}</strong>
          </Typography>

          {/* Description */}
          <Typography mt={2} color="text.secondary">
            {product.description}
          </Typography>

          {/* Price */}
          <Typography
            mt={3}
            variant="h5"
            fontWeight={600}
            color="error"
          >
            ₹ {product.price}
          </Typography>

          {/* Quantity Input */}
          <Box mt={4} width={240}>
            <TextField
              fullWidth
              label="Enter Quantity *"
              type="number"
              defaultValue={1}
              inputProps={{
                min: 1,
                max: product.availableItems,
              }}
            />
          </Box>

          {/* CTA */}
          <Box mt={3}>
            <Button
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.2,
              }}
              onClick={handlePlaceOrder}
            >
              PLACE ORDER
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProductDetails;
