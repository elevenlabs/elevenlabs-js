import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  ragDocumentIndexUsageRequest,
  ragDocumentIndexUsageResponse,
} from '../../api/types/RagDocumentIndexUsage';

export const RagDocumentIndexUsage: core.serialization.Schema<
  RagDocumentIndexUsage.Raw,
  ElevenLabs.RagDocumentIndexUsage
> = ragDocumentIndexUsageResponse;

export declare namespace RagDocumentIndexUsage {
  export interface Raw {
    used_bytes: number;
  }
}
