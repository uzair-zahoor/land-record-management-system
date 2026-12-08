import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { type IKhewat } from './interface';
import { KhewatModelParams } from './schema';
import { KhewatTC } from './types';

KhewatTC.addResolver({
  name: 'createKhewat',
  type: KhewatTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: KhewatTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const khewat = makeModel<IKhewat>(KhewatModelParams);
    return await resolverFactory.createOne(khewat, KhewatTC).resolve({ source, args, context, info });
  },
});

KhewatTC.addResolver({
  name: 'updateKhewat',
  type: KhewatTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: KhewatTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const khewat = makeModel<IKhewat>(KhewatModelParams);
    return await resolverFactory.updateById(khewat, KhewatTC).resolve({ source, args, context, info });
  },
});

KhewatTC.addResolver(deleteResolver(KhewatTC, KhewatModelParams));

export const khewatMutations = {
  createKhewat: KhewatTC.getResolver('createKhewat').withMiddlewares([createMetadataMiddleware()]),
  updateKhewat: KhewatTC.getResolver('updateKhewat').withMiddlewares([updateMetadataMiddleware()]),
  deleteKhewat: KhewatTC.getResolver('deleteKhewat'),
};
