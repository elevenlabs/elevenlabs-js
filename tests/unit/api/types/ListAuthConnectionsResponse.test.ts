import { describe, it, expect } from '@jest/globals';
import {
  listAuthConnectionsResponse,
  listAuthConnectionsResponseRequest,
  listAuthConnectionsResponseResponse,
} from '../../../../src/api/types/ListAuthConnectionsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListAuthConnectionsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      authConnections: [
        {
          name: 'test-value',
          provider: 'test-value',
          clientId: 'test-value',
          tokenUrl: 'test-value',
          scopes: ['test-value'],
          extraParams: { key: 'test-value' },
          basicAuthInHeader: true,
          id: 'test-value',
          statusDetail: 'test-value',
          statusUpdatedAt: 'test-value',
          customHeaders: { key: 'test-value' },
          authType: 'oauth2_client_credentials',
        },
      ],
    } as never;
    const wire = listAuthConnectionsResponseRequest.jsonOrThrow(value);
    const roundTripped = listAuthConnectionsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
