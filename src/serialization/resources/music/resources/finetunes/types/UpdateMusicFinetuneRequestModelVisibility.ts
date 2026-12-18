import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { updateMusicFinetuneRequestModelVisibility } from '../../../../../../api/resources/music/resources/finetunes/types/UpdateMusicFinetuneRequestModelVisibility';

export const UpdateMusicFinetuneRequestModelVisibility: core.serialization.Schema<
  UpdateMusicFinetuneRequestModelVisibility.Raw,
  ElevenLabs.music.finetunes.UpdateMusicFinetuneRequestModelVisibility
> = updateMusicFinetuneRequestModelVisibility;

export declare namespace UpdateMusicFinetuneRequestModelVisibility {
  export type Raw = 'private' | 'workspace';
}
