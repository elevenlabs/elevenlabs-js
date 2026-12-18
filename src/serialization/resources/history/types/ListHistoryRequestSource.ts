import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { listHistoryRequestSource } from '../../../../api/resources/history/types/ListHistoryRequestSource';

export const ListHistoryRequestSource: core.serialization.Schema<
  ListHistoryRequestSource.Raw,
  ElevenLabs.history.ListHistoryRequestSource
> = listHistoryRequestSource;

export declare namespace ListHistoryRequestSource {
  export type Raw = 'TTS' | 'STS' | 'Flows';
}
