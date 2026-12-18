import * as core from '../../core';

/**
 * Per-agent topic-discovery configuration. Cadence and analysis window are
managed internally; this only exposes the customer-facing on/off toggle.
 */
export type TopicDiscoverySettings = {};
/**
 * zurg schema for the TopicDiscoverySettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const topicDiscoverySettings: core.serialization.Schema<any, TopicDiscoverySettings> =
  core.serialization.object({});
export const topicDiscoverySettingsResponse = topicDiscoverySettings;
export const topicDiscoverySettingsRequest = topicDiscoverySettings;
