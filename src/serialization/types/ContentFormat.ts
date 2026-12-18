import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { contentFormat } from '../../api/types/ContentFormat';

export const ContentFormat: core.serialization.Schema<ContentFormat.Raw, ElevenLabs.ContentFormat> =
  contentFormat;

export declare namespace ContentFormat {
  export type Raw = 'html' | 'markdown';
}
