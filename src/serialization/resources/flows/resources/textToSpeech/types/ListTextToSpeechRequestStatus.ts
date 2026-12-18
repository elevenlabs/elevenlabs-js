import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listTextToSpeechRequestStatus } from '../../../../../../api/resources/flows/resources/textToSpeech/types/ListTextToSpeechRequestStatus';

export const ListTextToSpeechRequestStatus: core.serialization.Schema<
  ListTextToSpeechRequestStatus.Raw,
  ElevenLabs.flows.textToSpeech.ListTextToSpeechRequestStatus
> = listTextToSpeechRequestStatus;

export declare namespace ListTextToSpeechRequestStatus {
  export type Raw = 'pending' | 'generating' | 'completed' | 'failed';
}
