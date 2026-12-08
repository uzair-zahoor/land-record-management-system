import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IMutation } from './interface';
import { MutationModelParams } from './schema';
import { MutationTC } from './types';

//---------------------------------: Find by ID
MutationTC.addResolver({
  name: 'findMutation',
  type: MutationTC.mongooseResolvers.findById().type,
  args: MutationTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IMutation>({ source, args, context, info }, MutationModelParams, MutationTC);
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      mutationNumber: true,
      mutationType: true,
      status: true,
      district: true,
      tehsil: true,
      mouza: true,
    },
  },
  ...findManyLimitCustomisations,
};

MutationTC.addResolver({
  name: 'findMutations',
  type: MutationTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: MutationTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IMutation>(
      { source, args, context, info },
      MutationModelParams,
      MutationTC,
      queryCustomisations,
    );
  },
});

//---------------------------------: Queries
export const mutationQueries = {
  mutation: MutationTC.getResolver('findMutation'),
  mutationsList: withFindManyWrappers(MutationTC.getResolver('findMutations')),
};

