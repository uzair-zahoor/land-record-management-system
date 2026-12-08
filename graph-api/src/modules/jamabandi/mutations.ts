import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { type IJamabandi } from './interface';
import { JamabandiModelParams } from './schema';
import { JamabandiTC } from './types';

JamabandiTC.addResolver({
  name: 'createJamabandi',
  type: JamabandiTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: JamabandiTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const jamabandi = makeModel<IJamabandi>(JamabandiModelParams);
    return await resolverFactory.createOne(jamabandi, JamabandiTC).resolve({ source, args, context, info });
  },
});

JamabandiTC.addResolver({
  name: 'updateJamabandi',
  type: JamabandiTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: JamabandiTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const jamabandi = makeModel<IJamabandi>(JamabandiModelParams);
    return await resolverFactory.updateById(jamabandi, JamabandiTC).resolve({ source, args, context, info });
  },
});

JamabandiTC.addResolver(deleteResolver(JamabandiTC, JamabandiModelParams));

export const jamabandiMutations = {
  createJamabandi: JamabandiTC.getResolver('createJamabandi').withMiddlewares([createMetadataMiddleware()]),
  updateJamabandi: JamabandiTC.getResolver('updateJamabandi').withMiddlewares([updateMetadataMiddleware()]),
  deleteJamabandi: JamabandiTC.getResolver('deleteJamabandi'),
};
