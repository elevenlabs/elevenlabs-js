import { describe, it, expect } from '@jest/globals';
import {
  clientSecretResponse,
  clientSecretResponseRequest,
  clientSecretResponseResponse,
} from '../../../../src/api/types/ClientSecretResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ClientSecretResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      value: 'test-value',
      expiresAt: 1,
      session: {
        type: 'realtime',
        model: 'eleven_realtime_v1_mini',
        instructions: 'test-value',
        outputModalities: ['test-value'],
        audio: {},
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            parameters: { key: {} },
            responseTimeoutSecs: 1,
            type: 'function',
          },
        ],
        toolChoice: 'test-value',
        temperature: 1,
        maxResponseOutputTokens: 1,
        maxDurationSeconds: 60,
        tracing: 'auto',
      },
    } as never;
    const wire = clientSecretResponseRequest.jsonOrThrow(value);
    const roundTripped = clientSecretResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit session', () => {
    const value = { value: 'test-value', expiresAt: 1 } as never;
    const wire = clientSecretResponseRequest.jsonOrThrow(value);
    const roundTripped = clientSecretResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string value', () => {
    const value = {
      value: 42,
      expiresAt: 1,
      session: {
        type: 'realtime',
        model: 'eleven_realtime_v1_mini',
        instructions: 'test-value',
        outputModalities: ['test-value'],
        audio: {},
        tools: [
          {
            name: 'test-value',
            description: 'test-value',
            parameters: { key: {} },
            responseTimeoutSecs: 1,
            type: 'function',
          },
        ],
        toolChoice: 'test-value',
        temperature: 1,
        maxResponseOutputTokens: 1,
        maxDurationSeconds: 60,
        tracing: 'auto',
      },
    } as unknown;
    expect(() => clientSecretResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
