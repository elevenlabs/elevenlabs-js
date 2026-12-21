import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { finetuneVisibility } from '../../api/types/FinetuneVisibility';

export const FinetuneVisibility: core.serialization.Schema<
  FinetuneVisibility.Raw,
  ElevenLabs.FinetuneVisibility
> = finetuneVisibility;

export declare namespace FinetuneVisibility {
  export type Raw = 'private' | 'workspace' | 'public';
}
