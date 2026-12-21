import * as core from '../../core';

export const SecretDependencyResourceType = {
  Tools: 'tools',
  Agents: 'agents',
  PhoneNumbers: 'phone_numbers',
} as const;

export type SecretDependencyResourceType =
  (typeof SecretDependencyResourceType)[keyof typeof SecretDependencyResourceType];

export const secretDependencyResourceType: core.serialization.Schema<
  any,
  SecretDependencyResourceType
> = core.serialization.enum_(['tools', 'agents', 'phone_numbers']);
