import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veo31FastRequestModelId } from '../../api/types/Veo31FastRequestModelId';

export const Veo31FastRequestModelId: core.serialization.Schema<
  Veo31FastRequestModelId.Raw,
  ElevenLabs.Veo31FastRequestModelId
> = veo31FastRequestModelId;

export declare namespace Veo31FastRequestModelId {
  export type Raw = 'veo-3.1-fast-generate-001';
}
