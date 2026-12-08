import bcrypt from 'bcryptjs';
import { Schema } from 'mongoose';
import { createBaseSchema, makeModel, type ModelParams } from '../../databases/mongoose/model';
import { type IAuditLog, type IUser } from './interface';

export const UserSchema = createBaseSchema<IUser>({
  username: { type: String, required: true, unique: true, trim: true, lowercase: true },
  fullName: { type: String, required: true },
  fullNameUr: { type: String },
  email: { type: String, required: true, unique: true, lowercase: true },
  cnic: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true, select: false },
  role: {
    type: String,
    enum: [
      'Super_Admin',
      'Admin',
      'Revenue_Officer',
      'Patwari',
      'Qanoongo',
      'Tehsildar',
      'Naib_Tehsildar',
      'Reader',
    ],
    default: 'Reader',
  },
  jurisdiction: {
    province: { type: Schema.Types.ObjectId, ref: 'Province' },
    division: { type: Schema.Types.ObjectId, ref: 'Division' },
    district: { type: Schema.Types.ObjectId, ref: 'District' },
    tehsil: { type: Schema.Types.ObjectId, ref: 'Tehsil' },
    patwarCircle: { type: Schema.Types.ObjectId, ref: 'PatwarCircle' },
  },
  isActive: { type: Boolean, default: true },
  lastLoginAt: { type: Date },
});

UserSchema.methods.comparePassword = function (candidate: string): Promise<boolean> {
  return bcrypt.compare(candidate, this.passwordHash);
};

export const UserModelParams: ModelParams<IUser> = { name: 'User', schema: UserSchema };
export const UserModel = makeModel<IUser>(UserModelParams);

export const AuditLogSchema = createBaseSchema<IAuditLog>({
  actorId: { type: Schema.Types.ObjectId, ref: 'User' },
  actorName: { type: String, required: true },
  actorRole: { type: String, required: true },
  action: { type: String, required: true },
  entityType: { type: String, required: true },
  entityId: { type: String },
  summary: { type: String, required: true },
  metadata: { type: Schema.Types.Mixed },
  ipAddress: { type: String },
});

AuditLogSchema.index({ createdAt: -1 });
AuditLogSchema.index({ entityType: 1, entityId: 1 });

export const AuditLogModelParams: ModelParams<IAuditLog> = { name: 'AuditLog', schema: AuditLogSchema };
export const AuditLogModel = makeModel<IAuditLog>(AuditLogModelParams);
