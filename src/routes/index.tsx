import { Routes as RouterRoutes, Route } from 'react-router-dom';
import { ROUTES } from '../basics/constants/routes.constants';
import Layout from '../components/Layout/Layout';
import About from './About/About';
import Login from './Auth/Login';
import Register from './Auth/Register';
import Booking from './Booking/Booking';
import Cart from './Cart/Cart';
import Home from './Home/Home';
import DishDetails from './Menu/DishDetails';
import Menu from './Menu/Menu';
import NotFound from './NotFound/NotFound';
import Profile from './Profile/Profile';

const Routes = () => {
  return (
    <Layout>
      <RouterRoutes>
        <Route path={ ROUTES.HOME } element={ <Home /> } />
        <Route path={ ROUTES.MENU } element={ <Menu /> } />
        <Route path={ ROUTES.DISH } element={ <DishDetails /> } />
        <Route path={ ROUTES.BOOKING } element={ <Booking /> } />
        <Route path={ ROUTES.CART } element={ <Cart /> } />
        <Route path={ ROUTES.LOGIN } element={ <Login /> } />
        <Route path={ ROUTES.REGISTER } element={ <Register /> } />
        <Route path={ ROUTES.PROFILE } element={ <Profile /> } />
        <Route path={ ROUTES.ABOUT } element={ <About /> } />
        <Route path="*" element={ <NotFound /> } />
      </RouterRoutes>
    </Layout>
  );
};

export default Routes;
