import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { expiresAfterRequest, expiresAfterResponse } from '../../api/types/ExpiresAfter';
import type { ExpiresAfterAnchor } from './ExpiresAfterAnchor';

export const ExpiresAfter: core.serialization.Schema<ExpiresAfter.Raw, ElevenLabs.ExpiresAfter> =
  expiresAfterResponse;

export declare namespace ExpiresAfter {
  export interface Raw {
    anchor?: ExpiresAfterAnchor.Raw | null;
    seconds: number;
  }
}
