import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EmailIcon from '@mui/icons-material/Email';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import TelegramIcon from '@mui/icons-material/Telegram';
import { Box, Container, Typography, Grid, IconButton, Link } from '@mui/material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={
        {
          backgroundColor: '#1a1a1a',
          borderTop: '1px solid #404040',
          pt: 6,
          pb: 3,
          mt: 'auto',
        }
      }
    >
      <Container maxWidth="xl">
        <Grid container spacing={ 4 }>
          { /* Logo and description */ }
          <Grid size={ { xs: 12, md: 4 } }>
            <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 } }>
              <Box
                sx={
                  {
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #ff701b 0%, #ff8c42 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }
                }
              >
                <RestaurantIcon sx={ { fontSize: 24, color: '#fff' } } />
              </Box>
              <Typography variant="h5" fontWeight={ 700 }>
                Zesty
              </Typography>
            </Box>
            <Typography color="text.secondary" sx={ { mb: 3, maxWidth: 300 } }>
              Сучасний ресторан з вишуканою кухнею та затишною атмосферою.
              Ми створюємо незабутні гастрономічні враження.
            </Typography>
            <Box sx={ { display: 'flex', gap: 1 } }>
              <IconButton
                component="a"
                href="https://instagram.com"
                target="_blank"
                sx={
                  {
                    color: '#b3b3b3',
                    '&:hover': { color: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                  }
                }
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                component="a"
                href="https://facebook.com"
                target="_blank"
                sx={
                  {
                    color: '#b3b3b3',
                    '&:hover': { color: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                  }
                }
              >
                <FacebookIcon />
              </IconButton>
              <IconButton
                component="a"
                href="https://t.me"
                target="_blank"
                sx={
                  {
                    color: '#b3b3b3',
                    '&:hover': { color: '#ff701b', backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                  }
                }
              >
                <TelegramIcon />
              </IconButton>
            </Box>
          </Grid>

          { /* Contact info */ }
          <Grid size={ { xs: 12, sm: 6, md: 4 } }>
            <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 3 } }>
              Контакти
            </Typography>
            <Box sx={ { display: 'flex', flexDirection: 'column', gap: 2 } }>
              <Box sx={ { display: 'flex', alignItems: 'flex-start', gap: 1.5 } }>
                <LocationOnIcon sx={ { color: '#ff701b', mt: 0.3 } } />
                <Typography color="text.secondary">
                  вул. Хрещатик, 1<br />
                  Київ, 01001
                </Typography>
              </Box>
              <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
                <PhoneIcon sx={ { color: '#ff701b' } } />
                <Link
                  href="tel:+380441234567"
                  color="text.secondary"
                  sx={ { '&:hover': { color: '#ff701b' } } }
                >
                  +38 (044) 123-45-67
                </Link>
              </Box>
              <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
                <EmailIcon sx={ { color: '#ff701b' } } />
                <Link
                  href="mailto:info@zesty.ua"
                  color="text.secondary"
                  sx={ { '&:hover': { color: '#ff701b' } } }
                >
                  info@zesty.ua
                </Link>
              </Box>
            </Box>
          </Grid>

          { /* Working hours */ }
          <Grid size={ { xs: 12, sm: 6, md: 4 } }>
            <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 3 } }>
              Графік роботи
            </Typography>
            <Box sx={ { display: 'flex', alignItems: 'flex-start', gap: 1.5 } }>
              <AccessTimeIcon sx={ { color: '#ff701b', mt: 0.3 } } />
              <Box>
                <Typography color="text.secondary" sx={ { mb: 1 } }>
                  <strong>Пн-Чт:</strong> 11:00 - 23:00
                </Typography>
                <Typography color="text.secondary" sx={ { mb: 1 } }>
                  <strong>Пт-Сб:</strong> 11:00 - 01:00
                </Typography>
                <Typography color="text.secondary">
                  <strong>Нд:</strong> 12:00 - 22:00
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        { /* Copyright */ }
        <Box
          sx={
            {
              mt: 5,
              pt: 3,
              borderTop: '1px solid #404040',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
            }
          }
        >
          <Typography variant="body2" color="text.secondary">
            { currentYear } Zesty Restaurant. Всі права захищені.
          </Typography>
          <Box sx={ { display: 'flex', gap: 3 } }>
            <Link
              href="/about"
              color="text.secondary"
              sx={ { fontSize: '0.875rem', '&:hover': { color: '#ff701b' } } }
            >
              Про нас
            </Link>
            <Link
              href="/menu"
              color="text.secondary"
              sx={ { fontSize: '0.875rem', '&:hover': { color: '#ff701b' } } }
            >
              Меню
            </Link>
            <Link
              href="/booking"
              color="text.secondary"
              sx={ { fontSize: '0.875rem', '&:hover': { color: '#ff701b' } } }
            >
              Бронювання
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
