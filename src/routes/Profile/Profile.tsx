import HistoryIcon from '@mui/icons-material/History';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  Divider,
  Alert,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const Profile = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  if (!isAuthenticated) {
    return (
      <Box sx={ { py: 8 } }>
        <Container maxWidth="sm">
          <Box sx={ { textAlign: 'center' } }>
            <PersonIcon sx={ { fontSize: 80, color: '#404040', mb: 3 } } />
            <Typography variant="h4" fontWeight={ 700 } sx={ { mb: 2 } }>
              Увійдіть до профілю
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={ { mb: 4 } }>
              Щоб переглянути профіль та історію замовлень, будь ласка, увійдіть
            </Typography>
            <Box sx={ { display: 'flex', gap: 2, justifyContent: 'center' } }>
              <Button
                variant="contained"
                onClick={ () => navigate('/login') }
              >
                Увійти
              </Button>
              <Button
                variant="outlined"
                onClick={ () => navigate('/register') }
              >
                Зареєструватись
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Box sx={ { py: 4 } }>
      <Container maxWidth="lg">
        <Typography variant="h2" fontWeight={ 700 } sx={ { mb: 4 } }>
          Мій профіль
        </Typography>

        <Grid container spacing={ 4 }>
          { /* User info */ }
          <Grid size={ { xs: 12, md: 4 } }>
            <Card>
              <CardContent sx={ { p: 4, textAlign: 'center' } }>
                <Avatar
                  sx={
                    {
                      width: 100,
                      height: 100,
                      bgcolor: '#ff701b',
                      fontSize: '2.5rem',
                      fontWeight: 700,
                      mx: 'auto',
                      mb: 3,
                    }
                  }
                >
                  { user?.login?.charAt(0).toUpperCase() || 'U' }
                </Avatar>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 1 } }>
                  { user?.login }
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={ { mb: 1 } }>
                  { user?.email }
                </Typography>
                <Typography
                  variant="body2"
                  sx={
                    {
                      display: 'inline-block',
                      backgroundColor: 'rgba(255, 112, 27, 0.1)',
                      color: '#ff701b',
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      fontWeight: 500,
                    }
                  }
                >
                  { user?.role }
                </Typography>

                <Divider sx={ { my: 3 } } />

                <Button
                  variant="outlined"
                  color="error"
                  fullWidth
                  startIcon={ <LogoutIcon /> }
                  onClick={ handleLogout }
                >
                  Вийти з акаунту
                </Button>
              </CardContent>
            </Card>
          </Grid>

          { /* Order history placeholder */ }
          <Grid size={ { xs: 12, md: 8 } }>
            <Card>
              <CardContent sx={ { p: 4 } }>
                <Box sx={ { display: 'flex', alignItems: 'center', gap: 2, mb: 3 } }>
                  <HistoryIcon sx={ { color: '#ff701b' } } />
                  <Typography variant="h5" fontWeight={ 600 }>
                    Історія замовлень
                  </Typography>
                </Box>

                <Alert severity="info" sx={ { mb: 3 } }>
                  Тут буде відображатись історія ваших замовлень
                </Alert>

                <Box
                  sx={
                    {
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      py: 6,
                      backgroundColor: '#363636',
                      borderRadius: 2,
                    }
                  }
                >
                  <ShoppingBagIcon sx={ { fontSize: 64, color: '#404040', mb: 2 } } />
                  <Typography variant="h6" color="text.secondary" sx={ { mb: 1 } }>
                    Замовлень поки немає
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={ { mb: 3 } }>
                    Зробіть перше замовлення, і воно з&apos;явиться тут
                  </Typography>
                  <Button
                    variant="contained"
                    onClick={ () => navigate('/menu') }
                  >
                    Перейти до меню
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Profile;
