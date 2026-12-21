import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exotelApiSubdomain } from '../../api/types/ExotelApiSubdomain';

export const ExotelApiSubdomain: core.serialization.Schema<
  ExotelApiSubdomain.Raw,
  ElevenLabs.ExotelApiSubdomain
> = exotelApiSubdomain;

export declare namespace ExotelApiSubdomain {
  export type Raw = 'api.in.exotel.com' | 'api.exotel.com';
}
