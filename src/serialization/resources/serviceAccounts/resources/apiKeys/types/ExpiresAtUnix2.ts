import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { expiresAtUnix2 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/ExpiresAtUnix2';

export const ExpiresAtUnix2: core.serialization.Schema<
  ExpiresAtUnix2.Raw,
  ElevenLabs.serviceAccounts.apiKeys.ExpiresAtUnix2
> = expiresAtUnix2;

export declare namespace ExpiresAtUnix2 {
  export type Raw = 'clear' | 'no_update';
}
