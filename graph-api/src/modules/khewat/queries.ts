import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IKhewat } from './interface';
import { KhewatModelParams } from './schema';
import { KhewatTC } from './types';

KhewatTC.addResolver({
  name: 'findKhewat',
  type: KhewatTC.mongooseResolvers.findById().type,
  args: KhewatTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IKhewat>({ source, args, context, info }, KhewatModelParams, KhewatTC);
  },
});

const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      khewatNumber: true,
      mouza: true,
      tehsil: true,
      district: true,
      recordYear: true,
    },
  },
  ...findManyLimitCustomisations,
};

KhewatTC.addResolver({
  name: 'findKhewats',
  type: KhewatTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: KhewatTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IKhewat>(
      { source, args, context, info },
      KhewatModelParams,
      KhewatTC,
      queryCustomisations,
    );
  },
});

export const khewatQueries = {
  khewat: KhewatTC.getResolver('findKhewat'),
  khewatsList: withFindManyWrappers(KhewatTC.getResolver('findKhewats')),
};
