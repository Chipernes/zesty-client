import HomeIcon from '@mui/icons-material/Home';
import RestaurantMenuIcon from '@mui/icons-material/RestaurantMenu';
import { Box, Container, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={
        {
          minHeight: '70vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          py: 8,
        }
      }
    >
      <Container maxWidth="sm">
        <Typography
          variant="h1"
          sx={
            {
              fontSize: { xs: '6rem', md: '10rem' },
              fontWeight: 700,
              color: '#ff701b',
              lineHeight: 1,
              mb: 2,
            }
          }
        >
          404
        </Typography>
        <Typography variant="h4" fontWeight={ 600 } sx={ { mb: 2 } }>
          Сторінку не знайдено
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
          Вибачте, сторінка, яку ви шукаєте, не існує або була переміщена
        </Typography>
        <Box sx={ { display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' } }>
          <Button
            variant="contained"
            startIcon={ <HomeIcon /> }
            onClick={ () => navigate('/') }
          >
            На головну
          </Button>
          <Button
            variant="outlined"
            startIcon={ <RestaurantMenuIcon /> }
            onClick={ () => navigate('/menu') }
          >
            До меню
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default NotFound;
