export const ROUTES = {
  home: "/",
  about: "/about",
  blog: "/blog",
  contact: "/contact",
  services: "/services",
  primecoreXFinance: "/primecore-x-finance",
  veridianClimateTrust: "/veridian-climate-trust",

  homeInternal: "/home",
} as const;

export type AppRoutes = typeof ROUTES;
