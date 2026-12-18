import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { expiresAfterAnchor } from '../../api/types/ExpiresAfterAnchor';

export const ExpiresAfterAnchor: core.serialization.Schema<
  ExpiresAfterAnchor.Raw,
  ElevenLabs.ExpiresAfterAnchor
> = expiresAfterAnchor;

export declare namespace ExpiresAfterAnchor {
  export type Raw = 'created_at';
}
