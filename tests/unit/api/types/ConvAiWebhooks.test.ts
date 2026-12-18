import { describe, it, expect } from '@jest/globals';
import {
  convAiWebhooks,
  convAiWebhooksRequest,
  convAiWebhooksResponse,
} from '../../../../src/api/types/ConvAiWebhooks';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConvAiWebhooks', () => {
  it('round-trips fully populated', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit postCallWebhookId', () => {
    const value = {
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit events', () => {
    const value = {
      postCallWebhookId: 'test-value',
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcriptFormat', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeEnvelope', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit excludeTranscript', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      litePayload: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit litePayload', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      audioAsUrl: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit audioAsUrl', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      sendAudio: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sendAudio', () => {
    const value = {
      postCallWebhookId: 'test-value',
      events: ['transcript'],
      transcriptFormat: 'json',
      includeEnvelope: true,
      excludeTranscript: true,
      litePayload: true,
      audioAsUrl: true,
    } as never;
    const wire = convAiWebhooksRequest.jsonOrThrow(value);
    const roundTripped = convAiWebhooksResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
