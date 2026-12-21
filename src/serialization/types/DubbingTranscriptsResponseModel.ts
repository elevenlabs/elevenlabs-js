import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriptsResponseModelRequest,
  dubbingTranscriptsResponseModelResponse,
} from '../../api/types/DubbingTranscriptsResponseModel';
import type { DubbingTranscript } from './DubbingTranscript';
import type { DubbingTranscriptsResponseModelTranscriptFormat } from './DubbingTranscriptsResponseModelTranscriptFormat';

export const DubbingTranscriptsResponseModel: core.serialization.Schema<
  DubbingTranscriptsResponseModel.Raw,
  ElevenLabs.DubbingTranscriptsResponseModel
> = dubbingTranscriptsResponseModelResponse;

export declare namespace DubbingTranscriptsResponseModel {
  export interface Raw {
    transcript_format: DubbingTranscriptsResponseModelTranscriptFormat.Raw;
    srt?: string | null;
    webvtt?: string | null;
    json?: DubbingTranscript.Raw | null;
  }
}
