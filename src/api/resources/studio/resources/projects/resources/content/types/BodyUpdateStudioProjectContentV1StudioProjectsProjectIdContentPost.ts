import * as core from '../../../../../../../../core';

export interface BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost {
  /** An optional URL from which we will extract content to initialize the Studio project. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank. */
  fromUrl?: string;
  /** An optional .epub, .pdf, .txt or similar file can be provided. If provided, we will initialize the Studio project with its content. If this is set, 'from_url' and 'from_content' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank. */
  fromDocument?: core.file.Uploadable;
  /** 
    An optional content to initialize the Studio project with. If this is set, 'from_url' and 'from_document' must be null. If neither 'from_url', 'from_document', 'from_content' are provided we will initialize the Studio project as blank.

    Example:
    [{"name": "Chapter A", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "A", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "B", "type": "tts_node"}]}, {"sub_type": "h1", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "C", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "D", "type": "tts_node"}]}]}, {"name": "Chapter B", "blocks": [{"sub_type": "p", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "E", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "F", "type": "tts_node"}]}, {"sub_type": "h2", "nodes": [{"voice_id": "6lCwbsX1yVjD49QmpkT0", "text": "G", "type": "tts_node"}, {"voice_id": "6lCwbsX1yVjD49QmpkT1", "text": "H", "type": "tts_node"}]}]}]
     */
  fromContentJson?: string;
  /** Whether to auto convert the Studio project to audio or not. */
  autoConvert?: boolean;
}
/**
 * zurg schema for the BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost: core.serialization.Schema<
  any,
  BodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost
> = core.serialization.object({
  fromUrl: core.serialization.property('from_url', core.serialization.string().optional()),
  fromDocument: core.serialization.property(
    'from_document',
    (
      core.serialization.unknown() as unknown as core.serialization.Schema<
        core.file.Uploadable,
        core.file.Uploadable
      >
    ).optional(),
  ),
  fromContentJson: core.serialization.property(
    'from_content_json',
    core.serialization.string().optional(),
  ),
  autoConvert: core.serialization.property('auto_convert', core.serialization.boolean().optional()),
});
export const bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostResponse =
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost;
export const bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPostRequest =
  bodyUpdateStudioProjectContentV1StudioProjectsProjectIdContentPost;
