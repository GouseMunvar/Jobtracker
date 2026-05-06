import CredentialsProvider from "next-auth/providers/credentials";
import type { AuthOptions } from "next-auth";
import User from '../../Models/userModel';
import bcrypt from "bcrypt";
import connectDB from "../../db";
import NextAuth from "next-auth";


export const authOptions: AuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        await connectDB();

        const user = await User.findOne({ name: credentials.username });

        if (!user) return null;

        const isValidUser = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValidUser) return null;

        return {
          id: user._id.toString(),
          name: user.name,
        };
      },
      
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // 1 hour (in seconds)
  },


  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
      }
      return token;
    },

    

    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
       
      }
      return session;
    },
  },
};


const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };