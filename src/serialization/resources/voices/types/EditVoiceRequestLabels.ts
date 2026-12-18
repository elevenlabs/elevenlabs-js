import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  editVoiceRequestLabelsRequest,
  editVoiceRequestLabelsResponse,
} from '../../../../api/resources/voices/types/EditVoiceRequestLabels';

export const EditVoiceRequestLabels: core.serialization.Schema<
  EditVoiceRequestLabels.Raw,
  ElevenLabs.voices.EditVoiceRequestLabels
> = editVoiceRequestLabelsResponse;

export declare namespace EditVoiceRequestLabels {
  export type Raw = Record<string, string> | string;
}
