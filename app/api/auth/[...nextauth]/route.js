import NextAuth from "next-auth"
import GitHubProvider from "next-auth/providers/github"
import mongoose from "mongoose";
import User from "@/app/models/User";

const handler = NextAuth({
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  pages: {
    signIn: "/login"
  },

  callbacks: {

    async signIn({ user, account }) {

      if (account.provider === "github") {

        await mongoose.connect("mongodb://localhost:27017/chai");

        const currentUser = await User.findOne({ email: user.email });

        if (!currentUser) {
          const newUser = new User({
            name: user.name,
            email: user.email,
            image: user.image
          });

          await newUser.save();
        }

        return true;
      }
    },

    async session({ session }) {

      const dbUser = await User.findOne({ email: session.user.email });

      session.user.name = dbUser.name;

      return session
    }

  }
});

export { handler as GET, handler as POST }