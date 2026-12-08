import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { generateGirdawariNumber } from './helpers';
import { type IGirdawari } from './interface';
import { GirdawariModelParams } from './schema';
import { GirdawariTC } from './types';

//---------------------------------: Create
GirdawariTC.addResolver({
  name: 'createGirdawari',
  type: GirdawariTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: GirdawariTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const girdawari = makeModel<IGirdawari>(GirdawariModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    args.record = {
      ...record,
      girdawariNumber:
        record.girdawariNumber || generateGirdawariNumber((record.year as number) || new Date().getFullYear()),
    };
    return await resolverFactory.createOne(girdawari, GirdawariTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
GirdawariTC.addResolver({
  name: 'updateGirdawari',
  type: GirdawariTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: GirdawariTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const girdawari = makeModel<IGirdawari>(GirdawariModelParams);
    return await resolverFactory.updateById(girdawari, GirdawariTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
GirdawariTC.addResolver(deleteResolver(GirdawariTC, GirdawariModelParams));

//---------------------------------: Mutations List
export const girdawariMutations = {
  createGirdawari: GirdawariTC.getResolver('createGirdawari').withMiddlewares([createMetadataMiddleware()]),
  updateGirdawari: GirdawariTC.getResolver('updateGirdawari').withMiddlewares([updateMetadataMiddleware()]),
  deleteGirdawari: GirdawariTC.getResolver('deleteGirdawari'),
};

