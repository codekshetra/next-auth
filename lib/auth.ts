import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import prisma from "./prisma";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      try {
        if (!user.email) {
          return false;
        }
        const existinguser = await prisma.user.findUnique({
          where: { email: user.email },
        });


        // existingUser = yes

// true
        if (!existinguser) {
          await prisma.user.create({
            data: {
              email: user.email,
              name: user.name,
              profileImage: user.image,
            },
          });
        }
        return true;
      } catch (error) {
        console.log("Internal Server Error", error);
        return false;
      }
    },
    //BACKEND 
    async session({ session }) {
      // Add user id to session
      if (session.user?.email) {
        const user = await prisma.user.findUnique({
          where: { email: session.user.email },
        });
        if (user) {
          session.user.id = user.id;
        }
      }
      return session;
    },
  },
};
