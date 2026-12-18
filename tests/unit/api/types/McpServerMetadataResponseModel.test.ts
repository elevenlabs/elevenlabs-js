import { describe, it, expect } from '@jest/globals';
import {
  mcpServerMetadataResponseModel,
  mcpServerMetadataResponseModelRequest,
  mcpServerMetadataResponseModelResponse,
} from '../../../../src/api/types/McpServerMetadataResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerMetadataResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { createdAt: 1, ownerUserId: 'test-value' } as never;
    const wire = mcpServerMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ownerUserId', () => {
    const value = { createdAt: 1 } as never;
    const wire = mcpServerMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric createdAt', () => {
    const value = { createdAt: 'not-a-number', ownerUserId: 'test-value' } as unknown;
    expect(() => mcpServerMetadataResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
