import AddIcon from '@mui/icons-material/Add';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import RemoveIcon from '@mui/icons-material/Remove';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Divider,
  IconButton,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import { OrderPaymentMethod } from '../../generated/zesty.types';

const paymentMethodLabels: Record<OrderPaymentMethod, string> = {
  [OrderPaymentMethod.CARD]: 'Картка',
  [OrderPaymentMethod.CASH]: 'Готівка',
  [OrderPaymentMethod.MIXED]: 'Змішана оплата',
};

const Cart = () => {
  const navigate = useNavigate();
  const { items, totalPrice, updateQuantity, removeItem, clearCart } = useCart();
  const { isAuthenticated } = useAuth();

  const [orderType, setOrderType] = useState<'delivery' | 'takeaway' | 'dine-in'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<OrderPaymentMethod>(OrderPaymentMethod.CARD);
  const [contactInfo, setContactInfo] = useState({
    name: '',
    phone: '',
    address: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const deliveryFee = orderType === 'delivery' ? 50 : 0;
  const finalTotal = totalPrice + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Box sx={ { py: 8 } }>
        <Container maxWidth="sm">
          <Box sx={ { textAlign: 'center' } }>
            <CheckCircleIcon sx={ { fontSize: 80, color: '#4caf50', mb: 3 } } />
            <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 2 } }>
              Замовлення прийнято!
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={ { mb: 4 } }>
              Ми зв&apos;яжемося з вами для підтвердження замовлення
            </Typography>
            <Button
              variant="contained"
              onClick={ () => navigate('/menu') }
            >
              Повернутись до меню
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  if (items.length === 0) {
    return (
      <Box sx={ { py: 8 } }>
        <Container maxWidth="sm">
          <Box sx={ { textAlign: 'center' } }>
            <ShoppingCartIcon sx={ { fontSize: 80, color: '#404040', mb: 3 } } />
            <Typography variant="h4" fontWeight={ 700 } sx={ { mb: 2 } }>
              Кошик порожній
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={ { mb: 4 } }>
              Додайте страви з меню, щоб оформити замовлення
            </Typography>
            <Button
              variant="contained"
              onClick={ () => navigate('/menu') }
            >
              Перейти до меню
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={ { py: 4 } }>
      <Container maxWidth="lg">
        <Typography variant="h2" fontWeight={ 700 } sx={ { mb: 4 } }>
          Оформлення замовлення
        </Typography>

        <Grid container spacing={ 4 }>
          { /* Cart items */ }
          <Grid size={ { xs: 12, md: 7 } }>
            <Card sx={ { mb: 3 } }>
              <CardContent>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
                  Ваше замовлення
                </Typography>
                {
                  items.map((item, index) => (
                    <Box key={ item.dish._id }>
                      <Box
                        sx={
                          {
                            display: 'flex',
                            gap: 2,
                            py: 2,
                          }
                        }
                      >
                        <Box
                          component="img"
                          src={ item.dish.photo || 'https://via.placeholder.com/100x100?text=Dish' }
                          alt={ item.dish.title }
                          sx={
                            {
                              width: 80,
                              height: 80,
                              borderRadius: 2,
                              objectFit: 'cover',
                            }
                          }
                          onError={
                            (e: React.SyntheticEvent<HTMLImageElement>) => {
                              e.currentTarget.src = 'https://via.placeholder.com/100x100?text=Dish';
                            }
                          }
                        />
                        <Box sx={ { flexGrow: 1 } }>
                          <Typography variant="h6" fontWeight={ 600 }>
                            { item.dish.title }
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            { item.dish.price.toFixed(2) } грн
                          </Typography>
                        </Box>
                        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1 } }>
                          <IconButton
                            size="small"
                            onClick={ () => updateQuantity(item.dish._id, item.quantity - 1) }
                          >
                            <RemoveIcon />
                          </IconButton>
                          <Typography sx={ { minWidth: 24, textAlign: 'center' } }>
                            { item.quantity }
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={ () => updateQuantity(item.dish._id, item.quantity + 1) }
                          >
                            <AddIcon />
                          </IconButton>
                        </Box>
                        <Box sx={ { display: 'flex', alignItems: 'center', gap: 2 } }>
                          <Typography variant="h6" fontWeight={ 600 } sx={ { minWidth: 100, textAlign: 'right' } }>
                            { (item.dish.price * item.quantity).toFixed(2) } грн
                          </Typography>
                          <IconButton
                            onClick={ () => removeItem(item.dish._id) }
                            sx={ { color: '#ff5252' } }
                          >
                            <DeleteOutlineIcon />
                          </IconButton>
                        </Box>
                      </Box>
                      { index < items.length - 1 && <Divider /> }
                    </Box>
                  ))
                }
              </CardContent>
            </Card>

            { /* Order type */ }
            <Card sx={ { mb: 3 } }>
              <CardContent>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
                  Спосіб отримання
                </Typography>
                <RadioGroup
                  value={ orderType }
                  onChange={ (e) => setOrderType(e.target.value as typeof orderType) }
                >
                  <FormControlLabel
                    value="delivery"
                    control={ <Radio /> }
                    label="Доставка (+50 грн)"
                  />
                  <FormControlLabel
                    value="takeaway"
                    control={ <Radio /> }
                    label="Самовивіз"
                  />
                  <FormControlLabel
                    value="dine-in"
                    control={ <Radio /> }
                    label="В закладі"
                  />
                </RadioGroup>
              </CardContent>
            </Card>

            { /* Contact info */ }
            <Card>
              <CardContent>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
                  Контактна інформація
                </Typography>
                <form onSubmit={ handleSubmit }>
                  <Grid container spacing={ 2 }>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Ім'я"
                        value={ contactInfo.name }
                        onChange={ (e) => setContactInfo({ ...contactInfo, name: e.target.value }) }
                        required
                      />
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Телефон"
                        value={ contactInfo.phone }
                        onChange={ (e) => setContactInfo({ ...contactInfo, phone: e.target.value }) }
                        placeholder="+380"
                        required
                      />
                    </Grid>
                    {
                      orderType === 'delivery' && (
                        <Grid size={ { xs: 12 } }>
                          <TextField
                            fullWidth
                            label="Адреса доставки"
                            value={ contactInfo.address }
                            onChange={ (e) => setContactInfo({ ...contactInfo, address: e.target.value }) }
                            required
                          />
                        </Grid>
                      )
                    }
                    <Grid size={ { xs: 12 } }>
                      <TextField
                        fullWidth
                        label="Коментар до замовлення"
                        multiline
                        rows={ 2 }
                        value={ contactInfo.notes }
                        onChange={ (e) => setContactInfo({ ...contactInfo, notes: e.target.value }) }
                      />
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>

          { /* Order summary */ }
          <Grid size={ { xs: 12, md: 5 } }>
            <Card sx={ { position: 'sticky', top: 100 } }>
              <CardContent>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
                  Підсумок
                </Typography>

                <Box sx={ { mb: 3 } }>
                  <Box sx={ { display: 'flex', justifyContent: 'space-between', mb: 1 } }>
                    <Typography color="text.secondary">Страви ({ items.length })</Typography>
                    <Typography>{ totalPrice.toFixed(2) } грн</Typography>
                  </Box>
                  {
                    orderType === 'delivery' && (
                      <Box sx={ { display: 'flex', justifyContent: 'space-between', mb: 1 } }>
                        <Typography color="text.secondary">Доставка</Typography>
                        <Typography>{ deliveryFee.toFixed(2) } грн</Typography>
                      </Box>
                    )
                  }
                  <Divider sx={ { my: 2 } } />
                  <Box sx={ { display: 'flex', justifyContent: 'space-between' } }>
                    <Typography variant="h5" fontWeight={ 600 }>Разом</Typography>
                    <Typography variant="h5" fontWeight={ 700 } color="primary">
                      { finalTotal.toFixed(2) } грн
                    </Typography>
                  </Box>
                </Box>

                <FormControl fullWidth sx={ { mb: 3 } }>
                  <InputLabel>Спосіб оплати</InputLabel>
                  <Select
                    value={ paymentMethod }
                    label="Спосіб оплати"
                    onChange={ (e) => setPaymentMethod(e.target.value as OrderPaymentMethod) }
                  >
                    {
                      Object.values(OrderPaymentMethod).map((method) => (
                        <MenuItem key={ method } value={ method }>
                          { paymentMethodLabels[method] }
                        </MenuItem>
                      ))
                    }
                  </Select>
                </FormControl>

                {
                  !isAuthenticated && (
                    <Alert severity="info" sx={ { mb: 3 } }>
                      <Typography variant="body2">
                        <strong>Увійдіть</strong>, щоб зберегти історію замовлень
                      </Typography>
                    </Alert>
                  )
                }

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={ handleSubmit }
                  disabled={ !contactInfo.name || !contactInfo.phone || (orderType === 'delivery' && !contactInfo.address) }
                >
                  Підтвердити замовлення
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Cart;
