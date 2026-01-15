import { useState } from 'react';
import {
  useNavigate,
  Link as RLink,
} from 'react-router-dom';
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

import { useAuth } from '../../common/AuthContext.jsx';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [toast, setToast] = useState({
    open: false,
    msg: '',
    type: 'info',
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleCloseToast = () => {
    setToast({ ...toast, open: false });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      setToast({
        open: true,
        msg: 'Login successful! Redirecting...',
        type: 'success',
      });
      setTimeout(() => navigate('/products'), 1000); // Redirect to products page on successful login
    } else {
      console.error('Login failed');
      setToast({
        open: true,
        msg: 'Login failed! Please check your credentials.',
        type: 'error',
      }); // Basic error handling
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
        {/* Lock Icon */}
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
          Sign in
        </Typography>

        {/* Form */}
        <Box component="form" width="100%">
          <TextField
            fullWidth
            margin="normal"
            label="Email Address *"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password *"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            onClick={handleLogin}
          >
            SIGN IN
          </Button>

          {/* Footer link */}
          <Typography
            variant="body2"
            align="left"
            sx={{ mb: 6 }}
          >
            Don&apos;t have an account?{' '}
            <RLink
              to="/signup"
              style={{ textDecoration: 'none' }}
            >
              <Link underline="hover">Sign Up</Link>
            </RLink>
          </Typography>
        </Box>

        {/* Copyright */}
        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
        >
          Copyright ©{' '}
          <Link color="inherit" href="#">
            upGrad
          </Link>{' '}
          2025.
        </Typography>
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

export default Login;
