import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from '@mui/material';

export default function ConfirmDeleteDialog({
  open,
  title = 'Confirm deletion of product!',
  description = 'Are you sure you want to delete the product?',
  onConfirm,
  onCancel,
}) {
  return (
    <Dialog
      open={open}
      onClose={onCancel}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: 600 }}>
        {title}
      </DialogTitle>

      <DialogContent>
        <Typography color="text.secondary">
          {description}
        </Typography>
      </DialogContent>

      <DialogActions sx={{ pr: 3, pb: 2 }}>
        <Button variant="contained" onClick={onConfirm}>
          OK
        </Button>
        <Button variant="outlined" onClick={onCancel}>
          CANCEL
        </Button>
      </DialogActions>
    </Dialog>
  );
}
