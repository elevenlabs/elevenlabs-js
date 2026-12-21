import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  addVoiceRequestLabelsRequest,
  addVoiceRequestLabelsResponse,
} from '../../../../../../api/resources/voices/resources/ivc/types/AddVoiceRequestLabels';

export const AddVoiceRequestLabels: core.serialization.Schema<
  AddVoiceRequestLabels.Raw,
  ElevenLabs.voices.ivc.AddVoiceRequestLabels
> = addVoiceRequestLabelsResponse;

export declare namespace AddVoiceRequestLabels {
  export type Raw = Record<string, string> | string;
}
