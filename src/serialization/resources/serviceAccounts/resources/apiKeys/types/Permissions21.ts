import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { permissions21 } from '../../../../../../api/resources/serviceAccounts/resources/apiKeys/types/Permissions21';

export const Permissions21: core.serialization.Schema<
  Permissions21.Raw,
  ElevenLabs.serviceAccounts.apiKeys.Permissions21
> = permissions21;

export declare namespace Permissions21 {
  export type Raw = 'all';
}
