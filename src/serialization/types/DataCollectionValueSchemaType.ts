import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionValueSchemaTypeRequest,
  dataCollectionValueSchemaTypeResponse,
} from '../../api/types/DataCollectionValueSchemaType';
import type { Type13 } from './Type13';

export const DataCollectionValueSchemaType: core.serialization.Schema<
  DataCollectionValueSchemaType.Raw,
  ElevenLabs.DataCollectionValueSchemaType
> = dataCollectionValueSchemaTypeResponse;

export declare namespace DataCollectionValueSchemaType {
  export type Raw = Type13.Raw | string[];
}
