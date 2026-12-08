import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IJamabandi } from './interface';
import { JamabandiModel } from './schema';

export const JamabandiTC = composeMongoose<IJamabandi, GraphQLContext>(JamabandiModel, {
  name: 'Jamabandi',
});
