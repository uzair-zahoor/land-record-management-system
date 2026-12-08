import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IKhatauni, type IKhatauniCultivator } from './interface';

const KhatauniCultivatorSchema = new Schema<IKhatauniCultivator>(
  {
    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },
    shareNumerator: { type: Number, required: true, min: 1 },
    shareDenominator: { type: Number, required: true, min: 1 },
    cultivationType: { type: String, default: 'Self' },
  },
  { _id: false },
);

export const KhatauniSchema = createBaseSchema<IKhatauni>({
  khatauniNumber: { type: String, required: true },
  mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
  cultivators: { type: [KhatauniCultivatorSchema], default: [] },
  parcels: [{ type: Schema.Types.ObjectId, ref: 'Parcel' }],
  season: { type: String, enum: ['Rabi', 'Kharif'], required: true },
  recordYear: { type: Number, required: true },
  crop: { type: String },
  totalArea: { type: Number, default: 0 },
  jamabandi: { type: Schema.Types.ObjectId, ref: 'Jamabandi' },
  isActive: { type: Boolean, default: true },
});

KhatauniSchema.index({ khatauniNumber: 1, mouza: 1, recordYear: 1 }, { unique: true });

export const KhatauniModelParams: ModelParams<IKhatauni> = {
  name: 'Khatauni',
  schema: KhatauniSchema,
};

export const KhatauniModel = makeModel<IKhatauni>(KhatauniModelParams);
