import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowPhoneNumberNodeModelOutputType } from '../../api/types/WorkflowPhoneNumberNodeModelOutputType';

export const WorkflowPhoneNumberNodeModelOutputType: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputType.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputType
> = workflowPhoneNumberNodeModelOutputType;

export declare namespace WorkflowPhoneNumberNodeModelOutputType {
  export type Raw = 'phone_number';
}
