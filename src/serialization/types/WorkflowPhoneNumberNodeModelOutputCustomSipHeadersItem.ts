import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelOutputCustomSipHeadersItemRequest,
  workflowPhoneNumberNodeModelOutputCustomSipHeadersItemResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem
> = workflowPhoneNumberNodeModelOutputCustomSipHeadersItemResponse;

export declare namespace WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem {
  export type Raw =
    | WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem.Static
    | WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
