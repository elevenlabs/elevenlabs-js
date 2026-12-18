import * as core from '../../core';

export const ExotelWarmTransferConfigOutputType = {
  ExotelWarmTransfer: 'exotel_warm_transfer',
} as const;

export type ExotelWarmTransferConfigOutputType =
  (typeof ExotelWarmTransferConfigOutputType)[keyof typeof ExotelWarmTransferConfigOutputType];

export const exotelWarmTransferConfigOutputType: core.serialization.Schema<
  any,
  ExotelWarmTransferConfigOutputType
> = core.serialization.stringLiteral('exotel_warm_transfer');
