import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IFard } from './interface';
import { FardModel } from './schema';

export const FardTC = composeMongoose<IFard, GraphQLContext>(FardModel, {
  name: 'Fard',
});

