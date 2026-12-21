import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sampleConfigDbModelRequest,
  sampleConfigDbModelResponse,
} from '../../api/types/SampleConfigDbModel';
import type { SampleConfigDbModelParentType } from './SampleConfigDbModelParentType';

export const SampleConfigDbModel: core.serialization.Schema<
  SampleConfigDbModel.Raw,
  ElevenLabs.SampleConfigDbModel
> = sampleConfigDbModelResponse;

export declare namespace SampleConfigDbModel {
  export interface Raw {
    is_sample?: boolean | null;
    parent_id?: string | null;
    parent_type?: SampleConfigDbModelParentType.Raw | null;
    chapter_ids?: string[] | null;
  }
}
