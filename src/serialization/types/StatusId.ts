import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { statusId } from '../../api/types/StatusId';

export const StatusId: core.serialization.Schema<StatusId.Raw, ElevenLabs.StatusId> = statusId;

export declare namespace StatusId {
  export type Raw = 0 | 1 | 2 | 99;
}
