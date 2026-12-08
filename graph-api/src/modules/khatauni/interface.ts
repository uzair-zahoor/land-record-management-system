import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IKhatauniCultivator {
  landowner: Types.ObjectId;
  shareNumerator: number;
  shareDenominator: number;
  cultivationType: string;
}

export interface IKhatauni extends Document, IBaseMetadata {
  khatauniNumber: string;
  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  cultivators: IKhatauniCultivator[];
  parcels: Types.ObjectId[];
  season: 'Rabi' | 'Kharif';
  recordYear: number;
  crop?: string;
  totalArea: number;
  jamabandi?: Types.ObjectId;
  isActive: boolean;
}
