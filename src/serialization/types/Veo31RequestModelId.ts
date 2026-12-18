import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31RequestModelId } from '../../api/types/Veo31RequestModelId';

export const Veo31RequestModelId: core.serialization.Schema<
  Veo31RequestModelId.Raw,
  ElevenLabs.Veo31RequestModelId
> = veo31RequestModelId;

export declare namespace Veo31RequestModelId {
  export type Raw = 'veo-3.1-generate-001';
}
