import { type ResolverMiddleware } from 'graphql-compose';
import { type GraphQLContext } from '../graphql/context';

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

