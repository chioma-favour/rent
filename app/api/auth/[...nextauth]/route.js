import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.CLIENT_GOOGLE_ID,
      clientSecret: process.env.CLIENT_GOOGLE_SECRET,
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET, // make sure this exists
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
