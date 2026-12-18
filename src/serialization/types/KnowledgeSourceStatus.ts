import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeSourceStatus } from '../../api/types/KnowledgeSourceStatus';

export const KnowledgeSourceStatus: core.serialization.Schema<
  KnowledgeSourceStatus.Raw,
  ElevenLabs.KnowledgeSourceStatus
> = knowledgeSourceStatus;

export declare namespace KnowledgeSourceStatus {
  export type Raw = 'processing' | 'ready' | 'error';
}
