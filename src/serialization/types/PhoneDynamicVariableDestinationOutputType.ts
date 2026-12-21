import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { phoneDynamicVariableDestinationOutputType } from '../../api/types/PhoneDynamicVariableDestinationOutputType';

export const PhoneDynamicVariableDestinationOutputType: core.serialization.Schema<
  PhoneDynamicVariableDestinationOutputType.Raw,
  ElevenLabs.PhoneDynamicVariableDestinationOutputType
> = phoneDynamicVariableDestinationOutputType;

export declare namespace PhoneDynamicVariableDestinationOutputType {
  export type Raw = 'phone_dynamic_variable';
}
