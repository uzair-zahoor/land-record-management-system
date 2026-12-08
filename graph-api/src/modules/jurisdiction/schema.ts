import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import {
  type IDistrict,
  type IDivision,
  type IMouza,
  type IPatwarCircle,
  type IProvince,
  type IQanoongo,
  type ITehsil,
} from './interface';

const baseJurisdictionFields = {
  code: { type: String, required: true, unique: true, uppercase: true },
  nameEn: { type: String, required: true },
  nameUr: { type: String, required: true },
  isActive: { type: Boolean, default: true },
};

export const ProvinceSchema = createBaseSchema<IProvince>({
  ...baseJurisdictionFields,
  capital: { type: String, default: '' },
});
export const ProvinceModelParams: ModelParams<IProvince> = { name: 'Province', schema: ProvinceSchema };
export const ProvinceModel = makeModel<IProvince>(ProvinceModelParams);

export const DivisionSchema = createBaseSchema<IDivision>({
  ...baseJurisdictionFields,
  province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },
});
export const DivisionModelParams: ModelParams<IDivision> = { name: 'Division', schema: DivisionSchema };
export const DivisionModel = makeModel<IDivision>(DivisionModelParams);

export const DistrictSchema = createBaseSchema<IDistrict>({
  ...baseJurisdictionFields,
  division: { type: Schema.Types.ObjectId, ref: 'Division', required: true },
  province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },
});
export const DistrictModelParams: ModelParams<IDistrict> = { name: 'District', schema: DistrictSchema };
export const DistrictModel = makeModel<IDistrict>(DistrictModelParams);

export const TehsilSchema = createBaseSchema<ITehsil>({
  ...baseJurisdictionFields,
  district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
  province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },
  tehsildar: { type: String },
});
export const TehsilModelParams: ModelParams<ITehsil> = { name: 'Tehsil', schema: TehsilSchema };
export const TehsilModel = makeModel<ITehsil>(TehsilModelParams);

export const QanoongoSchema = createBaseSchema<IQanoongo>({
  ...baseJurisdictionFields,
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  officerName: { type: String },
});
export const QanoongoModelParams: ModelParams<IQanoongo> = { name: 'Qanoongo', schema: QanoongoSchema };
export const QanoongoModel = makeModel<IQanoongo>(QanoongoModelParams);

export const PatwarCircleSchema = createBaseSchema<IPatwarCircle>({
  ...baseJurisdictionFields,
  qanoongo: { type: Schema.Types.ObjectId, ref: 'Qanoongo', required: true },
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  patwariName: { type: String },
  cnic: { type: String },
});
export const PatwarCircleModelParams: ModelParams<IPatwarCircle> = {
  name: 'PatwarCircle',
  schema: PatwarCircleSchema,
};
export const PatwarCircleModel = makeModel<IPatwarCircle>(PatwarCircleModelParams);

export const MouzaSchema = createBaseSchema<IMouza>({
  ...baseJurisdictionFields,
  patwarCircle: { type: Schema.Types.ObjectId, ref: 'PatwarCircle', required: true },
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
  province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },
  totalArea: { type: Number, default: 0 },
  cultivatedArea: { type: Number, default: 0 },
  uncultivatedArea: { type: Number, default: 0 },
  shamilatArea: { type: Number, default: 0 },
  governmentArea: { type: Number, default: 0 },
  totalParcels: { type: Number, default: 0 },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number },
  },
});
export const MouzaModelParams: ModelParams<IMouza> = { name: 'Mouza', schema: MouzaSchema };
export const MouzaModel = makeModel<IMouza>(MouzaModelParams);
