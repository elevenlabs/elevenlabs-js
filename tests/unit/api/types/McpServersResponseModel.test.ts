import { describe, it, expect } from '@jest/globals';
import {
  mcpServersResponseModel,
  mcpServersResponseModelRequest,
  mcpServersResponseModelResponse,
} from '../../../../src/api/types/McpServersResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServersResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      mcpServers: [
        {
          id: 'test-value',
          config: {
            url: 'test-value',
            name: 'test-value',
            description: 'test-value',
            forcePreToolSpeech: true,
            disableInterruptions: true,
            responseTimeoutSecs: 5,
            disableCompression: true,
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          dependentAgents: [
            {
              referencedResourceIds: ['test-value'],
              id: 'test-value',
              name: 'test-value',
              createdAtUnixSecs: 1,
              accessLevel: 'admin',
              type: 'available',
            },
          ],
          metadata: { createdAt: 1, ownerUserId: 'test-value' },
        },
      ],
    } as never;
    const wire = mcpServersResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServersResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
