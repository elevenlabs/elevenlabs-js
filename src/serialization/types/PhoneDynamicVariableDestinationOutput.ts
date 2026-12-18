import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneDynamicVariableDestinationOutputRequest,
  phoneDynamicVariableDestinationOutputResponse,
} from '../../api/types/PhoneDynamicVariableDestinationOutput';
import type { PhoneDynamicVariableDestinationOutputType } from './PhoneDynamicVariableDestinationOutputType';

export const PhoneDynamicVariableDestinationOutput: core.serialization.Schema<
  PhoneDynamicVariableDestinationOutput.Raw,
  ElevenLabs.PhoneDynamicVariableDestinationOutput
> = phoneDynamicVariableDestinationOutputResponse as unknown as core.serialization.Schema<
  PhoneDynamicVariableDestinationOutput.Raw,
  ElevenLabs.PhoneDynamicVariableDestinationOutput
>;

export declare namespace PhoneDynamicVariableDestinationOutput {
  export interface Raw {
    destination: string;
    type: PhoneDynamicVariableDestinationOutputType.Raw;
  }
}
