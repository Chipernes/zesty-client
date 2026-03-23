import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GroupsIcon from '@mui/icons-material/Groups';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const stats = [
  { icon: <RestaurantIcon sx={ { fontSize: 40 } } />, value: '50+', label: 'Страв у меню' },
  { icon: <GroupsIcon sx={ { fontSize: 40 } } />, value: '10 000+', label: 'Задоволених гостей' },
  { icon: <EmojiEventsIcon sx={ { fontSize: 40 } } />, value: '5', label: 'Років досвіду' },
];

const About = () => {
  const navigate = useNavigate();

  return (
    <Box>
      { /* Hero Section */ }
      <Box
        sx={
          {
            position: 'relative',
            minHeight: '50vh',
            display: 'flex',
            alignItems: 'center',
            background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(45, 45, 45, 0.9) 100%)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: 0.3,
              zIndex: 0,
            },
          }
        }
      >
        <Container maxWidth="lg" sx={ { position: 'relative', zIndex: 1 } }>
          <Box sx={ { textAlign: 'center' } }>
            <Typography
              variant="h1"
              sx={
                {
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontWeight: 700,
                  mb: 3,
                }
              }
            >
              Про ресторан{ ' ' }
              <Box component="span" sx={ { color: '#ff701b' } }>
                Zesty
              </Box>
            </Typography>
            <Typography
              variant="h5"
              color="text.secondary"
              sx={ { maxWidth: 700, mx: 'auto' } }
            >
              Місце, де кожна страва — це історія, а кожен гість — частина нашої родини
            </Typography>
          </Box>
        </Container>
      </Box>

      { /* Stats Section */ }
      <Box sx={ { py: 6, backgroundColor: '#2d2d2d' } }>
        <Container maxWidth="lg">
          <Grid container spacing={ 4 } justifyContent="center">
            {
              stats.map((stat, index) => (
                <Grid size={ { xs: 12, sm: 4 } } key={ index }>
                  <Box sx={ { textAlign: 'center' } }>
                    <Box sx={ { color: '#ff701b', mb: 2 } }>{ stat.icon }</Box>
                    <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 1 } }>
                      { stat.value }
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      { stat.label }
                    </Typography>
                  </Box>
                </Grid>
              ))
            }
          </Grid>
        </Container>
      </Box>

      { /* Story Section */ }
      <Box sx={ { py: 8 } }>
        <Container maxWidth="lg">
          <Grid container spacing={ 6 } alignItems="center">
            <Grid size={ { xs: 12, md: 6 } }>
              <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 3 } }>
                Наша історія
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={ { mb: 3, lineHeight: 1.8 } }>
                Ресторан Zesty розпочав свою історію у 2019 році з простої ідеї — створити місце,
                де кожен гість відчує себе як вдома, насолоджуючись вишуканими стравами.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={ { mb: 3, lineHeight: 1.8 } }>
                Наша команда шеф-кухарів з багаторічним досвідом щодня працює над тим,
                щоб кожна страва була справжнім шедевром. Ми використовуємо лише свіжі,
                якісні інгредієнти від локальних постачальників.
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={ { lineHeight: 1.8 } }>
                Сьогодні Zesty — це улюблене місце тисяч киян, де можна насолодитися
                чудовою їжею, затишною атмосферою та бездоганним сервісом.
              </Typography>
            </Grid>
            <Grid size={ { xs: 12, md: 6 } }>
              <Box
                component="img"
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=800"
                alt="Restaurant interior"
                sx={
                  {
                    width: '100%',
                    height: 400,
                    objectFit: 'cover',
                    borderRadius: 3,
                  }
                }
              />
            </Grid>
          </Grid>
        </Container>
      </Box>

      { /* Contact Section */ }
      <Box sx={ { py: 8, backgroundColor: '#2d2d2d' } }>
        <Container maxWidth="lg">
          <Typography variant="h3" fontWeight={ 700 } textAlign="center" sx={ { mb: 6 } }>
            Контакти
          </Typography>
          <Grid container spacing={ 4 }>
            <Grid size={ { xs: 12, md: 4 } }>
              <Card sx={ { height: '100%' } }>
                <CardContent sx={ { p: 4, textAlign: 'center' } }>
                  <LocationOnIcon sx={ { fontSize: 48, color: '#ff701b', mb: 2 } } />
                  <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 2 } }>
                    Адреса
                  </Typography>
                  <Typography color="text.secondary">
                    вул. Хрещатик, 1<br />
                    Київ, 01001
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={ { xs: 12, md: 4 } }>
              <Card sx={ { height: '100%' } }>
                <CardContent sx={ { p: 4, textAlign: 'center' } }>
                  <PhoneIcon sx={ { fontSize: 48, color: '#ff701b', mb: 2 } } />
                  <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 2 } }>
                    Телефон
                  </Typography>
                  <Typography color="text.secondary">
                    +38 (044) 123-45-67<br />
                    +38 (050) 123-45-67
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid size={ { xs: 12, md: 4 } }>
              <Card sx={ { height: '100%' } }>
                <CardContent sx={ { p: 4, textAlign: 'center' } }>
                  <AccessTimeIcon sx={ { fontSize: 48, color: '#ff701b', mb: 2 } } />
                  <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 2 } }>
                    Графік роботи
                  </Typography>
                  <Typography color="text.secondary">
                    Пн-Чт: 11:00 - 23:00<br />
                    Пт-Сб: 11:00 - 01:00<br />
                    Нд: 12:00 - 22:00
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>

      { /* CTA Section */ }
      <Box sx={ { py: 8 } }>
        <Container maxWidth="md">
          <Box sx={ { textAlign: 'center' } }>
            <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 2 } }>
              Завітайте до нас
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={ { mb: 4 } }>
              Зателефонуйте для бронювання або перегляньте меню онлайн
            </Typography>
            <Box sx={ { display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' } }>
              <Button
                variant="contained"
                size="large"
                component="a"
                href="tel:+380441234567"
              >
                +38 (044) 123-45-67
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={ () => navigate('/menu') }
              >
                Переглянути меню
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default About;
