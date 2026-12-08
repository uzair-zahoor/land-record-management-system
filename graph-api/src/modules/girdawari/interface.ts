import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IGirdawari extends Document, IBaseMetadata {
  girdawariNumber: string;
  season: 'Rabi' | 'Kharif';
  year: number;
  inspectionDate: Date;

  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  parcel: Types.ObjectId;
  khatauni?: Types.ObjectId;
  cultivator: Types.ObjectId;

  cropName: string;
  cropAreaMarla: number;
  irrigationSource: 'Canal' | 'Tubewell' | 'Rainfed' | 'Well' | 'Other';
  cropCondition: 'Good' | 'Average' | 'Damaged' | 'Fallow';

  inspectedBy: string;
  verifiedBy?: string;
  status: 'Recorded' | 'Verified' | 'Disputed';
  remarks?: string;
}

