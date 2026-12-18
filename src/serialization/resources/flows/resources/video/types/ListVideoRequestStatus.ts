import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listVideoRequestStatus } from '../../../../../../api/resources/flows/resources/video/types/ListVideoRequestStatus';

export const ListVideoRequestStatus: core.serialization.Schema<
  ListVideoRequestStatus.Raw,
  ElevenLabs.flows.video.ListVideoRequestStatus
> = listVideoRequestStatus;

export declare namespace ListVideoRequestStatus {
  export type Raw = 'pending' | 'generating' | 'completed' | 'failed';
}
