import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ragIndexBatchSuccessfulResponseModelStatus } from '../../api/types/RagIndexBatchSuccessfulResponseModelStatus';

export const RagIndexBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  RagIndexBatchSuccessfulResponseModelStatus.Raw,
  ElevenLabs.RagIndexBatchSuccessfulResponseModelStatus
> = ragIndexBatchSuccessfulResponseModelStatus;

export declare namespace RagIndexBatchSuccessfulResponseModelStatus {
  export type Raw = 'success';
}
