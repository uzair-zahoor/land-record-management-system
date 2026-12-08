import { type Document } from 'mongoose';
import { type FindManyResolverOpts, type ObjectTypeComposerWithMongooseResolvers } from 'graphql-compose-mongoose';
import { type ModelParams } from '../../databases/mongoose/model';
import { type GraphQLContext } from '../../graphql/context';
import {
  type DefaultResolveParams,
  findByIdResolver,
  findManyLimitCustomisations,
  findManyResolver,
  withFindManyWrappers,
} from '../../resolvers/defaultResolvers';
import {
  DistrictModelParams,
  DivisionModelParams,
  MouzaModelParams,
  PatwarCircleModelParams,
  ProvinceModelParams,
  QanoongoModelParams,
  TehsilModelParams,
} from './schema';
import {
  DistrictTC,
  DivisionTC,
  MouzaTC,
  PatwarCircleTC,
  ProvinceTC,
  QanoongoTC,
  TehsilTC,
} from './types';

function registerHierarchyQueries<T extends Document>(
  tc: ObjectTypeComposerWithMongooseResolvers<T, GraphQLContext>,
  modelParams: ModelParams<T>,
  singularName: string,
  pluralName: string,
  extraFilterOperators: Record<string, boolean> = {},
) {
  const findOneName = `find${modelParams.name}`;
  const findManyName = `find${modelParams.name}s`;
  const opts: FindManyResolverOpts = {
    filter: {
      operators: {
        code: true,
        nameEn: true,
        ...extraFilterOperators,
      },
    },
    ...findManyLimitCustomisations,
  };

  tc.addResolver({
    name: findOneName,
    type: tc.mongooseResolvers.findById().type,
    args: tc.mongooseResolvers.findById().args,
    resolve: ({ source, args, context, info }: DefaultResolveParams) =>
      findByIdResolver<T>({ source, args, context, info }, modelParams, tc),
  });

  tc.addResolver({
    name: findManyName,
    type: tc.mongooseResolvers.findMany(opts).type,
    args: tc.mongooseResolvers.findMany(opts).args,
    resolve: ({ source, args, context, info }: DefaultResolveParams) =>
      findManyResolver<T>({ source, args, context, info }, modelParams, tc, opts),
  });

  return {
    [singularName]: tc.getResolver(findOneName),
    [pluralName]: withFindManyWrappers(tc.getResolver(findManyName)),
  };
}

export const jurisdictionQueries = {
  ...registerHierarchyQueries(ProvinceTC, ProvinceModelParams, 'province', 'provincesList'),
  ...registerHierarchyQueries(DivisionTC, DivisionModelParams, 'division', 'divisionsList', { province: true }),
  ...registerHierarchyQueries(DistrictTC, DistrictModelParams, 'district', 'districtsList', {
    province: true,
    division: true,
  }),
  ...registerHierarchyQueries(TehsilTC, TehsilModelParams, 'tehsil', 'tehsilsList', { district: true }),
  ...registerHierarchyQueries(QanoongoTC, QanoongoModelParams, 'qanoongo', 'qanoongosList', { tehsil: true }),
  ...registerHierarchyQueries(PatwarCircleTC, PatwarCircleModelParams, 'patwarCircle', 'patwarCirclesList', {
    tehsil: true,
    qanoongo: true,
  }),
  ...registerHierarchyQueries(MouzaTC, MouzaModelParams, 'mouza', 'mouzasList', {
    district: true,
    tehsil: true,
    patwarCircle: true,
  }),
};
