import { type ObjectTypeComposerWithMongooseResolvers } from 'graphql-compose-mongoose';
import { type Document } from 'mongoose';
import { type GraphQLContext } from '../graphql/context';
import { RecordDocumentTC } from '../modules/document/types';
import { FardTC } from '../modules/fard/types';
import { GirdawariTC } from '../modules/girdawari/types';
import { JamabandiTC } from '../modules/jamabandi/types';
import {
  DistrictTC,
  DivisionTC,
  MouzaTC,
  PatwarCircleTC,
  ProvinceTC,
  QanoongoTC,
  TehsilTC,
} from '../modules/jurisdiction/types';
import { KhatauniTC } from '../modules/khatauni/types';
import { KhewatTC } from '../modules/khewat/types';
import { LandownerTC } from '../modules/landowner/types';
import { MutationTC } from '../modules/mutation/types';
import { ParcelTC } from '../modules/parcel/types';

function addSingleRefRelation<TSource extends Document, TTarget extends Document>(
  sourceTC: ObjectTypeComposerWithMongooseResolvers<TSource, GraphQLContext>,
  targetTC: ObjectTypeComposerWithMongooseResolvers<TTarget, GraphQLContext>,
  fieldName: string,
  relationName = `${fieldName}Data`,
) {
  sourceTC.addRelation(relationName, {
    resolver: () => targetTC.mongooseResolvers.dataLoader({ lean: true }),
    prepareArgs: {
      _id: (source) => (source as unknown as Record<string, unknown>)[fieldName],
    },
    projection: { [fieldName]: 1 },
  });
}

function addManyRefRelation<TSource extends Document, TTarget extends Document>(
  sourceTC: ObjectTypeComposerWithMongooseResolvers<TSource, GraphQLContext>,
  targetTC: ObjectTypeComposerWithMongooseResolvers<TTarget, GraphQLContext>,
  fieldName: string,
  relationName = `${fieldName}Data`,
) {
  sourceTC.addRelation(relationName, {
    resolver: () => targetTC.mongooseResolvers.dataLoaderMany({ lean: true }),
    prepareArgs: {
      _ids: (source) => (source as unknown as Record<string, unknown>)[fieldName] || [],
    },
    projection: { [fieldName]: 1 },
  });
}

let registered = false;

/**
 * Registers all cross-module GraphQL relations using DataLoader resolvers
 * to prevent circular module imports and N+1 database queries.
 */
export function registerRelations(): void {
  if (registered) return;
  registered = true;

  // Jurisdiction hierarchy
  addSingleRefRelation(DivisionTC, ProvinceTC, 'province');
  addSingleRefRelation(DistrictTC, ProvinceTC, 'province');
  addSingleRefRelation(DistrictTC, DivisionTC, 'division');
  addSingleRefRelation(TehsilTC, DistrictTC, 'district');
  addSingleRefRelation(TehsilTC, ProvinceTC, 'province');
  addSingleRefRelation(QanoongoTC, TehsilTC, 'tehsil');
  addSingleRefRelation(PatwarCircleTC, QanoongoTC, 'qanoongo');
  addSingleRefRelation(PatwarCircleTC, TehsilTC, 'tehsil');
  addSingleRefRelation(MouzaTC, PatwarCircleTC, 'patwarCircle');
  addSingleRefRelation(MouzaTC, TehsilTC, 'tehsil');
  addSingleRefRelation(MouzaTC, DistrictTC, 'district');
  addSingleRefRelation(MouzaTC, ProvinceTC, 'province');

  // Landowner
  addSingleRefRelation(LandownerTC, ProvinceTC, 'province');
  addSingleRefRelation(LandownerTC, DistrictTC, 'district');
  addSingleRefRelation(LandownerTC, TehsilTC, 'tehsil');
  addSingleRefRelation(LandownerTC, MouzaTC, 'mouza');

  // Parcel
  addSingleRefRelation(ParcelTC, MouzaTC, 'mouza');
  addSingleRefRelation(ParcelTC, TehsilTC, 'tehsil');
  addSingleRefRelation(ParcelTC, DistrictTC, 'district');
  addSingleRefRelation(ParcelTC, ProvinceTC, 'province');
  addSingleRefRelation(ParcelTC, LandownerTC, 'currentCultivator');

  // Khewat & Khatauni
  addSingleRefRelation(KhewatTC, MouzaTC, 'mouza');
  addSingleRefRelation(KhewatTC, TehsilTC, 'tehsil');
  addSingleRefRelation(KhewatTC, DistrictTC, 'district');
  addSingleRefRelation(KhewatTC, JamabandiTC, 'jamabandi');
  addManyRefRelation(KhewatTC, ParcelTC, 'parcels');

  addSingleRefRelation(KhatauniTC, MouzaTC, 'mouza');
  addSingleRefRelation(KhatauniTC, TehsilTC, 'tehsil');
  addSingleRefRelation(KhatauniTC, DistrictTC, 'district');
  addSingleRefRelation(KhatauniTC, JamabandiTC, 'jamabandi');
  addManyRefRelation(KhatauniTC, ParcelTC, 'parcels');

  // Jamabandi
  addSingleRefRelation(JamabandiTC, MouzaTC, 'mouza');
  addSingleRefRelation(JamabandiTC, TehsilTC, 'tehsil');
  addSingleRefRelation(JamabandiTC, DistrictTC, 'district');

  // Mutation
  addSingleRefRelation(MutationTC, MouzaTC, 'mouza');
  addSingleRefRelation(MutationTC, TehsilTC, 'tehsil');
  addSingleRefRelation(MutationTC, DistrictTC, 'district');
  addSingleRefRelation(MutationTC, ProvinceTC, 'province');
  addSingleRefRelation(MutationTC, ParcelTC, 'parcel');
  addSingleRefRelation(MutationTC, KhewatTC, 'khewat');
  addManyRefRelation(MutationTC, RecordDocumentTC, 'documents');

  // Fard
  addSingleRefRelation(FardTC, LandownerTC, 'landowner');
  addSingleRefRelation(FardTC, MouzaTC, 'mouza');
  addSingleRefRelation(FardTC, TehsilTC, 'tehsil');
  addSingleRefRelation(FardTC, DistrictTC, 'district');
  addSingleRefRelation(FardTC, KhewatTC, 'khewat');
  addManyRefRelation(FardTC, ParcelTC, 'parcels');

  // Girdawari
  addSingleRefRelation(GirdawariTC, MouzaTC, 'mouza');
  addSingleRefRelation(GirdawariTC, TehsilTC, 'tehsil');
  addSingleRefRelation(GirdawariTC, DistrictTC, 'district');
  addSingleRefRelation(GirdawariTC, ParcelTC, 'parcel');
  addSingleRefRelation(GirdawariTC, KhatauniTC, 'khatauni');
  addSingleRefRelation(GirdawariTC, LandownerTC, 'cultivator');

  // Document
  addSingleRefRelation(RecordDocumentTC, MouzaTC, 'mouza');
  addSingleRefRelation(RecordDocumentTC, ParcelTC, 'parcel');
  addSingleRefRelation(RecordDocumentTC, LandownerTC, 'landowner');
  addSingleRefRelation(RecordDocumentTC, MutationTC, 'mutation');
}
