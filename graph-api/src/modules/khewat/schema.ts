import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IKhewat, type IKhewatOwner } from './interface';

const KhewatOwnerSchema = new Schema<IKhewatOwner>(
  {
    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },
    shareNumerator: { type: Number, required: true, min: 1 },
    shareDenominator: { type: Number, required: true, min: 1 },
    ownershipType: { type: String, default: 'Purchased' },
  },
  { _id: false },
);

export const KhewatSchema = createBaseSchema<IKhewat>({
  khewatNumber: { type: String, required: true },
  mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
  tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
  district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
  owners: { type: [KhewatOwnerSchema], default: [] },
  parcels: [{ type: Schema.Types.ObjectId, ref: 'Parcel' }],
  jamabandi: { type: Schema.Types.ObjectId, ref: 'Jamabandi' },
  recordYear: { type: Number, required: true },
  totalArea: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
});

KhewatSchema.index({ khewatNumber: 1, mouza: 1, recordYear: 1 }, { unique: true });

export const KhewatModelParams: ModelParams<IKhewat> = {
  name: 'Khewat',
  schema: KhewatSchema,
};

export const KhewatModel = makeModel<IKhewat>(KhewatModelParams);
