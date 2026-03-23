import { useMutation, gql } from '@apollo/client';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
  Link,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { AuthResponse } from '../../generated/zesty.types';

const SIGN_IN = gql`
  mutation SignIn($signInInput: SignInInput!) {
    signIn(signInInput: $signInInput) {
      accessToken
      userId
      role
    }
  }
`;

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    login: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const [signIn, { loading }] = useMutation<{ signIn: AuthResponse }>(SIGN_IN);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      const { data } = await signIn({
        variables: {
          signInInput: {
            login: formData.login,
            password: formData.password,
          },
        },
      });

      if (data?.signIn) {
        login({
          userId: data.signIn.userId,
          login: formData.login,
          role: data.signIn.role,
          accessToken: data.signIn.accessToken,
        });
        navigate('/');
      }
    } catch (err) {
      const errorObj = err as Error;
      setError(errorObj.message || 'Помилка входу. Перевірте дані.');
    }
  };

  return (
    <Box
      sx={
        {
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          py: 4,
        }
      }
    >
      <Container maxWidth="sm">
        <Box sx={ { textAlign: 'center', mb: 4 } }>
          <Box
            sx={
              {
                width: 64,
                height: 64,
                borderRadius: '16px',
                background: 'linear-gradient(135deg, #ff701b 0%, #ff8c42 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }
            }
          >
            <RestaurantIcon sx={ { fontSize: 32, color: '#fff' } } />
          </Box>
          <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 1 } }>
            Вхід
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Увійдіть, щоб зберігати замовлення та бронювання
          </Typography>
        </Box>

        <Card>
          <CardContent sx={ { p: 4 } }>
            {
              error && (
                <Alert severity="error" sx={ { mb: 3 } }>
                  { error }
                </Alert>
              )
            }

            <form onSubmit={ handleSubmit }>
              <TextField
                fullWidth
                label="Логін або Email"
                value={ formData.login }
                onChange={ (e) => setFormData({ ...formData, login: e.target.value }) }
                sx={ { mb: 3 } }
                required
              />

              <TextField
                fullWidth
                label="Пароль"
                type={ showPassword ? 'text' : 'password' }
                value={ formData.password }
                onChange={ (e) => setFormData({ ...formData, password: e.target.value }) }
                sx={ { mb: 3 } }
                required
                InputProps={
                  {
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={ () => setShowPassword(!showPassword) }
                          edge="end"
                        >
                          { showPassword ? <VisibilityOff /> : <Visibility /> }
                        </IconButton>
                      </InputAdornment>
                    ),
                  }
                }
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={ loading }
                sx={ { py: 1.5, mb: 3 } }
              >
                { loading ? 'Вхід...' : 'Увійти' }
              </Button>

              <Typography variant="body2" textAlign="center" color="text.secondary">
                Немає акаунту?{ ' ' }
                <Link
                  component={ RouterLink }
                  to="/register"
                  sx={ { color: '#ff701b', fontWeight: 600 } }
                >
                  Зареєструватись
                </Link>
              </Typography>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Login;
