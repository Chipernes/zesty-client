import CloseIcon from '@mui/icons-material/Close';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../contexts/CartContext';
import CartItem from './CartItem';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, clearCart } = useCart();

  return (
    <Drawer
      anchor="right"
      open={ open }
      onClose={ onClose }
      sx={
        {
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 400 },
            maxWidth: '100%',
          },
        }
      }
    >
      <Box sx={ { display: 'flex', flexDirection: 'column', height: '100%' } }>
        { /* Header */ }
        <Box
          sx={
            {
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              p: 2,
              borderBottom: '1px solid #404040',
            }
          }
        >
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
            <ShoppingCartIcon sx={ { color: '#ff701b' } } />
            <Typography variant="h6" fontWeight={ 600 }>
              Кошик
            </Typography>
            {
              totalItems > 0 && (
                <Box
                  sx={
                    {
                      backgroundColor: '#ff701b',
                      color: '#fff',
                      borderRadius: '12px',
                      px: 1,
                      py: 0.25,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }
                  }
                >
                  { totalItems }
                </Box>
              )
            }
          </Box>
          <IconButton onClick={ onClose }>
            <CloseIcon />
          </IconButton>
        </Box>

        { /* Content */ }
        <Box sx={ { flexGrow: 1, overflowY: 'auto', p: 2 } }>
          {
            items.length === 0 ? (
              <Box
                sx={
                  {
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: '100%',
                    textAlign: 'center',
                    py: 8,
                  }
                }
              >
                <ShoppingCartIcon
                  sx={ { fontSize: 80, color: '#404040', mb: 2 } }
                />
                <Typography variant="h6" color="text.secondary" sx={ { mb: 1 } }>
                Кошик порожній
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={ { mb: 3 } }>
                Додайте страви з меню, щоб оформити замовлення
                </Typography>
                <Button
                  variant="contained"
                  onClick={
                    () => {
                      onClose();
                      navigate('/menu');
                    }
                  }
                >
                Перейти до меню
                </Button>
              </Box>
            ) : (
              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
                {
                  items.map((item) => (
                    <CartItem key={ item.dish._id } item={ item } />
                  ))
                }
              </Box>
            )
          }
        </Box>

        { /* Footer */ }
        {
          items.length > 0 && (
            <Box sx={ { borderTop: '1px solid #404040', p: 2 } }>
              <Box
                sx={
                  {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }
                }
              >
                <Button
                  size="small"
                  startIcon={ <DeleteOutlineIcon /> }
                  onClick={ clearCart }
                  sx={ { color: '#ff5252' } }
                >
                Очистити
                </Button>
              </Box>
              <Divider sx={ { mb: 2, borderColor: '#404040' } } />
              <Box
                sx={
                  {
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                  }
                }
              >
                <Typography variant="h6">Разом:</Typography>
                <Typography variant="h5" fontWeight={ 700 } color="primary">
                  { totalPrice.toFixed(2) } грн
                </Typography>
              </Box>
              <Alert
                icon={ <InfoOutlinedIcon /> }
                severity="info"
                sx={
                  {
                    backgroundColor: 'rgba(255, 112, 27, 0.1)',
                    color: '#fff',
                    '& .MuiAlert-icon': { color: '#ff701b' },
                  }
                }
              >
                Для оформлення замовлення зверніться до офіціанта в закладі
              </Alert>
            </Box>
          )
        }
      </Box>
    </Drawer>
  );
};

export default CartDrawer;
