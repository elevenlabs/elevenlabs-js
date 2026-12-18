import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { createFinetunesRequestVisibility } from '../../../../../../api/resources/music/resources/finetunes/types/CreateFinetunesRequestVisibility';

export const CreateFinetunesRequestVisibility: core.serialization.Schema<
  CreateFinetunesRequestVisibility.Raw,
  ElevenLabs.music.finetunes.CreateFinetunesRequestVisibility
> = createFinetunesRequestVisibility;

export declare namespace CreateFinetunesRequestVisibility {
  export type Raw = 'private' | 'workspace';
}
