import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { secretDependencyType } from '../../api/types/SecretDependencyType';

export const SecretDependencyType: core.serialization.Schema<
  SecretDependencyType.Raw,
  ElevenLabs.SecretDependencyType
> = secretDependencyType;

export declare namespace SecretDependencyType {
  export type Raw = 'conversation_initiation_webhook';
}
