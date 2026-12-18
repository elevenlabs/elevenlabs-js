import * as core from '../../core';

export const TwilioWarmConferenceTransferConfigOutputType = {
  TwilioWarmConferenceTransfer: 'twilio_warm_conference_transfer',
} as const;

export type TwilioWarmConferenceTransferConfigOutputType =
  (typeof TwilioWarmConferenceTransferConfigOutputType)[keyof typeof TwilioWarmConferenceTransferConfigOutputType];

export const twilioWarmConferenceTransferConfigOutputType: core.serialization.Schema<
  any,
  TwilioWarmConferenceTransferConfigOutputType
> = core.serialization.stringLiteral('twilio_warm_conference_transfer');
