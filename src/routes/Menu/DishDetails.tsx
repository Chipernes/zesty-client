import AddIcon from '@mui/icons-material/Add';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import RemoveIcon from '@mui/icons-material/Remove';
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Chip,
  Skeleton,
  Alert,
  Breadcrumbs,
  Link,
  IconButton,
} from '@mui/material';
import { useParams, useNavigate } from 'react-router-dom';
import { useGetDishById } from '../../basics/graphql/queries/dishes';
import { useCart } from '../../contexts/CartContext';
import { DishStatus } from '../../generated/zesty.types';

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

const DishDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, isInCart, getItemQuantity, updateQuantity } = useCart();

  const { data, loading, error } = useGetDishById(id || '');
  const dish = data?.findOneDish;

  const isAvailable = dish?.status === DishStatus.AVAILABLE
    || dish?.status === DishStatus.SPECIAL
    || dish?.status === DishStatus.SEASONAL;

  const inCart = dish ? isInCart(dish._id) : false;
  const quantity = dish ? getItemQuantity(dish._id) : 0;
  const statusInfo = dish ? getStatusInfo(dish.status) : null;

  const handleAddToCart = () => {
    if (dish) {
      addItem(dish, 1);
    }
  };

  if (loading) {
    return (
      <Box sx={ { py: 4 } }>
        <Container maxWidth="lg">
          <Skeleton variant="text" width={ 200 } height={ 40 } sx={ { mb: 2 } } />
          <Grid container spacing={ 4 }>
            <Grid size={ { xs: 12, md: 6 } }>
              <Skeleton variant="rectangular" height={ 400 } sx={ { borderRadius: 2 } } />
            </Grid>
            <Grid size={ { xs: 12, md: 6 } }>
              <Skeleton variant="text" width="80%" height={ 48 } />
              <Skeleton variant="text" width="40%" height={ 32 } sx={ { mb: 2 } } />
              <Skeleton variant="text" />
              <Skeleton variant="text" />
              <Skeleton variant="text" width="60%" />
            </Grid>
          </Grid>
        </Container>
      </Box>
    );
  }

  if (error || !dish) {
    return (
      <Box sx={ { py: 4 } }>
        <Container maxWidth="lg">
          <Alert severity="error" sx={ { mb: 4 } }>
            Страву не знайдено або виникла помилка.
          </Alert>
          <Button
            startIcon={ <ArrowBackIcon /> }
            onClick={ () => navigate('/menu') }
          >
            Повернутись до меню
          </Button>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={ { py: 4 } }>
      <Container maxWidth="lg">
        { /* Breadcrumbs */ }
        <Breadcrumbs sx={ { mb: 3 } }>
          <Link
            component="button"
            onClick={ () => navigate('/') }
            sx={ { color: 'text.secondary', '&:hover': { color: '#ff701b' } } }
          >
            Головна
          </Link>
          <Link
            component="button"
            onClick={ () => navigate('/menu') }
            sx={ { color: 'text.secondary', '&:hover': { color: '#ff701b' } } }
          >
            Меню
          </Link>
          <Typography color="text.primary">{ dish.title }</Typography>
        </Breadcrumbs>

        <Grid container spacing={ 4 }>
          { /* Image */ }
          <Grid size={ { xs: 12, md: 6 } }>
            <Box
              sx={
                {
                  position: 'relative',
                  borderRadius: 3,
                  overflow: 'hidden',
                  backgroundColor: '#2d2d2d',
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
                    height: { xs: 300, md: 450 },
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
          </Grid>

          { /* Info */ }
          <Grid size={ { xs: 12, md: 6 } }>
            <Box sx={ { height: '100%', display: 'flex', flexDirection: 'column' } }>
              { /* Category */ }
              <Typography
                variant="body1"
                color="primary"
                fontWeight={ 600 }
                sx={ { mb: 1 } }
              >
                { dish.menu?.title }
              </Typography>

              { /* Title */ }
              <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 2 } }>
                { dish.title }
              </Typography>

              { /* Price */ }
              <Typography
                variant="h4"
                color="primary"
                fontWeight={ 700 }
                sx={ { mb: 3 } }
              >
                { dish.price.toFixed(2) } грн
              </Typography>

              { /* Description */ }
              <Typography
                variant="body1"
                color="text.secondary"
                sx={ { mb: 4, lineHeight: 1.8 } }
              >
                { dish.description }
              </Typography>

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
                            <RemoveIcon />
                          </IconButton>
                          <Typography
                            sx={ { minWidth: 40, textAlign: 'center', fontWeight: 600, fontSize: '1.2rem' } }
                          >
                            { quantity }
                          </Typography>
                          <IconButton
                            onClick={ () => updateQuantity(dish._id, quantity + 1) }
                            sx={ { '&:hover': { backgroundColor: '#404040' } } }
                          >
                            <AddIcon />
                          </IconButton>
                        </Box>
                        <Typography variant="h5" fontWeight={ 600 } color="primary">
                          { (dish.price * quantity).toFixed(2) } грн
                        </Typography>
                      </Box>
                    ) : (
                      <Button
                        variant="contained"
                        size="large"
                        startIcon={ <AddShoppingCartIcon /> }
                        onClick={ handleAddToCart }
                        sx={ { px: 4, py: 1.5 } }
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
          </Grid>
        </Grid>

        { /* Back button */ }
        <Box sx={ { mt: 4 } }>
          <Button
            startIcon={ <ArrowBackIcon /> }
            onClick={ () => navigate('/menu') }
            sx={ { color: 'text.secondary' } }
          >
            Назад до меню
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default DishDetails;
