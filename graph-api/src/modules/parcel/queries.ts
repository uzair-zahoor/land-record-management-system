import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IParcel } from './interface';
import { ParcelModelParams } from './schema';
import { ParcelTC } from './types';

//---------------------------------: Find by ID
ParcelTC.addResolver({
  name: 'findParcel',
  type: ParcelTC.mongooseResolvers.findById().type,
  args: ParcelTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IParcel>({ source, args, context, info }, ParcelModelParams, ParcelTC);
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      khasraNumber: true,
      mouza: true,
      tehsil: true,
      district: true,
      landUse: true,
      isDisputed: true,
      isMortgaged: true,
    },
  },
  ...findManyLimitCustomisations,
};

ParcelTC.addResolver({
  name: 'findParcels',
  type: ParcelTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: ParcelTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IParcel>(
      { source, args, context, info },
      ParcelModelParams,
      ParcelTC,
      queryCustomisations,
    );
  },
});

//---------------------------------: Queries
export const parcelQueries = {
  parcel: ParcelTC.getResolver('findParcel'),
  parcelsList: withFindManyWrappers(ParcelTC.getResolver('findParcels')),
};

