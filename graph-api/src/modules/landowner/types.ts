import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type ILandowner } from './interface';
import { LandownerModel } from './schema';

export const LandownerTC = composeMongoose<ILandowner, GraphQLContext>(LandownerModel, {
  name: 'Landowner',
});

