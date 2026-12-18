import * as core from '../../core';

export const SmbAgentType = {
  CustomerFacing: 'customer_facing',
  Assistant: 'assistant',
} as const;

export type SmbAgentType = (typeof SmbAgentType)[keyof typeof SmbAgentType];

export const smbAgentType: core.serialization.Schema<any, SmbAgentType> = core.serialization.enum_([
  'customer_facing',
  'assistant',
]);
