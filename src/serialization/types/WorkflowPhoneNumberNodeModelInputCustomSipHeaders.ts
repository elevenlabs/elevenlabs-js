import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowPhoneNumberNodeModelInputCustomSipHeadersItem } from '../../api/types/WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem';
import type { WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem } from './WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem';

export const WorkflowPhoneNumberNodeModelInputCustomSipHeaders: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInputCustomSipHeaders.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInputCustomSipHeaders
> = core.serialization.list(
  core.serialization.lazy(() => workflowPhoneNumberNodeModelInputCustomSipHeadersItem),
);

export declare namespace WorkflowPhoneNumberNodeModelInputCustomSipHeaders {
  export type Raw = WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem.Raw[];
}
