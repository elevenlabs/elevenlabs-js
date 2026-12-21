import * as core from '../../core';
import { ImageReference, imageReference } from './ImageReference';
import { VeoImageReferenceRole, veoImageReferenceRole } from './VeoImageReferenceRole';

/**
 * A reference image guiding a Veo generation, with its role.
 */
export interface VeoImageReference {
  image: ImageReference;
  /** How the model uses the image: `subject` places its subject or scene elements into the video; `style` transfers its visual style. */
  role: VeoImageReferenceRole;
}
/**
 * zurg schema for the VeoImageReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const veoImageReference: core.serialization.Schema<any, VeoImageReference> =
  core.serialization.object({
    image: core.serialization.lazy(() => imageReference),
    role: core.serialization.lazy(() => veoImageReferenceRole),
  });
export const veoImageReferenceResponse = veoImageReference;
export const veoImageReferenceRequest = veoImageReference;
