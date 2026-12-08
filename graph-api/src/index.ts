import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { ApolloServer } from 'apollo-server-express';
import { connectDB } from './db/connection';
import { schema } from './graphql/schema';
import { createContext } from './graphql/context';

const PORT = process.env.PORT || 4000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

async function bootstrap(): Promise<void> {
  // ── Database ───────────────────────────────────────────────────────────────
  await connectDB();

  // ── Express App ───────────────────────────────────────────────────────────
  const app = express();

  app.use(
    helmet({
      contentSecurityPolicy:
        process.env.NODE_ENV === 'production' ? undefined : false,
      crossOriginEmbedderPolicy: false,
    }),
  );

  app.use(
    cors({
      origin: CORS_ORIGIN,
      credentials: true,
    }),
  );

  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));

  // ── Health Check ──────────────────────────────────────────────────────────
  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'PLRMS Graph API',
      version: '1.0.0',
      environment: process.env.NODE_ENV,
      timestamp: new Date().toISOString(),
    });
  });

  // ── Apollo Server ─────────────────────────────────────────────────────────
  const apolloServer = new ApolloServer({
    schema,
    context: createContext,
    introspection: true,
    formatError: (error) => {
      console.error('[GraphQL Error]', error);
      return {
        message: error.message,
        code: error.extensions?.code,
        path: error.path,
      };
    },
  });

  await apolloServer.start();

  apolloServer.applyMiddleware({
    app: app as unknown as Parameters<typeof apolloServer.applyMiddleware>[0]['app'],
    path: '/graphql',
    cors: false, // already handled by express cors middleware
  });

  // ── Start Listening ───────────────────────────────────────────────────────
  app.listen(PORT, () => {
    console.log(`\n🚀 PLRMS Graph API running`);
    console.log(`   REST Health : http://localhost:${PORT}/health`);
    console.log(`   GraphQL     : http://localhost:${PORT}/graphql`);
    console.log(`   Environment : ${process.env.NODE_ENV}\n`);
  });
}

bootstrap().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

