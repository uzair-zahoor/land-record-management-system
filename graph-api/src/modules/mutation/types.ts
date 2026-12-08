import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IMutation } from './interface';
import { MutationModel } from './schema';

export const MutationTC = composeMongoose<IMutation, GraphQLContext>(MutationModel, {
  name: 'LandMutation',
});

