import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IParcel } from './interface';
import { ParcelModel } from './schema';

export const ParcelTC = composeMongoose<IParcel, GraphQLContext>(ParcelModel, {
  name: 'Parcel',
});

