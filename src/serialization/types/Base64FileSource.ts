import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  base64FileSourceRequest,
  base64FileSourceResponse,
} from '../../api/types/Base64FileSource';
import type { Base64FileSourceType } from './Base64FileSourceType';
import type { FileInputMimeType } from './FileInputMimeType';

export const Base64FileSource: core.serialization.Schema<
  Base64FileSource.Raw,
  ElevenLabs.Base64FileSource
> = base64FileSourceResponse as unknown as core.serialization.Schema<
  Base64FileSource.Raw,
  ElevenLabs.Base64FileSource
>;

export declare namespace Base64FileSource {
  export interface Raw {
    type: Base64FileSourceType.Raw;
    filename: string;
    media_type: FileInputMimeType.Raw;
    data: string;
  }
}
