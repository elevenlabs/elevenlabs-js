import { ElevenLabsClient } from "../../../../src";

type Json = Record<string, any>;

export interface Call {
    method: string;
    path: string;
    query: Record<string, string>;
    body?: Json;
}

/** An in-memory stand-in for the agents and tools endpoints `push` and `pull` use. */
export class FakeServer {
    readonly tools = new Map<string, Json>();
    readonly agents = new Map<string, Json>();
    /** Branch configs by `agentId/branchId`. Only the main branch counts for `used_by_agent_id`, as in the API. */
    readonly branches = new Map<string, Json>();
    /**
     * Procedures by `agentId/branchId`, then by id. `published` is what the last agent update published; `draft`
     * holds unpublished changes; `removed` is a staged removal.
     */
    readonly procedures = new Map<string, Map<string, Json>>();
    /** Makes the next agent update fail procedure validation with these errors, by procedure id. */
    procedureErrors: Json | undefined;
    readonly calls: Call[] = [];
    /** Fails every request whose `METHOD path` matches. */
    failOn: RegExp | undefined;
    /** How many requests matching `failOn` succeed before they start failing. */
    failAfter = 0;
    private _next = 1;

    addTool(id: string, config: Json, usedBy: string[] = []): void {
        this.tools.set(id, { config, usedBy });
    }

    addAgent(id: string, config: Json): void {
        this.agents.set(id, config);
    }

    /** A published procedure on a branch (the main one by default). `draft` adds unpublished changes on top. */
    addProcedure(
        agentId: string,
        id: string,
        published: Json,
        options: { branchId?: string; draft?: Json } = {},
    ): void {
        const { folder_parent_id, ...fields } = published;
        this._procedures(agentId, options.branchId ?? MAIN_BRANCH).set(id, {
            published: { trigger: "", content: "", visibility: null, ...fields },
            draft: options.draft === undefined ? undefined : { ...fields, ...options.draft },
            folder_parent_id: folder_parent_id ?? null,
        });
    }

    /** What a branch's procedures look like to a conversation: the published ones, by name. */
    published(agentId: string, branchId: string = MAIN_BRANCH): Record<string, Json> {
        return Object.fromEntries(
            [...this._procedures(agentId, branchId).values()]
                .filter((p) => p.published !== undefined)
                .map((p) => [p.published.name, p.published]),
        );
    }

    private _procedures(agentId: string, branchId: string): Map<string, Json> {
        const key = `${agentId}/${branchId}`;
        if (!this.procedures.has(key)) {
            this.procedures.set(key, new Map());
        }
        return this.procedures.get(key) as Map<string, Json>;
    }

    /** An agent update publishes every draft on the branch and applies staged removals. */
    private _publish(agentId: string, branchId: string): void {
        const procedures = this._procedures(agentId, branchId);
        for (const [id, p] of procedures) {
            if (p.removed) {
                procedures.delete(id);
            } else if (p.draft !== undefined) {
                p.published = p.draft;
                p.draft = undefined;
                p.version = `prcver_${this._next++}`;
            }
        }
    }

    private _procedureRequest(method: string, parts: string[], body: Json | undefined): Response {
        const [agentId, , branchId, , procedureId, sub] = parts; // <agent>/branches/<branch>/procedures/<id>/<sub>
        const procedures = this._procedures(agentId, branchId);
        const current = (p: Json): Json => p.draft ?? p.published;
        if (procedureId === undefined) {
            if (method === "POST") {
                const id = `agtprc_new_${this._next++}`;
                procedures.set(id, {
                    draft: {
                        name: body?.name ?? "",
                        type: body?.type ?? "free_form",
                        trigger: "",
                        content: "",
                        visibility: null,
                    },
                    folder_parent_id: body?.folder_parent_id ?? null,
                });
                return json({ procedure_id: id });
            }
            return json({
                procedures: [...procedures]
                    .filter(([, p]) => !p.removed)
                    .map(([id, p]) => ({
                        procedure_id: id,
                        // As in the API: null while there is a draft, published or not.
                        version_id: p.draft !== undefined ? null : (p.version ?? "prcver_0"),
                        name: current(p).name,
                        type: current(p).type,
                        trigger: current(p).trigger,
                        visibility: current(p).visibility ?? null,
                        has_draft: p.draft !== undefined,
                        referenced_tool_ids: referenced(current(p).content, "tool"),
                        referenced_procedure_ids: referenced(current(p).content, "procedure"),
                        folder_parent_id: p.folder_parent_id,
                    })),
            });
        }
        const p = procedures.get(procedureId);
        if (p === undefined || p.removed) {
            return json({ detail: "not found" }, 404);
        }
        const response = (fields: Json): Json => ({
            procedure_id: procedureId,
            guardrails: [],
            folder_parent_id: p.folder_parent_id,
            ...fields,
        });
        if (sub === "draft") {
            if (method === "PATCH") {
                p.draft = { ...current(p), ...body };
            }
            return json(response(current(p)));
        }
        if (sub === "visibility") {
            p.draft = { ...current(p), visibility: body?.visibility ?? null };
            return json(response(p.draft));
        }
        if (method === "DELETE") {
            const referrer = [...procedures].find(
                ([id, other]) =>
                    id !== procedureId &&
                    !other.removed &&
                    (other.folder_parent_id === procedureId || String(current(other).content).includes(procedureId)),
            );
            if (referrer !== undefined) {
                return json({ detail: { status: "procedure_referenced", message: `used by ${referrer[0]}` } }, 400);
            }
            p.removed = true;
            return json({});
        }
        return p.published === undefined
            ? json({ detail: "not found" }, 404)
            : json(response({ ...p.published, version_id: p.version ?? "prcver_0" }));
    }

    client(): ElevenLabsClient {
        return new ElevenLabsClient({ apiKey: "test", baseUrl: "https://api.test", fetch: this._fetch as never });
    }

    /** The calls that change something, as `METHOD path`. */
    writes(): string[] {
        return this.calls.filter((c) => c.method !== "GET").map((c) => `${c.method} ${c.path}`);
    }

    private _fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
        const url = new URL(typeof input === "string" ? input : input instanceof URL ? input.href : input.url);
        const method = init?.method ?? "GET";
        const body = typeof init?.body === "string" ? JSON.parse(init.body) : undefined;
        this.calls.push({ method, path: url.pathname, query: Object.fromEntries(url.searchParams), body });
        if (this.failOn?.test(`${method} ${url.pathname}`) && this.failAfter-- <= 0) {
            return json({ detail: "boom" }, 500);
        }
        const [, , , kind, id] = url.pathname.split("/"); // /v1/convai/<kind>/<id>
        if (kind === "tools") {
            if (method === "GET" && id === undefined) {
                const agentId = url.searchParams.get("used_by_agent_id");
                const tools = [...this.tools].filter(([, t]) => agentId === null || t.usedBy.includes(agentId));
                return json({ tools: tools.map(([toolId, t]) => toolResponse(toolId, t.config)), has_more: false });
            }
            if (method === "POST") {
                const toolId = `tool_new_${this._next++}`;
                this.tools.set(toolId, { config: body.tool_config, usedBy: [] });
                return json(toolResponse(toolId, body.tool_config));
            }
            const tool = this.tools.get(id);
            if (tool === undefined) {
                return json({ detail: "not found" }, 404);
            }
            if (method === "PATCH") {
                tool.config = body.tool_config;
            }
            return json(toolResponse(id, tool.config));
        }
        if (kind === "agents" && url.pathname.split("/")[5] === "branches") {
            return this._procedureRequest(method, url.pathname.split("/").slice(4), body);
        }
        if (kind === "agents") {
            if (method === "PATCH" && this.procedureErrors !== undefined) {
                const errors = this.procedureErrors;
                this.procedureErrors = undefined;
                return json(
                    {
                        detail: {
                            status: "procedure_validation_failed",
                            message: "Structured procedures failed validation.",
                            data: { errors },
                        },
                    },
                    400,
                );
            }
            if (method === "PATCH") {
                this._publish(id, url.searchParams.get("branch_id") ?? MAIN_BRANCH);
            }
            if (method === "POST" && id === "create") {
                const agentId = `agent_new_${this._next++}`;
                this._storeAgent(agentId, body);
                return json({ agent_id: agentId });
            }
            const branchId = url.searchParams.get("branch_id");
            if (branchId !== null) {
                const key = `${id}/${branchId}`;
                if (method === "PATCH") {
                    this.branches.set(key, { ...this.branches.get(key), ...body });
                }
                const branch = this.branches.get(key);
                return branch === undefined ? json({ detail: "not found" }, 404) : json(agentResponse(id, branch));
            }
            if (method === "PATCH") {
                this._storeAgent(id, { ...this.agents.get(id), ...body });
                return json(agentResponse(id, this.agents.get(id) as Json));
            }
            const agent = this.agents.get(id);
            return agent === undefined ? json({ detail: "not found" }, 404) : json(agentResponse(id, agent));
        }
        throw new Error(`unexpected request ${method} ${url.pathname}`);
    };

    private _storeAgent(agentId: string, config: Json): void {
        this.agents.set(agentId, config);
        const ids = [
            ...(config.conversation_config?.agent?.prompt?.tool_ids ?? []),
            ...Object.values(config.workflow?.nodes ?? {}).flatMap((n: any) => [
                ...(n.tools ?? []).map((t: Json) => t.tool_id),
                ...(n.additional_tool_ids ?? []),
            ]),
        ];
        for (const [toolId, tool] of this.tools) {
            tool.usedBy = tool.usedBy.filter((a: string) => a !== agentId);
            if (ids.includes(toolId)) {
                tool.usedBy.push(agentId);
            }
        }
    }
}

export const MAIN_BRANCH = "agtbrch_main";

/** The tool or procedure ids a procedure's content uses, in steps or inline. */
function referenced(content: unknown, kind: "tool" | "procedure"): string[] {
    const pattern = new RegExp(`(?:"${kind}_id":\\s*"|\\[${kind} id=")([^"]+)"`, "g");
    return [...new Set([...String(content).matchAll(pattern)].map((m) => m[1]))];
}

function toolResponse(id: string, config: Json): Json {
    return {
        id,
        tool_config: config,
        access_info: { is_creator: true, creator_name: "a", creator_email: "a@example.com", role: "admin" },
        usage_stats: { avg_latency_secs: 0.1 },
    };
}

/** The defaults the API fills into a stored workflow, which the response model requires. */
function withServerDefaults(workflow: Json | undefined): Json | undefined {
    if (workflow === undefined) {
        return undefined;
    }
    const nodes = Object.fromEntries(
        Object.entries(workflow.nodes ?? {}).map(([id, node]: [string, any]) => [
            id,
            node.type === "override_agent"
                ? {
                      conversation_config: {},
                      additional_knowledge_base: [],
                      additional_tool_ids: [],
                      entry_behavior: "generate_immediately",
                      allow_interruptions_on_entry: true,
                      ...node,
                  }
                : node,
        ]),
    );
    const edges = Object.fromEntries(
        Object.entries(workflow.edges ?? {}).map(([id, edge]: [string, any]) => [id, { reroutes: [], ...edge }]),
    );
    return { prevent_subagent_loops: false, ...workflow, nodes, edges };
}

function agentResponse(id: string, config: Json): Json {
    return {
        agent_id: id,
        metadata: { created_at_unix_secs: 1, updated_at_unix_secs: 1 },
        created_at_unix_secs: 1,
        updated_at_unix_secs: 1,
        version_id: "ver_1",
        main_branch_id: MAIN_BRANCH,
        ...config,
        ...(config.workflow !== undefined && { workflow: withServerDefaults(config.workflow) }),
    };
}

function json(body: unknown, status = 200): Response {
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}
