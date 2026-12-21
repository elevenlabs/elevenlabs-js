import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { lipsyncResponseStatus } from '../../api/types/LipsyncResponseStatus';

export const LipsyncResponseStatus: core.serialization.Schema<
  LipsyncResponseStatus.Raw,
  ElevenLabs.LipsyncResponseStatus
> = lipsyncResponseStatus;

export declare namespace LipsyncResponseStatus {
  export type Raw = 'preparing' | 'queued' | 'processing' | 'completed' | 'failed' | 'rejected';
}
