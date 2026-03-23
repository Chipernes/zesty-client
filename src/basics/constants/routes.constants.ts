export const ROUTES = {
  HOME: '/',
  MENU: '/menu',
  DISH: '/menu/:id',
  BOOKING: '/booking',
  CART: '/cart',
  LOGIN: '/login',
  REGISTER: '/register',
  PROFILE: '/profile',
  ABOUT: '/about',
} as const;

export const homeRoute = ROUTES.HOME;
