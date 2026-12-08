import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { type IKhatauni } from './interface';
import { KhatauniModelParams } from './schema';
import { KhatauniTC } from './types';

KhatauniTC.addResolver({
  name: 'createKhatauni',
  type: KhatauniTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: KhatauniTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const khatauni = makeModel<IKhatauni>(KhatauniModelParams);
    return await resolverFactory.createOne(khatauni, KhatauniTC).resolve({ source, args, context, info });
  },
});

KhatauniTC.addResolver({
  name: 'updateKhatauni',
  type: KhatauniTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: KhatauniTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const khatauni = makeModel<IKhatauni>(KhatauniModelParams);
    return await resolverFactory.updateById(khatauni, KhatauniTC).resolve({ source, args, context, info });
  },
});

KhatauniTC.addResolver(deleteResolver(KhatauniTC, KhatauniModelParams));

export const khatauniMutations = {
  createKhatauni: KhatauniTC.getResolver('createKhatauni').withMiddlewares([createMetadataMiddleware()]),
  updateKhatauni: KhatauniTC.getResolver('updateKhatauni').withMiddlewares([updateMetadataMiddleware()]),
  deleteKhatauni: KhatauniTC.getResolver('deleteKhatauni'),
};
