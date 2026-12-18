import * as core from '../../../../core';

export const ListDubbingRequestDubbingStatus = {
  Dubbing: 'dubbing',
  Dubbed: 'dubbed',
  Failed: 'failed',
} as const;

export type ListDubbingRequestDubbingStatus =
  (typeof ListDubbingRequestDubbingStatus)[keyof typeof ListDubbingRequestDubbingStatus];

export const listDubbingRequestDubbingStatus: core.serialization.Schema<
  any,
  ListDubbingRequestDubbingStatus
> = core.serialization.enum_(['dubbing', 'dubbed', 'failed']);
