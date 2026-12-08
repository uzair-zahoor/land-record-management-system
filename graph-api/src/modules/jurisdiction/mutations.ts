import { type Document, type Model } from 'mongoose';
import {
  type ObjectTypeComposerWithMongooseResolvers,
  resolverFactory,
} from 'graphql-compose-mongoose';
import { type ObjectTypeComposer } from 'graphql-compose';
import { makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type GraphQLContext } from '../../graphql/context';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import {
  DistrictModelParams,
  DivisionModelParams,
  MouzaModelParams,
  PatwarCircleModelParams,
  ProvinceModelParams,
  QanoongoModelParams,
  TehsilModelParams,
} from './schema';
import {
  DistrictTC,
  DivisionTC,
  MouzaTC,
  PatwarCircleTC,
  ProvinceTC,
  QanoongoTC,
  TehsilTC,
} from './types';

function registerHierarchyMutations<T extends Document>(
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  modelParams: ModelParams<T>,
) {
  const createName = `create${modelParams.name}`;
  const updateName = `update${modelParams.name}`;
  const deleteName = `delete${modelParams.name}`;

  tc.addResolver({
    name: createName,
    type: tc.mongooseResolvers.createOne(mutationCustomisations).type,
    args: tc.mongooseResolvers.createOne(mutationCustomisations).args,
    resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const model = makeModel<T>(modelParams) as unknown as Model<any>;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
      return await resolverFactory.createOne(model, composer).resolve({ source, args, context, info });
    },
  });

  tc.addResolver({
    name: updateName,
    type: tc.mongooseResolvers.updateById(mutationCustomisations).type,
    args: tc.mongooseResolvers.updateById(mutationCustomisations).args,
    resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const model = makeModel<T>(modelParams) as unknown as Model<any>;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const composer = tc as unknown as ObjectTypeComposer<any, GraphQLContext>;
      return await resolverFactory.updateById(model, composer).resolve({ source, args, context, info });
    },
  });

  tc.addResolver(deleteResolver(tc, modelParams, deleteName));

  return {
    [createName]: tc.getResolver(createName).withMiddlewares([createMetadataMiddleware()]),
    [updateName]: tc.getResolver(updateName).withMiddlewares([updateMetadataMiddleware()]),
    [deleteName]: tc.getResolver(deleteName),
  };
}

export const jurisdictionMutations = {
  ...registerHierarchyMutations(ProvinceTC, ProvinceModelParams),
  ...registerHierarchyMutations(DivisionTC, DivisionModelParams),
  ...registerHierarchyMutations(DistrictTC, DistrictModelParams),
  ...registerHierarchyMutations(TehsilTC, TehsilModelParams),
  ...registerHierarchyMutations(QanoongoTC, QanoongoModelParams),
  ...registerHierarchyMutations(PatwarCircleTC, PatwarCircleModelParams),
  ...registerHierarchyMutations(MouzaTC, MouzaModelParams),
};
