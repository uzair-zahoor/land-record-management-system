import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IJamabandi } from './interface';
import { JamabandiModelParams } from './schema';
import { JamabandiTC } from './types';

JamabandiTC.addResolver({
  name: 'findJamabandi',
  type: JamabandiTC.mongooseResolvers.findById().type,
  args: JamabandiTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IJamabandi>({ source, args, context, info }, JamabandiModelParams, JamabandiTC);
  },
});

const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      jamabandiBatch: true,
      mouza: true,
      tehsil: true,
      district: true,
      fromYear: true,
      status: true,
    },
  },
  ...findManyLimitCustomisations,
};

JamabandiTC.addResolver({
  name: 'findJamabandis',
  type: JamabandiTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: JamabandiTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IJamabandi>(
      { source, args, context, info },
      JamabandiModelParams,
      JamabandiTC,
      queryCustomisations,
    );
  },
});

export const jamabandiQueries = {
  jamabandi: JamabandiTC.getResolver('findJamabandi'),
  jamabandisList: withFindManyWrappers(JamabandiTC.getResolver('findJamabandis')),
};
