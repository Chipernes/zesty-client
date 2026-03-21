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
import { UserRole } from '../../generated/zesty.types';

const SIGN_UP = gql`
  mutation SignUp($createUserInput: CreateUserInput!) {
    signUp(createUserInput: $createUserInput) {
      _id
      login
      email
      role
    }
  }
`;

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    login: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [signUp, { loading }] = useMutation(SIGN_UP);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Паролі не співпадають');
      return;
    }

    if (formData.password.length < 6) {
      setError('Пароль має бути не менше 6 символів');
      return;
    }

    try {
      await signUp({
        variables: {
          createUserInput: {
            login: formData.login,
            email: formData.email,
            password: formData.password,
            role: UserRole.GUEST,
          },
        },
      });

      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorObj = err as Error;
      setError(errorObj.message || 'Помилка реєстрації. Спробуйте інший логін або email.');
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
            Реєстрація
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Створіть акаунт для збереження замовлень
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

            {
              success && (
                <Alert severity="success" sx={ { mb: 3 } }>
                Реєстрація успішна! Переходимо на сторінку входу...
                </Alert>
              )
            }

            <form onSubmit={ handleSubmit }>
              <TextField
                fullWidth
                label="Логін"
                value={ formData.login }
                onChange={ (e) => setFormData({ ...formData, login: e.target.value }) }
                sx={ { mb: 3 } }
                required
              />

              <TextField
                fullWidth
                label="Email"
                type="email"
                value={ formData.email }
                onChange={ (e) => setFormData({ ...formData, email: e.target.value }) }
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
                helperText="Мінімум 6 символів"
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

              <TextField
                fullWidth
                label="Підтвердження паролю"
                type={ showPassword ? 'text' : 'password' }
                value={ formData.confirmPassword }
                onChange={ (e) => setFormData({ ...formData, confirmPassword: e.target.value }) }
                sx={ { mb: 3 } }
                required
              />

              <Button
                type="submit"
                variant="contained"
                fullWidth
                size="large"
                disabled={ loading || success }
                sx={ { py: 1.5, mb: 3 } }
              >
                { loading ? 'Реєстрація...' : 'Зареєструватись' }
              </Button>

              <Typography variant="body2" textAlign="center" color="text.secondary">
                Вже маєте акаунт?{ ' ' }
                <Link
                  component={ RouterLink }
                  to="/login"
                  sx={ { color: '#ff701b', fontWeight: 600 } }
                >
                  Увійти
                </Link>
              </Typography>
            </form>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Register;
