import * as core from '../../core';

export const TwilioTransferOutputType = {
  Twilio: 'twilio',
} as const;

export type TwilioTransferOutputType =
  (typeof TwilioTransferOutputType)[keyof typeof TwilioTransferOutputType];

export const twilioTransferOutputType: core.serialization.Schema<any, TwilioTransferOutputType> =
  core.serialization.stringLiteral('twilio');
