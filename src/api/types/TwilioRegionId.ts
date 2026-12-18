import * as core from '../../core';

export const TwilioRegionId = {
  Us1: 'us1',
  Ie1: 'ie1',
  Au1: 'au1',
} as const;

export type TwilioRegionId = (typeof TwilioRegionId)[keyof typeof TwilioRegionId];

export const twilioRegionId: core.serialization.Schema<any, TwilioRegionId> =
  core.serialization.enum_(['us1', 'ie1', 'au1']);
