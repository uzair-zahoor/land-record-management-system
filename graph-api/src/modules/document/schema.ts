import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IRecordDocument } from './interface';

export const RecordDocumentSchema = createBaseSchema<IRecordDocument>({
    documentNumber: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    documentType: {
      type: String,
      enum: [
        'Sale_Deed',
        'Inheritance_Certificate',
        'Court_Order',
        'Identity_Document',
        'Survey_Map',
        'Mutation_Order',
        'Fard_Copy',
        'Other',
      ],
      default: 'Other',
    },

    mouza: { type: Schema.Types.ObjectId, ref: 'Mouza' },
    parcel: { type: Schema.Types.ObjectId, ref: 'Parcel' },
    landowner: { type: Schema.Types.ObjectId, ref: 'Landowner' },
    mutation: { type: Schema.Types.ObjectId, ref: 'Mutation' },

    fileName: { type: String, required: true },
    mimeType: { type: String, default: 'application/pdf' },
    fileSizeBytes: { type: Number, default: 0 },
    storageUrl: { type: String, required: true },
    checksum: { type: String },

    uploadedBy: { type: String, required: true },
    verified: { type: Boolean, default: false },
    verifiedBy: { type: String },
    verifiedAt: { type: Date },
    remarks: { type: String },
});

export const RecordDocumentModelParams: ModelParams<IRecordDocument> = {
  name: 'RecordDocument',
  schema: RecordDocumentSchema,
};

export const RecordDocumentModel = makeModel<IRecordDocument>(RecordDocumentModelParams);

