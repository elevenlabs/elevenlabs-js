import { describe, it, expect, jest, afterEach } from '@jest/globals';
const originalFetch = global.fetch;
const vi = {
  fn: jest.fn as (...args: any[]) => any,
  stubGlobal: (_key: string, value: any) => {
    (global as any).fetch = value;
  },
  unstubAllGlobals: () => {
    global.fetch = originalFetch;
  },
};
import { TeamClient } from '../../../../../../../../../../src/api/resources/reception/resources/workspaces/resources/team/client/Client';
import type { BaseClientOptions } from '../../../../../../../../../../src/http/types';
import { UnprocessableEntityError } from '../../../../../../../../../../src/api/errors/UnprocessableEntityError';

const baseUrl = 'https://wire-test.example.com';

describe('TeamClient (wire)', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('get sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            members: [
              {
                user_id: 'test-value',
                email: 'test-value',
                first_name: 'test-value',
                is_owner: true,
                is_admin: true,
                picture_url: 'test-value',
                is_suspended: true,
              },
            ],
            invites: [
              {
                email: 'test-value',
                seat_type: 'workspace_admin',
                inviting_user_email: 'test-value',
                created_at_unix: 1,
              },
            ],
            max_team_members: 1,
            seats_used: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);
    const result = await service.get('test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('GET');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    });
  });

  it('get decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);

    await expect(service.get('test-value')).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.get('test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('invite sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            members: [
              {
                user_id: 'test-value',
                email: 'test-value',
                first_name: 'test-value',
                is_owner: true,
                is_admin: true,
                picture_url: 'test-value',
                is_suspended: true,
              },
            ],
            invites: [
              {
                email: 'test-value',
                seat_type: 'workspace_admin',
                inviting_user_email: 'test-value',
                created_at_unix: 1,
              },
            ],
            max_team_members: 1,
            seats_used: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);
    const result = await service.invite('test-value', {
      email: 'test-value',
      role: 'workspace_admin',
    });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({
      email: 'test-value',
      role: 'workspace_admin',
    });
    expect(result).toEqual({
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    });
  });

  it('invite decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.invite('test-value', { email: 'test-value', role: 'workspace_admin' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(
      service.invite('test-value', { email: 'test-value', role: 'workspace_admin' }),
    ).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });

  it('resendInvite sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            members: [
              {
                user_id: 'test-value',
                email: 'test-value',
                first_name: 'test-value',
                is_owner: true,
                is_admin: true,
                picture_url: 'test-value',
                is_suspended: true,
              },
            ],
            invites: [
              {
                email: 'test-value',
                seat_type: 'workspace_admin',
                inviting_user_email: 'test-value',
                created_at_unix: 1,
              },
            ],
            max_team_members: 1,
            seats_used: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);
    const result = await service.resendInvite('test-value', { email: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ email: 'test-value' });
    expect(result).toEqual({
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    });
  });

  it('resendInvite decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.resendInvite('test-value', { email: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.resendInvite('test-value', { email: 'test-value' })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });

  it('revokeInvite sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            members: [
              {
                user_id: 'test-value',
                email: 'test-value',
                first_name: 'test-value',
                is_owner: true,
                is_admin: true,
                picture_url: 'test-value',
                is_suspended: true,
              },
            ],
            invites: [
              {
                email: 'test-value',
                seat_type: 'workspace_admin',
                inviting_user_email: 'test-value',
                created_at_unix: 1,
              },
            ],
            max_team_members: 1,
            seats_used: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);
    const result = await service.revokeInvite('test-value', { email: 'test-value' });

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('POST');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(JSON.parse(init.body as string)).toEqual({ email: 'test-value' });
    expect(result).toEqual({
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    });
  });

  it('revokeInvite decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);

    await expect(
      service.revokeInvite('test-value', { email: 'test-value' }),
    ).rejects.toBeInstanceOf(UnprocessableEntityError);
    await expect(service.revokeInvite('test-value', { email: 'test-value' })).rejects.toMatchObject(
      { body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] } },
    );
  });

  it('removeMember sends the real wire request and decodes the response', async () => {
    const capturedRequests: { url: string; init: RequestInit }[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        capturedRequests.push({ url, init });
        return new Response(
          JSON.stringify({
            members: [
              {
                user_id: 'test-value',
                email: 'test-value',
                first_name: 'test-value',
                is_owner: true,
                is_admin: true,
                picture_url: 'test-value',
                is_suspended: true,
              },
            ],
            invites: [
              {
                email: 'test-value',
                seat_type: 'workspace_admin',
                inviting_user_email: 'test-value',
                created_at_unix: 1,
              },
            ],
            max_team_members: 1,
            seats_used: 1,
          }),
          {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          },
        );
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);
    const result = await service.removeMember('test-value', 'test-value');

    expect(capturedRequests).toHaveLength(1);
    const { url, init } = capturedRequests[0];
    const parsedUrl = new URL(url);

    expect(init.method).toBe('DELETE');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(parsedUrl.pathname).toContain('test-value');
    expect(result).toEqual({
      members: [
        {
          userId: 'test-value',
          email: 'test-value',
          firstName: 'test-value',
          isOwner: true,
          isAdmin: true,
          pictureUrl: 'test-value',
          isSuspended: true,
        },
      ],
      invites: [
        {
          email: 'test-value',
          seatType: 'workspace_admin',
          invitingUserEmail: 'test-value',
          createdAtUnix: 1,
        },
      ],
      maxTeamMembers: 1,
      seatsUsed: 1,
    });
  });

  it('removeMember decodes a 422 response as UnprocessableEntityError', async () => {
    const errorWireBody = {
      detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }],
    };
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        return new Response(JSON.stringify(errorWireBody), {
          status: 422,
          headers: { 'Content-Type': 'application/json' },
        });
      }),
    );

    const service = new TeamClient({ baseUrl } as BaseClientOptions);

    await expect(service.removeMember('test-value', 'test-value')).rejects.toBeInstanceOf(
      UnprocessableEntityError,
    );
    await expect(service.removeMember('test-value', 'test-value')).rejects.toMatchObject({
      body: { detail: [{ loc: ['test-value'], msg: 'test-value', type: 'test-value' }] },
    });
  });
});
