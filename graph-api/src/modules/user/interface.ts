import { type Document, type Types } from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export type UserRoleType =
  | 'Super_Admin'
  | 'Admin'
  | 'Revenue_Officer'
  | 'Patwari'
  | 'Qanoongo'
  | 'Tehsildar'
  | 'Naib_Tehsildar'
  | 'Reader';

export interface IUserJurisdiction {
  province?: Types.ObjectId;
  division?: Types.ObjectId;
  district?: Types.ObjectId;
  tehsil?: Types.ObjectId;
  patwarCircle?: Types.ObjectId;
}

export interface IUser extends Document, IBaseMetadata {
  username: string;
  fullName: string;
  fullNameUr?: string;
  email: string;
  cnic: string;
  passwordHash: string;
  role: UserRoleType;
  jurisdiction: IUserJurisdiction;
  isActive: boolean;
  lastLoginAt?: Date;

  comparePassword(candidate: string): Promise<boolean>;
}

export interface IAuditLog extends Document, IBaseMetadata {
  actorId?: Types.ObjectId;
  actorName: string;
  actorRole: string;
  action: string;
  entityType: string;
  entityId?: string;
  summary: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
}
