import { useQuery } from '@apollo/client';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import WifiIcon from '@mui/icons-material/Wifi';
import {
  Box,
  Container,
  Typography,
  TextField,
  InputAdornment,
  Skeleton,
  Alert,
  Button,
} from '@mui/material';
import { useState, useMemo } from 'react';
import { GET_ALL_DISHES } from '../../basics/graphql/queries/dishes';
import { GET_ALL_MENUS } from '../../basics/graphql/queries/menus';
import DishCard from '../../components/Menu/DishCard';
import { Dish, Menu as MenuType, DishStatus } from '../../generated/zesty.types';

const Menu = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const { data: dishesData, loading: dishesLoading, error: dishesError } = useQuery<{
    findAllDishes: Dish[];
  }>(GET_ALL_DISHES);
  const { data: menusData, loading: menusLoading, error: menusError } = useQuery<{
    findAllMenus: MenuType[];
  }>(GET_ALL_MENUS);

  const menus = useMemo(() => menusData?.findAllMenus || [], [menusData?.findAllMenus]);

  const filteredDishes = useMemo(() => {
    const dishes = dishesData?.findAllDishes || [];
    let result = dishes.filter(
      (dish) => dish.status !== DishStatus.ARCHIVED && dish.status !== DishStatus.HIDDEN,
    );

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (dish) => dish.title.toLowerCase().includes(query)
          || dish.description.toLowerCase().includes(query),
      );
    }

    return result;
  }, [dishesData?.findAllDishes, searchQuery]);

  const dishesByCategory = useMemo(() => {
    const grouped: Record<string, { menu: MenuType; dishes: Dish[] }> = {};

    menus.forEach((menu) => {
      grouped[menu._id] = { menu, dishes: [] };
    });

    filteredDishes.forEach((dish) => {
      const menuId = dish.menu?._id;
      if (menuId && grouped[menuId]) {
        grouped[menuId].dishes.push(dish);
      }
    });

    return Object.values(grouped).filter((g) => g.dishes.length > 0);
  }, [filteredDishes, menus]);

  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    const element = document.getElementById(`category-${categoryId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const loading = dishesLoading || menusLoading;

  return (
    <Box sx={ { backgroundColor: '#2b2b2b', minHeight: '100vh' } }>
      <Container maxWidth="xl" sx={ { py: 3 } }>
        <Box sx={ { display: 'flex', gap: 3 } }>
          <Box
            sx={
              {
                width: 240,
                flexShrink: 0,
                display: { xs: 'none', md: 'block' },
                position: 'sticky',
                top: 80,
                height: 'fit-content',
              }
            }
          >
            <Box
              sx={
                {
                  backgroundColor: '#ff701b',
                  borderRadius: '12px',
                  p: 2,
                  mb: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'scale(1.02)' },
                }
              }
            >
              <AccessTimeIcon sx={ { color: '#fff', fontSize: 28 } } />
              <Box>
                <Typography sx={ { color: '#fff', fontWeight: 700, fontSize: '0.95rem' } }>
                  В закладі
                </Typography>
                <Typography sx={ { color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem' } }>
                  з 10:00 до 21:00
                </Typography>
              </Box>
            </Box>

            <Box
              sx={
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  mb: 2.5,
                  px: 1,
                }
              }
            >
              <StarIcon sx={ { color: '#ffd700', fontSize: 20 } } />
              <Typography sx={ { color: '#fff', fontWeight: 600 } }>Популярне</Typography>
            </Box>

            <Typography
              sx={ { color: '#777', fontSize: '0.75rem', mb: 1.5, px: 1, textTransform: 'uppercase' } }
            >
              Меню:
            </Typography>

            <Box sx={ { display: 'flex', flexDirection: 'column', gap: 0.5 } }>
              {
                dishesByCategory.map((group) => {
                  const isActive = activeCategory === group.menu._id;

                  return (
                    <Box
                      key={ group.menu._id }
                      onClick={ () => scrollToCategory(group.menu._id) }
                      sx={
                        {
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          py: 1,
                          px: 1.5,
                          borderRadius: '8px',
                          cursor: 'pointer',
                          backgroundColor: isActive ? 'rgba(255, 112, 27, 0.15)' : 'transparent',
                          borderLeft: isActive ? '3px solid #ff701b' : '3px solid transparent',
                          transition: 'all 0.2s',
                          '&:hover': {
                            backgroundColor: 'rgba(255, 112, 27, 0.1)',
                          },
                        }
                      }
                    >
                      <Typography
                        sx={
                          {
                            color: isActive ? '#ff701b' : '#ccc',
                            fontSize: '0.95rem',
                            fontWeight: isActive ? 600 : 400,
                          }
                        }
                      >
                        { group.menu.title }
                      </Typography>
                      <Typography sx={ { color: '#666', fontSize: '0.8rem' } }>
                        { group.dishes.length }
                      </Typography>
                    </Box>
                  );
                })
              }
            </Box>
          </Box>

          <Box sx={ { flex: 1, minWidth: 0 } }>
            <Box
              sx={
                {
                  display: { xs: 'flex', md: 'none' },
                  overflowX: 'auto',
                  gap: 1,
                  mb: 3,
                  pb: 1,
                  '&::-webkit-scrollbar': { display: 'none' },
                }
              }
            >
              {
                dishesByCategory.map((group) => (
                  <Button
                    key={ group.menu._id }
                    onClick={ () => scrollToCategory(group.menu._id) }
                    variant={ activeCategory === group.menu._id ? 'contained' : 'outlined' }
                    size="small"
                    sx={
                      {
                        whiteSpace: 'nowrap',
                        borderRadius: '20px',
                        borderColor: '#555',
                        color: activeCategory === group.menu._id ? '#fff' : '#ccc',
                      }
                    }
                  >
                    { group.menu.title }
                  </Button>
                ))
              }
            </Box>

            {
              (dishesError || menusError) && (
                <Alert severity="error" sx={ { mb: 3 } }>
                  Помилка завантаження меню. Спробуйте пізніше.
                </Alert>
              )
            }

            {
              loading && (
                <Box>
                  {
                    [...Array(6)].map((_, index) => (
                      <Box
                        key={ index }
                        sx={ { display: 'flex', gap: 2, py: 2.5, borderBottom: '1px solid #3a3a3a' } }
                      >
                        <Box sx={ { flex: 1 } }>
                          <Skeleton sx={ { backgroundColor: '#3a3a3a', mb: 1 } } width="50%" height={ 24 } />
                          <Skeleton sx={ { backgroundColor: '#3a3a3a', mb: 1 } } width="15%" height={ 20 } />
                          <Skeleton sx={ { backgroundColor: '#3a3a3a' } } width="70%" height={ 16 } />
                        </Box>
                        <Skeleton
                          variant="rectangular"
                          width={ 130 }
                          height={ 100 }
                          sx={ { backgroundColor: '#3a3a3a', borderRadius: '12px' } }
                        />
                      </Box>
                    ))
                  }
                </Box>
              )
            }

            {
              !loading && filteredDishes.length === 0 && (
                <Box sx={ { textAlign: 'center', py: 8 } }>
                  <Typography variant="h5" sx={ { color: '#666', mb: 2 } }>
                    Страв не знайдено
                  </Typography>
                  <Typography sx={ { color: '#555' } }>
                    Спробуйте змінити пошуковий запит
                  </Typography>
                </Box>
              )
            }

            {
              !loading && dishesByCategory.map((group) => (
                <Box
                  key={ group.menu._id }
                  id={ `category-${group.menu._id}` }
                  sx={ { mb: 5, scrollMarginTop: '80px' } }
                >
                  <Box
                    sx={
                      {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        mb: 2,
                        pb: 1.5,
                        borderBottom: '2px solid #ff701b',
                      }
                    }
                  >
                    <Typography
                      variant="h4"
                      sx={
                        {
                          color: '#ff701b',
                          fontWeight: 700,
                          fontSize: { xs: '1.5rem', md: '1.75rem' },
                        }
                      }
                    >
                      { group.menu.title }
                    </Typography>
                    <Typography sx={ { color: '#666', fontSize: '0.9rem' } }>
                      { group.dishes.length } страв
                    </Typography>
                  </Box>

                  <Box
                    sx={
                      {
                        backgroundColor: '#333',
                        borderRadius: '16px',
                        overflow: 'hidden',
                      }
                    }
                  >
                    {
                      group.dishes.map((dish, index) => (
                        <Box
                          key={ dish._id }
                          sx={
                            {
                              borderBottom: index < group.dishes.length - 1
                                ? '1px solid #3a3a3a'
                                : 'none',
                            }
                          }
                        >
                          <DishCard dish={ dish } />
                        </Box>
                      ))
                    }
                  </Box>
                </Box>
              ))
            }
          </Box>

          <Box
            sx={
              {
                width: 280,
                flexShrink: 0,
                display: { xs: 'none', lg: 'block' },
                position: 'sticky',
                top: 80,
                height: 'fit-content',
              }
            }
          >
            <TextField
              fullWidth
              placeholder="Пошук страв..."
              value={ searchQuery }
              onChange={ (e) => setSearchQuery(e.target.value) }
              size="small"
              InputProps={
                {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={ { color: '#666' } } />
                    </InputAdornment>
                  ),
                }
              }
              sx={
                {
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#383838',
                    borderRadius: '12px',
                    '& fieldset': { borderColor: 'transparent' },
                    '&:hover fieldset': { borderColor: '#ff701b' },
                    '&.Mui-focused fieldset': { borderColor: '#ff701b' },
                  },
                  '& .MuiInputBase-input': { color: '#fff' },
                }
              }
            />

            <Box
              sx={
                {
                  backgroundColor: '#333',
                  borderRadius: '16px',
                  p: 2.5,
                }
              }
            >
              <Typography
                sx={
                  {
                    color: '#888',
                    fontSize: '0.75rem',
                    mb: 2.5,
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }
                }
              >
                Інформація про заклад
              </Typography>

              <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2.5 } }>
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                  <Box
                    sx={
                      {
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        backgroundColor: '#3a3a3a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }
                    }
                  >
                    <WifiIcon sx={ { color: '#ff701b', fontSize: 18 } } />
                  </Box>
                  <Box>
                    <Typography sx={ { color: '#777', fontSize: '0.7rem' } }>WiFi:</Typography>
                    <Typography sx={ { color: '#fff', fontSize: '0.95rem', fontWeight: 500 } }>
                      zesty2024
                    </Typography>
                  </Box>
                </Box>

                <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                  <Box
                    sx={
                      {
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        backgroundColor: '#3a3a3a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }
                    }
                  >
                    <AccessTimeIcon sx={ { color: '#ff701b', fontSize: 18 } } />
                  </Box>
                  <Box>
                    <Typography sx={ { color: '#777', fontSize: '0.7rem' } }>Робочий час:</Typography>
                    <Typography sx={ { color: '#fff', fontSize: '0.95rem', fontWeight: 500 } }>
                      10:00 - 21:00
                    </Typography>
                  </Box>
                </Box>

                <Box sx={ { display: 'flex', alignItems: 'flex-start', gap: 2 } }>
                  <Box
                    sx={
                      {
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        backgroundColor: '#3a3a3a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }
                    }
                  >
                    <LocationOnIcon sx={ { color: '#ff701b', fontSize: 18 } } />
                  </Box>
                  <Box>
                    <Typography sx={ { color: '#777', fontSize: '0.7rem' } }>Адреса:</Typography>
                    <Typography sx={ { color: '#fff', fontSize: '0.95rem', fontWeight: 500 } }>
                      вул. Хрещатик, 1, Київ
                    </Typography>
                  </Box>
                </Box>

                <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                  <Box
                    sx={
                      {
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        backgroundColor: '#3a3a3a',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }
                    }
                  >
                    <PhoneIcon sx={ { color: '#ff701b', fontSize: 18 } } />
                  </Box>
                  <Box>
                    <Typography sx={ { color: '#777', fontSize: '0.7rem' } }>Телефон:</Typography>
                    <Typography sx={ { color: '#fff', fontSize: '0.95rem', fontWeight: 500 } }>
                      097 172 82 85
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Button
                fullWidth
                variant="outlined"
                sx={
                  {
                    mt: 3,
                    borderColor: '#555',
                    color: '#ccc',
                    borderRadius: '10px',
                    '&:hover': {
                      borderColor: '#ff701b',
                      color: '#ff701b',
                    },
                  }
                }
              >
                Надіслати відгук
              </Button>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Menu;
