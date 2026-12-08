import { type FindManyResolverOpts } from 'graphql-compose-mongoose';
import { Types } from 'mongoose';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import { FardModel } from '../fard/schema';
import { MouzaModel } from '../jurisdiction/schema';
import { KhewatModel } from '../khewat/schema';
import { LandownerModel } from '../landowner/schema';
import { MutationModel } from '../mutation/schema';
import { ParcelModel } from '../parcel/schema';
import { type IAuditLog, type IUser } from './interface';
import { AuditLogModelParams, UserModel, UserModelParams } from './schema';
import { AuditLogTC, DashboardStatsTC, UserTC } from './types';

//---------------------------------: User Find by ID & List
UserTC.addResolver({
  name: 'findUser',
  type: UserTC.mongooseResolvers.findById().type,
  args: UserTC.mongooseResolvers.findById().args,
  resolve: ({ source, args, context, info }: DefaultResolveParams) =>
    findByIdResolver<IUser>({ source, args, context, info }, UserModelParams, UserTC),
});

const userQueryCustomisations: FindManyResolverOpts = {
  filter: { operators: { username: true, role: true, isActive: true } },
  ...findManyLimitCustomisations,
};

UserTC.addResolver({
  name: 'findUsers',
  type: UserTC.mongooseResolvers.findMany(userQueryCustomisations).type,
  args: UserTC.mongooseResolvers.findMany(userQueryCustomisations).args,
  resolve: ({ source, args, context, info }: DefaultResolveParams) =>
    findManyResolver<IUser>({ source, args, context, info }, UserModelParams, UserTC, userQueryCustomisations),
});

//---------------------------------: Me
UserTC.addResolver({
  name: 'me',
  type: UserTC,
  resolve: async ({ context }: DefaultResolveParams) => {
    if (!context?.user?.id) return null;
    return UserModel.findById(context.user.id);
  },
});

//---------------------------------: AuditLogs
const auditQueryCustomisations: FindManyResolverOpts = {
  filter: { operators: { entityType: true, action: true, actorName: true } },
  ...findManyLimitCustomisations,
};

AuditLogTC.addResolver({
  name: 'findAuditLogs',
  type: AuditLogTC.mongooseResolvers.findMany(auditQueryCustomisations).type,
  args: AuditLogTC.mongooseResolvers.findMany(auditQueryCustomisations).args,
  resolve: ({ source, args, context, info }: DefaultResolveParams) =>
    findManyResolver<IAuditLog>(
      { source, args, context, info },
      AuditLogModelParams,
      AuditLogTC,
      auditQueryCustomisations,
    ),
});

//---------------------------------: Dashboard Stats
DashboardStatsTC.addResolver({
  name: 'dashboardStats',
  type: DashboardStatsTC,
  args: { districtId: 'MongoID', tehsilId: 'MongoID' },
  resolve: async ({ args }: DefaultResolveParams) => {
    const geoFilter: Record<string, unknown> = { isDeleted: { $ne: true } };
    if (args.districtId) geoFilter.district = new Types.ObjectId(args.districtId);
    if (args.tehsilId) geoFilter.tehsil = new Types.ObjectId(args.tehsilId);

    const [
      totalMouzas,
      totalLandowners,
      totalParcels,
      totalKhewats,
      pendingMutations,
      approvedMutations,
      issuedFards,
      areaAgg,
    ] = await Promise.all([
      MouzaModel.countDocuments(geoFilter),
      LandownerModel.countDocuments(geoFilter),
      ParcelModel.countDocuments(geoFilter),
      KhewatModel.countDocuments(geoFilter),
      MutationModel.countDocuments({
        ...geoFilter,
        status: { $in: ['Submitted', 'Pending_Verification'] },
      }),
      MutationModel.countDocuments({ ...geoFilter, status: 'Approved' }),
      FardModel.countDocuments({ ...geoFilter, status: 'Issued' }),
      ParcelModel.aggregate([
        { $match: geoFilter },
        { $group: { _id: null, totalArea: { $sum: '$totalArea' } } },
      ]),
    ]);

    return {
      totalMouzas,
      totalLandowners,
      totalParcels,
      totalKhewats,
      pendingMutations,
      approvedMutations,
      issuedFards,
      totalAreaMarla: areaAgg[0]?.totalArea || 0,
    };
  },
});

export const userQueries = {
  me: UserTC.getResolver('me'),
  user: UserTC.getResolver('findUser'),
  usersList: withFindManyWrappers(UserTC.getResolver('findUsers')),
  auditLogsList: withFindManyWrappers(AuditLogTC.getResolver('findAuditLogs')),
  dashboardStats: DashboardStatsTC.getResolver('dashboardStats'),
};
