import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type ILandowner } from './interface';

export const LandownerSchema = createBaseSchema<ILandowner>({
    cnic: { type: String, required: true, unique: true, index: true, trim: true },
    nameEn: { type: String, required: true, trim: true },
    nameUr: { type: String, required: true, trim: true },
    fatherNameEn: { type: String, required: true, trim: true },
    fatherNameUr: { type: String, required: true, trim: true },
    gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
    dateOfBirth: { type: Date },

    phone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    address: { type: String },

    province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },
    district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza' },

    isActive: { type: Boolean, default: true },
    isDeceased: { type: Boolean, default: false },
    dateOfDeath: { type: Date },
    legacyId: { type: String, sparse: true },
});

LandownerSchema.index({ nameEn: 'text', nameUr: 'text', cnic: 'text' });
LandownerSchema.index({ district: 1, tehsil: 1 });

export const LandownerModelParams: ModelParams<ILandowner> = {
  name: 'Landowner',
  schema: LandownerSchema,
};

export const LandownerModel = makeModel<ILandowner>(LandownerModelParams);

