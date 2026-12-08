import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IJamabandi } from './interface';

export const JamabandiSchema = createBaseSchema<IJamabandi>({
  jamabandiBatch: { type: String, required: true },
  mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  district: { type: Schema.Types.ObjectId, ref: 'District', required: true },

  fromYear: { type: Number, required: true },
  toYear: { type: Number, required: true },
  season: { type: String, enum: ['Rabi', 'Kharif'], required: true },

  preparedBy: { type: String, required: true },
  verifiedBy: { type: String },
  approvedBy: { type: String },

  totalKhewat: { type: Number, default: 0 },
  totalKhatauni: { type: Number, default: 0 },
  totalParcels: { type: Number, default: 0 },
  totalArea: { type: Number, default: 0 },

  status: {
    type: String,
    enum: ['Draft', 'Verified', 'Approved', 'Archived'],
    default: 'Draft',
  },
  preparedAt: { type: Date },
  verifiedAt: { type: Date },
  approvedAt: { type: Date },
  notes: { type: String },
  isActive: { type: Boolean, default: true },
});

JamabandiSchema.index({ mouza: 1, fromYear: 1 }, { unique: true });

export const JamabandiModelParams: ModelParams<IJamabandi> = {
  name: 'Jamabandi',
  schema: JamabandiSchema,
};

export const JamabandiModel = makeModel<IJamabandi>(JamabandiModelParams);
