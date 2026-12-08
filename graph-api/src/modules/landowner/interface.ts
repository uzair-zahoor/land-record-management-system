import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export type GenderType = 'Male' | 'Female' | 'Other';

export interface ILandowner extends Document, IBaseMetadata {
  cnic: string;
  nameEn: string;
  nameUr: string;
  fatherNameEn: string;
  fatherNameUr: string;
  gender: GenderType;
  dateOfBirth?: Date;

  phone?: string;
  email?: string;
  address?: string;

  province: Types.ObjectId;
  district: Types.ObjectId;
  tehsil: Types.ObjectId;
  mouza?: Types.ObjectId;

  isActive: boolean;
  isDeceased: boolean;
  dateOfDeath?: Date;
  legacyId?: string;
}

