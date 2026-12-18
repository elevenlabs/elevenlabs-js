import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { renderRequest, renderResponse } from '../../api/types/Render';
import type { DubbingMediaReference } from './DubbingMediaReference';
import type { RenderStatus } from './RenderStatus';
import type { RenderType } from './RenderType';

export const Render: core.serialization.Schema<Render.Raw, ElevenLabs.Render> = renderResponse;

export declare namespace Render {
  export interface Raw {
    id: string;
    version: number;
    language: string | null;
    type: RenderType.Raw | null;
    media_ref: DubbingMediaReference.Raw | null;
    status: RenderStatus.Raw;
  }
}
