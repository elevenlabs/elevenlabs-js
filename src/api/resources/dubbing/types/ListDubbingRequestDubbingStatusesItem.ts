import * as core from '../../../../core';

export const ListDubbingRequestDubbingStatusesItem = {
  Queued: 'queued',
  Preparing: 'preparing',
  Dubbing: 'dubbing',
  Dubbed: 'dubbed',
  Failed: 'failed',
} as const;

export type ListDubbingRequestDubbingStatusesItem =
  (typeof ListDubbingRequestDubbingStatusesItem)[keyof typeof ListDubbingRequestDubbingStatusesItem];

export const listDubbingRequestDubbingStatusesItem: core.serialization.Schema<
  any,
  ListDubbingRequestDubbingStatusesItem
> = core.serialization.enum_(['queued', 'preparing', 'dubbing', 'dubbed', 'failed']);
