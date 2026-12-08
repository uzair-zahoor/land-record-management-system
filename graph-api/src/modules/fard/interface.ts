import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export type FardPurpose =
  | 'Record_Check'
  | 'Sale_Deed'
  | 'Bank_Loan'
  | 'Court_Submission'
  | 'Personal'
  | 'Other';

export type FardStatus = 'Issued' | 'Cancelled' | 'Expired';

export interface IFard extends Document, IBaseMetadata {
  fardNumber: string;
  purpose: FardPurpose;
  status: FardStatus;

  landowner: Types.ObjectId;
  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;

  parcels: Types.ObjectId[];
  khewat?: Types.ObjectId;

  totalAreaMarla: number;
  feePaid: number;
  receiptNumber?: string;

  issuedBy: string;
  issuedAt: Date;
  validUntil: Date;
  verificationCode: string;
  remarks?: string;
}

