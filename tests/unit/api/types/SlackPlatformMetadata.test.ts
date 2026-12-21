import { describe, it, expect } from '@jest/globals';
import {
  slackPlatformMetadata,
  slackPlatformMetadataRequest,
  slackPlatformMetadataResponse,
} from '../../../../src/api/types/SlackPlatformMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SlackPlatformMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      channelId: 'test-value',
      threadTs: 'test-value',
      slackUserId: 'test-value',
      teamId: 'test-value',
      triggerMessageTs: 'test-value',
      channelType: 'test-value',
    } as never;
    const wire = slackPlatformMetadataRequest.jsonOrThrow(value);
    const roundTripped = slackPlatformMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string channelId', () => {
    const value = {
      channelId: 42,
      threadTs: 'test-value',
      slackUserId: 'test-value',
      teamId: 'test-value',
      triggerMessageTs: 'test-value',
      channelType: 'test-value',
    } as unknown;
    expect(() => slackPlatformMetadataRequest.jsonOrThrow(value)).toThrow();
  });
});
