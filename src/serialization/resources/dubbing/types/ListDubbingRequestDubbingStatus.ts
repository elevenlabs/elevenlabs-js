import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestDubbingStatus } from '../../../../api/resources/dubbing/types/ListDubbingRequestDubbingStatus';

export const ListDubbingRequestDubbingStatus: core.serialization.Schema<
  ListDubbingRequestDubbingStatus.Raw,
  ElevenLabs.dubbing.ListDubbingRequestDubbingStatus
> = listDubbingRequestDubbingStatus;

export declare namespace ListDubbingRequestDubbingStatus {
  export type Raw = 'dubbing' | 'dubbed' | 'failed';
}
