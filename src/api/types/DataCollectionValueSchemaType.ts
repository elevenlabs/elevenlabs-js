import * as core from '../../core';
import { Type14, type14 } from './Type14';

export type DataCollectionValueSchemaType = Type14 | string[];

export const dataCollectionValueSchemaType: core.serialization.Schema<
  any,
  DataCollectionValueSchemaType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type14),
  core.serialization.list(core.serialization.string()),
]);
export const dataCollectionValueSchemaTypeResponse = dataCollectionValueSchemaType;
export const dataCollectionValueSchemaTypeRequest = dataCollectionValueSchemaType;
