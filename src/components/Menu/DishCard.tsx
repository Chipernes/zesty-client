import AddIcon from '@mui/icons-material/Add';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Card,
  CardContent,
  CardMedia,
  CardActions,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import { Dish, DishStatus } from '../../generated/zesty.types';

type DishCardProps = {
  dish: Dish;
};

const getStatusChip = (status: DishStatus) => {
  switch (status) {
    case DishStatus.SPECIAL:
      return <Chip label="Спеціальна" size="small" sx={ { backgroundColor: '#ffd700', color: '#000' } } />;
    case DishStatus.SEASONAL:
      return <Chip label="Сезонна" size="small" sx={ { backgroundColor: '#4caf50' } } />;
    case DishStatus.OUT_OF_STOCK:
      return <Chip label="Немає в наявності" size="small" sx={ { backgroundColor: '#ff5252' } } />;
    case DishStatus.COMING_SOON:
      return <Chip label="Скоро" size="small" sx={ { backgroundColor: '#3b82f6' } } />;
    default:
      return null;
  }
};

const DishCard = ({ dish }: DishCardProps) => {
  const navigate = useNavigate();
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();

  const isAvailable = dish.status === DishStatus.AVAILABLE || dish.status === DishStatus.SPECIAL || dish.status === DishStatus.SEASONAL;
  const inCart = isInCart(dish._id);
  const quantity = getItemQuantity(dish._id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem(dish, 1);
  };

  const handleUpdateQuantity = (e: React.MouseEvent, delta: number) => {
    e.stopPropagation();
    updateQuantity(dish._id, quantity + delta);
  };

  return (
    <Card
      onClick={ () => navigate(`/menu/${dish._id}`) }
      sx={
        {
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          position: 'relative',
          opacity: isAvailable ? 1 : 0.7,
        }
      }
    >
      { /* Status chip */ }
      {
        dish.status !== DishStatus.AVAILABLE && (
          <Box sx={ { position: 'absolute', top: 12, left: 12, zIndex: 1 } }>
            { getStatusChip(dish.status) }
          </Box>
        )
      }

      { /* Image */ }
      <CardMedia
        component="img"
        height="200"
        image={ dish.photo || 'https://via.placeholder.com/400x200?text=Dish' }
        alt={ dish.title }
        sx={ { objectFit: 'cover' } }
        onError={
          (e: React.SyntheticEvent<HTMLImageElement>) => {
            e.currentTarget.src = 'https://via.placeholder.com/400x200?text=Dish';
          }
        }
      />

      { /* Content */ }
      <CardContent sx={ { flexGrow: 1, pb: 1 } }>
        <Typography
          variant="body2"
          color="primary"
          sx={ { mb: 0.5, fontWeight: 500 } }
        >
          { dish.menu?.title }
        </Typography>
        <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 1 } }>
          { dish.title }
        </Typography>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={
            {
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }
          }
        >
          { dish.description }
        </Typography>
      </CardContent>

      { /* Actions */ }
      <CardActions sx={ { px: 2, pb: 2, pt: 0, justifyContent: 'space-between' } }>
        <Typography variant="h6" fontWeight={ 700 } color="primary">
          { dish.price.toFixed(2) } грн
        </Typography>

        {
          isAvailable && (
            inCart ? (
              <Box sx={ { display: 'flex', alignItems: 'center', gap: 0.5 } }>
                <IconButton
                  size="small"
                  onClick={ (e) => handleUpdateQuantity(e, -1) }
                  sx={
                    {
                      backgroundColor: '#363636',
                      '&:hover': { backgroundColor: '#404040' },
                    }
                  }
                >
                  <RemoveIcon fontSize="small" />
                </IconButton>
                <Typography sx={ { minWidth: 24, textAlign: 'center', fontWeight: 600 } }>
                  { quantity }
                </Typography>
                <IconButton
                  size="small"
                  onClick={ (e) => handleUpdateQuantity(e, 1) }
                  sx={
                    {
                      backgroundColor: '#363636',
                      '&:hover': { backgroundColor: '#404040' },
                    }
                  }
                >
                  <AddIcon fontSize="small" />
                </IconButton>
              </Box>
            ) : (
              <Button
                variant="contained"
                size="small"
                startIcon={ <AddShoppingCartIcon /> }
                onClick={ handleAddToCart }
              >
              Додати
              </Button>
            )
          )
        }
      </CardActions>
    </Card>
  );
};

export default DishCard;
