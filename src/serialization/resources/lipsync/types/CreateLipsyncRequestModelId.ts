import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { createLipsyncRequestModelId } from '../../../../api/resources/lipsync/types/CreateLipsyncRequestModelId';

export const CreateLipsyncRequestModelId: core.serialization.Schema<
  CreateLipsyncRequestModelId.Raw,
  ElevenLabs.lipsync.CreateLipsyncRequestModelId
> = createLipsyncRequestModelId;

export declare namespace CreateLipsyncRequestModelId {
  export type Raw = 'eleven_lipsync_v1';
}
