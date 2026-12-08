import mongoose, {
  Schema,
  type Document,
  type Model,
  type SchemaDefinition,
  type SchemaOptions,
} from 'mongoose';
import { type IBaseMetadata } from '../../types/shared';

export interface ModelParams<T extends Document> {
  name: string;
  schema: Schema<T>;
  collection?: string;
}

export const baseMetadataFields = {
  createdBy: { type: String },
  updatedBy: { type: String },
  isDeleted: { type: Boolean, default: false, index: true },
};

/**
 * Attaches shared audit & soft-delete metadata (`createdBy`, `updatedBy`, `isDeleted`)
 * and enables Mongoose `timestamps` (`createdAt`, `updatedAt`) on an existing schema.
 */
export function addMetadataToSchema<T extends Document>(schema: Schema<T>): Schema<T> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (schema as unknown as Schema<any>).add(baseMetadataFields);
  schema.set('timestamps', true);
  return schema;
}

/**
 * Builds a Mongoose Schema with shared metadata fields, timestamps, and virtuals pre-configured.
 */
export function createBaseSchema<T extends Document & IBaseMetadata>(
  definition: Record<string, unknown>,
  options: Record<string, unknown> = {},
): Schema<T> {
  return new Schema(
    {
      ...definition,
      ...baseMetadataFields,
    } as SchemaDefinition<any>,
    {
      timestamps: true,
      toJSON: { virtuals: true },
      toObject: { virtuals: true },
      ...options,
    } as SchemaOptions<any>,
  ) as unknown as Schema<T>;
}

/**
 * Returns an existing Mongoose model if already compiled, or compiles and returns a new one.
 */
export function makeModel<T extends Document>(params: ModelParams<T>): Model<T> {
  if (mongoose.models[params.name]) {
    return mongoose.models[params.name] as Model<T>;
  }
  return mongoose.model<T>(params.name, params.schema, params.collection);
}
