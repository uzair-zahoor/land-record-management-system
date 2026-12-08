import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type ILandowner } from './interface';
import { LandownerModelParams } from './schema';
import { LandownerTC } from './types';

//---------------------------------: Find by ID
LandownerTC.addResolver({
  name: 'findLandowner',
  type: LandownerTC.mongooseResolvers.findById().type,
  args: LandownerTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<ILandowner>({ source, args, context, info }, LandownerModelParams, LandownerTC);
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      cnic: true,
      nameEn: true,
      nameUr: true,
      district: true,
      tehsil: true,
      mouza: true,
      gender: true,
      isDeceased: true,
    },
  },
  ...findManyLimitCustomisations,
};

LandownerTC.addResolver({
  name: 'findLandowners',
  type: LandownerTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: LandownerTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<ILandowner>(
      { source, args, context, info },
      LandownerModelParams,
      LandownerTC,
      queryCustomisations,
    );
  },
});

//---------------------------------: Queries
export const landownerQueries = {
  landowner: LandownerTC.getResolver('findLandowner'),
  landownersList: withFindManyWrappers(LandownerTC.getResolver('findLandowners')),
};

