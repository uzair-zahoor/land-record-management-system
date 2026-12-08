// ─── Shared Enums & Types used across all modules ────────────────────────────

export interface IBaseMetadata {
  createdBy?: string;
  updatedBy?: string;
  isDeleted?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const ProvinceCode = ['KP', 'Punjab', 'Sindh', 'Balochistan', 'AJK', 'GB', 'ICT'] as const;
export type ProvinceCodeType = typeof ProvinceCode[number];

export const LandUseType = [
  'Cultivated',
  'Irrigated',
  'Barani',
  'Banjar_Jadid',
  'Banjar_Qadim',
  'Ghair_Mumkin',
  'Abadi',
  'Forest',
  'Government',
  'Shamilat',
] as const;

export const MutationType = [
  'Sale',
  'Inheritance',
  'Gift',
  'Partition',
  'Mortgage',
  'Exchange',
  'Lease',
  'Court_Order',
  'Correction',
] as const;

export const MutationStatus = [
  'Draft',
  'Submitted',
  'Pending_Verification',
  'Approved',
  'Rejected',
  'Cancelled',
] as const;

export const GenderType = ['Male', 'Female', 'Other'] as const;

export const OwnershipType = [
  'Sole_Owner',
  'Joint_Owner',
  'Inherited',
  'Purchased',
  'Gifted',
  'Court_Awarded',
] as const;

export const FardStatus = ['Issued', 'Cancelled', 'Expired'] as const;

export const SeasonType = ['Rabi', 'Kharif'] as const;

export const DocumentType = [
  'Sale_Deed',
  'Inheritance_Certificate',
  'Court_Order',
  'Identity_Document',
  'Survey_Map',
  'Mutation_Order',
  'Fard_Copy',
  'Other',
] as const;

export const UserRole = [
  'Super_Admin',
  'Admin',
  'Revenue_Officer',
  'Patwari',
  'Qanoongo',
  'Tehsildar',
  'Naib_Tehsildar',
  'Reader',
] as const;

export type PaginationArgs = {
  page: number;
  limit: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
};

export type FilterArgs = Record<string, unknown>;

