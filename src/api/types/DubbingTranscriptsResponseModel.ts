import * as core from '../../core';
import {
  DubbingTranscriptsResponseModelTranscriptFormat,
  dubbingTranscriptsResponseModelTranscriptFormat,
} from './DubbingTranscriptsResponseModelTranscriptFormat';
import { DubbingTranscript, dubbingTranscript } from './DubbingTranscript';

export interface DubbingTranscriptsResponseModel {
  transcriptFormat: DubbingTranscriptsResponseModelTranscriptFormat;
  srt?: string;
  webvtt?: string;
  json?: DubbingTranscript;
}
/**
 * zurg schema for the DubbingTranscriptsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingTranscriptsResponseModel: core.serialization.Schema<
  any,
  DubbingTranscriptsResponseModel
> = core.serialization.object({
  transcriptFormat: core.serialization.property(
    'transcript_format',
    core.serialization.lazy(() => dubbingTranscriptsResponseModelTranscriptFormat),
  ),
  srt: core.serialization.string().optional(),
  webvtt: core.serialization.string().optional(),
  json: core.serialization.lazy(() => dubbingTranscript).optional(),
});
export const dubbingTranscriptsResponseModelResponse = dubbingTranscriptsResponseModel;
export const dubbingTranscriptsResponseModelRequest = dubbingTranscriptsResponseModel;
