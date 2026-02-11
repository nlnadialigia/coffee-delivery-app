import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const {handlers, signIn, signOut, auth} = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  pages: {
    signIn: "/[locale]/admin/login",
  },
  callbacks: {
    async signIn({user}) {
      const adminEmail = process.env.ADMIN_EMAIL;

      // Validation: Only allow the specific email in environment variables
      if (user.email === adminEmail) {
        return true;
      }

      return false; // Access denied
    },
    authorized({auth, request: {nextUrl}}) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.includes("/admin");
      const isLoginPath = nextUrl.pathname.includes("/admin/login");

      if (isOnAdmin && !isLoginPath) {
        if (isLoggedIn) return true;
        return false; // Redirect to login
      }

      return true;
    },
  },
});
