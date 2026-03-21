import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EventSeatIcon from '@mui/icons-material/EventSeat';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Alert,
  Snackbar,
} from '@mui/material';
import { useState } from 'react';
import { useGetAllTables } from '../../basics/graphql/queries/tables';
import { TableSection } from '../../generated/zesty.types';

const sectionLabels: Record<TableSection, string> = {
  [TableSection.MAIN_HALL]: 'Основний зал',
  [TableSection.TERRACE]: 'Тераса',
  [TableSection.VIP]: 'VIP зона',
  [TableSection.BAR]: 'Біля бару',
};

const sectionDescriptions: Record<TableSection, string> = {
  [TableSection.MAIN_HALL]: 'Затишний основний зал ресторану',
  [TableSection.TERRACE]: 'Відкрита тераса з видом на місто',
  [TableSection.VIP]: 'Приватна VIP зона для особливих подій',
  [TableSection.BAR]: 'Столики біля бару для швидких зустрічей',
};

const timeSlots = [
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00', '18:30', '19:00', '19:30',
  '20:00', '20:30', '21:00', '21:30', '22:00',
];

const Booking = () => {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    guests: 2,
    section: '' as TableSection | '',
    name: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const { data: tablesData } = useGetAllTables();
  const tables = tablesData?.findAllTables || [];

  const sectionCapacity = Object.values(TableSection).reduce((acc, section) => {
    const sectionTables = tables.filter((t) => t.section === section);
    const totalCapacity = sectionTables.reduce((sum, t) => sum + t.capacity, 0);
    acc[section] = totalCapacity;
    return acc;
  }, {} as Record<TableSection, number>);

  const handleChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowSuccess(true);
  };

  const today = new Date().toISOString().split('T')[0];

  if (submitted) {
    return (
      <Box sx={ { py: 8 } }>
        <Container maxWidth="sm">
          <Box sx={ { textAlign: 'center' } }>
            <CheckCircleIcon sx={ { fontSize: 80, color: '#4caf50', mb: 3 } } />
            <Typography variant="h3" fontWeight={ 700 } sx={ { mb: 2 } }>
              Дякуємо за бронювання!
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={ { mb: 4 } }>
              Ми зв&apos;яжемося з вами для підтвердження
            </Typography>
            <Card sx={ { mb: 4, textAlign: 'left' } }>
              <CardContent>
                <Typography variant="h6" fontWeight={ 600 } sx={ { mb: 2 } }>
                  Деталі бронювання:
                </Typography>
                <Grid container spacing={ 2 }>
                  <Grid size={ { xs: 6 } }>
                    <Typography color="text.secondary">Дата:</Typography>
                    <Typography fontWeight={ 500 }>{ formData.date }</Typography>
                  </Grid>
                  <Grid size={ { xs: 6 } }>
                    <Typography color="text.secondary">Час:</Typography>
                    <Typography fontWeight={ 500 }>{ formData.time }</Typography>
                  </Grid>
                  <Grid size={ { xs: 6 } }>
                    <Typography color="text.secondary">Гостей:</Typography>
                    <Typography fontWeight={ 500 }>{ formData.guests }</Typography>
                  </Grid>
                  <Grid size={ { xs: 6 } }>
                    <Typography color="text.secondary">Зона:</Typography>
                    <Typography fontWeight={ 500 }>
                      { formData.section ? sectionLabels[formData.section] : 'Будь-яка' }
                    </Typography>
                  </Grid>
                  <Grid size={ { xs: 12 } }>
                    <Typography color="text.secondary">Ім&apos;я:</Typography>
                    <Typography fontWeight={ 500 }>{ formData.name }</Typography>
                  </Grid>
                  <Grid size={ { xs: 12 } }>
                    <Typography color="text.secondary">Телефон:</Typography>
                    <Typography fontWeight={ 500 }>{ formData.phone }</Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
            <Button
              variant="contained"
              onClick={
                () => {
                  setSubmitted(false);
                  setFormData({
                    date: '',
                    time: '',
                    guests: 2,
                    section: '',
                    name: '',
                    phone: '',
                    email: '',
                    notes: '',
                  });
                }
              }
            >
              Нове бронювання
            </Button>
          </Box>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={ { py: 4 } }>
      <Container maxWidth="lg">
        { /* Header */ }
        <Box sx={ { textAlign: 'center', mb: 6 } }>
          <Typography variant="h2" fontWeight={ 700 } sx={ { mb: 2 } }>
            Бронювання столика
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={ { maxWidth: 600, mx: 'auto' } }>
            Заповніть форму, і ми зарезервуємо для вас найкраще місце
          </Typography>
        </Box>

        <Grid container spacing={ 4 }>
          { /* Section selection */ }
          <Grid size={ { xs: 12, md: 5 } }>
            <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
              Оберіть зону
            </Typography>
            <Grid container spacing={ 2 }>
              {
                Object.values(TableSection).map((section) => (
                  <Grid size={ { xs: 12, sm: 6 } } key={ section }>
                    <Card
                      onClick={ () => handleChange('section', formData.section === section ? '' : section) }
                      sx={
                        {
                          cursor: 'pointer',
                          border: formData.section === section ? '2px solid #ff701b' : '2px solid transparent',
                          backgroundColor: formData.section === section ? 'rgba(255, 112, 27, 0.1)' : '#363636',
                          '&:hover': {
                            backgroundColor: formData.section === section
                              ? 'rgba(255, 112, 27, 0.15)'
                              : '#404040',
                          },
                        }
                      }
                    >
                      <CardContent>
                        <Box sx={ { display: 'flex', alignItems: 'center', gap: 1, mb: 1 } }>
                          <EventSeatIcon sx={ { color: '#ff701b' } } />
                          <Typography variant="h6" fontWeight={ 600 }>
                            { sectionLabels[section] }
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={ { mb: 1 } }>
                          { sectionDescriptions[section] }
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                        До { sectionCapacity[section] || 0 } гостей
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              }
            </Grid>
          </Grid>

          { /* Booking form */ }
          <Grid size={ { xs: 12, md: 7 } }>
            <Card>
              <CardContent sx={ { p: 4 } }>
                <Typography variant="h5" fontWeight={ 600 } sx={ { mb: 3 } }>
                  Ваші дані
                </Typography>
                <form onSubmit={ handleSubmit }>
                  <Grid container spacing={ 3 }>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Дата"
                        type="date"
                        value={ formData.date }
                        onChange={ (e) => handleChange('date', e.target.value) }
                        InputLabelProps={ { shrink: true } }
                        inputProps={ { min: today } }
                        required
                      />
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <FormControl fullWidth required>
                        <InputLabel>Час</InputLabel>
                        <Select
                          value={ formData.time }
                          label="Час"
                          onChange={ (e) => handleChange('time', e.target.value) }
                        >
                          {
                            timeSlots.map((time) => (
                              <MenuItem key={ time } value={ time }>
                                { time }
                              </MenuItem>
                            ))
                          }
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Кількість гостей"
                        type="number"
                        value={ formData.guests }
                        onChange={ (e) => handleChange('guests', parseInt(e.target.value, 10) || 1) }
                        inputProps={ { min: 1, max: 20 } }
                        required
                      />
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Ім'я"
                        value={ formData.name }
                        onChange={ (e) => handleChange('name', e.target.value) }
                        required
                      />
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Телефон"
                        value={ formData.phone }
                        onChange={ (e) => handleChange('phone', e.target.value) }
                        placeholder="+380"
                        required
                      />
                    </Grid>
                    <Grid size={ { xs: 12, sm: 6 } }>
                      <TextField
                        fullWidth
                        label="Email (необов'язково)"
                        type="email"
                        value={ formData.email }
                        onChange={ (e) => handleChange('email', e.target.value) }
                      />
                    </Grid>
                    <Grid size={ { xs: 12 } }>
                      <TextField
                        fullWidth
                        label="Побажання (необов'язково)"
                        multiline
                        rows={ 3 }
                        value={ formData.notes }
                        onChange={ (e) => handleChange('notes', e.target.value) }
                        placeholder="Особливі побажання, святкування, алергії..."
                      />
                    </Grid>
                    <Grid size={ { xs: 12 } }>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        fullWidth
                        sx={ { py: 1.5 } }
                      >
                        Забронювати
                      </Button>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={ showSuccess }
        autoHideDuration={ 6000 }
        onClose={ () => setShowSuccess(false) }
      >
        <Alert severity="success" onClose={ () => setShowSuccess(false) }>
          Бронювання успішно створено!
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default Booking;
