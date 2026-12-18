import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneDestinationOutputType } from '../../api/types/PhoneDestinationOutputType';

export const PhoneDestinationOutputType: core.serialization.Schema<
  PhoneDestinationOutputType.Raw,
  ElevenLabs.PhoneDestinationOutputType
> = phoneDestinationOutputType;

export declare namespace PhoneDestinationOutputType {
  export type Raw = 'phone';
}
