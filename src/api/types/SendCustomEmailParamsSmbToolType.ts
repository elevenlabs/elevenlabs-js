import * as core from '../../core';

export const SendCustomEmailParamsSmbToolType = {
  SendCustomEmail: 'send_custom_email',
} as const;

export type SendCustomEmailParamsSmbToolType =
  (typeof SendCustomEmailParamsSmbToolType)[keyof typeof SendCustomEmailParamsSmbToolType];

export const sendCustomEmailParamsSmbToolType: core.serialization.Schema<
  any,
  SendCustomEmailParamsSmbToolType
> = core.serialization.stringLiteral('send_custom_email');
