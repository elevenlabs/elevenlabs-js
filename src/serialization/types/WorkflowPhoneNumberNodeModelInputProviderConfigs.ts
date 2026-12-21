import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowPhoneNumberNodeModelInputProviderConfigsItem } from '../../api/types/WorkflowPhoneNumberNodeModelInputProviderConfigsItem';
import type { WorkflowPhoneNumberNodeModelInputProviderConfigsItem } from './WorkflowPhoneNumberNodeModelInputProviderConfigsItem';

export const WorkflowPhoneNumberNodeModelInputProviderConfigs: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInputProviderConfigs.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInputProviderConfigs
> = core.serialization.list(
  core.serialization.lazy(() => workflowPhoneNumberNodeModelInputProviderConfigsItem),
);

export declare namespace WorkflowPhoneNumberNodeModelInputProviderConfigs {
  export type Raw = WorkflowPhoneNumberNodeModelInputProviderConfigsItem.Raw[];
}
