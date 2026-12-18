import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriDynamicVariableDestinationOutputRequest,
  sipUriDynamicVariableDestinationOutputResponse,
} from '../../api/types/SipUriDynamicVariableDestinationOutput';
import type { SipUriDynamicVariableDestinationOutputType } from './SipUriDynamicVariableDestinationOutputType';

export const SipUriDynamicVariableDestinationOutput: core.serialization.Schema<
  SipUriDynamicVariableDestinationOutput.Raw,
  ElevenLabs.SipUriDynamicVariableDestinationOutput
> = sipUriDynamicVariableDestinationOutputResponse as unknown as core.serialization.Schema<
  SipUriDynamicVariableDestinationOutput.Raw,
  ElevenLabs.SipUriDynamicVariableDestinationOutput
>;

export declare namespace SipUriDynamicVariableDestinationOutput {
  export interface Raw {
    destination: string;
    type: SipUriDynamicVariableDestinationOutputType.Raw;
  }
}
