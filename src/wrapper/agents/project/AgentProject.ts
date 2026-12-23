import { Agent } from "../agent/Agent";
import type { WireObject } from "../agent/wire";
import { Procedure } from "../procedures/Procedure";
import { Tool } from "../tools/Tool";
import { formatConfig, formatIndex, normalizePath, uniquePath } from "./format";

export const AGENTS_FILE = "agents.json";
export const TOOLS_FILE = "tools.json";
export const AGENT_CONFIGS_DIR = "agent_configs";
export const TOOL_CONFIGS_DIR = "tool_configs";
export const PROCEDURES_FILE = "procedures.json";
export const PROCEDURE_CONFIGS_DIR = "procedure_configs";
/** In a free-form procedure's config, the file that holds its content, next to the config. */
export const CONTENT_FILE_KEY = "content_file";

/** One entry in `agents.json`, as the CLI writes it. */
export interface AgentEntry {
    /** Path to the agent's config file, relative to the project root. */
    config: string;
    id?: string;
    branch_id?: string;
    version_id?: string;
    branches?: Record<string, { config: string; branch_id: string; version_id?: string }>;
}

/** One entry in `tools.json`, as the CLI writes it. */
export interface ToolEntry {
    /** `"webhook"` or `"client"`. */
    type: string;
    /** Path to the tool's config file, relative to the project root. */
    config: string;
    id?: string;
}

/** One entry in `procedures.json`. */
export interface ProcedureEntry {
    /** The `config` path, in `agents.json`, of the agent or the branch the procedure belongs to. */
    agent: string;
    /** `"deterministic"`, `"free_form"` or `"folder"`. */
    type: string;
    /** Path to the procedure's config file, relative to the project root. */
    config: string;
    id?: string;
}

/** Thrown when a project's files can't be read: a missing or malformed file, or a format the SDK can't read yet. */
export class AgentProjectError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "AgentProjectError";
    }
}

interface AgentSlot {
    entry: AgentEntry;
    agent: Agent;
}

interface ToolSlot {
    entry: ToolEntry;
    tool: Tool;
    /** The config as loaded, in API format, sent as-is while the tool is unchanged so unmodeled fields survive. */
    raw?: WireObject;
    /** `tool.toJSON()` as loaded, to tell whether the tool was edited since. */
    baseline?: string;
}

interface ProcedureSlot {
    entry: ProcedureEntry;
    procedure: Procedure;
    /** The file a free-form procedure's content is in, when that is known: it can have another name than the config. */
    content?: string;
}

/**
 * An agents-as-code project in the CLI's layout: `agents.json` and `tools.json` list the agents and tools with their
 * ids, and each one's config sits in `agent_configs/` or `tool_configs/` in API format. `procedures.json` lists each
 * agent's procedures the same way, with their configs in `procedure_configs/`. A project made by
 * `elevenlabs agents init` / `pull` works here, and one written here works with the CLI.
 *
 * Pass it to `agents.push(agent, { project })` and `agents.pull(agentId, { project })`: the project records which
 * agent and tools on the server each definition is, so pushing again updates them instead of making copies.
 *
 * @example
 * const project = await AgentProject.open(".");
 * const agent = project.agent("Support line");
 * agent.update({ prompt: "..." });
 * await client.conversationalAi.agents.push(agent, { project });
 */
export class AgentProject {
    /** The directory the project was opened from, if any. `save()` writes there. */
    readonly dir: string | undefined;
    private readonly _files: Map<string, string>;
    private readonly _agents: AgentSlot[] = [];
    private readonly _tools: ToolSlot[] = [];
    private _procedures: ProcedureSlot[] = [];
    /** Paths written since loading, with their new contents. */
    private readonly _changed = new Map<string, string>();
    /** Paths in use on disk, so new files don't overwrite one the project doesn't list. */
    private readonly _taken: Set<string>;

    /** @internal */
    constructor(files: Record<string, string>, dir?: string, taken: Iterable<string> = []) {
        this.dir = dir;
        this._files = new Map(Object.entries(files).map(([path, text]) => [normalizePath(path), text]));
        this._taken = new Set([...this._files.keys(), ...[...taken].map(normalizePath)]);
        this._load();
    }

    /**
     * A project from file contents, keyed by path relative to the project root. Only `agents.json`, `tools.json` and
     * the config files they list are read. Missing index files mean an empty project.
     */
    static fromFiles(files: Record<string, string>): AgentProject {
        return new AgentProject(files);
    }

    /**
     * Reads the project in `dir` (Node.js only). A directory without `agents.json` and `tools.json` opens as an empty
     * project, and `save()` creates them.
     */
    static async open(dir: string): Promise<AgentProject> {
        const { readProject } = await import("./fs");
        const { files, taken } = await readProject(dir);
        return new AgentProject(files, dir, taken);
    }

    /** Every agent in the project, in `agents.json` order. */
    agents(): Agent[] {
        return this._agents.map((slot) => slot.agent);
    }

    /**
     * The agent named `name`. The same object every time, so edits to it are what `agents.push(agent, { project })`
     * sends.
     *
     * @throws {AgentProjectError} if no agent, or more than one, has that name
     */
    agent(name: string): Agent {
        const matches = this._agents.filter((slot) => slot.agent.name === name);
        if (matches.length !== 1) {
            throw new AgentProjectError(
                matches.length === 0
                    ? `No agent named "${name}" in ${AGENTS_FILE}`
                    : `${matches.length} agents in ${AGENTS_FILE} are named "${name}"`,
            );
        }
        return matches[0].agent;
    }

    /** Every tool in `tools.json`, in order. */
    tools(): Tool[] {
        return this._tools.map((slot) => slot.tool);
    }

    /**
     * The procedures `procedures.json` lists for this agent, in order: its main branch's, or those of `branchId`.
     * `agent(name)` already has its main branch's procedures attached.
     */
    procedures(agent: Agent, branchId?: string): Procedure[] {
        return this._procedureSlots(agent, branchId).map((slot) => slot.procedure);
    }

    /** The id `procedures.json` records for this procedure of the agent, if it was pushed or pulled. */
    procedureId(agent: Agent, procedure: Procedure, branchId?: string): string | undefined {
        const slots = this._procedureSlots(agent, branchId);
        return (
            slots.find((slot) => slot.procedure === procedure) ??
            single(
                slots.filter((slot) => slot.procedure.name === procedure.name),
                PROCEDURES_FILE,
                procedure.name,
            )
        )?.entry.id;
    }

    /** The id `agents.json` records for this agent, if it was pushed or pulled. */
    agentId(agent: Agent): string | undefined {
        return this._agentSlot(agent)?.entry.id;
    }

    /** The id `tools.json` records for this tool, if it was pushed or pulled. */
    toolId(tool: Tool): string | undefined {
        return this._toolSlot(tool)?.entry.id;
    }

    /**
     * The project's files, keyed by path: the index files and every config they list, with what push and pull wrote
     * since loading. Files nothing changed keep their exact text.
     */
    toFiles(): Record<string, string> {
        const files: Record<string, string> = {};
        files[AGENTS_FILE] = this._changed.get(AGENTS_FILE) ?? this._files.get(AGENTS_FILE) ?? this._agentsIndex();
        files[TOOLS_FILE] = this._changed.get(TOOLS_FILE) ?? this._files.get(TOOLS_FILE) ?? this._toolsIndex();
        // Written only once a project has procedures, so one without them stays as older versions wrote it.
        const procedures = this._changed.get(PROCEDURES_FILE) ?? this._files.get(PROCEDURES_FILE);
        if (procedures !== undefined) {
            files[PROCEDURES_FILE] = procedures;
        }
        for (const path of [
            ...this._agents.map((slot) => slot.entry.config),
            ...this._agents.flatMap((slot) => Object.values(slot.entry.branches ?? {}).map((b) => b.config)),
            ...this._tools.map((slot) => slot.entry.config),
            ...this._procedures.flatMap((slot) => [slot.entry.config, slot.content ?? contentPath(slot.entry.config)]),
        ]) {
            const text = this._changed.get(normalizePath(path)) ?? this._files.get(normalizePath(path));
            if (text !== undefined) {
                files[path] = text;
            }
        }
        return files;
    }

    /** The paths push and pull changed since the project was loaded or last saved. */
    get changedFiles(): string[] {
        return [...this._changed.keys()];
    }

    /**
     * Writes the files push and pull changed to the project's directory (Node.js only). `agents.push()` and
     * `agents.pull()` call this themselves for a project opened with `open()`.
     */
    async save(): Promise<string[]> {
        if (this.dir === undefined) {
            throw new AgentProjectError("This project wasn't opened from a directory; use toFiles() instead");
        }
        const written = [...this._changed];
        if (written.length === 0) {
            return [];
        }
        const { writeProjectFiles } = await import("./fs");
        await writeProjectFiles(this.dir, written);
        for (const [path, text] of written) {
            this._files.set(path, text);
        }
        this._changed.clear();
        return written.map(([path]) => path);
    }

    /** @internal The entry for an agent: the one it was loaded from, else the only one with its name. */
    _agentSlot(agent: Agent): AgentSlot | undefined {
        return (
            this._agents.find((slot) => slot.agent === agent) ??
            single(
                this._agents.filter((slot) => slot.agent.name === agent.name),
                AGENTS_FILE,
                agent.name,
            )
        );
    }

    /** @internal The entry for a tool: the one it was loaded from, else the only one with its name. */
    _toolSlot(tool: Tool): ToolSlot | undefined {
        return (
            this._tools.find((slot) => slot.tool === tool) ??
            single(
                this._tools.filter((slot) => slot.tool.name === tool.name),
                TOOLS_FILE,
                tool.name,
            )
        );
    }

    /**
     * @internal The loaded config to send for a tool whose definition matches its project entry (the loaded object, or
     * one rebuilt in code with the same name), so fields this SDK doesn't model survive.
     */
    _unchangedRaw(tool: Tool): WireObject | undefined {
        const slot = this._toolSlot(tool);
        if (slot?.raw === undefined || slot.baseline === undefined) {
            return undefined;
        }
        try {
            return tool.toJSONString() === slot.baseline ? slot.raw : undefined;
        } catch {
            return undefined;
        }
    }

    /**
     * @internal Records a tool's id and the config now on the server, adding an entry if it's new. Push finds the
     * entry by definition; pull, by id.
     */
    _recordTool(tool: Tool, id: string, config: WireObject, matchBy: "definition" | "id" = "definition"): void {
        let slot = matchBy === "id" ? this._tools.find((s) => s.entry.id === id) : this._toolSlot(tool);
        if (slot === undefined) {
            const path = uniquePath(TOOL_CONFIGS_DIR, tool.name, this._taken);
            this._taken.add(path);
            slot = { entry: { type: tool.kind, config: path }, tool };
            this._tools.push(slot);
        }
        slot.tool = tool;
        slot.entry.id = id;
        slot.entry.type = tool.kind;
        slot.raw = config;
        slot.baseline = safeJson(tool);
        this._write(slot.entry.config, formatConfig(config));
        this._write(TOOLS_FILE, this._toolsIndex());
    }

    /** @internal Records an agent's id and its config, adding an entry if it's new. Push matches like `_recordTool`. */
    _recordAgent(
        agent: Agent,
        id: string,
        config: WireObject,
        options: { branchId?: string; versionId?: string; matchBy?: "definition" | "id" } = {},
    ): void {
        const { branchId, versionId, matchBy = "definition" } = options;
        let slot = matchBy === "id" ? this._agents.find((s) => s.entry.id === id) : this._agentSlot(agent);
        if (slot === undefined) {
            const path = uniquePath(AGENT_CONFIGS_DIR, agent.name, this._taken);
            this._taken.add(path);
            slot = { entry: { config: path }, agent };
            this._agents.push(slot);
        }
        slot.entry.id = id;
        const branch =
            branchId === undefined
                ? undefined
                : Object.values(slot.entry.branches ?? {}).find((b) => b.branch_id === branchId);
        // A branch has its own file; the slot's agent is the main branch's, which a branch must not replace.
        if (branch === undefined) {
            slot.agent = agent;
        }
        // Like the CLI: the version the server reports, on the branch entry it belongs to.
        if (versionId !== undefined) {
            if (branch !== undefined) {
                branch.version_id = versionId;
            } else {
                slot.entry.version_id = versionId;
            }
        }
        let path = slot.entry.config;
        if (branch !== undefined) {
            // _checkBranch made sure it has one; never fall back to the main branch's file.
            if (!hasConfig(branch)) {
                this._checkBranchOf(undefined, agent.name, branchId);
            }
            path = branch.config;
        }
        this._write(path, formatConfig(config));
        this._write(AGENTS_FILE, this._agentsIndex());
    }

    /** @internal The main branch's id, if `agents.json` records it. */
    _mainBranchId(agent: Agent): string | undefined {
        return this._agentSlot(agent)?.entry.branch_id;
    }

    /** @internal The config path, as `agents.json` spells it, of the agent or of one of its branches. */
    private _agentConfigPath(agent: Agent, branchId: string | undefined, agentId?: string): string | undefined {
        // Pull knows the agent by id: a branch's agent can have another name than the main branch's.
        const slot = agentId === undefined ? this._agentSlot(agent) : this._agents.find((s) => s.entry.id === agentId);
        const entry = slot?.entry;
        if (entry === undefined || branchId === undefined || entry.branch_id === branchId) {
            return entry?.config;
        }
        return Object.values(entry.branches ?? {}).find((b) => b.branch_id === branchId)?.config;
    }

    private _procedureSlots(agent: Agent, branchId: string | undefined): ProcedureSlot[] {
        const path = this._agentConfigPath(agent, branchId);
        return path === undefined ? [] : this._procedures.filter((slot) => sameFile(slot.entry.agent, path));
    }

    /**
     * @internal Makes `procedures.json` list exactly these procedures for the agent (or its branch), in this order,
     * and writes their configs. A procedure keeps the file it already has: the one it was loaded from, else the one
     * with its id, else the one with its name. The agent must be recorded first.
     *
     * `agentId` finds the agent by its recorded id instead of by definition, as pull does. `keepOthers` leaves the
     * agent's other entries in place, for recording what a failed push managed to create.
     */
    _recordProcedures(
        agent: Agent,
        branchId: string | undefined,
        recorded: { procedure: Procedure; id: string; config: WireObject }[],
        options: { agentId?: string; keepOthers?: boolean } = {},
    ): void {
        const agentPath = this._agentConfigPath(agent, branchId, options.agentId);
        if (agentPath === undefined) {
            throw new AgentProjectError(`"${agent.name}" isn't in ${AGENTS_FILE} yet, so its procedures can't be`);
        }
        const before = this._procedures.filter((slot) => sameFile(slot.entry.agent, agentPath));
        if (before.length === 0 && recorded.length === 0) {
            return;
        }
        const free = [...before];
        const take = (match: (slot: ProcedureSlot) => boolean): ProcedureSlot | undefined => {
            const i = free.findIndex(match);
            return i === -1 ? undefined : free.splice(i, 1)[0];
        };
        // Exact matches first, so a procedure never takes the file another one was loaded from.
        const slots = recorded.map(({ procedure }) => take((slot) => slot.procedure === procedure));
        recorded.forEach(({ id }, i) => {
            slots[i] = slots[i] ?? take((slot) => slot.entry.id === id);
        });
        recorded.forEach(({ procedure }, i) => {
            slots[i] = slots[i] ?? take((slot) => slot.procedure.name === procedure.name);
        });
        const dir = `${PROCEDURE_CONFIGS_DIR}/${normalizePath(agentPath)
            .split("/")
            .pop()
            ?.replace(/\.json$/i, "")}`;
        const after = recorded.map(({ procedure, id, config }, i) => {
            let slot = slots[i];
            if (slot === undefined) {
                // A name is free only if neither its config nor its content file exists, whatever the kind.
                const taken = new Set(this._taken);
                for (const path of this._taken) {
                    if (/\.md$/i.test(path)) {
                        taken.add(path.replace(/\.md$/i, ".json"));
                    }
                }
                const path = uniquePath(dir, procedure.name, taken);
                this._taken.add(path);
                this._taken.add(contentPath(path));
                slot = { entry: { agent: agentPath, type: "", config: path }, procedure };
            }
            slot.procedure = procedure;
            slot.entry.id = id;
            slot.entry.type = String(config.type);
            if (config.type === "free_form" && typeof config.content === "string") {
                // The content gets its own file, where it reads and diffs as markdown.
                const { content, ...rest } = config;
                const markdown = slot.content ?? contentPath(slot.entry.config);
                this._taken.add(markdown);
                slot.content = markdown;
                this._write(markdown, content as string);
                this._write(
                    slot.entry.config,
                    formatConfig({ ...rest, [CONTENT_FILE_KEY]: markdown.split("/").pop() }),
                );
            } else {
                this._write(slot.entry.config, formatConfig(config));
            }
            return slot;
        });
        const at = before.length === 0 ? this._procedures.length : this._procedures.indexOf(before[0]);
        const others = this._procedures.filter((slot) => !before.includes(slot));
        const position = this._procedures.slice(0, at).filter((slot) => !before.includes(slot)).length;
        const leftover = options.keepOthers === true ? before.filter((slot) => !after.includes(slot)) : [];
        this._procedures = [...others.slice(0, position), ...after, ...leftover, ...others.slice(position)];
        this._write(PROCEDURES_FILE, this._proceduresIndex());
    }

    /**
     * @internal Rejects a branch the project has no file for, before anything is written: its settings would otherwise
     * land in the main branch's file, and a later CLI push would send them to the main branch.
     */
    _checkBranch(agent: Agent, branchId: string | undefined): void {
        this._checkBranchOf(this._agentSlot(agent), agent.name, branchId);
    }

    /** @internal `_checkBranch` for `pull`, which finds the agent by id. */
    _checkBranchById(agentId: string, branchId: string | undefined): void {
        this._checkBranchOf(
            this._agents.find((s) => s.entry.id === agentId),
            agentId,
            branchId,
        );
    }

    private _checkBranchOf(slot: AgentSlot | undefined, label: string, branchId: string | undefined): void {
        if (branchId === undefined || slot?.entry.branch_id === branchId) {
            return;
        }
        // The first branch entry with that id is the one recorded; it needs its own file.
        const branch = Object.values(slot?.entry.branches ?? {}).find((b) => b.branch_id === branchId);
        if (branch === undefined || !hasConfig(branch)) {
            throw new AgentProjectError(
                `Branch ${branchId} of "${label}" has no config file in ${AGENTS_FILE}. Add it under "branches" ` +
                    "(the CLI's `agents pull --all-branches` does), or push the main branch",
            );
        }
    }

    private _write(path: string, text: string): void {
        const key = normalizePath(path);
        if (this._files.get(key) === text) {
            this._changed.delete(key);
        } else {
            this._changed.set(key, text);
        }
    }

    private _load(): void {
        const agentsIndex = this._readIndex<{ agents?: AgentEntry[] }>(AGENTS_FILE).agents ?? [];
        const toolsIndex = this._readIndex<{ tools?: ToolEntry[] }>(TOOLS_FILE).tools ?? [];

        const byId = new Map<string, Tool>();
        for (const entry of toolsIndex) {
            const raw = this._readConfig(entry.config, TOOLS_FILE);
            let tool: Tool;
            try {
                tool = Tool.fromJSON(raw);
            } catch (err) {
                throw new AgentProjectError(`${entry.config} isn't a valid tool config: ${(err as Error).message}`);
            }
            this._tools.push({ entry: { ...entry }, tool, raw, baseline: safeJson(tool) });
            if (entry.id !== undefined) {
                byId.set(entry.id, tool);
            }
        }
        // Procedures reference each other in any direction: load them all, then link each agent's by id.
        const proceduresIndex = this._readIndex<{ procedures?: ProcedureEntry[] }>(PROCEDURES_FILE).procedures ?? [];
        const toolsById = Object.fromEntries(byId);
        for (const entry of proceduresIndex) {
            const raw = this._readConfig(entry.config, PROCEDURES_FILE);
            const { [CONTENT_FILE_KEY]: contentFile, ...config } = raw;
            let contentAt: string | undefined;
            if (typeof contentFile === "string") {
                const path = normalizePath(
                    `${normalizePath(entry.config).split("/").slice(0, -1).join("/")}/${contentFile}`,
                );
                const content = this._files.get(path);
                if (content === undefined) {
                    throw new AgentProjectError(`${entry.config} points at ${path}, which doesn't exist`);
                }
                config.content = content;
                contentAt = path;
            }
            let procedure: Procedure;
            try {
                procedure = Procedure.fromJSON(config, { toolsById });
            } catch (err) {
                throw new AgentProjectError(
                    `${entry.config} isn't a valid procedure config: ${(err as Error).message}`,
                );
            }
            this._procedures.push({ entry: { ...entry }, procedure, content: contentAt });
        }
        const groups = new Map<string, ProcedureSlot[]>();
        for (const slot of this._procedures) {
            const key = normalizePath(String(slot.entry.agent));
            groups.set(key, [...(groups.get(key) ?? []), slot]);
        }
        for (const slots of groups.values()) {
            const proceduresById = Object.fromEntries(
                slots.flatMap((slot) => (slot.entry.id === undefined ? [] : [[slot.entry.id, slot.procedure]])),
            );
            for (const slot of slots) {
                slot.procedure._link(proceduresById);
            }
        }
        for (const entry of agentsIndex) {
            const raw = this._readConfig(entry.config, AGENTS_FILE);
            const procedures = (groups.get(normalizePath(entry.config)) ?? []).map((slot) => slot.procedure);
            this._agents.push({
                entry: { ...entry },
                agent: Agent.fromJSON(raw, { toolsById: byId, procedures }),
            });
        }
    }

    private _readIndex<T>(path: string): T {
        const text = this._files.get(path);
        if (text === undefined) {
            return {} as T;
        }
        try {
            return JSON.parse(text) as T;
        } catch (err) {
            throw new AgentProjectError(`${path} isn't valid JSON: ${(err as Error).message}`);
        }
    }

    private _readConfig(path: string, index: string): WireObject {
        if (!/\.json$/i.test(path)) {
            throw new AgentProjectError(
                `${index} points at ${path}: only JSON config files are supported yet (YAML and TOML aren't)`,
            );
        }
        const text = this._files.get(normalizePath(path));
        if (text === undefined) {
            throw new AgentProjectError(`${index} points at ${path}, which doesn't exist`);
        }
        try {
            return JSON.parse(text) as WireObject;
        } catch (err) {
            throw new AgentProjectError(`${path} isn't valid JSON: ${(err as Error).message}`);
        }
    }

    private _agentsIndex(): string {
        return formatIndex({
            agents: this._agents.map(({ entry }) =>
                // The CLI writes fields in this order and leaves unset ones out.
                dropUndefined({
                    config: entry.config,
                    id: entry.id,
                    branch_id: entry.branch_id,
                    version_id: entry.version_id,
                    branches: entry.branches,
                }),
            ),
        });
    }

    private _proceduresIndex(): string {
        return formatIndex({
            procedures: this._procedures.map(({ entry }) =>
                dropUndefined({ agent: entry.agent, type: entry.type, config: entry.config, id: entry.id }),
            ),
        });
    }

    private _toolsIndex(): string {
        return formatIndex({
            tools: this._tools.map(({ entry }) =>
                dropUndefined({ type: entry.type, config: entry.config, id: entry.id }),
            ),
        });
    }
}

/** Where a free-form procedure's content sits: next to its config, with the same name. */
function contentPath(config: string): string {
    return normalizePath(config).replace(/\.json$/i, "") + ".md";
}

function sameFile(a: string, b: string): boolean {
    return normalizePath(a) === normalizePath(b);
}

function single<T>(matches: T[], index: string, name: string): T | undefined {
    if (matches.length > 1) {
        throw new AgentProjectError(`${matches.length} entries in ${index} are named "${name}"; push the loaded one`);
    }
    return matches[0];
}

function safeJson(tool: Tool): string | undefined {
    try {
        return tool.toJSONString();
    } catch {
        return undefined;
    }
}

function dropUndefined(value: Record<string, unknown>): Record<string, unknown> {
    return Object.fromEntries(Object.entries(value).filter(([, v]) => v !== undefined));
}

/** Whether a branch entry names its own config file. */
function hasConfig(branch: { config?: unknown }): branch is { config: string } {
    return typeof branch.config === "string" && branch.config !== "";
}
