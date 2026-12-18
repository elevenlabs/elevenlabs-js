import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { getTranscriptsRequestFormatType } from '../../../../../../api/resources/dubbing/resources/transcripts/types/GetTranscriptsRequestFormatType';

export const GetTranscriptsRequestFormatType: core.serialization.Schema<
  GetTranscriptsRequestFormatType.Raw,
  ElevenLabs.dubbing.transcripts.GetTranscriptsRequestFormatType
> = getTranscriptsRequestFormatType;

export declare namespace GetTranscriptsRequestFormatType {
  export type Raw = 'srt' | 'webvtt' | 'json';
}
