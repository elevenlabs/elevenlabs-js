import type * as ElevenLabs from "../../../api/index";
import type { ProceduresClient } from "../../../api/resources/conversationalAi/resources/agents/resources/procedures/client/Client";
import type { BaseClientOptions, BaseRequestOptions, NormalizedClientOptions } from "../../../BaseClient";
import * as core from "../../../core";
import { mergeHeaders, mergeOnlyDefinedHeaders } from "../../../core/headers";
import * as environments from "../../../environments";
import * as errors from "../../../errors/index";
import * as serializers from "../../../serialization/index";
import { Procedure } from "../procedures/Procedure";
import type { Tool } from "../tools/Tool";
import { sortKeys } from "../workflow/util";
import type { AgentPushResult, ProcedurePushIssue } from "./errors";
import { getPath, isObject, type WireObject } from "./wire";

type Remote = ElevenLabs.ProcedureListItemResponseModel;

/** Where an agent's procedures live, and how to reach them. */
export interface ProcedureScope {
    client: ProceduresClient;
    /** The client's options, for the one call the generated client doesn't have (visibility). */
    options: NormalizedClientOptions<BaseClientOptions>;
    agentId: string;
    branchId: string;
    requestOptions: BaseRequestOptions | undefined;
}

/** What `push` will do with the agent's procedures, decided before it writes anything. */
export interface ProcedurePlan {
    /** The remote procedure each local one is. A local one without an entry is new. */
    matched: Map<Procedure, Remote>;
    /** Remote procedures that aren't in code and stay. */
    kept: Remote[];
    /** Remote procedures that aren't in code and are removed, referrers before what they reference. */
    removed: Remote[];
}

/**
 * Matches the agent's procedures to the ones on the server and checks what the API can't do, so a push that would fail
 * half-way fails before its first write.
 *
 * @throws {Error} naming the procedure and the problem
 */
export function planProcedures(
    procedures: Procedure[],
    remote: Remote[],
    knownId: (procedure: Procedure) => string | undefined,
    prune: boolean,
): ProcedurePlan {
    const matched = new Map<Procedure, Remote>();
    const taken = new Set<Remote>();
    // Recorded ids first, so a name match never takes a procedure another one is recorded as.
    for (const procedure of procedures) {
        const id = knownId(procedure);
        const match = id === undefined ? undefined : remote.find((r) => r.procedureId === id);
        if (match !== undefined) {
            matched.set(procedure, match);
            taken.add(match);
        }
    }
    for (const procedure of procedures) {
        if (matched.has(procedure)) {
            continue;
        }
        const named = remote.filter((r) => r.name === procedure.name && !taken.has(r));
        if (named.length > 1) {
            throw new Error(
                `${named.length} procedures on the agent are named "${procedure.name}". Rename them, or pull the ` +
                    "agent into a project, which matches them by id",
            );
        }
        if (named.length === 1) {
            matched.set(procedure, named[0]);
            taken.add(named[0]);
        }
    }

    for (const [procedure, r] of matched) {
        if (r.type !== undefined && r.type !== procedure._wireType()) {
            throw new Error(
                `Procedure "${procedure.name}" is "${r.type}" on the agent and "${procedure._wireType()}" in code; ` +
                    "a procedure's type can't change",
            );
        }
        const folder =
            procedure._folder !== undefined
                ? (matched.get(procedure._folder)?.procedureId ?? `<new folder "${procedure._folder.name}">`)
                : procedure._folderId;
        if ((r.folderParentId ?? undefined) !== folder) {
            throw new Error(
                `procedure_folder_changed: procedure "${procedure.name}" is in a different folder on the agent ` +
                    `(${r.folderParentId ?? "none"}) than in code (${folder ?? "none"}); the API can't move it`,
            );
        }
    }

    const unmanaged = remote.filter((r) => !taken.has(r));
    const keep = new Set<string>();
    if (prune) {
        // Kept: what a managed procedure still uses by id, and whatever those in turn need.
        const text = procedures.map(rawText).join("\n");
        for (const r of unmanaged) {
            if (text.includes(r.procedureId)) {
                keep.add(r.procedureId);
            }
        }
        for (const r of taken) {
            if (r.folderParentId != null) {
                keep.add(r.folderParentId);
            }
        }
        // A procedure loaded with a folder id that isn't a folder in code still lives in that folder, new or not.
        for (const procedure of procedures) {
            if (procedure._folderId !== undefined) {
                keep.add(procedure._folderId);
            }
        }
        for (let grew = true; grew; ) {
            grew = false;
            for (const r of unmanaged.filter((u) => keep.has(u.procedureId))) {
                for (const id of [...(r.referencedProcedureIds ?? []), r.folderParentId]) {
                    if (id != null && !keep.has(id)) {
                        keep.add(id);
                        grew = true;
                    }
                }
            }
        }
    } else {
        for (const r of unmanaged) {
            keep.add(r.procedureId);
        }
    }
    const kept = unmanaged.filter((r) => keep.has(r.procedureId));
    for (const r of kept) {
        if (r.hasDraft) {
            throw new Error(
                `Procedure "${r.name ?? r.procedureId}" has unpublished changes that this push would publish. ` +
                    "Publish or discard its draft first, or add it to the agent in code",
            );
        }
    }

    // The API refuses to remove a procedure another one references, or a folder that still has members.
    const remaining = unmanaged.filter((r) => !keep.has(r.procedureId));
    const removed: Remote[] = [];
    while (remaining.length > 0) {
        const free = remaining.findIndex(
            (r) =>
                !remaining.some(
                    (other) =>
                        other !== r &&
                        (other.folderParentId === r.procedureId ||
                            (other.referencedProcedureIds ?? []).includes(r.procedureId)),
                ),
        );
        if (free === -1) {
            // Whichever went first, the API would refuse it and leave the push half done.
            const names = remaining.map((r) => `"${r.name ?? r.procedureId}"`).join(", ");
            throw new Error(
                `Procedures ${names} reference each other, so none of them can be removed first. Remove the ` +
                    "references between them, or add them to the agent in code",
            );
        }
        removed.push(...remaining.splice(free, 1));
    }
    return { matched, kept, removed };
}

/**
 * Creates the procedures that aren't on the server yet, folders before their members, so every procedure has an id
 * and references in any direction resolve. Fills `ids` (each procedure's id by name) and `created` as it goes, so
 * the caller still has the ones that were made when a later create fails.
 */
export async function createMissingProcedures(
    scope: ProcedureScope,
    procedures: Procedure[],
    plan: ProcedurePlan,
    result: { procedures: AgentPushResult["procedures"] },
    onStep: (step: string) => void,
    ids: Record<string, string>,
    created: Set<Procedure>,
): Promise<void> {
    for (const procedure of procedures) {
        const remote = plan.matched.get(procedure);
        if (remote !== undefined) {
            ids[procedure.name] = remote.procedureId;
            continue;
        }
        onStep(`Couldn't create procedure "${procedure.name}"`);
        const response = await scope.client.create(
            scope.agentId,
            scope.branchId,
            {
                name: procedure.name,
                type: procedure._wireType() as ElevenLabs.ProcedureType,
                folderParentId: procedure._folder !== undefined ? ids[procedure._folder.name] : procedure._folderId,
            },
            scope.requestOptions,
        );
        ids[procedure.name] = response.procedureId;
        created.add(procedure);
        result.procedures[procedure.name] = { id: response.procedureId, action: "created" };
    }
}

/**
 * Brings each procedure's draft in line with the code, then stages the removals. Nothing here is live until the
 * agent update that follows publishes the drafts.
 */
export async function updateProcedureDrafts(
    scope: ProcedureScope,
    procedures: Procedure[],
    plan: ProcedurePlan,
    created: Set<Procedure>,
    ids: { toolIds: Record<string, string>; procedureIds: Record<string, string> },
    result: { procedures: AgentPushResult["procedures"] },
    onStep: (step: string) => void,
): Promise<void> {
    const { client, agentId, branchId, requestOptions } = scope;
    for (const procedure of procedures) {
        const id = ids.procedureIds[procedure.name];
        const body = procedure.build(ids);
        const visibility = procedure.toJSON(ids).visibility ?? null;
        let current: { name?: unknown; trigger?: unknown; content?: unknown; visibility?: unknown };
        if (created.has(procedure)) {
            current = { name: procedure.name, trigger: "", content: "" };
        } else {
            onStep(`Couldn't read procedure "${procedure.name}" (${id})`);
            // Returns the published version when there is no draft.
            current = (await client.drafts.get(agentId, branchId, id, requestOptions)) as typeof current;
        }
        onStep(`Couldn't update procedure "${procedure.name}" (${id})`);
        let changed = false;
        if (
            current.name !== body.name ||
            (procedure.kind !== "folder" && (current.trigger ?? "") !== (body.trigger ?? "")) ||
            !sameContent(procedure, current.content, body.content)
        ) {
            await client.drafts.update(agentId, branchId, id, body, requestOptions);
            changed = true;
        }
        if (canonical(current.visibility ?? null) !== canonical(visibility)) {
            await patchVisibility(scope, id, visibility);
            changed = true;
        }
        if (!created.has(procedure)) {
            result.procedures[procedure.name] = { id, action: changed ? "updated" : "unchanged" };
        }
    }

    const label = (r: Remote): string =>
        r.name !== undefined && result.procedures[r.name] === undefined ? r.name : r.procedureId;
    for (const r of plan.kept) {
        result.procedures[label(r)] = { id: r.procedureId, action: "unmanaged" };
    }
    for (const r of plan.removed) {
        onStep(`Couldn't remove procedure "${r.name ?? r.procedureId}" (${r.procedureId})`);
        await client.remove(agentId, branchId, r.procedureId, requestOptions);
        result.procedures[label(r)] = { id: r.procedureId, action: "removed" };
    }
}

/**
 * The problems in a failed publish, if the API rejected the procedures: `400` with
 * `detail.status: "procedure_validation_failed"` and `detail.data.errors` keyed by procedure id.
 */
export function procedureValidationIssues(
    err: unknown,
    procedureIds: Record<string, string>,
): ProcedurePushIssue[] | undefined {
    const detail = getPath((err as { body?: unknown } | undefined)?.body, ["detail"]);
    if (!isObject(detail) || detail.status !== "procedure_validation_failed") {
        return undefined;
    }
    const byId = getPath(detail, ["data", "errors"]);
    const names = new Map(Object.entries(procedureIds).map(([name, id]) => [id, name]));
    const issues: ProcedurePushIssue[] = [];
    for (const [id, list] of Object.entries(isObject(byId) ? byId : {})) {
        for (const item of Array.isArray(list) ? list : []) {
            if (isObject(item)) {
                issues.push({
                    procedure: names.get(id) ?? id,
                    path: String(item.path ?? ""),
                    message: String(item.message ?? ""),
                });
            }
        }
    }
    return issues;
}

export type Published = { item: Remote; full?: ElevenLabs.ProcedureAtVersionResponseModel };

/**
 * Reads the published version of each listed procedure, never a draft. One that was never published has none and is
 * left out; the list can't tell, since it shows `version_id: null` for any procedure with a draft. A folder has no
 * content, so one without a draft comes from the list, which then shows what is published.
 */
export async function fetchPublishedProcedures(
    scope: Pick<ProcedureScope, "client" | "agentId" | "branchId" | "requestOptions">,
    listed: Remote[],
): Promise<Published[]> {
    const published: Published[] = [];
    for (const item of listed) {
        if (item.type === "folder" && !item.hasDraft) {
            published.push({ item });
            continue;
        }
        try {
            const full = await scope.client.get(
                scope.agentId,
                scope.branchId,
                item.procedureId,
                {},
                scope.requestOptions,
            );
            published.push({ item, full });
        } catch (err) {
            if ((err as { statusCode?: number }).statusCode !== 404) {
                throw err;
            }
        }
    }
    return published;
}

/**
 * The tools the published procedures use, read from their content. The list's `referencedToolIds` describes the draft
 * when there is one, so it would miss a tool only the published version uses and add one only the draft does.
 */
export function publishedToolIds(published: Published[]): string[] {
    const ids = new Set<string>();
    for (const { item, full } of published) {
        if (full === undefined) {
            continue;
        }
        if ((full.type ?? item.type) === "deterministic") {
            try {
                for (const id of stepToolIds(JSON.parse(full.content))) {
                    ids.add(id);
                }
            } catch {
                // Content that isn't JSON has no steps to read tools from.
            }
        } else {
            for (const match of full.content.matchAll(/\[tool id="([^"]*)"\]/g)) {
                ids.add(match[1]);
            }
        }
    }
    return [...ids];
}

function stepToolIds(value: unknown): string[] {
    if (Array.isArray(value)) {
        return value.flatMap(stepToolIds);
    }
    if (!isObject(value)) {
        return [];
    }
    const own = value.type === "tool_call" && typeof value.tool_id === "string" ? [value.tool_id] : [];
    // An override's constant is the user's data: a tool_call-shaped value in it isn't a step.
    const nested = Object.entries(value).flatMap(([key, item]) => (key === "constant_value" ? [] : stepToolIds(item)));
    return [...own, ...nested];
}

/** Turns fetched procedures into `Procedure` objects, linked to each other and to `toolsById`, with each one's id. */
export function loadProcedures(
    published: Published[],
    toolsById: Map<string, Tool>,
): { procedure: Procedure; id: string }[] {
    const tools = Object.fromEntries(toolsById);
    const loaded = published.map(({ item, full }) => {
        const config: WireObject = {
            name: full?.name ?? item.name ?? "",
            type: full?.type ?? item.type,
            trigger: full?.trigger ?? item.trigger,
        };
        if (full !== undefined) {
            config.content = full.content;
        }
        // The generated types don't list visibility; the parsed responses keep it under its API name.
        // The list shows a draft's visibility when there is one, so it only stands in for a procedure without a draft.
        const visibility = full !== undefined ? full.visibility : item.hasDraft ? undefined : item.visibility;
        if (visibility != null) {
            // The responses are SDK models; a config holds API JSON.
            config.visibility = serializers.ProcedureVisibilityOutput.jsonOrThrow(visibility, {
                unrecognizedObjectKeys: "passthrough",
                allowUnrecognizedUnionMembers: true,
                allowUnrecognizedEnumValues: true,
            });
        }
        if (item.folderParentId != null) {
            config.folder_parent_id = item.folderParentId;
        }
        return { procedure: Procedure.fromJSON(config, { toolsById: tools }), id: item.procedureId };
    });
    const byId = Object.fromEntries(loaded.map(({ procedure, id }) => [id, procedure]));
    for (const { procedure } of loaded) {
        procedure._link(byId);
    }
    return loaded;
}

/** A procedure's text as written, with ids it uses directly left in place. */
function rawText(procedure: Procedure): string {
    const body = procedure.asStructured()?.steps ?? procedure.asFreeForm()?.text ?? "";
    return `${procedure.trigger}\n${typeof body === "string" ? body : JSON.stringify(body)}`;
}

function canonical(value: unknown): string {
    return JSON.stringify(sortKeys(value));
}

/** Structured content is compared as parsed JSON with sorted keys, anything else as text. */
function sameContent(procedure: Procedure, remote: unknown, local: string): boolean {
    if (typeof remote !== "string") {
        return false;
    }
    if (procedure.kind === "structured" && remote.trim() !== "") {
        try {
            return canonical(JSON.parse(remote)) === canonical(JSON.parse(local));
        } catch {
            return remote === local;
        }
    }
    return remote === local;
}

/** `PATCH …/procedures/{id}/visibility`, which the generated client doesn't have yet. */
async function patchVisibility(scope: ProcedureScope, procedureId: string, visibility: unknown): Promise<void> {
    const { options, requestOptions } = scope;
    const encode = core.url.encodePathParam;
    const response = await (options.fetcher ?? core.fetcher)({
        url: core.url.join(
            (await core.Supplier.get(options.baseUrl)) ??
                (await core.Supplier.get(options.environment)) ??
                environments.ElevenLabsEnvironment.Production,
            `v1/convai/agents/${encode(scope.agentId)}/branches/${encode(scope.branchId)}/procedures/${encode(procedureId)}/visibility`,
        ),
        method: "PATCH",
        headers: mergeHeaders(
            options.headers,
            mergeOnlyDefinedHeaders({
                "xi-api-key": requestOptions?.apiKey ?? options.apiKey ?? process.env?.ELEVENLABS_API_KEY,
            }),
            requestOptions?.headers,
        ),
        contentType: "application/json",
        queryString: core.url.queryBuilder().mergeAdditional(requestOptions?.queryParams).build(),
        requestType: "json",
        body: { visibility },
        timeoutMs: (requestOptions?.timeoutInSeconds ?? options.timeoutInSeconds ?? 240) * 1000,
        maxRetries: requestOptions?.maxRetries ?? options.maxRetries,
        abortSignal: requestOptions?.abortSignal,
        fetchFn: options.fetch,
        logging: options.logging,
    });
    if (response.ok) {
        return;
    }
    if (response.error.reason === "status-code") {
        throw new errors.ElevenLabsError({
            statusCode: response.error.statusCode,
            body: response.error.body,
            rawResponse: response.rawResponse,
        });
    }
    throw new errors.ElevenLabsError({
        message: `Couldn't set the procedure's visibility (${response.error.reason})`,
        rawResponse: response.rawResponse,
    });
}
