import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ragIndexStatus } from '../../api/types/RagIndexStatus';

export const RagIndexStatus: core.serialization.Schema<
  RagIndexStatus.Raw,
  ElevenLabs.RagIndexStatus
> = ragIndexStatus;

export declare namespace RagIndexStatus {
  export type Raw =
    | 'new'
    | 'created'
    | 'processing'
    | 'failed'
    | 'succeeded'
    | 'rag_limit_exceeded'
    | 'document_too_small'
    | 'cannot_index_folder';
}
