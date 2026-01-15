import React, {
  useState,
  useEffect,
  useCallback,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  CircularProgress,
  Box,
  Snackbar,
  Alert,
} from '@mui/material';
import { useAuth } from '../../common/AuthContext.jsx';
import SelectAddress from '../../common/SelectAddress.jsx';
import ConfirmOrder from '../../common/ConfirmOrder.jsx';

const steps = [
  'Product Details',
  'Address Details',
  'Confirm Order',
];

const Order = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] =
    useState(null);
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    open: false,
    msg: '',
    type: 'info',
  });

  const { token } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const searchParams = new URLSearchParams(
      location.search
    );
    const productIdParam = searchParams.get('productId');
    const quantityParam = searchParams.get('quantity');

    if (productIdParam) {
      setQuantity(parseInt(quantityParam) || 1);
      fetchProductDetails(productIdParam);
    }

    fetchAddresses();
  }, [token, location.search]);

  const fetchProductDetails = useCallback(
    async (productIdParam) => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://dev-project-ecommerce.upgrad.dev/api/products/${productIdParam}`,
          {
            headers: { 'x-auth-token': token },
          }
        );
        setProduct(response.data);
      } catch (error) {
        console.error(
          'Failed to fetch product details:',
          error
        );
        setToast({
          open: true,
          msg: 'Failed to load product details',
          type: 'error',
        });
      } finally {
        setLoading(false);
      }
    },
    [token]
  );

  const fetchAddresses = useCallback(async () => {
    try {
      const response = await axios.get(
        'https://dev-project-ecommerce.upgrad.dev/api/addresses',
        {
          headers: { 'x-auth-token': token },
        }
      );
      setAddresses(response.data);
    } catch (error) {
      console.error('Failed to fetch addresses:', error);
    }
  }, [token]);

  const handleNext = () => {
    if (!selectedAddress && activeStep === 1) {
      setToast({
        open: true,
        msg: 'Please select or create an address!',
        type: 'error',
      });
      return;
    }
    setActiveStep(activeStep + 1);
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handlePlaceOrder = async () => {
    try {
      await axios.post(
        'https://dev-project-ecommerce.upgrad.dev/api/orders',
        {
          product: product.id,
          address: selectedAddress.id,
          quantity: quantity,
        },
        {
          headers: { 'x-auth-token': token },
        }
      );
      setToast({
        open: true,
        msg: 'Order placed successfully!',
        type: 'success',
      });
      setTimeout(() => {
        navigate('/products');
      }, 1500);
    } catch (error) {
      console.error('Failed to place order:', error);
      setToast({
        open: true,
        msg: 'Failed to place order. Please try again.',
        type: 'error',
      });
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="80vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box px={6} py={4}>
      {/* Stepper */}
      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      {/* Step 0: Product Details (Read-only) */}
      {activeStep === 0 && product && (
        <Box>
          <Typography variant="h6" mb={2}>
            Product Details
          </Typography>
          <Typography>
            Product: <strong>{product.name}</strong>
          </Typography>
          <Typography>
            Category: <strong>{product.category}</strong>
          </Typography>
          <Typography>
            Quantity: <strong>{quantity}</strong>
          </Typography>
          <Typography variant="h6" color="error" mt={2}>
            Total: ₹ {product.price * quantity}
          </Typography>
          <Box
            mt={3}
            display="flex"
            justifyContent="flex-end"
          >
            <Button
              variant="contained"
              onClick={handleNext}
            >
              NEXT
            </Button>
          </Box>
        </Box>
      )}

      {/* Step 1: Address Details */}
      {activeStep === 1 && (
        <SelectAddress
          addresses={addresses}
          setAddresses={setAddresses}
          selectedAddress={selectedAddress}
          setSelectedAddress={setSelectedAddress}
          onNext={handleNext}
        />
      )}

      {/* Step 2: Confirm Order */}
      {activeStep === 2 && product && (
        <ConfirmOrder
          product={product}
          quantity={quantity}
          address={selectedAddress}
          onPlaceOrder={handlePlaceOrder}
          onBack={handleBack}
        />
      )}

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

export default Order;
