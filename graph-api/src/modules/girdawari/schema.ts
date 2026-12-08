import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IGirdawari } from './interface';

export const GirdawariSchema = createBaseSchema<IGirdawari>({
    girdawariNumber: { type: String, required: true, unique: true },
    season: { type: String, enum: ['Rabi', 'Kharif'], required: true },
    year: { type: Number, required: true },
    inspectionDate: { type: Date, default: Date.now },

    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
    district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
    parcel: { type: Schema.Types.ObjectId, ref: 'Parcel', required: true },
    khatauni: { type: Schema.Types.ObjectId, ref: 'Khatauni' },
    cultivator: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },

    cropName: { type: String, required: true },
    cropAreaMarla: { type: Number, required: true, min: 0 },
    irrigationSource: {
      type: String,
      enum: ['Canal', 'Tubewell', 'Rainfed', 'Well', 'Other'],
      default: 'Rainfed',
    },
    cropCondition: {
      type: String,
      enum: ['Good', 'Average', 'Damaged', 'Fallow'],
      default: 'Good',
    },

    inspectedBy: { type: String, required: true },
    verifiedBy: { type: String },
    status: {
      type: String,
      enum: ['Recorded', 'Verified', 'Disputed'],
      default: 'Recorded',
    },
    remarks: { type: String },
});

GirdawariSchema.index({ mouza: 1, season: 1, year: 1 });

export const GirdawariModelParams: ModelParams<IGirdawari> = {
  name: 'Girdawari',
  schema: GirdawariSchema,
};

export const GirdawariModel = makeModel<IGirdawari>(GirdawariModelParams);

