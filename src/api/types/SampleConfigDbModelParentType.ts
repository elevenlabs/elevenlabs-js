import * as core from '../../core';

export const SampleConfigDbModelParentType = {
  Read: 'read',
  Collection: 'collection',
} as const;

export type SampleConfigDbModelParentType =
  (typeof SampleConfigDbModelParentType)[keyof typeof SampleConfigDbModelParentType];

export const sampleConfigDbModelParentType: core.serialization.Schema<
  any,
  SampleConfigDbModelParentType
> = core.serialization.enum_(['read', 'collection']);
