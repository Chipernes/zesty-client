import { Routes as RouterRoutes, Route } from 'react-router-dom';
import { ROUTES } from '../basics/constants/routes.constants';
import Layout from '../components/Layout/Layout';
import About from './About/About';
import Home from './Home/Home';
import Menu from './Menu/Menu';
import NotFound from './NotFound/NotFound';

const Routes = () => {
  return (
    <Layout>
      <RouterRoutes>
        <Route path={ ROUTES.HOME } element={ <Home /> } />
        <Route path={ ROUTES.MENU } element={ <Menu /> } />
        <Route path={ ROUTES.ABOUT } element={ <About /> } />
        <Route path="*" element={ <NotFound /> } />
      </RouterRoutes>
    </Layout>
  );
};

export default Routes;
