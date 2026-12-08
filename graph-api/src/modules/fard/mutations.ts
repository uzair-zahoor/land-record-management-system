import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import {
  defaultFardValidityDate,
  generateFardNumber,
  generateReceiptNumber,
  generateVerificationCode,
} from './helpers';
import { type IFard } from './interface';
import { FardModelParams } from './schema';
import { FardTC } from './types';

//---------------------------------: Create (Issue Fard)
FardTC.addResolver({
  name: 'createFard',
  type: FardTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: FardTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const fard = makeModel<IFard>(FardModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    args.record = {
      ...record,
      fardNumber: record.fardNumber || generateFardNumber(),
      verificationCode: record.verificationCode || generateVerificationCode(),
      receiptNumber: record.receiptNumber || generateReceiptNumber(),
      issuedAt: record.issuedAt || new Date(),
      validUntil: record.validUntil || defaultFardValidityDate(30),
    };
    return await resolverFactory.createOne(fard, FardTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
FardTC.addResolver({
  name: 'updateFard',
  type: FardTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: FardTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const fard = makeModel<IFard>(FardModelParams);
    return await resolverFactory.updateById(fard, FardTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
FardTC.addResolver(deleteResolver(FardTC, FardModelParams));

//---------------------------------: Mutations List
export const fardMutations = {
  createFard: FardTC.getResolver('createFard').withMiddlewares([createMetadataMiddleware()]),
  updateFard: FardTC.getResolver('updateFard').withMiddlewares([updateMetadataMiddleware()]),
  deleteFard: FardTC.getResolver('deleteFard'),
};

