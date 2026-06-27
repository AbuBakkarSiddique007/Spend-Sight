import NextAuth, { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google";
import { collections, dbConnect } from "@/lib/dbConnect";
import { loginUser } from "@/action/server/auth";

export const authOptions: NextAuthOptions = {
    providers: [

        CredentialsProvider({
            name: 'Credentials',

            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },

            async authorize(credentials, req) {

                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                try {
                    const response = await loginUser({
                        email: credentials.email,
                        password: credentials.password
                    });

                    if (response.success && response.data) {
                        return response.data;
                    }

                    console.log("Failed to login user:", response.message);

                    return null;

                } catch (error) {
                    console.log("Authorize error:", error);
                    return null;
                }
            }
        }),

        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID || "",
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || ""
        })
    ],

    callbacks: {
        async signIn({ user, account, profile, email, credentials }) {

            if (account?.provider === "google") {

                const isExist = await dbConnect(collections.USER).findOne({
                    email: user?.email,
                });

                if (isExist) {
                    return true;
                }

                const newUser = {
                    provider: account?.provider,
                    name: user?.name,
                    email: user?.email,
                    image: user?.image,
                    role: "user",
                    createdAt: new Date(),
                    updatedAt: new Date()
                };

                const result = await dbConnect(collections.USER).insertOne(newUser);
                return result.acknowledged;
            }
            return true;
        },

        async jwt({ token, user, account, profile, isNewUser }) {
            
            if (user) {
                if (account?.provider === "google") {
                    
                    const dbUser = await dbConnect(collections.USER).findOne({
                        email: user?.email
                    });

                    token.role = dbUser?.role || "user";
                    token.email = dbUser?.email;
                    token.id = dbUser?._id?.toString();

                } else {
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    const u = user as any;
                    token.role = u?.role;
                    token.email = u?.email;
                    token.id = u?._id?.toString();
                }
            }
            return token;
        },

        async session({ session, token }) {
            if (token && session.user) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (session.user as any).role = token.role;
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                (session.user as any).id = token.id;
            }
            return session;
        }
    },
    session: {
        strategy: "jwt"
    },
    secret: process.env.NEXTAUTH_SECRET
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }