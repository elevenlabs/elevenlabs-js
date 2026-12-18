import * as core from '../../core';
import { ImageSubject, imageSubject } from './ImageSubject';

export interface ImageAnalysisResult {
  title: string;
  description: string;
  contentType?: string;
  moodAndStyle?: string;
  compositionNotes?: string;
  /** Readable text overlaid or shown in the image, if any. */
  visibleText?: string;
  subjects?: ImageSubject[];
}
/**
 * zurg schema for the ImageAnalysisResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const imageAnalysisResult: core.serialization.Schema<any, ImageAnalysisResult> =
  core.serialization.object({
    title: core.serialization.string(),
    description: core.serialization.string(),
    contentType: core.serialization.property(
      'content_type',
      core.serialization.string().optional(),
    ),
    moodAndStyle: core.serialization.property(
      'mood_and_style',
      core.serialization.string().optional(),
    ),
    compositionNotes: core.serialization.property(
      'composition_notes',
      core.serialization.string().optional(),
    ),
    visibleText: core.serialization.property(
      'visible_text',
      core.serialization.string().optional(),
    ),
    subjects: core.serialization.list(core.serialization.lazy(() => imageSubject)).optional(),
  });
export const imageAnalysisResultResponse = imageAnalysisResult;
export const imageAnalysisResultRequest = imageAnalysisResult;
