import * as core from '../../../../core';

export const ListDubbingRequestFilterByCreator = {
  Personal: 'personal',
  Others: 'others',
  All: 'all',
} as const;

export type ListDubbingRequestFilterByCreator =
  (typeof ListDubbingRequestFilterByCreator)[keyof typeof ListDubbingRequestFilterByCreator];

export const listDubbingRequestFilterByCreator: core.serialization.Schema<
  any,
  ListDubbingRequestFilterByCreator
> = core.serialization.enum_(['personal', 'others', 'all']);
