import { Request } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthUser {
  id: string;
  username: string;
  role: string;
  jurisdiction: {
    provinceId?: string;
    divisionId?: string;
    districtId?: string;
    tehsilId?: string;
    patwarCircleId?: string;
  };
}

export interface GraphQLContext {
  req: Request;
  user: AuthUser | null;
  isAuthenticated: boolean;
}

export function createContext({ req }: { req: Request }): GraphQLContext {
  const authHeader = req.headers.authorization || '';
  let user: AuthUser | null = null;

  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    try {
      const secret = process.env.JWT_SECRET || 'dev-secret';
      user = jwt.verify(token, secret) as AuthUser;
    } catch {
      user = null;
    }
  }

  return {
    req,
    user,
    isAuthenticated: user !== null,
  };
}

export function requireAuth(context: GraphQLContext): AuthUser {
  if (!context.isAuthenticated || !context.user) {
    throw new Error('UNAUTHENTICATED');
  }
  return context.user;
}

export function requireRole(
  context: GraphQLContext,
  ...roles: string[]
): AuthUser {
  const user = requireAuth(context);
  if (!roles.includes(user.role)) {
    throw new Error('FORBIDDEN');
  }
  return user;
}

