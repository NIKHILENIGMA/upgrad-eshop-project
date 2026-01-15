import {
  Box,
  Tabs,
  Tab,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Select,
  MenuItem,
  IconButton,
  Snackbar,
  Alert,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { useMemo, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../common/AuthContext.jsx';
import { CATEGORIES as categories } from '../../constants/product.js';
import ConfirmDeleteDialog from '../confirm-delete-dialog/ConfirmDeleteDialog.jsx';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] =
    useState('ALL');
  const [sortBy, setSortBy] = useState('');
  const [deleteProductId, setDeleteProductId] =
    useState(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] =
    useState(false);
  const [toast, setToast] = useState({
    open: false,
    msg: '',
    type: 'info',
  });

  const { token, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fetchProducts = async () => {
    try {
      const searchParams = new URLSearchParams(
        location.search
      );
      const searchQuery = searchParams.get('search') || '';
      const categoryQuery =
        searchParams.get('category') || '';

      let url = `https://dev-project-ecommerce.upgrad.dev/api/products?`;
      if (searchQuery) {
        url += `search=${searchQuery}&`;
      }
      if (categoryQuery && categoryQuery !== 'ALL') {
        url += `category=${categoryQuery}`;
      }

      const response = await axios.get(url, {
        headers: {
          'x-auth-token': token,
        },
      });
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    }
  };

  // Fetch products on mount and when location changes
  useEffect(() => {
    fetchProducts();
  }, [token, navigate, location.search]);

  // Open delete confirmation dialog
  const openDeleteDialog = (productId) => {
    setDeleteProductId(productId);
    setIsDeleteDialogOpen(true);
  };

  // Close delete confirmation dialog
  const handleCloseDialog = () => {
    setDeleteProductId(null);
    setIsDeleteDialogOpen(false);
  };

  // Delete product handler
  const handleConfirmDelete = async () => {
    try {
      await axios.delete(
        `https://dev-project-ecommerce.upgrad.dev/api/products/${deleteProductId}`,
        {
          headers: { 'x-auth-token': token },
        }
      );
      setToast({
        open: true,
        msg: `Product ${products.find((p) => p.id === deleteProductId)?.name} deleted successfully`,
        type: 'success',
      });
      // Close dialog and refetch products
      handleCloseDialog();
      fetchProducts();
    } catch (error) {
      console.error('Failed to delete product:', error);
      setToast({
        open: true,
        msg: `Failed to delete product: ${error.message}`,
        type: 'error',
      });
    }
  };

  // Filter and sort products based on category and sort option
  const filteredProducts = useMemo(() => {
    let list =
      activeCategory === 'ALL'
        ? products
        : products.filter(
            (p) =>
              p.category?.toUpperCase() === activeCategory
          );

    if (sortBy === 'priceLow') {
      list = [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'priceHigh') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'newest') {
      list = [...list].sort(
        (a, b) =>
          new Date(b.updatedAt) - new Date(a.updatedAt)
      );
    }

    return list;
  }, [products, activeCategory, sortBy]);

  return (
    <Box px={4} py={3}>
      {/* Category Tabs */}
      <Tabs
        value={activeCategory}
        onChange={(_, value) => setActiveCategory(value)}
        sx={{ mb: 3 }}
      >
        {categories.map((cat) => (
          <Tab
            key={cat}
            value={cat}
            label={cat}
            sx={{ textTransform: 'none' }}
          />
        ))}
      </Tabs>

      {/* Sort */}
      <Box mb={3} display="flex" alignItems="center">
        <Typography mr={2}>Sort By:</Typography>
        <Select
          size="small"
          value={sortBy}
          displayEmpty
          onChange={(e) => setSortBy(e.target.value)}
          sx={{ width: 200 }}
        >
          <MenuItem value="">
            <em>Select...</em>
          </MenuItem>
          <MenuItem value="priceLow">
            Price: Low to High
          </MenuItem>
          <MenuItem value="priceHigh">
            Price: High to Low
          </MenuItem>
          <MenuItem value="newest">Newest First</MenuItem>
        </Select>
      </Box>

      {/* Products Grid */}
      <Grid container spacing={4}>
        {filteredProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={
                  product.imageUrl ||
                  'https://via.placeholder.com/300x200?text=No+Image'
                }
                alt={product.name}
                sx={{ objectFit: 'contain', p: 2 }}
              />

              <CardContent sx={{ flexGrow: 1 }}>
                <Typography fontWeight={600}>
                  {product.name}
                </Typography>

                <Typography color="text.secondary" mb={1}>
                  ₹ {product.price}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                  }}
                >
                  {product.description}
                </Typography>
              </CardContent>

              {/* Actions */}
              <Box
                px={2}
                pb={2}
                display="flex"
                alignItems="center"
                justifyContent="space-between"
              >
                <Button
                  variant="contained"
                  size="small"
                  onClick={() =>
                    navigate(`/products/${product.id}`)
                  }
                >
                  BUY
                </Button>

                {isAdmin && (
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() =>
                        navigate(
                          `/products/edit/${product.id}`
                        )
                      }
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() =>
                        openDeleteDialog(product.id)
                      }
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      <ConfirmDeleteDialog
        open={isDeleteDialogOpen}
        onCancel={handleCloseDialog}
        onConfirm={handleConfirmDelete}
      />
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

export default Products;
