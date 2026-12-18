import * as core from '../../core';

export interface Contributor {
  name: string;
  role: string;
  bio?: string;
  profileId?: string;
}
/**
 * zurg schema for the Contributor model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const contributor: core.serialization.Schema<any, Contributor> = core.serialization.object({
  name: core.serialization.string(),
  role: core.serialization.string(),
  bio: core.serialization.string().optional(),
  profileId: core.serialization.property('profile_id', core.serialization.string().optional()),
});
export const contributorResponse = contributor;
export const contributorRequest = contributor;
