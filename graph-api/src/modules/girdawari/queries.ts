import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IGirdawari } from './interface';
import { GirdawariModelParams } from './schema';
import { GirdawariTC } from './types';

//---------------------------------: Find by ID
GirdawariTC.addResolver({
  name: 'findGirdawari',
  type: GirdawariTC.mongooseResolvers.findById().type,
  args: GirdawariTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IGirdawari>({ source, args, context, info }, GirdawariModelParams, GirdawariTC);
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      girdawariNumber: true,
      season: true,
      year: true,
      mouza: true,
      status: true,
    },
  },
  ...findManyLimitCustomisations,
};

GirdawariTC.addResolver({
  name: 'findGirdawaris',
  type: GirdawariTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: GirdawariTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IGirdawari>(
      { source, args, context, info },
      GirdawariModelParams,
      GirdawariTC,
      queryCustomisations,
    );
  },
});

//---------------------------------: Queries
export const girdawariQueries = {
  girdawari: GirdawariTC.getResolver('findGirdawari'),
  girdawarisList: withFindManyWrappers(GirdawariTC.getResolver('findGirdawaris')),
};

