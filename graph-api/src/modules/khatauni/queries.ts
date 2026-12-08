import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IKhatauni } from './interface';
import { KhatauniModelParams } from './schema';
import { KhatauniTC } from './types';

KhatauniTC.addResolver({
  name: 'findKhatauni',
  type: KhatauniTC.mongooseResolvers.findById().type,
  args: KhatauniTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IKhatauni>({ source, args, context, info }, KhatauniModelParams, KhatauniTC);
  },
});

const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      khatauniNumber: true,
      mouza: true,
      tehsil: true,
      district: true,
      season: true,
      recordYear: true,
    },
  },
  ...findManyLimitCustomisations,
};

KhatauniTC.addResolver({
  name: 'findKhataunis',
  type: KhatauniTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: KhatauniTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IKhatauni>(
      { source, args, context, info },
      KhatauniModelParams,
      KhatauniTC,
      queryCustomisations,
    );
  },
});

export const khatauniQueries = {
  khatauni: KhatauniTC.getResolver('findKhatauni'),
  khataunisList: withFindManyWrappers(KhatauniTC.getResolver('findKhataunis')),
};
