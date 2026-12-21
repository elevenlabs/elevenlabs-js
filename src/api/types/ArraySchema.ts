import * as core from '../../core';
import { ContentSchema, contentSchema } from './ContentSchema';

export interface ArraySchema {
  title?: string;
  description?: string;
  items: ContentSchema;
}
const _arraySchema = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const arraySchema: core.serialization.Schema<any, ArraySchema> =
  core.serialization.lazyObject(() =>
    _arraySchema.extend(
      core.serialization.object({
        items: core.serialization.lazy(() => contentSchema),
      }),
    ),
  );
export const arraySchemaResponse = arraySchema;
export const arraySchemaRequest = arraySchema;
