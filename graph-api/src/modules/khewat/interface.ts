import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface IKhewatOwner {
  landowner: Types.ObjectId;
  shareNumerator: number;
  shareDenominator: number;
  ownershipType: string;
}

export interface IKhewat extends Document, IBaseMetadata {
  khewatNumber: string;
  mouza: Types.ObjectId;
  tehsil: Types.ObjectId;
  district: Types.ObjectId;
  owners: IKhewatOwner[];
  parcels: Types.ObjectId[];
  jamabandi?: Types.ObjectId;
  recordYear: number;
  totalArea: number;
  isActive: boolean;
}
