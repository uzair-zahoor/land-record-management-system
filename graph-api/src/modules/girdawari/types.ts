import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IGirdawari } from './interface';
import { GirdawariModel } from './schema';

export const GirdawariTC = composeMongoose<IGirdawari, GraphQLContext>(GirdawariModel, {
  name: 'Girdawari',
});

