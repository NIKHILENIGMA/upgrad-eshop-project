import {
  Box,
  TextField,
  Typography,
  Button,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';

export default function SelectAddress({
  addresses,
  setAddresses,
  selectedAddress,
  setSelectedAddress,
  onNext,
}) {
  const [form, setForm] = useState({
    name: '',
    contactNumber: '',
    street: '',
    city: '',
    state: '',
    landmark: '',
    zipCode: '',
  });

  const handleSaveAddress = () => {
    const newAddress = {
      ...form,
      id: Date.now().toString(),
    };
    setAddresses([...addresses, newAddress]);
    setSelectedAddress(newAddress);
    setForm({
      name: '',
      contactNumber: '',
      street: '',
      city: '',
      state: '',
      landmark: '',
      zipCode: '',
    });
  };

  return (
    <Box maxWidth={500} mx="auto">
      {/* Select Address */}
      <Typography fontWeight={600} mb={1}>
        Select Address
      </Typography>

      <TextField
        fullWidth
        select
        value={selectedAddress?.id || ''}
        onChange={(e) =>
          setSelectedAddress(
            addresses.find((a) => a.id === e.target.value)
          )
        }
      >
        <MenuItem value="">Select...</MenuItem>
        {addresses.map((addr) => (
          <MenuItem key={addr.id} value={addr.id}>
            {addr.name} → {addr.street}, {addr.city}
          </MenuItem>
        ))}
      </TextField>

      <Typography align="center" my={3}>
        -OR-
      </Typography>

      {/* Add Address */}
      <Typography variant="h6" align="center" mb={2}>
        Add Address
      </Typography>

      {Object.keys(form).map((key) => (
        <TextField
          key={key}
          label={key.replace(/([A-Z])/g, ' $1')}
          fullWidth
          required={key !== 'landmark'}
          sx={{ mb: 2 }}
          value={form[key]}
          onChange={(e) =>
            setForm({ ...form, [key]: e.target.value })
          }
        />
      ))}

      <Button
        fullWidth
        variant="contained"
        sx={{ mb: 2 }}
        onClick={handleSaveAddress}
      >
        SAVE ADDRESS
      </Button>

      <Box display="flex" justifyContent="flex-end">
        <Button variant="contained" onClick={onNext}>
          NEXT
        </Button>
      </Box>
    </Box>
  );
}
