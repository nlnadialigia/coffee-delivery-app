import {auth} from "@/auth";
import createMiddleware from "next-intl/middleware";
import {routing} from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default auth((req) => {
  const {nextUrl} = req;
  const isLoggedIn = !!req.auth;

  // Basic check for admin routes
  const isAdminRoute = nextUrl.pathname.match(/\/(en|pt-br)\/admin(\/.*)?/) || nextUrl.pathname.startsWith('/admin');
  const isLoginRoute = nextUrl.pathname.includes('/admin/login');

  if (isAdminRoute && !isLoginRoute && !isLoggedIn) {
    // Determine the locale to redirect correctly
    const locale = nextUrl.pathname.split('/')[1] || 'en';
    const loginUrl = new URL(`/${locale}/admin/login`, nextUrl.origin);
    return Response.redirect(loginUrl);
  }

  return intlMiddleware(req);
});

export const config = {
  // Match only internationalized pathnames
  matcher: [
    // Enable a redirect to a matching locale at the root
    '/',

    // Set a cookie to remember the previous locale for
    // all requests that have a locale prefix
    '/(pt-br|en)/:path*',

    // Enable redirects for internal paths
    '/((?!api|_next|_static|_vercel|[\\w-]+\\.\\w+).*)'
  ]
};
