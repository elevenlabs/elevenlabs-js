import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { secretDependencyResourceType } from '../../api/types/SecretDependencyResourceType';

export const SecretDependencyResourceType: core.serialization.Schema<
  SecretDependencyResourceType.Raw,
  ElevenLabs.SecretDependencyResourceType
> = secretDependencyResourceType;

export declare namespace SecretDependencyResourceType {
  export type Raw = 'tools' | 'agents' | 'phone_numbers';
}
