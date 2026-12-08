import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export type DocumentType =
  | 'Sale_Deed'
  | 'Inheritance_Certificate'
  | 'Court_Order'
  | 'Identity_Document'
  | 'Survey_Map'
  | 'Mutation_Order'
  | 'Fard_Copy'
  | 'Other';

export interface IRecordDocument extends Document, IBaseMetadata {
  documentNumber: string;
  title: string;
  documentType: DocumentType;

  mouza?: Types.ObjectId;
  parcel?: Types.ObjectId;
  landowner?: Types.ObjectId;
  mutation?: Types.ObjectId;

  fileName: string;
  mimeType: string;
  fileSizeBytes: number;
  storageUrl: string;
  checksum?: string;

  uploadedBy: string;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: Date;
  remarks?: string;
}

