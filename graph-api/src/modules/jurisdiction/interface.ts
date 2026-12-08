import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IProvince extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  capital: string;
  isActive: boolean;
}

export interface IDivision extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  province: Types.ObjectId;
  isActive: boolean;
}

export interface IDistrict extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  division: Types.ObjectId;
  province: Types.ObjectId;
  isActive: boolean;
}

export interface ITehsil extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  district: Types.ObjectId;
  province: Types.ObjectId;
  tehsildar?: string;
  isActive: boolean;
}

export interface IQanoongo extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  tehsil: Types.ObjectId;
  officerName?: string;
  isActive: boolean;
}

export interface IPatwarCircle extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  qanoongo: Types.ObjectId;
  tehsil: Types.ObjectId;
  patwariName?: string;
  cnic?: string;
  isActive: boolean;
}

export interface IMouza extends Document, IBaseMetadata {
  code: string;
  nameEn: string;
  nameUr: string;
  patwarCircle: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  province: Types.ObjectId;
  totalArea: number;
  cultivatedArea: number;
  uncultivatedArea: number;
  shamilatArea: number;
  governmentArea: number;
  totalParcels: number;
  coordinates?: { lat: number; lng: number };
  isActive: boolean;
}
