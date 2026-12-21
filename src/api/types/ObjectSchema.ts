import * as core from '../../core';
import { ContentSchema, contentSchema } from './ContentSchema';

export interface ObjectSchema {
  title?: string;
  description?: string;
  properties?: Record<string, ContentSchema>;
  required?: string[];
}
const _objectSchema = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
  properties: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => contentSchema),
    )
    .optional(),
  required: core.serialization.list(core.serialization.string()).optional(),
});
export const objectSchema: core.serialization.Schema<any, ObjectSchema> =
  core.serialization.lazyObject(() => _objectSchema.extend(core.serialization.object({})));
export const objectSchemaResponse = objectSchema;
export const objectSchemaRequest = objectSchema;
