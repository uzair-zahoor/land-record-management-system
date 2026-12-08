import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { formatCnic } from './helpers';
import { type ILandowner } from './interface';
import { LandownerModelParams } from './schema';
import { LandownerTC } from './types';

//---------------------------------: Create
LandownerTC.addResolver({
  name: 'createLandowner',
  type: LandownerTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: LandownerTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const landowner = makeModel<ILandowner>(LandownerModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    if (typeof record.cnic === 'string') {
      record.cnic = formatCnic(record.cnic);
    }
    return await resolverFactory.createOne(landowner, LandownerTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
LandownerTC.addResolver({
  name: 'updateLandowner',
  type: LandownerTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: LandownerTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const landowner = makeModel<ILandowner>(LandownerModelParams);
    return await resolverFactory.updateById(landowner, LandownerTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
LandownerTC.addResolver(deleteResolver(LandownerTC, LandownerModelParams));

//---------------------------------: Mutations List
export const landownerMutations = {
  createLandowner: LandownerTC.getResolver('createLandowner').withMiddlewares([createMetadataMiddleware()]),
  updateLandowner: LandownerTC.getResolver('updateLandowner').withMiddlewares([updateMetadataMiddleware()]),
  deleteLandowner: LandownerTC.getResolver('deleteLandowner'),
};

