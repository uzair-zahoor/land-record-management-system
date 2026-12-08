import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { type IRecordDocument } from './interface';
import { RecordDocumentModelParams } from './schema';
import { RecordDocumentTC } from './types';

//---------------------------------: Find by ID
RecordDocumentTC.addResolver({
  name: 'findDocument',
  type: RecordDocumentTC.mongooseResolvers.findById().type,
  args: RecordDocumentTC.mongooseResolvers.findById().args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findByIdResolver<IRecordDocument>(
      { source, args, context, info },
      RecordDocumentModelParams,
      RecordDocumentTC,
    );
  },
});

//---------------------------------: Find Many
const queryCustomisations: FindManyResolverOpts = {
  filter: {
    operators: {
      documentNumber: true,
      title: true,
      documentType: true,
      verified: true,
      mouza: true,
      parcel: true,
      landowner: true,
    },
  },
  ...findManyLimitCustomisations,
};

RecordDocumentTC.addResolver({
  name: 'findDocuments',
  type: RecordDocumentTC.mongooseResolvers.findMany(queryCustomisations).type,
  args: RecordDocumentTC.mongooseResolvers.findMany(queryCustomisations).args,
  resolve: async ({ source, args, context, info }: DefaultResolveParams) => {
    return findManyResolver<IRecordDocument>(
      { source, args, context, info },
      RecordDocumentModelParams,
      RecordDocumentTC,
      queryCustomisations,
    );
  },
});

//---------------------------------: Queries
export const documentQueries = {
  document: RecordDocumentTC.getResolver('findDocument'),
  documentsList: withFindManyWrappers(RecordDocumentTC.getResolver('findDocuments')),
};

