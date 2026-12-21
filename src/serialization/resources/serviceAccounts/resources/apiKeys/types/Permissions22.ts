import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { permissions22 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/Permissions22';

export const Permissions22: core.serialization.Schema<
  Permissions22.Raw,
  ElevenLabs.serviceAccounts.apiKeys.Permissions22
> = permissions22;

export declare namespace Permissions22 {
  export type Raw = 'all' | 'no_update';
}
