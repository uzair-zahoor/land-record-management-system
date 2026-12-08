import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { type IParcel } from './interface';
import { ParcelModelParams } from './schema';
import { ParcelTC } from './types';

//---------------------------------: Create
ParcelTC.addResolver({
  name: 'createParcel',
  type: ParcelTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: ParcelTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const parcel = makeModel<IParcel>(ParcelModelParams);
    return await resolverFactory.createOne(parcel, ParcelTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
ParcelTC.addResolver({
  name: 'updateParcel',
  type: ParcelTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: ParcelTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const parcel = makeModel<IParcel>(ParcelModelParams);
    return await resolverFactory.updateById(parcel, ParcelTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
ParcelTC.addResolver(deleteResolver(ParcelTC, ParcelModelParams));

//---------------------------------: Mutations List
export const parcelMutations = {
  createParcel: ParcelTC.getResolver('createParcel').withMiddlewares([createMetadataMiddleware()]),
  updateParcel: ParcelTC.getResolver('updateParcel').withMiddlewares([updateMetadataMiddleware()]),
  deleteParcel: ParcelTC.getResolver('deleteParcel'),
};

