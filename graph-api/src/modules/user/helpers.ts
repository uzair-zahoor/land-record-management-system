import jwt from 'jsonwebtoken';
import { type GraphQLContext } from '../../graphql/context';
import { type IUser } from './interface';
import { AuditLogModel } from './schema';

export function signUserToken(user: IUser): string {
  const secret = process.env.JWT_SECRET || 'dev-secret';
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role,
      jurisdiction: {
        provinceId: user.jurisdiction?.province?.toString(),
        districtId: user.jurisdiction?.district?.toString(),
        tehsilId: user.jurisdiction?.tehsil?.toString(),
      },
    },
    secret,
    { expiresIn: '7d' },
  );
}

export async function recordAudit(
  context: GraphQLContext | null,
  params: {
    action: string;
    entityType: string;
    entityId?: string;
    summary: string;
    metadata?: Record<string, unknown>;
  },
): Promise<void> {
  try {
    await AuditLogModel.create({
      actorId: context?.user?.id,
      actorName: context?.user?.username || 'system',
      actorRole: context?.user?.role || 'System',
      action: params.action,
      entityType: params.entityType,
      entityId: params.entityId,
      summary: params.summary,
      metadata: params.metadata,
      ipAddress: context?.req?.ip,
    });
  } catch (err) {
    console.warn('AuditLog write skipped:', err);
  }
}
