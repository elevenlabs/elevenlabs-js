import * as core from '../../core';

export const ExotelApiSubdomain = {
  ApiInExotelCom: 'api.in.exotel.com',
  ApiExotelCom: 'api.exotel.com',
} as const;

export type ExotelApiSubdomain = (typeof ExotelApiSubdomain)[keyof typeof ExotelApiSubdomain];

export const exotelApiSubdomain: core.serialization.Schema<any, ExotelApiSubdomain> =
  core.serialization.enum_(['api.in.exotel.com', 'api.exotel.com']);
