import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneDestinationOutputRequest,
  phoneDestinationOutputResponse,
} from '../../api/types/PhoneDestinationOutput';
import type { PhoneDestinationOutputType } from './PhoneDestinationOutputType';

export const PhoneDestinationOutput: core.serialization.Schema<
  PhoneDestinationOutput.Raw,
  ElevenLabs.PhoneDestinationOutput
> = phoneDestinationOutputResponse as unknown as core.serialization.Schema<
  PhoneDestinationOutput.Raw,
  ElevenLabs.PhoneDestinationOutput
>;

export declare namespace PhoneDestinationOutput {
  export interface Raw {
    destination: string;
    type: PhoneDestinationOutputType.Raw;
  }
}
