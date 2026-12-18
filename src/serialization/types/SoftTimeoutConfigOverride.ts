import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  softTimeoutConfigOverrideRequest,
  softTimeoutConfigOverrideResponse,
} from '../../api/types/SoftTimeoutConfigOverride';

export const SoftTimeoutConfigOverride: core.serialization.Schema<
  SoftTimeoutConfigOverride.Raw,
  ElevenLabs.SoftTimeoutConfigOverride
> = softTimeoutConfigOverrideResponse;

export declare namespace SoftTimeoutConfigOverride {
  export interface Raw {
    message?: string | null;
    additional_soft_timeout_messages?: string[] | null;
  }
}
