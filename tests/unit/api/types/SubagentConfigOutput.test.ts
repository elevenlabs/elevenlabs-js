import { describe, it, expect } from '@jest/globals';
import {
  subagentConfigOutput,
  subagentConfigOutputRequest,
  subagentConfigOutputResponse,
} from '../../../../src/api/types/SubagentConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubagentConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      agents: [
        {
          executionMode: 'immediate',
          timeoutSecs: 10,
          agentId: 'test-value',
          branchId: 'test-value',
          description: 'test-value',
          parameters: {
            description: 'test-value',
            dynamicVariable: 'test-value',
            constantValue: { key: {} },
            isOmitted: true,
            required: ['test-value'],
          },
        },
      ],
      selfSubagent: { executionMode: 'immediate', timeoutSecs: 10, description: 'test-value' },
      preToolSpeech: 'force',
    } as never;
    const wire = subagentConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agents', () => {
    const value = {
      selfSubagent: { executionMode: 'immediate', timeoutSecs: 10, description: 'test-value' },
      preToolSpeech: 'force',
    } as never;
    const wire = subagentConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selfSubagent', () => {
    const value = {
      agents: [
        {
          executionMode: 'immediate',
          timeoutSecs: 10,
          agentId: 'test-value',
          branchId: 'test-value',
          description: 'test-value',
          parameters: {
            description: 'test-value',
            dynamicVariable: 'test-value',
            constantValue: { key: {} },
            isOmitted: true,
            required: ['test-value'],
          },
        },
      ],
      preToolSpeech: 'force',
    } as never;
    const wire = subagentConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      agents: [
        {
          executionMode: 'immediate',
          timeoutSecs: 10,
          agentId: 'test-value',
          branchId: 'test-value',
          description: 'test-value',
          parameters: {
            description: 'test-value',
            dynamicVariable: 'test-value',
            constantValue: { key: {} },
            isOmitted: true,
            required: ['test-value'],
          },
        },
      ],
      selfSubagent: { executionMode: 'immediate', timeoutSecs: 10, description: 'test-value' },
    } as never;
    const wire = subagentConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = subagentConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
