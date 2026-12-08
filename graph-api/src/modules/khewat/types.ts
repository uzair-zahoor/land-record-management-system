import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IKhewat } from './interface';
import { KhewatModel } from './schema';

export const KhewatTC = composeMongoose<IKhewat, GraphQLContext>(KhewatModel, {
  name: 'Khewat',
});
