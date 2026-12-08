import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IMutation, type IMutationHistoryEntry, type IMutationParty } from './interface';

const MutationPartySchema = new Schema<IMutationParty>(
  {
    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner', required: true },
    role: {
      type: String,
      enum: ['Seller', 'Buyer', 'Deceased', 'Heir', 'Donor', 'Donee', 'Applicant', 'Respondent'],
      required: true,
    },
    shareNumerator: { type: Number, required: true, min: 1 },
    shareDenominator: { type: Number, required: true, min: 1 },
    areaMarla: { type: Number, default: 0 },
  },
  { _id: false },
);

const MutationHistorySchema = new Schema<IMutationHistoryEntry>(
  {
    action: { type: String, required: true },
    status: { type: String, required: true },
    performedBy: { type: String, required: true },
    role: { type: String, required: true },
    remarks: { type: String },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false },
);

export const MutationSchema = createBaseSchema<IMutation>({
    mutationNumber: { type: String, required: true, unique: true, index: true },
    mutationType: {
      type: String,
      enum: ['Sale', 'Inheritance', 'Gift', 'Partition', 'Mortgage', 'Exchange', 'Lease', 'Court_Order', 'Correction'],
      required: true,
    },
    status: {
      type: String,
      enum: ['Draft', 'Submitted', 'Pending_Verification', 'Approved', 'Rejected', 'Cancelled'],
      default: 'Draft',
      index: true,
    },

    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza', required: true },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil', required: true },
    district: { type: Schema.Types.ObjectId, ref: 'District', required: true },
    province: { type: Schema.Types.ObjectId, ref: 'Province', required: true },

    parcel: { type: Schema.Types.ObjectId, ref: 'Parcel', required: true },
    khewat: { type: Schema.Types.ObjectId, ref: 'Khewat' },

    parties: { type: [MutationPartySchema], default: [] },
    totalAreaAffected: { type: Number, required: true, min: 0 },
    considerationAmount: { type: Number, min: 0 },
    deedNumber: { type: String },
    deedDate: { type: Date },

    applicationDate: { type: Date, default: Date.now },
    verificationDate: { type: Date },
    approvalDate: { type: Date },

    enteredBy: { type: String, required: true },
    verifiedBy: { type: String },
    approvedBy: { type: String },

    remarks: { type: String },
    rejectionReason: { type: String },
    history: { type: [MutationHistorySchema], default: [] },
    documents: [{ type: Schema.Types.ObjectId, ref: 'RecordDocument' }],

    isActive: { type: Boolean, default: true },
});

MutationSchema.index({ district: 1, tehsil: 1, status: 1 });

export const MutationModelParams: ModelParams<IMutation> = {
  name: 'Mutation',
  schema: MutationSchema,
};

export const MutationModel = makeModel<IMutation>(MutationModelParams);

