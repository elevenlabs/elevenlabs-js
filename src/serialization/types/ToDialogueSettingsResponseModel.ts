import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  toDialogueSettingsResponseModelRequest,
  toDialogueSettingsResponseModelResponse,
} from '../../api/types/ToDialogueSettingsResponseModel';

export const ToDialogueSettingsResponseModel: core.serialization.Schema<
  ToDialogueSettingsResponseModel.Raw,
  ElevenLabs.ToDialogueSettingsResponseModel
> = toDialogueSettingsResponseModelResponse;

export declare namespace ToDialogueSettingsResponseModel {
  export interface Raw {
    stability?: number | null;
    similarity?: number | null;
    clone_strength?: number | null;
  }
}
