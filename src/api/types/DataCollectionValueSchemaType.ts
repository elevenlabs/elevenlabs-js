import * as core from '../../core';
import { Type13, type13 } from './Type13';

export type DataCollectionValueSchemaType = Type13 | string[];

export const dataCollectionValueSchemaType: core.serialization.Schema<
  any,
  DataCollectionValueSchemaType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type13),
  core.serialization.list(core.serialization.string()),
]);
export const dataCollectionValueSchemaTypeResponse = dataCollectionValueSchemaType;
export const dataCollectionValueSchemaTypeRequest = dataCollectionValueSchemaType;
