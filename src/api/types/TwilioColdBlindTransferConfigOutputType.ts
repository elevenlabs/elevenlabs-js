import * as core from '../../core';

export const TwilioColdBlindTransferConfigOutputType = {
  TwilioColdBlindTransfer: 'twilio_cold_blind_transfer',
} as const;

export type TwilioColdBlindTransferConfigOutputType =
  (typeof TwilioColdBlindTransferConfigOutputType)[keyof typeof TwilioColdBlindTransferConfigOutputType];

export const twilioColdBlindTransferConfigOutputType: core.serialization.Schema<
  any,
  TwilioColdBlindTransferConfigOutputType
> = core.serialization.stringLiteral('twilio_cold_blind_transfer');
