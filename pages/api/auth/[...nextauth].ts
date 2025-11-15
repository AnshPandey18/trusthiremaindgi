import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import GithubProvider from 'next-auth/providers/github';
import LinkedInProvider from 'next-auth/providers/linkedin';
import { User } from 'next-auth';

// Mock user data for demo purposes
const users = [
  { id: '1', email: 'client@example.com', password: 'password123', role: 'client' as const, name: 'Client User' },
  { id: '2', email: 'freelancer@example.com', password: 'password123', role: 'freelancer' as const, name: 'Freelancer User' },
];

export default NextAuth({
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const user = users.find(user => 
          user.email === credentials.email && user.password === credentials.password
        );

        if (user) {
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          } as User;
        }
        
        return null;
      }
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_ID || 'dummy-client-id',
      clientSecret: process.env.GOOGLE_SECRET || 'dummy-client-secret',
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID || 'dummy-client-id',
      clientSecret: process.env.GITHUB_SECRET || 'dummy-client-secret',
    }),
    LinkedInProvider({
      clientId: process.env.LINKEDIN_ID || 'dummy-client-id',
      clientSecret: process.env.LINKEDIN_SECRET || 'dummy-client-secret',
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
  },
  secret: process.env.NEXTAUTH_SECRET || 'your-secret-key',
}); 