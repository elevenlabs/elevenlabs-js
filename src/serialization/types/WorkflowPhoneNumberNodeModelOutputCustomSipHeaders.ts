import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowPhoneNumberNodeModelOutputCustomSipHeadersItem } from '../../api/types/WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem';
import type { WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem } from './WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem';

export const WorkflowPhoneNumberNodeModelOutputCustomSipHeaders: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputCustomSipHeaders.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputCustomSipHeadersItem),
);

export declare namespace WorkflowPhoneNumberNodeModelOutputCustomSipHeaders {
  export type Raw = WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem.Raw[];
}
