import AddIcon from '@mui/icons-material/Add';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import { Box, Typography, IconButton, ButtonGroup, Button } from '@mui/material';
import { useCart } from '../../contexts/CartContext';

type CartItemType = {
  dish: {
    _id: string;
    title: string;
    description: string;
    price: number;
    photo: string;
  };
  quantity: number;
};

type CartItemProps = {
  item: CartItemType;
};

const CartItem = ({ item }: CartItemProps) => {
  const { updateQuantity, removeItem } = useCart();
  const { dish, quantity } = item;

  return (
    <Box
      sx={
        {
          display: 'flex',
          gap: 2,
          p: 1.5,
          backgroundColor: '#363636',
          borderRadius: 2,
        }
      }
    >
      { /* Image */ }
      <Box
        sx={
          {
            width: 80,
            height: 80,
            borderRadius: 2,
            overflow: 'hidden',
            flexShrink: 0,
          }
        }
      >
        <Box
          component="img"
          src={ dish.photo || '/placeholder-dish.jpg' }
          alt={ dish.title }
          sx={
            {
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }
          }
          onError={
            (e: React.SyntheticEvent<HTMLImageElement>) => {
              e.currentTarget.src = 'https://via.placeholder.com/80x80?text=Dish';
            }
          }
        />
      </Box>

      { /* Info */ }
      <Box sx={ { flexGrow: 1, display: 'flex', flexDirection: 'column' } }>
        <Box sx={ { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' } }>
          <Typography variant="body1" fontWeight={ 600 } sx={ { pr: 1 } }>
            { dish.title }
          </Typography>
          <IconButton
            size="small"
            onClick={ () => removeItem(dish._id) }
            sx={ { color: '#ff5252', ml: 'auto' } }
          >
            <DeleteOutlineIcon fontSize="small" />
          </IconButton>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
          { dish.price.toFixed(2) } грн
        </Typography>

        <Box
          sx={
            {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 'auto',
            }
          }
        >
          <ButtonGroup size="small" sx={ { backgroundColor: '#2d2d2d', borderRadius: 1 } }>
            <Button
              onClick={ () => updateQuantity(dish._id, quantity - 1) }
              sx={
                {
                  minWidth: 32,
                  borderColor: '#404040',
                  '&:hover': { borderColor: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                }
              }
            >
              <RemoveIcon fontSize="small" />
            </Button>
            <Button
              disabled
              sx={
                {
                  minWidth: 40,
                  borderColor: '#404040',
                  color: '#fff !important',
                  fontWeight: 600,
                }
              }
            >
              { quantity }
            </Button>
            <Button
              onClick={ () => updateQuantity(dish._id, quantity + 1) }
              sx={
                {
                  minWidth: 32,
                  borderColor: '#404040',
                  '&:hover': { borderColor: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                }
              }
            >
              <AddIcon fontSize="small" />
            </Button>
          </ButtonGroup>

          <Typography variant="body1" fontWeight={ 600 } color="primary">
            { (dish.price * quantity).toFixed(2) } грн
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default CartItem;
