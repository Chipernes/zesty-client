import { useQuery } from '@apollo/client';
import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  Container,
  Typography,
  Grid,
  Tabs,
  Tab,
  TextField,
  InputAdornment,
  Skeleton,
  Alert,
} from '@mui/material';
import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { GET_ALL_DISHES } from '../../basics/graphql/queries/dishes';
import { GET_ALL_MENUS } from '../../basics/graphql/queries/menus';
import DishCard from '../../components/Menu/DishCard';
import { Dish, Menu as MenuType, DishStatus } from '../../generated/zesty.types';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: dishesData, loading: dishesLoading, error: dishesError } = useQuery<{ findAllDishes: Dish[] }>(GET_ALL_DISHES);
  const { data: menusData, loading: menusLoading } = useQuery<{ findAllMenus: MenuType[] }>(GET_ALL_MENUS);

  const menus = menusData?.findAllMenus || [];

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  const filteredDishes = useMemo(() => {
    const dishes = dishesData?.findAllDishes || [];
    let result = dishes.filter(
      (dish) => dish.status !== DishStatus.ARCHIVED && dish.status !== DishStatus.HIDDEN,
    );

    if (selectedCategory !== 'all') {
      result = result.filter((dish) => dish.menu?._id === selectedCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (dish) => dish.title.toLowerCase().includes(query)
          || dish.description.toLowerCase().includes(query),
      );
    }

    return result;
  }, [dishesData?.findAllDishes, selectedCategory, searchQuery]);

  const handleCategoryChange = (_: React.SyntheticEvent, newValue: string) => {
    setSelectedCategory(newValue);
    if (newValue === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', newValue);
    }
    setSearchParams(searchParams);
  };

  const loading = dishesLoading || menusLoading;

  return (
    <Box sx={ { py: 4 } }>
      <Container maxWidth="xl">
        { /* Header */ }
        <Box sx={ { mb: 4 } }>
          <Typography variant="h2" fontWeight={ 700 } sx={ { mb: 2 } }>
            Наше меню
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={ { maxWidth: 600 } }>
            Широкий вибір страв від наших шеф-кухарів. Оберіть категорію або скористайтесь пошуком.
          </Typography>
        </Box>

        { /* Search and filters */ }
        <Box sx={ { mb: 4 } }>
          <TextField
            fullWidth
            placeholder="Пошук страв..."
            value={ searchQuery }
            onChange={ (e) => setSearchQuery(e.target.value) }
            InputProps={
              {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={ { color: 'text.secondary' } } />
                  </InputAdornment>
                ),
              }
            }
            sx={ { maxWidth: 400, mb: 3 } }
          />

          { /* Category tabs */ }
          <Tabs
            value={ selectedCategory }
            onChange={ handleCategoryChange }
            variant="scrollable"
            scrollButtons="auto"
            sx={
              {
                '& .MuiTabs-flexContainer': {
                  gap: 1,
                },
              }
            }
          >
            <Tab
              label="Всі страви"
              value="all"
              sx={
                {
                  backgroundColor: selectedCategory === 'all' ? 'rgba(255, 112, 27, 0.1)' : 'transparent',
                  borderRadius: 2,
                }
              }
            />
            {
              menus.map((menu) => (
                <Tab
                  key={ menu._id }
                  label={ menu.title }
                  value={ menu._id }
                  sx={
                    {
                      backgroundColor: selectedCategory === menu._id ? 'rgba(255, 112, 27, 0.1)' : 'transparent',
                      borderRadius: 2,
                    }
                  }
                />
              ))
            }
          </Tabs>
        </Box>

        { /* Error state */ }
        {
          dishesError && (
            <Alert severity="error" sx={ { mb: 4 } }>
            Помилка завантаження меню. Спробуйте пізніше.
            </Alert>
          )
        }

        { /* Loading state */ }
        {
          loading && (
            <Grid container spacing={ 3 }>
              {
                [...Array(8)].map((_, index) => (
                  <Grid size={ { xs: 12, sm: 6, md: 4, lg: 3 } } key={ index }>
                    <Skeleton variant="rectangular" height={ 200 } sx={ { borderRadius: 2 } } />
                    <Skeleton sx={ { mt: 1 } } />
                    <Skeleton width="60%" />
                  </Grid>
                ))
              }
            </Grid>
          )
        }

        { /* Dishes grid */ }
        {
          !loading && (
            <>
              {
                filteredDishes.length === 0 ? (
                  <Box sx={ { textAlign: 'center', py: 8 } }>
                    <Typography variant="h5" color="text.secondary" sx={ { mb: 2 } }>
                  Страв не знайдено
                    </Typography>
                    <Typography color="text.secondary">
                  Спробуйте змінити фільтри або пошуковий запит
                    </Typography>
                  </Box>
                ) : (
                  <Grid container spacing={ 3 }>
                    {
                      filteredDishes.map((dish) => (
                        <Grid size={ { xs: 12, sm: 6, md: 4, lg: 3 } } key={ dish._id }>
                          <DishCard dish={ dish } />
                        </Grid>
                      ))
                    }
                  </Grid>
                )
              }
            </>
          )
        }
      </Container>
    </Box>
  );
};

export default Menu;
