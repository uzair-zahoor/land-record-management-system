import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IKhatauni } from './interface';
import { KhatauniModel } from './schema';

export const KhatauniTC = composeMongoose<IKhatauni, GraphQLContext>(KhatauniModel, {
  name: 'Khatauni',
});
