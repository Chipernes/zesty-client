import AddIcon from '@mui/icons-material/Add';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import CloseIcon from '@mui/icons-material/Close';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Box,
  Typography,
  Button,
  Chip,
  IconButton,
  Dialog,
  DialogContent,
  Alert,
} from '@mui/material';
import { useCart } from '../../contexts/CartContext';
import { Dish, DishStatus } from '../../generated/zesty.types';

type DishDetailsDialogProps = {
  dish: Dish | null;
  open: boolean;
  onClose: () => void;
};

const getStatusInfo = (status: DishStatus) => {
  switch (status) {
    case DishStatus.SPECIAL:
      return { label: 'Спеціальна страва', color: '#ffd700', textColor: '#000' };
    case DishStatus.SEASONAL:
      return { label: 'Сезонна страва', color: '#4caf50', textColor: '#fff' };
    case DishStatus.OUT_OF_STOCK:
      return { label: 'Тимчасово відсутня', color: '#ff5252', textColor: '#fff' };
    case DishStatus.COMING_SOON:
      return { label: 'Скоро в меню', color: '#3b82f6', textColor: '#fff' };
    default:
      return null;
  }
};

const DishDetailsDialog = ({ dish, open, onClose }: DishDetailsDialogProps) => {
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();

  if (!dish) return null;

  const isAvailable = dish.status === DishStatus.AVAILABLE
    || dish.status === DishStatus.SPECIAL
    || dish.status === DishStatus.SEASONAL;

  const inCart = isInCart(dish._id);
  const quantity = getItemQuantity(dish._id);
  const statusInfo = getStatusInfo(dish.status);

  const handleAddToCart = () => {
    addItem(dish, 1);
  };

  return (
    <Dialog
      open={ open }
      onClose={ onClose }
      maxWidth="md"
      fullWidth
      PaperProps={
        {
          sx: {
            backgroundColor: '#2b2b2b',
            borderRadius: '16px',
            maxHeight: '90vh',
          },
        }
      }
    >
      <Box
        sx={
          {
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
          }
        }
      >
        <IconButton
          onClick={ onClose }
          sx={
            {
              color: '#fff',
              backgroundColor: 'rgba(0,0,0,0.5)',
              '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
            }
          }
        >
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent sx={ { p: 0 } }>
        <Box sx={ { display: 'flex', flexDirection: { xs: 'column', md: 'row' } } }>
          { /* Image */ }
          <Box
            sx={
              {
                position: 'relative',
                width: { xs: '100%', md: '50%' },
                flexShrink: 0,
              }
            }
          >
            <Box
              component="img"
              src={ dish.photo || 'https://via.placeholder.com/600x400?text=Dish' }
              alt={ dish.title }
              sx={
                {
                  width: '100%',
                  height: { xs: 250, md: 400 },
                  objectFit: 'cover',
                }
              }
              onError={
                (e: React.SyntheticEvent<HTMLImageElement>) => {
                  e.currentTarget.src = 'https://via.placeholder.com/600x400?text=Dish';
                }
              }
            />
            {
              statusInfo && (
                <Chip
                  label={ statusInfo.label }
                  sx={
                    {
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      backgroundColor: statusInfo.color,
                      color: statusInfo.textColor,
                      fontWeight: 600,
                    }
                  }
                />
              )
            }
          </Box>

          { /* Info */ }
          <Box
            sx={
              {
                flex: 1,
                p: 3,
                display: 'flex',
                flexDirection: 'column',
              }
            }
          >
            { /* Category */ }
            <Typography
              variant="body2"
              sx={ { color: '#ff701b', fontWeight: 600, mb: 1 } }
            >
              { dish.menu?.title }
            </Typography>

            { /* Title */ }
            <Typography
              variant="h4"
              sx={ { color: '#fff', fontWeight: 700, mb: 2 } }
            >
              { dish.title }
            </Typography>

            { /* Price */ }
            <Typography
              variant="h5"
              sx={ { color: '#ff701b', fontWeight: 700, mb: 3 } }
            >
              { dish.price.toFixed(2) } грн
            </Typography>

            { /* Description */ }
            <Typography
              sx={
                {
                  color: '#999',
                  mb: 3,
                  lineHeight: 1.8,
                  flex: 1,
                }
              }
            >
              { dish.description }
            </Typography>

            { /* Meta info */ }
            <Box sx={ { display: 'flex', gap: 3, mb: 3, flexWrap: 'wrap' } }>
              {
                dish.weight && (
                  <Box>
                    <Typography sx={ { color: '#666', fontSize: '0.75rem' } }>
                    Вага
                    </Typography>
                    <Typography sx={ { color: '#fff', fontWeight: 600 } }>
                      { dish.weight } г
                    </Typography>
                  </Box>
                )
              }
              {
                dish.calories && (
                  <Box>
                    <Typography sx={ { color: '#666', fontSize: '0.75rem' } }>
                    Калорії
                    </Typography>
                    <Typography sx={ { color: '#fff', fontWeight: 600 } }>
                      { dish.calories } ккал
                    </Typography>
                  </Box>
                )
              }
              {
                dish.preparationTime && (
                  <Box>
                    <Typography sx={ { color: '#666', fontSize: '0.75rem' } }>
                    Час приготування
                    </Typography>
                    <Typography sx={ { color: '#fff', fontWeight: 600 } }>
                      { dish.preparationTime } хв
                    </Typography>
                  </Box>
                )
              }
            </Box>

            { /* Actions */ }
            <Box sx={ { mt: 'auto' } }>
              {
                isAvailable ? (
                  inCart ? (
                    <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                      <Box
                        sx={
                          {
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1,
                            backgroundColor: '#363636',
                            borderRadius: 2,
                            p: 0.5,
                          }
                        }
                      >
                        <IconButton
                          onClick={ () => updateQuantity(dish._id, quantity - 1) }
                          sx={ { '&:hover': { backgroundColor: '#404040' } } }
                        >
                          <RemoveIcon sx={ { color: '#fff' } } />
                        </IconButton>
                        <Typography
                          sx={
                            {
                              minWidth: 40,
                              textAlign: 'center',
                              fontWeight: 600,
                              fontSize: '1.2rem',
                              color: '#fff',
                            }
                          }
                        >
                          { quantity }
                        </Typography>
                        <IconButton
                          onClick={ () => updateQuantity(dish._id, quantity + 1) }
                          sx={ { '&:hover': { backgroundColor: '#404040' } } }
                        >
                          <AddIcon sx={ { color: '#fff' } } />
                        </IconButton>
                      </Box>
                      <Typography variant="h6" fontWeight={ 600 } sx={ { color: '#ff701b' } }>
                        { (dish.price * quantity).toFixed(2) } грн
                      </Typography>
                    </Box>
                  ) : (
                    <Button
                      variant="contained"
                      size="large"
                      fullWidth
                      startIcon={ <AddShoppingCartIcon /> }
                      onClick={ handleAddToCart }
                      sx={ { py: 1.5 } }
                    >
                    Додати до кошика
                    </Button>
                  )
                ) : (
                  <Alert severity="warning">
                  Ця страва наразі недоступна для замовлення
                  </Alert>
                )
              }
            </Box>
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default DishDetailsDialog;
