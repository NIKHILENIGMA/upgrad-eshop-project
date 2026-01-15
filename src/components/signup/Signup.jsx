import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../common/AuthContext.jsx';

import {
  Box,
  Button,
  Container,
  TextField,
  Typography,
  Avatar,
  Link,
  Snackbar,
  Alert,
} from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Link as RLink } from 'react-router-dom';

const formInitialState = {
  email: '',
  password: '',
  firstName: '',
  lastName: '',
  confirmPassword: '',
  contactNumber: '',
};

const Signup = () => {
  const [formData, setFormData] = useState(
    formInitialState
  );
  const [toast, setToast] = useState({
    open: false,
    msg: '',
    type: 'info',
  });
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleCloseToast = () => {
    setToast({ ...toast, open: false });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    const success = await signup({
      ...formData,
    });
    if (success) {
      setToast({
        open: true,
        msg: 'Signup successful! Please log in.',
        type: 'success',
      });
      navigate('/login');
    } else {
      console.error('Signup failed');
      setToast({
        open: true,
        msg: 'Signup failed! Please try again.',
        type: 'error',
      });
    }
  };

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Avatar
          sx={{
            bgcolor: '#e91e63',
            mb: 1,
            width: 40,
            height: 40,
          }}
        >
          <LockOutlinedIcon fontSize="small" />
        </Avatar>

        {/* Title */}
        <Typography
          component="h1"
          variant="h6"
          sx={{ mb: 2 }}
        >
          Sign up
        </Typography>

        {/* Form */}
        <Box component="form" width="100%">
          <TextField
            fullWidth
            margin="normal"
            label="First Name *"
            value={formData.firstName}
            onChange={handleChange}
            id="firstName"
          />
          <TextField
            fullWidth
            margin="normal"
            label="Last Name *"
            value={formData.lastName}
            onChange={handleChange}
            id="lastName"
          />
          <TextField
            fullWidth
            margin="normal"
            label="Email Address *"
            value={formData.email}
            onChange={handleChange}
            id="email"
          />
          <TextField
            fullWidth
            margin="normal"
            label="Password *"
            type="password"
            value={formData.password}
            onChange={handleChange}
            id="password"
          />
          <TextField
            fullWidth
            margin="normal"
            label="Confirm Password *"
            type="password"
            value={formData.confirmPassword}
            onChange={handleChange}
            id="confirmPassword"
          />
          <TextField
            fullWidth
            margin="normal"
            label="Contact Number *"
            value={formData.contactNumber}
            onChange={handleChange}
            id="contactNumber"
          />

          {/* Button */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              mb: 2,
              py: 1.2,
              backgroundColor: '#3f51b5',
              '&:hover': {
                backgroundColor: '#303f9f',
              },
            }}
            onClick={handleSignup}
          >
            SIGN UP
          </Button>

          {/* Footer Link */}
          <Typography variant="body2" align="end">
            <RLink
              to="/login"
              style={{ textDecoration: 'none' }}
            >
              <Link underline="hover">
                Already have an account? Sign in
              </Link>
            </RLink>
          </Typography>
        </Box>
      </Box>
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
    </Container>
  );
};

export default Signup;
