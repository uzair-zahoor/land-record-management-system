import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export type MutationType =
  | 'Sale'
  | 'Inheritance'
  | 'Gift'
  | 'Partition'
  | 'Mortgage'
  | 'Exchange'
  | 'Lease'
  | 'Court_Order'
  | 'Correction';

export type MutationStatus =
  | 'Draft'
  | 'Submitted'
  | 'Pending_Verification'
  | 'Approved'
  | 'Rejected'
  | 'Cancelled';

export interface IMutationParty {
  landowner: Types.ObjectId;
  role: 'Seller' | 'Buyer' | 'Deceased' | 'Heir' | 'Donor' | 'Donee' | 'Applicant' | 'Respondent';
  shareNumerator: number;
  shareDenominator: number;
  areaMarla: number;
}

export interface IMutationHistoryEntry {
  action: string;
  status: string;
  performedBy: string;
  role: string;
  remarks?: string;
  timestamp: Date;
}

export interface IMutation extends Document, IBaseMetadata {
  mutationNumber: string;
  mutationType: MutationType;
  status: MutationStatus;

  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  province: Types.ObjectId;

  parcel: Types.ObjectId;
  khewat?: Types.ObjectId;

  parties: IMutationParty[];
  totalAreaAffected: number;
  considerationAmount?: number;
  deedNumber?: string;
  deedDate?: Date;

  applicationDate: Date;
  verificationDate?: Date;
  approvalDate?: Date;

  enteredBy: string;
  verifiedBy?: string;
  approvedBy?: string;

  remarks?: string;
  rejectionReason?: string;
  history: IMutationHistoryEntry[];
  documents: Types.ObjectId[];

  isActive: boolean;
}

