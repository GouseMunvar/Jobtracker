import CredentialsProvider from "next-auth/providers/credentials";
import type { AuthOptions } from "next-auth";
import User from '../../Models/userModel';
import bcrypt from "bcrypt";
import connectDB from "../../db";
import NextAuth from "next-auth";


export const authOptions: AuthOptions = {
   secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Credentials",

      credentials: {
        username: { label: "Username", type: "text", placeholder: "jsmith" },
        password: { label: "Password", type: "password" },
      },
   
      async authorize(credentials) {
         console.log("Authorize called", credentials);
        if (!credentials?.username || !credentials?.password) {
          return null;
        }

        await connectDB();

        const user = await User.findOne({ email: credentials.username });
        console.log("User found:", user);

        if (!user) return null;

        const isValidUser = await bcrypt.compare(
          credentials.password,
          user.password
        );

        if (!isValidUser) return null;

        return {
          id: user._id.toString(),
          name: user.name,
          email:user.email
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
        token.email = user.email;
      }
      return token;
    },

    

    async session({ session, token }) {
      connectDB()
      if (session.user) {
        (session.user as any).id = token.id;
        session.user.name = token.name;
        session.user.email = token.email;
  

       
      }
      return session;
    },
  },
};


const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };