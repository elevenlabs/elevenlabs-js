import * as core from '../../core';

export const PhoneDestinationOutputType = {
  Phone: 'phone',
} as const;

export type PhoneDestinationOutputType =
  (typeof PhoneDestinationOutputType)[keyof typeof PhoneDestinationOutputType];

export const phoneDestinationOutputType: core.serialization.Schema<
  any,
  PhoneDestinationOutputType
> = core.serialization.stringLiteral('phone');
