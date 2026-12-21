import { describe, it, expect } from '@jest/globals';
import {
  toolRequestModel,
  toolRequestModelRequest,
  toolRequestModelResponse,
} from '../../../../src/api/types/ToolRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    const wire = toolRequestModelRequest.jsonOrThrow(value);
    const roundTripped = toolRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseMocks', () => {
    const value = {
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
    } as never;
    const wire = toolRequestModelRequest.jsonOrThrow(value);
    const roundTripped = toolRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
