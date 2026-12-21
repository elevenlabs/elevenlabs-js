import { describe, it, expect } from '@jest/globals';
import {
  workspaceAuditLogEntryResponse,
  workspaceAuditLogEntryResponseRequest,
  workspaceAuditLogEntryResponseResponse,
} from '../../../../src/api/types/WorkspaceAuditLogEntryResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceAuditLogEntryResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = {
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit time', () => {
    const value = {
      metadata: { key: {} },
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit categoryName', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit categoryUid', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit className', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit classUid', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit severityId', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit device', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit httpRequest', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit unmapped', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeDt', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit typeUid', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeName: 'test-value',
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit typeName', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 'test-value',
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
    } as never;
    const wire = workspaceAuditLogEntryResponseRequest.jsonOrThrow(value);
    const roundTripped = workspaceAuditLogEntryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string activityName', () => {
    const value = {
      metadata: { key: {} },
      time: 1,
      activityId: 0,
      activityName: 42,
      categoryName: 'test-value',
      categoryUid: 1,
      className: 'test-value',
      classUid: 1,
      severityId: 0,
      statusId: 0,
      actor: {
        user: {
          name: 'test-value',
          uid: 'test-value',
          type: 'test-value',
          emailAddr: 'test-value',
          fullName: 'test-value',
          domain: 'test-value',
        },
        appName: 'test-value',
        appUid: 'test-value',
        session: { key: {} },
      },
      device: { ip: 'test-value', hostname: 'test-value', typeId: 1 },
      httpRequest: {
        httpMethod: 'test-value',
        url: {
          urlString: 'test-value',
          scheme: 'test-value',
          hostname: 'test-value',
          port: 1,
          path: 'test-value',
          queryString: 'test-value',
        },
        userAgent: 'test-value',
        xForwardedFor: ['test-value'],
      },
      message: 'test-value',
      unmapped: { key: {} },
      id: 'test-value',
      timeDt: 'test-value',
      typeUid: 1,
      typeName: 'test-value',
    } as unknown;
    expect(() => workspaceAuditLogEntryResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
