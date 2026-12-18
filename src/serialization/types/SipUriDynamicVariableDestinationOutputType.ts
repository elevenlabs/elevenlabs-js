import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipUriDynamicVariableDestinationOutputType } from '../../api/types/SipUriDynamicVariableDestinationOutputType';

export const SipUriDynamicVariableDestinationOutputType: core.serialization.Schema<
  SipUriDynamicVariableDestinationOutputType.Raw,
  ElevenLabs.SipUriDynamicVariableDestinationOutputType
> = sipUriDynamicVariableDestinationOutputType;

export declare namespace SipUriDynamicVariableDestinationOutputType {
  export type Raw = 'sip_uri_dynamic_variable';
}
