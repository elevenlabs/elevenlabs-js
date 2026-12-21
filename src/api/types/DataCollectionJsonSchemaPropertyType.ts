import * as core from '../../core';
import { Type11, type11 } from './Type11';

export type DataCollectionJsonSchemaPropertyType = Type11 | string[];

export const dataCollectionJsonSchemaPropertyType: core.serialization.Schema<
  any,
  DataCollectionJsonSchemaPropertyType
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => type11),
  core.serialization.list(core.serialization.string()),
]);
export const dataCollectionJsonSchemaPropertyTypeResponse = dataCollectionJsonSchemaPropertyType;
export const dataCollectionJsonSchemaPropertyTypeRequest = dataCollectionJsonSchemaPropertyType;
