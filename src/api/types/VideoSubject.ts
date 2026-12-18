import * as core from '../../core';

export interface VideoSubject {
  name: string;
  description: string;
}
/**
 * zurg schema for the VideoSubject model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoSubject: core.serialization.Schema<any, VideoSubject> = core.serialization.object(
  {
    name: core.serialization.string(),
    description: core.serialization.string(),
  },
);
export const videoSubjectResponse = videoSubject;
export const videoSubjectRequest = videoSubject;
