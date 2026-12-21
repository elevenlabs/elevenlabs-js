import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dataCollectionPolicyRequest,
  dataCollectionPolicyResponse,
} from '../../api/types/DataCollectionPolicy';

export const DataCollectionPolicy: core.serialization.Schema<
  DataCollectionPolicy.Raw,
  ElevenLabs.DataCollectionPolicy
> = dataCollectionPolicyResponse;

export declare namespace DataCollectionPolicy {
  export interface Raw {
    callback_time?: string | null;
    redirect_phone_number?: string | null;
    stop?: string | null;
    mappings?: Record<string, string> | null;
  }
}
