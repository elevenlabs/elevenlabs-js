import * as core from '../../core';

export const GroupDubbingConcurrencyLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type GroupDubbingConcurrencyLimit2 =
  (typeof GroupDubbingConcurrencyLimit2)[keyof typeof GroupDubbingConcurrencyLimit2];

export const groupDubbingConcurrencyLimit2: core.serialization.Schema<
  any,
  GroupDubbingConcurrencyLimit2
> = core.serialization.stringLiteral('unlimited');
