import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelInputCustomSipHeadersItemRequest,
  workflowPhoneNumberNodeModelInputCustomSipHeadersItemResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem';
import type { CustomSipHeader as _CustomSipHeader } from './CustomSipHeader';
import type { CustomSipHeaderWithDynamicVariable as _CustomSipHeaderWithDynamicVariable } from './CustomSipHeaderWithDynamicVariable';

export const WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem
> = workflowPhoneNumberNodeModelInputCustomSipHeadersItemResponse;

export declare namespace WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem {
  export type Raw =
    | WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem.Static
    | WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem.Dynamic;

  export type Static = Omit<_CustomSipHeader.Raw, 'type'> & {
    type: 'static';
  };
  export interface Dynamic extends _CustomSipHeaderWithDynamicVariable.Raw {
    type: 'dynamic';
  }
}
