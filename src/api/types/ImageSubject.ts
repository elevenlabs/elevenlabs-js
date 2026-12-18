import * as core from '../../core';

export interface ImageSubject {
  name: string;
  description: string;
}
/**
 * zurg schema for the ImageSubject model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const imageSubject: core.serialization.Schema<any, ImageSubject> = core.serialization.object(
  {
    name: core.serialization.string(),
    description: core.serialization.string(),
  },
);
export const imageSubjectResponse = imageSubject;
export const imageSubjectRequest = imageSubject;
