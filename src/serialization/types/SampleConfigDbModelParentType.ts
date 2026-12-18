import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sampleConfigDbModelParentType } from '../../api/types/SampleConfigDbModelParentType';

export const SampleConfigDbModelParentType: core.serialization.Schema<
  SampleConfigDbModelParentType.Raw,
  ElevenLabs.SampleConfigDbModelParentType
> = sampleConfigDbModelParentType;

export declare namespace SampleConfigDbModelParentType {
  export type Raw = 'read' | 'collection';
}
