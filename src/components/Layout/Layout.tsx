import { Box } from '@mui/material';
import { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  return (
    <Box
      sx={
        {
          display: 'flex',
          flexDirection: 'column',
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }
      }
    >
      <Header />
      <Box component="main" sx={ { flexGrow: 1 } }>
        { children }
      </Box>
      <Footer />
    </Box>
  );
};

export default Layout;
