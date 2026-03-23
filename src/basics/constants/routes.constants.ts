export const ROUTES = {
  HOME: '/',
  MENU: '/menu',
  DISH: '/menu/:id',
  CART: '/cart',
  ABOUT: '/about',
} as const;

export const homeRoute = ROUTES.HOME;
