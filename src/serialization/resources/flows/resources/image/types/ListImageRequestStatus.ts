import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listImageRequestStatus } from '../../../../../../api/resources/flows/resources/image/types/ListImageRequestStatus';

export const ListImageRequestStatus: core.serialization.Schema<
  ListImageRequestStatus.Raw,
  ElevenLabs.flows.image.ListImageRequestStatus
> = listImageRequestStatus;

export declare namespace ListImageRequestStatus {
  export type Raw = 'pending' | 'generating' | 'completed' | 'failed';
}
