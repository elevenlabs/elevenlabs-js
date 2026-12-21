import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionJsonSchemaPropertyTypeRequest,
  dataCollectionJsonSchemaPropertyTypeResponse,
} from '../../api/types/DataCollectionJsonSchemaPropertyType';
import type { Type11 } from './Type11';

export const DataCollectionJsonSchemaPropertyType: core.serialization.Schema<
  DataCollectionJsonSchemaPropertyType.Raw,
  ElevenLabs.DataCollectionJsonSchemaPropertyType
> = dataCollectionJsonSchemaPropertyTypeResponse;

export declare namespace DataCollectionJsonSchemaPropertyType {
  export type Raw = Type11.Raw | string[];
}
