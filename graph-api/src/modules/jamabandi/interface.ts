import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IJamabandi extends Document, IBaseMetadata {
  jamabandiBatch: string;
  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;

  fromYear: number;
  toYear: number;
  season: 'Rabi' | 'Kharif';

  preparedBy: string;
  verifiedBy?: string;
  approvedBy?: string;

  totalKhewat: number;
  totalKhatauni: number;
  totalParcels: number;
  totalArea: number;

  status: 'Draft' | 'Verified' | 'Approved' | 'Archived';
  preparedAt?: Date;
  verifiedAt?: Date;
  approvedAt?: Date;

  notes?: string;
  isActive: boolean;
}
