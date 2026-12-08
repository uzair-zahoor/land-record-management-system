import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IRecordDocument } from './interface';
import { RecordDocumentModel } from './schema';

export const RecordDocumentTC = composeMongoose<IRecordDocument, GraphQLContext>(
  RecordDocumentModel,
  { name: 'RecordDocument' },
);

