import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IKhewatEntry, type IParcel, type IShare } from './interface';

const ShareSchema = new Schema<IShare>(
  {
    numerator: { type: Number, required: true, min: 1 },
    denominator: { type: Number, required: true, min: 1 },
    ownerType: { type: String, default: 'Khatedar' },
  },
  { _id: false },
);

const KhewatEntrySchema = new Schema<IKhewatEntry>(
  {
    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },
    share: { type: ShareSchema, required: true },
    ownershipType: {
      type: String,
      enum: ['Sole_Owner', 'Joint_Owner', 'Inherited', 'Purchased', 'Gifted', 'Court_Awarded'],
      default: 'Purchased',
    },
  },
  { _id: false },
);

export const ParcelSchema = createBaseSchema<IParcel>({
    khasraNumber: { type: String, required: true, trim: true },
    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
    district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
    province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },

    totalArea: { type: Number, required: true, min: 0 },
    irrigatedArea: { type: Number, default: 0 },
    barani: { type: Number, default: 0 },
    uncultivated: { type: Number, default: 0 },

    landUse: {
      type: String,
      enum: [
        'Cultivated',
        'Irrigated',
        'Barani',
        'Banjar_Jadid',
        'Banjar_Qadim',
        'Ghair_Mumkin',
        'Abadi',
        'Forest',
        'Government',
        'Shamilat',
      ],
      default: 'Cultivated',
    },
    landClass: { type: String, default: 'Barani' },
    soilType: { type: String },

    owners: { type: [KhewatEntrySchema], default: [] },
    currentCultivator: { type: Schema.Types.ObjectId, ref: 'Landowner' },
    cultivationType: { type: String },

    geometry: {
      type: { type: String, enum: ['Polygon'] },
      coordinates: { type: [[[Number]]] },
    },

    isMortgaged: { type: Boolean, default: false },
    isDisputed: { type: Boolean, default: false },
    isGovernment: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    legacyId: { type: String, sparse: true },
});

ParcelSchema.index({ khasraNumber: 1, mouza: 1 }, { unique: true });
ParcelSchema.index({ mouza: 1, district: 1 });

export const ParcelModelParams: ModelParams<IParcel> = {
  name: 'Parcel',
  schema: ParcelSchema,
};

export const ParcelModel = makeModel<IParcel>(ParcelModelParams);

