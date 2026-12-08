import { composeMongoose } from 'graphql-compose-mongoose';
import { type GraphQLContext } from '../../graphql/context';
import {
  type IDistrict,
  type IDivision,
  type IMouza,
  type IPatwarCircle,
  type IProvince,
  type IQanoongo,
  type ITehsil,
} from './interface';
import {
  DistrictModel,
  DivisionModel,
  MouzaModel,
  PatwarCircleModel,
  ProvinceModel,
  QanoongoModel,
  TehsilModel,
} from './schema';

export const ProvinceTC = composeMongoose<IProvince, GraphQLContext>(ProvinceModel, { name: 'Province' });
export const DivisionTC = composeMongoose<IDivision, GraphQLContext>(DivisionModel, { name: 'Division' });
export const DistrictTC = composeMongoose<IDistrict, GraphQLContext>(DistrictModel, { name: 'District' });
export const TehsilTC = composeMongoose<ITehsil, GraphQLContext>(TehsilModel, { name: 'Tehsil' });
export const QanoongoTC = composeMongoose<IQanoongo, GraphQLContext>(QanoongoModel, { name: 'Qanoongo' });
export const PatwarCircleTC = composeMongoose<IPatwarCircle, GraphQLContext>(PatwarCircleModel, {
  name: 'PatwarCircle',
});
export const MouzaTC = composeMongoose<IMouza, GraphQLContext>(MouzaModel, { name: 'Mouza' });
