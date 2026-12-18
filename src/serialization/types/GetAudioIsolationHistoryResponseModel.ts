import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getAudioIsolationHistoryResponseModelRequest,
  getAudioIsolationHistoryResponseModelResponse,
} from '../../api/types/GetAudioIsolationHistoryResponseModel';
import type { AudioIsolationHistoryItemResponseModel } from './AudioIsolationHistoryItemResponseModel';

export const GetAudioIsolationHistoryResponseModel: core.serialization.Schema<
  GetAudioIsolationHistoryResponseModel.Raw,
  ElevenLabs.GetAudioIsolationHistoryResponseModel
> = getAudioIsolationHistoryResponseModelResponse;

export declare namespace GetAudioIsolationHistoryResponseModel {
  export interface Raw {
    items: AudioIsolationHistoryItemResponseModel.Raw[];
    has_more: boolean;
  }
}
