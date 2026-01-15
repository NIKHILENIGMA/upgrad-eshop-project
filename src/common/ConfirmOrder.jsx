import {
  Box,
  Grid,
  Typography,
  Button,
  Card,
} from '@mui/material';

export default function ConfirmOrder({
  product,
  quantity,
  address,
  onPlaceOrder,
  onBack,
}) {
  return (
    <Grid container spacing={3}>
      {/* Product */}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h5">
            {product.name}
          </Typography>
          <Typography>Quantity: {quantity}</Typography>
          <Typography>
            Category: <strong>{product.category}</strong>
          </Typography>
          <Typography mt={2} color="error" fontSize={18}>
            Total Price : ₹ {product.price * quantity}
          </Typography>
        </Card>
      </Grid>

      {/* Address */}
      <Grid item xs={12} md={6}>
        <Card sx={{ p: 3 }}>
          <Typography variant="h5">
            Address Details :
          </Typography>
          <Typography>{address.name}</Typography>
          <Typography>
            Contact Number: {address.contactNumber}
          </Typography>
          <Typography>{address.street}</Typography>
          <Typography>{address.city}</Typography>
          <Typography>{address.state}</Typography>
          <Typography>{address.zipCode}</Typography>
        </Card>
      </Grid>

      {/* Actions */}
      <Grid
        item
        xs={12}
        display="flex"
        justifyContent="center"
        gap={2}
      >
        <Button onClick={onBack}>BACK</Button>
        <Button variant="contained" onClick={onPlaceOrder}>
          PLACE ORDER
        </Button>
      </Grid>
    </Grid>
  );
}
