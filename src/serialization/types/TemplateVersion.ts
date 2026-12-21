import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateVersionRequest, templateVersionResponse } from '../../api/types/TemplateVersion';
import type { TemplatePort } from './TemplatePort';

export const TemplateVersion: core.serialization.Schema<
  TemplateVersion.Raw,
  ElevenLabs.TemplateVersion
> = templateVersionResponse;

export declare namespace TemplateVersion {
  export interface Raw {
    version_id: string;
    published_at_unix: number;
    is_latest: boolean;
    inputs: TemplatePort.Raw[];
    outputs: TemplatePort.Raw[];
  }
}
