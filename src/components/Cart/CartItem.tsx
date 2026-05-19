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
      <Box sx={ { flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column', overflow: 'hidden' } }>
        <Box sx={ { display: 'flex', alignItems: 'flex-start', gap: 1 } }>
          <Typography
            variant="body2"
            fontWeight={ 600 }
            sx={
              {
                flex: 1,
                minWidth: 0,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }
            }
          >
            { dish.title }
          </Typography>
          <IconButton
            size="small"
            onClick={ () => removeItem(dish._id) }
            sx={ { color: '#ff5252', flexShrink: 0, p: 0.25 } }
          >
            <DeleteOutlineIcon sx={ { fontSize: 18 } } />
          </IconButton>
        </Box>

        <Typography variant="body2" color="text.secondary" sx={ { mb: 1, fontSize: '0.8rem' } }>
          { dish.price.toFixed(2) } грн
        </Typography>

        <Box
          sx={
            {
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mt: 'auto',
              gap: 1,
            }
          }
        >
          <ButtonGroup size="small" sx={ { backgroundColor: '#2d2d2d', borderRadius: 1 } }>
            <Button
              onClick={ () => updateQuantity(dish._id, quantity - 1) }
              sx={
                {
                  minWidth: 26,
                  px: 0.5,
                  borderColor: '#404040',
                  '&:hover': { borderColor: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                }
              }
            >
              <RemoveIcon sx={ { fontSize: 16 } } />
            </Button>
            <Button
              disabled
              sx={
                {
                  minWidth: 28,
                  px: 0.5,
                  borderColor: '#404040',
                  color: '#fff !important',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                }
              }
            >
              { quantity }
            </Button>
            <Button
              onClick={ () => updateQuantity(dish._id, quantity + 1) }
              sx={
                {
                  minWidth: 26,
                  px: 0.5,
                  borderColor: '#404040',
                  '&:hover': { borderColor: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                }
              }
            >
              <AddIcon sx={ { fontSize: 16 } } />
            </Button>
          </ButtonGroup>

          <Typography
            variant="body2"
            fontWeight={ 600 }
            color="primary"
            sx={ { flexShrink: 0, whiteSpace: 'nowrap', fontSize: '0.85rem' } }
          >
            { (dish.price * quantity).toFixed(2) } грн
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default CartItem;
