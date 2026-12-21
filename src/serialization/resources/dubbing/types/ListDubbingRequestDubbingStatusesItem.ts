import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listDubbingRequestDubbingStatusesItem } from '../../../../api/resources/dubbing/types/ListDubbingRequestDubbingStatusesItem';

export const ListDubbingRequestDubbingStatusesItem: core.serialization.Schema<
  ListDubbingRequestDubbingStatusesItem.Raw,
  ElevenLabs.dubbing.ListDubbingRequestDubbingStatusesItem
> = listDubbingRequestDubbingStatusesItem;

export declare namespace ListDubbingRequestDubbingStatusesItem {
  export type Raw = 'queued' | 'preparing' | 'dubbing' | 'dubbed' | 'failed';
}
