import { describe, it, expect } from '@jest/globals';
import {
  toolResponseModel,
  toolResponseModelRequest,
  toolResponseModelResponse,
} from '../../../../src/api/types/ToolResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = toolResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseMocks', () => {
    const value = {
      id: 'test-value',
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
    } as never;
    const wire = toolResponseModelRequest.jsonOrThrow(value);
    const roundTripped = toolResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      toolConfig: {
        name: 'test-value',
        description: 'test-value',
        responseTimeoutSecs: 5,
        disableInterruptions: true,
        forcePreToolSpeech: true,
        apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
        followRedirects: true,
        followRedirectsAllowedDomains: ['test-value'],
        type: 'webhook',
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      usageStats: { totalCalls: 1, avgLatencySecs: 1 },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as unknown;
    expect(() => toolResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
