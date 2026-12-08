import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IShare {
  numerator: number;
  denominator: number;
  ownerType: string;
}

export interface IKhewatEntry {
  landowner: Types.ObjectId;
  share: IShare;
  ownershipType: string;
}

export interface IParcel extends Document, IBaseMetadata {
  khasraNumber: string;
  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  province: Types.ObjectId;

  totalArea: number;
  irrigatedArea: number;
  barani: number;
  uncultivated: number;

  landUse: string;
  landClass: string;
  soilType?: string;

  owners: IKhewatEntry[];
  currentCultivator?: Types.ObjectId;
  cultivationType?: string;

  geometry?: {
    type: 'Polygon';
    coordinates: number[][][];
  };

  isMortgaged: boolean;
  isDisputed: boolean;
  isGovernment: boolean;
  isActive: boolean;
  legacyId?: string;
}

