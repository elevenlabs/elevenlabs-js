import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelOutputTransferDestinationRequest,
  workflowPhoneNumberNodeModelOutputTransferDestinationResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelOutputTransferDestination';
import type { PhoneNumberDynamicVariableTransferDestination as _PhoneNumberDynamicVariableTransferDestination } from './PhoneNumberDynamicVariableTransferDestination';
import type { PhoneNumberTransferDestination as _PhoneNumberTransferDestination } from './PhoneNumberTransferDestination';
import type { SipUriDynamicVariableTransferDestination as _SipUriDynamicVariableTransferDestination } from './SipUriDynamicVariableTransferDestination';
import type { SipUriTransferDestination as _SipUriTransferDestination } from './SipUriTransferDestination';

export const WorkflowPhoneNumberNodeModelOutputTransferDestination: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputTransferDestination.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputTransferDestination
> = workflowPhoneNumberNodeModelOutputTransferDestinationResponse;

export declare namespace WorkflowPhoneNumberNodeModelOutputTransferDestination {
  export type Raw =
    | WorkflowPhoneNumberNodeModelOutputTransferDestination.Phone
    | WorkflowPhoneNumberNodeModelOutputTransferDestination.SipUri
    | WorkflowPhoneNumberNodeModelOutputTransferDestination.PhoneDynamicVariable
    | WorkflowPhoneNumberNodeModelOutputTransferDestination.SipUriDynamicVariable;

  export interface Phone extends _PhoneNumberTransferDestination.Raw {
    type: 'phone';
  }
  export interface SipUri extends _SipUriTransferDestination.Raw {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneNumberDynamicVariableTransferDestination.Raw {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableTransferDestination.Raw {
    type: 'sip_uri_dynamic_variable';
  }
}
