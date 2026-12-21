import * as core from '../../core';

export const ExotelColdBlindTransferConfigOutputType = {
  ExotelColdBlindTransfer: 'exotel_cold_blind_transfer',
} as const;

export type ExotelColdBlindTransferConfigOutputType =
  (typeof ExotelColdBlindTransferConfigOutputType)[keyof typeof ExotelColdBlindTransferConfigOutputType];

export const exotelColdBlindTransferConfigOutputType: core.serialization.Schema<
  any,
  ExotelColdBlindTransferConfigOutputType
> = core.serialization.stringLiteral('exotel_cold_blind_transfer');
