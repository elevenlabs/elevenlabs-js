import * as core from '../../core';
import { RenderType, renderType } from './RenderType';
import { DubbingMediaReference, dubbingMediaReference } from './DubbingMediaReference';
import { RenderStatus, renderStatus } from './RenderStatus';

export interface Render {
  id: string;
  version: number;
  language?: string;
  type?: RenderType;
  mediaRef?: DubbingMediaReference;
  status: RenderStatus;
}
/**
 * zurg schema for the Render model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const render: core.serialization.Schema<any, Render> = core.serialization.object({
  id: core.serialization.string(),
  version: core.serialization.number(),
  language: core.serialization.string().optional(),
  type: core.serialization.lazy(() => renderType).optional(),
  mediaRef: core.serialization.property(
    'media_ref',
    core.serialization.lazy(() => dubbingMediaReference).optional(),
  ),
  status: core.serialization.lazy(() => renderStatus),
});
export const renderResponse = render;
export const renderRequest = render;
