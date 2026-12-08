import { schemaComposer } from 'graphql-compose';
import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import { type IAuditLog, type IUser } from './interface';
import { AuditLogModel, UserModel } from './schema';

export const UserTC = composeMongoose<IUser, GraphQLContext>(UserModel, {
  name: 'User',
  removeFields: ['passwordHash'],
});

export const AuditLogTC = composeMongoose<IAuditLog, GraphQLContext>(AuditLogModel, {
  name: 'AuditLog',
});

export const AuthPayloadTC = schemaComposer.createObjectTC({
  name: 'AuthPayload',
  fields: {
    token: 'String!',
    user: UserTC,
  },
});

export const DashboardStatsTC = schemaComposer.createObjectTC({
  name: 'DashboardStats',
  fields: {
    totalMouzas: 'Int!',
    totalLandowners: 'Int!',
    totalParcels: 'Int!',
    totalKhewats: 'Int!',
    pendingMutations: 'Int!',
    approvedMutations: 'Int!',
    issuedFards: 'Int!',
    totalAreaMarla: 'Float!',
  },
});
