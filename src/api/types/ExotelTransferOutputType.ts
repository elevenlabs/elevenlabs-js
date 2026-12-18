import * as core from '../../core';

export const ExotelTransferOutputType = {
  Exotel: 'exotel',
} as const;

export type ExotelTransferOutputType =
  (typeof ExotelTransferOutputType)[keyof typeof ExotelTransferOutputType];

export const exotelTransferOutputType: core.serialization.Schema<any, ExotelTransferOutputType> =
  core.serialization.stringLiteral('exotel');
