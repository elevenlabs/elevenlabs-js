import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  historyAlignmentResponseModelRequest,
  historyAlignmentResponseModelResponse,
} from '../../api/types/HistoryAlignmentResponseModel';

export const HistoryAlignmentResponseModel: core.serialization.Schema<
  HistoryAlignmentResponseModel.Raw,
  ElevenLabs.HistoryAlignmentResponseModel
> = historyAlignmentResponseModelResponse;

export declare namespace HistoryAlignmentResponseModel {
  export interface Raw {
    characters: string[];
    character_start_times_seconds: number[];
    character_end_times_seconds: number[];
  }
}
