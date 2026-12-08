import { resolverFactory } from 'graphql-compose-mongoose';
import { makeModel } from '../../databases/mongoose/model';
import { type DefaultResolveParams, deleteResolver, mutationCustomisations } from '../../resolvers/defaultResolvers';
import { createMetadataMiddleware, updateMetadataMiddleware } from '../../resolvers/resolverMiddleware';
import { generateDocumentNumber } from './helpers';
import { type IRecordDocument } from './interface';
import { RecordDocumentModelParams } from './schema';
import { RecordDocumentTC } from './types';

//---------------------------------: Create
RecordDocumentTC.addResolver({
  name: 'createDocument',
  type: RecordDocumentTC.mongooseResolvers.createOne(mutationCustomisations).type,
  args: RecordDocumentTC.mongooseResolvers.createOne(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const doc = makeModel<IRecordDocument>(RecordDocumentModelParams);
    const record = (args.record || {}) as Record<string, unknown>;
    args.record = {
      ...record,
      documentNumber: record.documentNumber || generateDocumentNumber(),
    };
    return await resolverFactory.createOne(doc, RecordDocumentTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Update
RecordDocumentTC.addResolver({
  name: 'updateDocument',
  type: RecordDocumentTC.mongooseResolvers.updateById(mutationCustomisations).type,
  args: RecordDocumentTC.mongooseResolvers.updateById(mutationCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    const doc = makeModel<IRecordDocument>(RecordDocumentModelParams);
    return await resolverFactory.updateById(doc, RecordDocumentTC).resolve({ source, args, context, info });
  },
});

//---------------------------------: Delete
RecordDocumentTC.addResolver(deleteResolver(RecordDocumentTC, RecordDocumentModelParams));

//---------------------------------: Mutations List
export const documentMutations = {
  createDocument: RecordDocumentTC.getResolver('createDocument').withMiddlewares([createMetadataMiddleware()]),
  updateDocument: RecordDocumentTC.getResolver('updateDocument').withMiddlewares([updateMetadataMiddleware()]),
  deleteDocument: RecordDocumentTC.getResolver('deleteDocument'),
};

