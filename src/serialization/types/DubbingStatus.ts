import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingStatusRequest, dubbingStatusResponse } from '../../api/types/DubbingStatus';
import type { DubbingStatusMessageType } from './DubbingStatusMessageType';
import type { DubbingStatusStatus } from './DubbingStatusStatus';

export const DubbingStatus: core.serialization.Schema<DubbingStatus.Raw, ElevenLabs.DubbingStatus> =
  dubbingStatusResponse as unknown as core.serialization.Schema<
    DubbingStatus.Raw,
    ElevenLabs.DubbingStatus
  >;

export declare namespace DubbingStatus {
  export interface Raw {
    message_type: DubbingStatusMessageType.Raw;
    status: DubbingStatusStatus.Raw;
  }
}
