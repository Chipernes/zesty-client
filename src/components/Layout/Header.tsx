import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import PersonIcon from '@mui/icons-material/Person';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  MenuItem,
  Badge,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import CartDrawer from '../Cart/CartDrawer';

const pages = [
  { label: 'Головна', path: '/' },
  { label: 'Меню', path: '/menu' },
  { label: 'Бронювання', path: '/booking' },
  { label: 'Про нас', path: '/about' },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [userMenuAnchor, setUserMenuAnchor] = useState<null | HTMLElement>(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = () => {
    logout();
    handleCloseUserMenu();
    navigate('/');
  };

  const isActivePath = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <AppBar position="sticky">
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={ { minHeight: { xs: 64, md: 72 } } }>
            { /* Logo */ }
            <Box
              onClick={ () => navigate('/') }
              sx={
                {
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  cursor: 'pointer',
                  mr: 4,
                }
              }
            >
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
              <Typography
                variant="h5"
                noWrap
                sx={
                  {
                    display: { xs: 'none', md: 'flex' },
                    fontWeight: 700,
                    color: '#fff',
                    letterSpacing: '-0.01em',
                  }
                }
              >
                Zesty
              </Typography>
            </Box>

            { /* Mobile menu button */ }
            <Box sx={ { flexGrow: 1, display: { xs: 'flex', md: 'none' } } }>
              <IconButton
                size="large"
                onClick={ () => setMobileMenuOpen(true) }
                sx={ { color: '#fff' } }
              >
                <MenuIcon />
              </IconButton>
            </Box>

            { /* Mobile logo center */ }
            <Typography
              variant="h5"
              noWrap
              sx={
                {
                  display: { xs: 'flex', md: 'none' },
                  flexGrow: 1,
                  fontWeight: 700,
                  color: '#fff',
                }
              }
            >
              Zesty
            </Typography>

            { /* Desktop navigation */ }
            <Box sx={ { flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 1 } }>
              {
                pages.map((page) => {
                  const isActive = isActivePath(page.path);
                  return (
                    <Button
                      key={ page.path }
                      onClick={ () => navigate(page.path) }
                      sx={
                        {
                          color: isActive ? '#ff701b' : '#fff',
                          fontWeight: 600,
                          px: 2.5,
                          py: 1,
                          borderRadius: 2,
                          fontSize: '0.95rem',
                          backgroundColor: isActive ? 'rgba(255, 112, 27, 0.1)' : 'transparent',
                          '&:hover': {
                            backgroundColor: isActive ? 'rgba(255, 112, 27, 0.15)' : 'rgba(255, 255, 255, 0.1)',
                          },
                        }
                      }
                    >
                      { page.label }
                    </Button>
                  );
                })
              }
            </Box>

            { /* Right side actions */ }
            <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
              { /* Cart button */ }
              <IconButton
                onClick={ () => setCartOpen(true) }
                sx={
                  {
                    color: '#fff',
                    '&:hover': { backgroundColor: 'rgba(255, 112, 27, 0.1)' },
                  }
                }
              >
                <Badge
                  badgeContent={ totalItems }
                  color="primary"
                  sx={
                    {
                      '& .MuiBadge-badge': {
                        backgroundColor: '#ff701b',
                        color: '#fff',
                      },
                    }
                  }
                >
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              { /* User menu */ }
              {
                isAuthenticated ? (
                  <>
                    <IconButton onClick={ handleOpenUserMenu } sx={ { p: 0, ml: 1 } }>
                      <Avatar
                        sx={
                          {
                            width: 40,
                            height: 40,
                            bgcolor: '#ff701b',
                            fontWeight: 600,
                          }
                        }
                      >
                        { user?.login?.charAt(0).toUpperCase() || 'U' }
                      </Avatar>
                    </IconButton>
                    <Menu
                      anchorEl={ userMenuAnchor }
                      open={ Boolean(userMenuAnchor) }
                      onClose={ handleCloseUserMenu }
                      sx={
                        {
                          mt: 1,
                          '& .MuiPaper-root': {
                            backgroundColor: '#2d2d2d',
                            borderRadius: 2,
                            minWidth: 180,
                          },
                        }
                      }
                      anchorOrigin={ { vertical: 'bottom', horizontal: 'right' } }
                      transformOrigin={ { vertical: 'top', horizontal: 'right' } }
                    >
                      <Box sx={ { px: 2, py: 1.5, borderBottom: '1px solid #404040' } }>
                        <Typography fontWeight={ 600 }>{ user?.login }</Typography>
                        <Typography variant="caption" color="text.secondary">
                          { user?.email }
                        </Typography>
                      </Box>
                      <MenuItem
                        onClick={
                          () => {
                            navigate('/profile');
                            handleCloseUserMenu();
                          }
                        }
                      >
                      Мій профіль
                      </MenuItem>
                      <MenuItem
                        onClick={ handleLogout }
                        sx={ { color: '#ff5252' } }
                      >
                      Вийти
                      </MenuItem>
                    </Menu>
                  </>
                ) : (
                  <Button
                    variant="contained"
                    onClick={ () => navigate('/login') }
                    startIcon={ <PersonIcon /> }
                    sx={
                      {
                        ml: 1,
                        display: { xs: 'none', sm: 'flex' },
                      }
                    }
                  >
                  Увійти
                  </Button>
                )
              }
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      { /* Mobile navigation drawer */ }
      <Drawer
        anchor="left"
        open={ mobileMenuOpen }
        onClose={ () => setMobileMenuOpen(false) }
        sx={
          {
            '& .MuiDrawer-paper': {
              width: 280,
              backgroundColor: '#2d2d2d',
            },
          }
        }
      >
        <Box sx={ { p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' } }>
          <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
            <Box
              sx={
                {
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #ff701b 0%, #ff8c42 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }
              }
            >
              <RestaurantIcon sx={ { fontSize: 22, color: '#fff' } } />
            </Box>
            <Typography variant="h6" fontWeight={ 700 }>
              Zesty
            </Typography>
          </Box>
          <IconButton onClick={ () => setMobileMenuOpen(false) }>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={ { borderColor: '#404040' } } />
        <List sx={ { pt: 2 } }>
          {
            pages.map((page) => {
              const isActive = isActivePath(page.path);
              return (
                <ListItem key={ page.path } disablePadding>
                  <ListItemButton
                    onClick={
                      () => {
                        navigate(page.path);
                        setMobileMenuOpen(false);
                      }
                    }
                    sx={
                      {
                        mx: 1,
                        borderRadius: 2,
                        backgroundColor: isActive ? 'rgba(255, 112, 27, 0.1)' : 'transparent',
                        color: isActive ? '#ff701b' : '#fff',
                      }
                    }
                  >
                    <ListItemText
                      primary={ page.label }
                      primaryTypographyProps={ { fontWeight: 600 } }
                    />
                  </ListItemButton>
                </ListItem>
              );
            })
          }
        </List>
        <Box sx={ { mt: 'auto', p: 2 } }>
          {
            !isAuthenticated && (
              <Button
                variant="contained"
                fullWidth
                onClick={
                  () => {
                    navigate('/login');
                    setMobileMenuOpen(false);
                  }
                }
                startIcon={ <PersonIcon /> }
              >
              Увійти
              </Button>
            )
          }
        </Box>
      </Drawer>

      { /* Cart drawer */ }
      <CartDrawer open={ cartOpen } onClose={ () => setCartOpen(false) } />
    </>
  );
};

export default Header;
