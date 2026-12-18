import { describe, it, expect } from '@jest/globals';
import {
  createClientSecretRequest,
  createClientSecretRequestRequest,
  createClientSecretRequestResponse,
} from '../../../../src/api/types/CreateClientSecretRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateClientSecretRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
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
        turnDetection: {
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        tracing: 'auto',
        include: ['test-value'],
        parallelToolCalls: true,
        reasoning: { key: {} },
        truncation: 'test-value',
        prompt: { key: {} },
      },
      expiresAfter: { anchor: 'created_at', seconds: 1 },
    } as never;
    const wire = createClientSecretRequestRequest.jsonOrThrow(value);
    const roundTripped = createClientSecretRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit session', () => {
    const value = { expiresAfter: { anchor: 'created_at', seconds: 1 } } as never;
    const wire = createClientSecretRequestRequest.jsonOrThrow(value);
    const roundTripped = createClientSecretRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expiresAfter', () => {
    const value = {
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
        turnDetection: {
          createResponse: true,
          interruptResponse: true,
          threshold: 1,
          prefixPaddingMs: 1,
          silenceDurationMs: 1,
          turnTimeout: 1,
        },
        tracing: 'auto',
        include: ['test-value'],
        parallelToolCalls: true,
        reasoning: { key: {} },
        truncation: 'test-value',
        prompt: { key: {} },
      },
    } as never;
    const wire = createClientSecretRequestRequest.jsonOrThrow(value);
    const roundTripped = createClientSecretRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
