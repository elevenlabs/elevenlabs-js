import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { workflowPhoneNumberNodeModelOutputProviderConfigsItem } from '../../api/types/WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';
import type { WorkflowPhoneNumberNodeModelOutputProviderConfigsItem } from './WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';

export const WorkflowPhoneNumberNodeModelOutputProviderConfigs: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutputProviderConfigs.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutputProviderConfigs
> = core.serialization.list(
  core.serialization.lazy(() => workflowPhoneNumberNodeModelOutputProviderConfigsItem),
);

export declare namespace WorkflowPhoneNumberNodeModelOutputProviderConfigs {
  export type Raw = WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.Raw[];
}
