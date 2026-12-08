import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IFard } from './interface';

export const FardSchema = createBaseSchema<IFard>({
    fardNumber: { type: String, required: true, unique: true, index: true },
    purpose: {
      type: String,
      enum: ['Record_Check', 'Sale_Deed', 'Bank_Loan', 'Court_Submission', 'Personal', 'Other'],
      default: 'Record_Check',
    },
    status: {
      type: String,
      enum: ['Issued', 'Cancelled', 'Expired'],
      default: 'Issued',
    },

    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },
    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
    district: { type: Schema.Types.ObjectId, ref: 'District', required: true },

    parcels: [{ type: Schema.Types.ObjectId, ref: 'Parcel' }],
    khewat: { type: Schema.Types.ObjectId, ref: 'Khewat' },

    totalAreaMarla: { type: Number, default: 0 },
    feePaid: { type: Number, default: 150 },
    receiptNumber: { type: String },

    issuedBy: { type: String, required: true },
    issuedAt: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
    verificationCode: { type: String, required: true, unique: true },
    remarks: { type: String },
});

FardSchema.index({ landowner: 1, issuedAt: -1 });

export const FardModelParams: ModelParams<IFard> = {
  name: 'Fard',
  schema: FardSchema,
};

export const FardModel = makeModel<IFard>(FardModelParams);

