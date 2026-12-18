import { WorkflowPhoneNumberNodeModelOutputProviderConfigsItem } from './WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';

/**
 * Per-provider transfer configuration. Mutually exclusive with a non-empty `transfer_destination`: when present, the configuration matching the call's telephony provider is executed and the legacy transfer fields are ignored.
 */
export type WorkflowPhoneNumberNodeModelOutputProviderConfigs =
  WorkflowPhoneNumberNodeModelOutputProviderConfigsItem[];
