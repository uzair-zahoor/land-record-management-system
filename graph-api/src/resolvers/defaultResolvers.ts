import { type Document, type Model } from 'mongoose';
import {
  type ObjectTypeComposerWithMongooseResolvers,
  type PaginationResolverOpts,
  resolverFactory,
} from 'graphql-compose-mongoose';
import { type ObjectTypeComposer, type Resolver, type ResolverResolveParams } from 'graphql-compose';
import { makeModel, type ModelParams } from '../databases/mongoose/model';
import { type GraphQLContext } from '../graphql/context';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type DefaultResolveParams = ResolverResolveParams<any, GraphQLContext, any>;
export type MinimalResolveParams = Pick<DefaultResolveParams, 'source' | 'args' | 'context' | 'info'> &
  Partial<DefaultResolveParams>;

export const mutationCustomisations = {
  record: {
    removeFields: ['_id', 'createdAt', 'updatedAt', 'createdBy', 'updatedBy', 'isDeleted'],
  },
};

export const findManyLimitCustomisations = {
  limit: {
    defaultValue: 50,
  },
};

function applySoftDeleteFilter(rp: DefaultResolveParams): DefaultResolveParams {
  const existingFilter = (rp.args?.filter as Record<string, unknown>) || {};
  rp.args = {
    ...rp.args,
    filter: {
      isDeleted: { $ne: true },
      ...existingFilter,
    },
  };
  return rp;
}

export async function findByIdResolver<T extends Document>(
  rp: MinimalResolveParams,
  modelParams: ModelParams<T>,
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = makeModel<T>(modelParams) as unknown as Model<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
  return resolverFactory.findById(model, composer).resolve(rp as DefaultResolveParams);
}

export async function findManyResolver<T extends Document>(
  rp: MinimalResolveParams,
  modelParams: ModelParams<T>,
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  opts?: Parameters<typeof resolverFactory.findMany>[2],
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = makeModel<T>(modelParams) as unknown as Model<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
  applySoftDeleteFilter(rp as DefaultResolveParams);
  return resolverFactory.findMany(model, composer, opts).resolve(rp as DefaultResolveParams);
}

export async function countResolver<T extends Document>(
  rp: MinimalResolveParams,
  modelParams: ModelParams<T>,
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  opts?: Parameters<typeof resolverFactory.count>[2],
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = makeModel<T>(modelParams) as unknown as Model<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
  applySoftDeleteFilter(rp as DefaultResolveParams);
  return resolverFactory.count(model, composer, opts).resolve(rp as DefaultResolveParams);
}

export async function paginationResolver<T extends Document>(
  rp: MinimalResolveParams,
  modelParams: ModelParams<T>,
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  opts?: PaginationResolverOpts,
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const model = makeModel<T>(modelParams) as unknown as Model<any>;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
  applySoftDeleteFilter(rp as DefaultResolveParams);
  return resolverFactory.pagination(model, composer, opts).resolve(rp as DefaultResolveParams);
}

export function deleteResolver<T extends Document>(
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  modelParams: ModelParams<T>,
  name?: string,
) {
  const resolverName = name || `delete${modelParams.name}`;
  return {
    name: resolverName,
    type: tc.mongooseResolvers.removeById().type,
    args: tc.mongooseResolvers.removeById().args,
    resolve: async (rp: DefaultResolveParams) => {
      const model = makeModel<T>(modelParams);
      const record = await model.findByIdAndUpdate(
        rp.args._id,
        {
          $set: {
            isDeleted: true,
            isActive: false,
            updatedBy: rp.context?.user?.username || 'system',
          },
        },
        { new: true },
      );
      if (!record) {
        throw new Error(`${modelParams.name} not found`);
      }
      return { record, recordId: record._id };
    },
  };
}

export function withFindManyWrappers<TSource, TContext>(
  resolver: Resolver<TSource, TContext>,
): Resolver<TSource, TContext> {
  return resolver.wrapResolve((next) => async (rp) => {
    return next(rp);
  });
}
