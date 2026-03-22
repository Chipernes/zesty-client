import { ApolloProvider } from '@apollo/client';
import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Routes from './routes';
import client from './services/graphql/client';
import { theme } from './theme/theme';

const App = () => {
  return (
    <ApolloProvider client={ client }>
      <ThemeProvider theme={ theme }>
        <CssBaseline />
        <AuthProvider>
          <CartProvider>
            <Routes />
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </ApolloProvider>
  );
};

export default App;
