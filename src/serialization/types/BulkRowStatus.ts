import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { bulkRowStatus } from '../../api/types/BulkRowStatus';

export const BulkRowStatus: core.serialization.Schema<BulkRowStatus.Raw, ElevenLabs.BulkRowStatus> =
  bulkRowStatus;

export declare namespace BulkRowStatus {
  export type Raw = 'pending' | 'running' | 'succeeded' | 'failed';
}
