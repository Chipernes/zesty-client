import { useQuery } from '@apollo/client';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import LocalDiningIcon from '@mui/icons-material/LocalDining';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { GET_ALL_DISHES } from '../../basics/graphql/queries/dishes';
import { GET_ALL_MENUS } from '../../basics/graphql/queries/menus';
import DishCard from '../../components/Menu/DishCard';
import { Dish, Menu, DishStatus } from '../../generated/zesty.types';

const features = [
  {
    icon: <RestaurantMenuIcon sx={ { fontSize: 48 } } />,
    title: 'Вишукане меню',
    description: 'Широкий вибір страв від найкращих шеф-кухарів',
  },
  {
    icon: <LocalDiningIcon sx={ { fontSize: 48 } } />,
    title: 'Свіжі інгредієнти',
    description: 'Використовуємо тільки найсвіжіші та якісні продукти',
  },
  {
    icon: <EventSeatIcon sx={ { fontSize: 48 } } />,
    title: 'Затишна атмосфера',
    description: 'Комфортний інтер\'єр для приємного відпочинку',
  },
  {
    icon: <DeliveryDiningIcon sx={ { fontSize: 48 } } />,
    title: 'Швидка доставка',
    description: 'Доставляємо замовлення протягом 45 хвилин',
  },
];

const Home = () => {
  const navigate = useNavigate();

  const { data: dishesData } = useQuery<{ findAllDishes: Dish[] }>(GET_ALL_DISHES);
  const { data: menusData } = useQuery<{ findAllMenus: Menu[] }>(GET_ALL_MENUS);

  const availableDishes = dishesData?.findAllDishes?.filter(
    (dish) => dish.status === DishStatus.AVAILABLE || dish.status === DishStatus.SPECIAL,
  ) || [];

  const featuredDishes = [...availableDishes]
    .sort((a, b) => (b.likes || 0) - (a.likes || 0))
    .slice(0, 4);

  const HOME_MENU_ORDER = ['сніданки', 'салати', 'основні страви', 'десерти'];
  const menus = (menusData?.findAllMenus || [])
    .filter((menu) => HOME_MENU_ORDER.some((name) => menu.title.toLowerCase().includes(name)))
    .sort((a, b) => {
      const aIndex = HOME_MENU_ORDER.findIndex((name) => a.title.toLowerCase().includes(name));
      const bIndex = HOME_MENU_ORDER.findIndex((name) => b.title.toLowerCase().includes(name));
      return aIndex - bIndex;
    });

  return (
    <Box>
      { /* Hero Section */ }
      <Box
        sx={
          {
            position: 'relative',
            minHeight: { xs: '70vh', md: '80vh' },
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(45, 45, 45, 0.9) 100%)',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.3,
              zIndex: 0,
            },
          }
        }
      >
        <Container maxWidth="xl" sx={ { position: 'relative', zIndex: 1 } }>
          <Grid container spacing={ 4 } alignItems="center">
            <Grid size={ { xs: 12, md: 7 } }>
              <Typography
                variant="h1"
                sx={
                  {
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    fontWeight: 700,
                    mb: 3,
                    lineHeight: 1.1,
                  }
                }
              >
                Відкрийте для себе
                <Box component="span" sx={ { color: '#ff701b', display: 'block' } }>
                  смак досконалості
                </Box>
              </Typography>
              <Typography
                variant="h5"
                color="text.secondary"
                sx={ { mb: 4, maxWidth: 500, lineHeight: 1.6 } }
              >
                Насолоджуйтесь вишуканими стравами в затишній атмосфері
                нашого ресторану або замовте доставку додому
              </Typography>
              <Box sx={ { display: 'flex', gap: 2, flexWrap: 'wrap' } }>
                <Button
                  variant="contained"
                  size="large"
                  onClick={ () => navigate('/menu') }
                  endIcon={ <ArrowForwardIcon /> }
                  sx={ { px: 4, py: 1.5 } }
                >
                  Переглянути меню
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={
                    {
                      px: 4,
                      py: 1.5,
                      borderColor: '#fff',
                      color: '#fff',
                      '&:hover': {
                        borderColor: '#ff701b',
                        color: '#ff701b',
                      },
                    }
                  }
                >
                  +38 (***) *** ** **
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      { /* Categories Section */ }
      {
        menus.length > 0 && (
          <Box sx={ { py: 8, backgroundColor: '#2d2d2d' } }>
            <Container maxWidth="xl">
              <Typography variant="h3" fontWeight={ 700 } textAlign="center" sx={ { mb: 2 } }>
              Наше меню
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                textAlign="center"
                sx={ { mb: 6, maxWidth: 600, mx: 'auto' } }
              >
              Оберіть категорію та насолоджуйтесь вишуканими стравами
              </Typography>
              <Grid container spacing={ 3 }>
                {
                  menus.map((menu) => (
                    <Grid size={ { xs: 6, sm: 6, md: 3 } } key={ menu._id }>
                      <Card
                        onClick={ () => navigate(`/menu?category=${menu._id}`) }
                        sx={
                          {
                            cursor: 'pointer',
                            textAlign: 'center',
                            py: 3,
                            backgroundColor: '#363636',
                            '&:hover': {
                              backgroundColor: '#404040',
                              transform: 'translateY(-4px)',
                            },
                          }
                        }
                      >
                        <CardContent>
                          <RestaurantMenuIcon
                            sx={ { fontSize: 40, color: '#ff701b', mb: 1 } }
                          />
                          <Typography variant="body1" fontWeight={ 600 }>
                            { menu.title }
                          </Typography>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))
                }
              </Grid>
              <Box sx={ { textAlign: 'center', mt: 4 } }>
                <Button
                  variant="outlined"
                  onClick={ () => navigate('/menu') }
                  endIcon={ <ArrowForwardIcon /> }
                >
                Все меню
                </Button>
              </Box>
            </Container>
          </Box>
        )
      }

      { /* Featured Dishes */ }
      {
        featuredDishes.length > 0 && (
          <Box sx={ { py: 8 } }>
            <Container maxWidth="xl">
              <Typography variant="h3" fontWeight={ 700 } textAlign="center" sx={ { mb: 2 } }>
              Популярні страви
              </Typography>
              <Typography
                variant="h6"
                color="text.secondary"
                textAlign="center"
                sx={ { mb: 6, maxWidth: 600, mx: 'auto' } }
              >
              Найпопулярніші страви нашого ресторану
              </Typography>
              <Grid container spacing={ 3 }>
                {
                  featuredDishes.map((dish) => (
                    <Grid size={ { xs: 12, sm: 6, md: 3 } } key={ dish._id }>
                      <DishCard dish={ dish } />
                    </Grid>
                  ))
                }
              </Grid>
              <Box sx={ { textAlign: 'center', mt: 4 } }>
                <Button
                  variant="contained"
                  onClick={ () => navigate('/menu') }
                  endIcon={ <ArrowForwardIcon /> }
                >
                Дивитись все меню
                </Button>
              </Box>
            </Container>
          </Box>
        )
      }

      { /* Features Section */ }
      <Box sx={ { py: 8, backgroundColor: '#2d2d2d' } }>
        <Container maxWidth="xl">
          <Typography variant="h3" fontWeight={ 700 } textAlign="center" sx={ { mb: 6 } }>
            Чому обирають нас
          </Typography>
          <Grid container spacing={ 4 }>
            {
              features.map((feature, index) => (
                <Grid size={ { xs: 12, sm: 6, md: 3 } } key={ index }>
                  <Box
                    sx={
                      {
                        textAlign: 'center',
                        p: 3,
                      }
                    }
                  >
                    <Box sx={ { color: '#ff701b', mb: 2 } }>{ feature.icon }</Box>
                    <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 1 } }>
                      { feature.title }
                    </Typography>
                    <Typography color="text.secondary">
                      { feature.description }
                    </Typography>
                  </Box>
                </Grid>
              ))
            }
          </Grid>
        </Container>
      </Box>

      { /* CTA Section */ }
      <Box
        sx={
          {
            py: 8,
            background: 'linear-gradient(135deg, #ff701b 0%, #ff8c42 100%)',
          }
        }
      >
        <Container maxWidth="md">
          <Box sx={ { textAlign: 'center' } }>
            <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 2, color: '#fff' } }>
              Забронюйте столик
            </Typography>
            <Typography variant="h6" sx={ { mb: 4, color: 'rgba(255,255,255,0.9)' } }>
              Зателефонуйте нам для бронювання столика
            </Typography>
            <Button
              variant="contained"
              size="large"
              sx={
                {
                  px: 6,
                  py: 1.5,
                  backgroundColor: '#1a1a1a',
                  color: '#fff',
                  border: '2px solid #fff',
                  fontWeight: 700,
                  '&:hover': {
                    backgroundColor: '#2d2d2d',
                    borderColor: '#fff',
                  },
                }
              }
            >
              +38 (***) *** ** **
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
