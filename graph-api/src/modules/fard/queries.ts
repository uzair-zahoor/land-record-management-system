import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IFard } from './interface';
import { FardModel, FardModelParams } from './schema';
import { FardTC } from './types';

//---------------------------------: Find by ID
FardTC.addResolver({
  name: 'findFard',
  type: FardTC.mongooseResolvers.findById().type,
  args: FardTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IFard>({ source, args, context, info }, FardModelParams, FardTC);
  },
});

//---------------------------------: Verify by Code
FardTC.addResolver({
  name: 'verifyFard',
  type: FardTC,
  args: { verificationCode: 'String!' },
  resolve: async ({ args }: DefaultResolveParams) => {
    return FardModel.findOne({ verificationCode: args.verificationCode, isDeleted: { $ne: true } });
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      fardNumber: true,
      verificationCode: true,
      status: true,
      purpose: true,
      landowner: true,
      mouza: true,
    },
  },
  ...findManyLimitCustomisations,
};

FardTC.addResolver({
  name: 'findFards',
  type: FardTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: FardTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IFard>({ source, args, context, info }, FardModelParams, FardTC, queryCustomisations);
  },
});

//---------------------------------: Queries
export const fardQueries = {
  fard: FardTC.getResolver('findFard'),
  verifyFard: FardTC.getResolver('verifyFard'),
  fardsList: withFindManyWrappers(FardTC.getResolver('findFards')),
};

