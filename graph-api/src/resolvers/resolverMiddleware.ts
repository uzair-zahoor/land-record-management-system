import { type ResolverMiddleware } from 'graphql-compose';
import { type ZodTypeAny } from 'zod';
import { type GraphQLContext } from '../graphql/context';
import { recordAudit } from '../modules/user/helpers';

export function createMetadataMiddleware<TSource = unknown>(): ResolverMiddleware<
  TSource,
  GraphQLContext
> {
  return async (resolve, source, args, context, info) => {
    const actor = context?.user?.username || 'system';
    if (args && typeof args === 'object' && 'record' in args) {
      args.record = {
        ...(args.record as Record<string, unknown>),
        createdBy: actor,
        updatedBy: actor,
        isDeleted: false,
      };
    }
    return resolve(source, args, context, info);
  };
}

export function updateMetadataMiddleware<TSource = unknown>(): ResolverMiddleware<
  TSource,
  GraphQLContext
> {
  return async (resolve, source, args, context, info) => {
    const actor = context?.user?.username || 'system';
    if (args && typeof args === 'object' && 'record' in args) {
      args.record = {
        ...(args.record as Record<string, unknown>),
        updatedBy: actor,
      };
    }
    return resolve(source, args, context, info);
  };
}

/**
 * Validates `args.record` against a Zod schema before executing a mutation resolver.
 */
export function validateRecordMiddleware<TSource = unknown>(
  schema: ZodTypeAny,
): ResolverMiddleware<TSource, GraphQLContext> {
  return async (resolve, source, args, context, info) => {
    if (args && typeof args === 'object' && 'record' in args) {
      const parsed = schema.safeParse(args.record);
      if (!parsed.success) {
        const details = parsed.error.issues
          .map((i) => `${i.path.join('.') || 'record'}: ${i.message}`)
          .join('; ');
        throw new Error(`Validation failed: ${details}`);
      }
    }
    return resolve(source, args, context, info);
  };
}

/**
 * Records an AuditLog entry after a mutation completes successfully.
 */
export function auditLogMiddleware<TSource = unknown>(
  action: string,
  entityType: string,
): ResolverMiddleware<TSource, GraphQLContext> {
  return async (resolve, source, args, context, info) => {
    const result = await resolve(source, args, context, info);
    const resObj = result as { recordId?: unknown; _id?: unknown; id?: unknown } | null;
    const entityId = String(resObj?.recordId || resObj?._id || resObj?.id || args?._id || '');
    await recordAudit(context, {
      action,
      entityType,
      entityId: entityId || undefined,
      summary: `${action} ${entityType}${entityId ? ` (${entityId})` : ''}`,
    });
    return result;
  };
}

/**
 * Optional RBAC guard controlled by `ENFORCE_AUTH=true` in environment config.
 */
export function requireAuthMiddleware<TSource = unknown>(
  ...allowedRoles: string[]
): ResolverMiddleware<TSource, GraphQLContext> {
  return async (resolve, source, args, context, info) => {
    if (process.env.ENFORCE_AUTH === 'true') {
      if (!context?.isAuthenticated || !context.user) {
        throw new Error('UNAUTHENTICATED');
      }
      if (allowedRoles.length > 0 && !allowedRoles.includes(context.user.role)) {
        throw new Error('FORBIDDEN');
      }
    }
    return resolve(source, args, context, info);
  };
}
