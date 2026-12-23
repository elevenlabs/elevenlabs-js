# Agent procedures as code: SDK specification

> **Status: draft.** Nothing here is implemented. "Open questions" at the end lists what must be settled before the reference implementation starts.

This file specifies the procedure builder every ElevenLabs SDK implements, after `workflow-spec.md`, `tool-spec.md` and `agent-spec.md`. It covers structured and free-form procedures, how `agents.push` / `agents.pull` handle them, their files in the project layout, and the fixtures every SDK must pass. The project layout, `push` and `pull` are also implemented by the ElevenLabs CLI, and a project must work in the CLI and in every SDK interchangeably (see "Compatibility contract").

The builder sits **on top of** the generated API client and never changes generated code. The portability rules, the wire format and the validation style are the workflow spec's, and are not repeated here except where procedures differ.

## Why a builder

- **Structured procedures have no generated types.** The API takes `content` as a JSON-encoded string, and the step shapes are not in the OpenAPI spec. The builder is the only typed way to write them.
- **Validation is remote and late.** Saving a procedure draft validates nothing. The rules are only checked when the agent draft is saved or the agent is published. The builder checks the documented rules locally.
- **Ids are a chicken-and-egg problem.** A procedure's id is assigned on create, steps reference tools and other procedures by id, and duplicating an agent issues new ids. `push` resolves them.
- **Publishing takes three calls**: create, update the draft, publish through the agent. `push` does all three.

Free-form procedures are markdown, so they get no step builder: only a constructor and reference helpers.

## Example

```ts
import { Agent, ElevenLabsClient, Expr, Override, Procedure, Ref, Tool } from "@elevenlabs/elevenlabs-js";

const escalate = Procedure.structured("Escalate to a human") // no trigger: a sub-procedure
    .tell("Explain that you are connecting the caller to a specialist.")
    .tool(openTicket, { onFailure: (h) => h.say("I couldn't open a ticket.").endCall() });

const cancel = Procedure.structured("Cancel order", { trigger: "When the user asks to cancel an order" })
    .ask("Ask the user for their order ID.")
    .tool(getOrder, {
        instruction: "Look up the order using the order ID the user gave.",
        onFailure: (h) => h.tell("Apologize and say you will try once more.").retry(1),
    })
    .when(Expr.variable("order_status").eq("shipped"), (arm) =>
        arm.tell("Explain that shipped orders must be returned before they can be refunded."),
    )
    .otherwise((arm) =>
        arm.tool(cancelOrder, { schemaOverrides: { "request_body.notify_customer": Override.constant(true) } }),
    )
    .subProcedure(escalate)
    .say("Thank you for contacting us. Goodbye.", { translations: { es: "Gracias por contactarnos. Adiós." } })
    .endCall();

const refunds = Procedure.freeForm("Refund request", { trigger: "When the user asks to refund an order" })
    .write(`1. Ask for the order ID.\n2. Check ${Ref.kb("kb_refund_policy")}, then look the order up with `)
    .tool(getOrder)
    .write(".\n3. If the caller is upset, follow ")
    .procedure(escalate)
    .write(".");

const agent = new Agent("Support line", { prompt: "…", procedures: [cancel, escalate, refunds] });
await client.conversationalAi.agents.push(agent, { project });
```

## Vocabulary

### Procedure

| Member | Description |
|---|---|
| `Procedure.structured(name, options?)` | A structured procedure (API `type: "deterministic"`). `options.trigger`; without one it is a sub-procedure. |
| `Procedure.freeForm(name, options?)` | A free-form procedure (API `type: "free_form"`). `options.trigger`. |
| `Procedure.folder(name, procedures, options?)` | A folder (API `type: "folder"`) holding the given procedures and folders. See "Folders and visibility". |
| `Procedure.fromJSON(json, { toolsById?, proceduresById? })` | Loads a procedure config (see "Wire format") or a get-procedure / get-draft response. Ids found in the two maps become those objects; other ids stay as they are. |
| `name`, `trigger`, `visibility`, `kind` | `kind` is `"structured"`, `"freeForm"`, `"folder"`, or `"other"` for a loaded type the builder has no constructor for. |
| `asStructured()` / `asFreeForm()` / `asFolder()` | The same procedure typed as that kind, or nothing. |
| `update({ name?, trigger?, visibility? })` | Sets them. `visibility: null` clears it. The type can't change: the API doesn't allow it. |
| `tools()` | The `Tool` objects the procedure references, each once, in first-use order. |
| `procedures()` | The `Procedure` objects it references. |
| `validate({ onWarning? })` | Runs every check that needs no ids. |
| `toJSON({ toolIds, procedureIds })` | The procedure config, with ids swapped in. |
| `build({ toolIds, procedureIds })` | The SDK's generated update-draft request: `{ name, type, trigger, content }`, where `content` is a string. |

A procedure holds no client and no id. Ids live in the project or come from the API during `push`, as with tools.

### Structured procedures: steps

Each verb appends a step and returns the list it was called on, so a procedure is written as one chain. The same verbs exist on `StructuredProcedure` and on the `StepList` handed to an arm or failure-handler callback. A verb used where its step isn't allowed is recorded and reported by `validate()`, never thrown while chaining. A problem with what a step references (a system tool, the procedure itself, a folder, a free-form procedure as a sub-procedure) is worked out from the steps as they are when `validate()` runs, so removing or replacing the step clears it.

| Verb | Wire step |
|---|---|
| `ask(instruction)` | `{type: "ask", instruction}`. Waits for the user. |
| `tell(instruction)` | `{type: "tell", instruction}`. The agent phrases it. |
| `say(message, options?)` | `{type: "say", message}`. `options.translations` (`{lang: text}`) becomes `message_translations: {lang: {value: text}}`. |
| `tool(tool, options?)` | `{type: "tool_call", tool_id, tool_name}` from a `Tool` object. Options: `instruction`, `schemaOverrides`, `onFailure`. |
| `toolById(toolId, toolName, options?)` | The same, for an existing tool that isn't defined in code. |
| `when(condition, steps)` | One arm of a `branch` step. See below. |
| `otherwise(steps)` | The `fallback` of the `branch` step the preceding `when` opened. |
| `subProcedure(procedure)` | `{type: "sub_procedure", procedure_id}` from a `Procedure` object. |
| `subProcedureById(procedureId)` | The same, for an existing procedure that isn't defined in code. |
| `endCall()` | `{type: "system_tool", system_tool_name: "end_call"}`. |
| `retry(maxRetries?)` | `{type: "retry", max_retries}`, default 1. Only inside `onFailure`. |

**`when` and `otherwise`.** `steps` is a callback that receives a `StepList` for the arm. Consecutive `when` calls add arms to the same `branch` step, because the API rejects two `branch` steps back to back; any other verb closes it. `condition` is the workflow builder's `Condition`, limited to `Condition.llm` and `Condition.expr`, with the same optional sugar for a plain string or an `Expr`. `otherwise` with no open `branch` records `otherwise_without_when`.

**`onFailure`** is a callback that receives a `StepList` for the handler's `fallback`. The wire form is `{branches: [], fallback: [...]}`; `branches` is reserved by the API and always written empty.

**`schemaOverrides`** maps a parameter path in the tool's schema to an `Override`:

| Constructor | Wire value |
|---|---|
| `Override.constant(value)` | `{source: "constant", constant_value}` |
| `Override.variable(name)` | `{source: "dynamic_variable", dynamic_variable}` |
| `Override.llm({ prompt? })` | `{source: "llm", prompt}` |
| `Override.omit()` | `{source: "omit"}` |

**Editing a loaded procedure.**

| Member | Description |
|---|---|
| `steps` | The top-level steps in wire format, for reading. |
| `removeStep(index)` | Removes the step. |
| `insertAt(index, steps)` | Runs the callback on a `StepList` and inserts its steps at `index`. |
| `replaceStep(index, steps)` | `removeStep` then `insertAt`. |

An index out of range records `unknown_step`. Steps the program didn't touch are written back exactly as loaded, including step types and fields this SDK version doesn't model.

### Free-form procedures

| Member | Description |
|---|---|
| `content(text)` | Sets the markdown body, replacing what was there. |
| `write(text)` | Appends text. |
| `tool(tool)` | Appends a reference to a `Tool` object: `[tool id="<id>"]`. |
| `procedure(procedure)` | Appends a reference to a `Procedure` object: `[procedure id="<id>"]`. |
| `text` | The body, with references to objects still as placeholders. |

A reference to an object is a verb, not a string, because the procedure has to hold the object: `tools()` and `procedures()` return it, and `push` creates it. References by id are strings, built by `Ref` and interpolated into the content or the trigger:

| Constructor | Resolves to |
|---|---|
| `Ref.toolId(toolId)` | `[tool id="<id>"]` |
| `Ref.kb(documentId)` | `[kb id="<id>"]` |
| `Ref.procedureId(procedureId)` | `[procedure id="<id>"]` |
| `Ref.systemTool(name)` | `[system_tool id="<name>"]` |
| `Ref.variable(name)` | `{{name}}` |

A reference to an object carries a placeholder until ids are known: `[tool id="<tool:NAME>"]` (the workflow spec's placeholder; a second tool object with a name already referenced gets `<tool:NAME#2>`, so `tools()` lists both and the agent reports `duplicate_tool_name`) and `[procedure id="<procedure:#N>"]`, where `#N` is a key the referencing procedure gives each procedure object it references (`#1`, `#2`, … in first-use order). A procedure's name can hold any character and can change, so it is never part of the placeholder. `toJSON` / `build` swap in the ids. On load, an id found in `toolsById` / `proceduresById` becomes the placeholder for that object, so `tools()` and `procedures()` work for loaded procedures.

### Folders and visibility

```ts
const billing = Procedure.folder("Billing", [refunds, cancel], {
    visibility: Expr.variable("has_open_order").eq(true),
});
```

| Member | Description |
|---|---|
| `Procedure.folder(name, procedures, options?)` | `procedures` may hold procedures and other folders. `options.visibility`. |
| `add(procedure)` | Appends a member. |
| `members` | The folder's direct members, in order. |

**Visibility** is an `Expr` over dynamic variables. The procedure is in the agent's procedure menu only while it evaluates to true. It is an option on every constructor (`Procedure.structured(name, { trigger, visibility })`), not only on folders, because the API accepts it on any procedure. The wire form is `{ "expression": <AST> }`, the workflow builder's expression format.

**Membership is set when a procedure is created.** The API has no call that moves an existing procedure into or out of a folder, so `push` can place new procedures but can't move existing ones (see `procedure_folder_changed`).

A folder has no trigger and no content. A procedure can be in one folder.

## Agent integration

This extends `agent-spec.md`. `procedures` may hold folders; `agent.procedures()` lists a folder before its members.

| Member | Behaviour |
|---|---|
| `new Agent(name, { procedures })` | The procedures `push` manages. |
| `addProcedure(procedure)` | Appends one. |
| `procedures()` | The agent's procedures plus every procedure they reference, each once, in first-use order. |
| `tools()` | Now also lists the tools the procedures reference. Structured procedures need their tools attached to the agent, so those ids are added to `prompt.tool_ids`, including the id of a step added with `toolById`. A tool that only a free-form procedure references is created or updated by `push` but not attached. |
| `Agent.fromJSON(config, { procedures })` | Procedures aren't part of the agent config, so a loader passes them alongside it. `toJSON()` never contains them. |

**References follow the object, not its name.** A reference is stored as a placeholder holding a key for the target object, one key per object. Its id is looked up under the name the target has when ids are resolved, so renaming a referenced procedure doesn't break the reference, a name with quotes or brackets in it resolves like any other, and a second procedure that takes a name the first one used to have stays a separate reference.

**Identity.** The API doesn't require procedure names to be unique, but code does: within one agent, two different `Procedure` objects with the same name are an error. A local procedure matches a remote one by the id the project recorded for it, otherwise by name among the agent's procedures.

### `agents.push`

New option: `pruneProcedures` (default `false`).

The procedure endpoints are nested under a branch, so `push` needs a branch id: `options.branchId`, or the agent's `main_branch_id`, which the create-agent response and get-agent both return. A new agent must exist before its procedures can be created.

Steps 1 to 4 are unchanged, except that for an existing agent the remote procedures are listed and checked (step 6) before step 3 writes any tool, so a push that can't finish writes nothing. An agent with no procedures in code, pushed without `pruneProcedures`, skips steps 6 to 9 and makes no procedure request. Then:

5. **Create the agent if it's new**, without procedures: `POST /v1/convai/agents/create`.
6. **List the remote procedures.** `GET …/procedures`. If a procedure the agent doesn't manage has `has_draft: true`, fail with `AgentPushError` (`Procedure "<name>" has unpublished changes that this push would publish`) before writing anything. Publishing can't leave a draft out.
7. **Create the missing ones**, folders before their members. For each local procedure with no match, `POST …/procedures` with `name`, `type` and, for a member of a folder, `folder_parent_id`. After this pass every procedure has an id, so references in any direction resolve.
   - A matched procedure whose remote type differs fails with `AgentPushError`; a procedure's type can't change.
   - A matched procedure whose remote `folder_parent_id` differs from its folder in code fails with `AgentPushError` (`procedure_folder_changed`); the API can't move it.
   - Two or more unmatched remote procedures with the local one's name fail with `AgentPushError`: `push` can't tell which one it is.
   - All of these are checked for every procedure before the first write.
   - With a project, the procedures are recorded (step 11) right after this pass, so ids created before a later failure aren't lost. If the pass itself fails part-way, the ones it did create are recorded before the error is raised, and the agent's other entries are left as they were. A created procedure whose config can't be written yet, because it references one that wasn't created, is skipped; the next push matches it by name.
   - Without a project, tools are matched by name among the tools the agent uses. A tool only a procedure references isn't attached to the agent, so the tools in the listed procedures' `referenced_tool_ids` are read too (`404` skipped) and matched the same way; they are never reported as `"detached"`.
8. **Update the drafts, in `agent.procedures()` order.**
   - Read the current state with `GET …/procedures/{id}/draft`, which returns the published version when there is no draft.
   - The procedure is `"unchanged"` if `name`, `trigger`, `content` and `visibility` are equal, and then it makes no request. Structured content and visibility are compared as parsed JSON with sorted keys, free-form content as text.
   - If `name`, `trigger` or `content` differ, `PATCH …/procedures/{id}/draft` with `build()`'s output. A folder sends an empty `content`.
   - If `visibility` differs, `PATCH …/procedures/{id}/visibility` with `{ visibility: { expression } }`, or `{ visibility: null }` to clear it.
   - The action is `"created"` or `"updated"`.
9. **Handle procedures that aren't in code.** They are reported as `"unmanaged"` and left alone. With `pruneProcedures`, `DELETE …/procedures/{id}` stages their removal and they are reported as `"removed"`. The API refuses to remove a procedure that another one references, so removals run after step 8 has rewritten the managed procedures, and referrers are removed before what they reference. Procedures to remove that reference each other in a cycle have no such order: the push fails in step 6, before any write, and names them. An unmanaged procedure that a managed one still references by id is kept and reported as `"unmanaged"`, and so is the folder named by any local procedure's `folder_parent_id`, whether that procedure is matched or about to be created.
10. **Publish.** `PATCH /v1/convai/agents/{id}` with `branch_id` and the agent config, as before, without a `procedures` field, so the API publishes the drafts. A new agent gets this request too, after its create, when it has procedures.
    - Not yet implemented: skipping the request when neither the agent config nor a procedure changed. `push` has no agent-config comparison, so an existing agent is always updated, as before procedures. Every agent update creates a new agent version, so contract rule 6 below holds for procedures and tools but not yet for the agent itself.
    - The `procedures` map on that request can't be used to publish only the procedures `push` wrote: each entry needs a `version_id`, and a draft has none. That is why step 6 exists.
11. **Record in the project**, as before, now with procedure ids and files.

**Result:** adds `procedures: { [name]: { id, action } }`, always present and empty when nothing was managed. `action` is `"created"`, `"updated"`, `"unchanged"`, `"unmanaged"` or `"removed"`. An unmanaged procedure whose name is already a key is listed under its id.

**On a validation failure** the publish returns `400` with `status: "procedure_validation_failed"` and nothing is published. `AgentPushError.issues` holds one entry per error, `{ procedure: <name>, path, message }`, mapped from the response's ids. The drafts stay, and the next `push` overwrites them.

### `agents.pull`

**Fetch the agent without generated workflow elements.** The API compiles structured procedures into workflow nodes and edges and, by default, returns them inside the agent's `workflow`. `pull` (and the branch-config read in `push` step 2) must call `GET /v1/convai/agents/{id}` with `include_procedure_generated_workflow_elements=false`. Otherwise the generated nodes land in the project's agent config, where they are noise in every diff and look authored. The API itself is unharmed if they are sent back: it recompiles and discards them. This changes `agent-spec.md`, "`agents.pull`", step 1.

`GET …/procedures` on `branchId`, or on the agent's `main_branch_id`; an agent without one has no procedures to pull. The list can't tell which procedures are published (see "Spike findings": `version_id` is `null` whenever there is a draft), so each procedure is read with `GET …/procedures/{id}`, and one that answers `404` was never published and is skipped. A folder with `has_draft: false` skips that request: its `name`, `visibility` and `folder_parent_id` come from the list, which then shows the published version. A folder with a draft is read like any other procedure, so a folder that was never published isn't pulled and a renamed one keeps its published name. `visibility` comes from the fetched version; the list's value is used only for a procedure without a draft, since the list shows the draft's. The tools to fetch are the agent's plus the ones the published content references (`tool_id` of a structured procedure's `tool_call` steps, `[tool id="…"]` in free-form text), since a free-form procedure can reference a tool that isn't attached. The list's `referenced_tool_ids` isn't used here: it describes the draft when there is one. All of that reads the published version, never a draft. Each becomes `Procedure.fromJSON(config, { toolsById, proceduresById })`, and folders get their members from `folder_parent_id`. Loading needs two passes, since procedures reference each other.

## Wire format

The API takes `content` as a string. Files don't: a JSON string inside JSON, or markdown on one line, can't be reviewed in a diff.

**Procedure config** (`toJSON()`), keys sorted, absent values omitted:

```jsonc
// structured
{ "name": "Cancel order", "steps": [ … ], "trigger": "When the user asks to cancel an order", "type": "deterministic" }
// free-form
{ "content": "1. Ask for the order ID.\n…", "name": "Refund request", "trigger": "…", "type": "free_form" }
```

```jsonc
// folder
{ "name": "Billing", "type": "folder", "visibility": { "expression": { … } } }
```

Any config may carry `visibility` and, for a member of a folder, `folder_parent_id` (the folder's id, like every other id in a project file). Neither is part of `build()`'s output: the draft update doesn't take them.

`build()` turns a structured config's `steps` into `content`: `JSON.stringify({ steps })` with sorted keys and no whitespace.

- **Only what was set.** A step carries the fields the program set, plus `type`. `on_failure.branches` is always written, as `[]`.
- **An empty trigger** is written as `""`, the API's value for a sub-procedure.
- **`content` holds `steps` and nothing else.** The API drops a `trigger` key inside it, so a loaded one is read as absent and not written back.

### Project layout

| File | Content |
|---|---|
| `procedures.json` | `{ "procedures": [{ "agent", "type", "config", "id"? }] }`. `agent` is the `config` path, in `agents.json`, of the agent or the branch the procedure belongs to. Fields are written in that order, and unset ones are left out. |
| `procedure_configs/<agent>/<name>.json` | The procedure config. For a free-form procedure, `content` is replaced by `"content_file": "<name>.md"`. |
| `procedure_configs/<agent>/<name>.md` | A free-form procedure's content, byte for byte. |

`<agent>` is the file name of the agent's (or branch's) config without `.json`: `agent_configs/support.beta.json` gives `procedure_configs/support.beta/`. `content_file` is relative to the config's directory, and the `.md` file has the config's name. A loaded config whose `content_file` has another name keeps it. A new procedure never takes a file name whose `.json` or `.md` already exists, whatever its type: it gets the next free `<name>-N`.

- `procedures.json` is written only once a project has a procedure, so a project without them stays byte-identical to what older versions write.
- After a push or pull, `procedures.json` lists exactly the agent's procedures, in `agent.procedures()` order. A procedure keeps its file: the one it was loaded from, else the one recorded with its id, else the one with its name. Pull finds the agent's entry by its recorded id, since a branch's agent can be named differently from the main branch's. An entry whose procedure is no longer in code is dropped from the index; its files are left on disk.
- A branch's procedures are entries whose `agent` is the branch's config path. They are loaded and kept, but only the main branch's are attached to the `Agent` a project returns.
- Loading takes two passes: every procedure is loaded with the project's tools, then each agent's procedures are linked to each other by id.

File naming, formatting and write rules are the project layout's in `agent-spec.md`. Files hold real ids, like every other project file, and are written only by `push` and `pull`.

### Compatibility contract

The project layout is one format with nine implementations: the ElevenLabs CLI and the eight SDKs. A project started in any of them must load, push and pull in any other, with no conversion step.

1. **`agents.json` and `tools.json` don't change.** Procedures get their own index file. The CLI's index structs accept unknown fields on read but drop them on write, so a field added to an `agents.json` entry would be lost the next time an older CLI saved the file. A file that older versions don't know is left untouched.
2. **Older versions keep working.** A CLI or SDK version without procedure support ignores `procedures.json` and `procedure_configs/`. Its `push` and `pull` work as before for agents and tools; it neither pushes nor removes procedures.
3. **Every SDK reads and writes the format**, whether or not it has `agents.push`. The minimum for an SDK is `Procedure.fromJSON` / `toJSON`, and loading and saving a project with procedures through `AgentProject`. The CLI meets the same bar.
4. **Writes are byte-identical across implementations.** The same project state gives the same bytes from the CLI and from every SDK, so switching tools never produces a diff. A file nothing changed keeps its exact text.
5. **Nothing is dropped.** Step types, step fields and config keys that an implementation doesn't model are written back as loaded. A newer implementation's output stays intact after an older one loads and saves it.
6. **`push` and `pull` mean the same everywhere**: the same matching rule, the same refusal on unrelated drafts, the same handling of procedures that aren't in the project. A push from the CLI followed by a push from an SDK, with no edits between, makes no request that writes.
7. **Config formats.** Index files are always JSON. The CLI can store config files as YAML or TOML; the SDKs don't read those yet (`agent-spec.md`). Procedure configs follow the same rule as agent configs in each implementation, and a free-form procedure's `.md` file is the same in all of them.

`fixtures/project/` is the conformance test for this contract. The CLI's tests run the same fixture.

### CLI

The CLI implements this spec's project layout, `push` and `pull`, in Rust, alongside the SDKs. It has no builder: the files are its authoring surface.

| Command | Behaviour |
|---|---|
| `elevenlabs agents pull` | Also writes the agent's procedures, as `agents.pull` does. |
| `elevenlabs agents push` | Also pushes them, following the `agents.push` steps above. `--prune-procedures` is `pruneProcedures`. |
| `elevenlabs agents procedures add` | Scaffolds a procedure config (and its `.md` file for a free-form one) and adds it to `procedures.json`, without calling the API. |
| `elevenlabs agents procedures create/list/drafts/remove` | The existing generated commands, unchanged. They call the API directly and don't touch project files. |

The CLI validates procedure configs with the same rules and codes as `validate()`.

## Validation

`validate()`, `build()` and `toJSON()` report every problem at once. `path` uses the API's form, which names the step's type after its index (`steps[0].ask.instruction`), so local and remote errors read the same.

| Code | Severity | When |
|---|---|---|
| `missing_name` | error | The name is empty, or over 200 characters |
| `empty_steps` | error | A structured procedure, an arm or a failure handler has no steps |
| `missing_instruction` | error | An `ask` or `tell` has an empty instruction |
| `missing_message` | error | A `say` has an empty message |
| `invalid_condition` | error | A `when` condition is not `llm` or `expr` |
| `mixed_condition_types` | error | One `branch` step has both `llm` and `expr` arms |
| `expression_after_ask` | error | A `branch` with `expr` conditions directly follows an `ask` |
| `nested_branch` | error | A `when` is used inside an arm or a failure handler |
| `consecutive_branches` | error | Two `branch` steps are back to back (only from loaded content or `insertAt`) |
| `otherwise_without_when` | error | `otherwise` doesn't follow a `when`, or is called twice |
| `retry_outside_failure_handler` | error | `retry` is used anywhere but in `onFailure` |
| `retry_not_last` | error | A step follows `retry` |
| `invalid_max_retries` | error | `maxRetries` is not 1, 2 or 3 |
| `end_call_not_last` | error | A step follows `endCall` in the same list |
| `tool_in_failure_handler` | error | A `tool` step is used inside `onFailure` |
| `self_reference` | error | A procedure calls itself with `subProcedure` |
| `sub_procedure_not_structured` | error | `subProcedure` is given a free-form procedure |
| `invalid_tool` | error | The tool's own `build()` fails, or it is a system tool: use `endCall()` |
| `content_too_long` | error | The built `content` is over 50,000 characters |
| `invalid_visibility` | error | `visibility` is not an `Expr`, or uses `Expr.llm`: it must be a condition on dynamic variables |
| `folder_has_content` | error | A folder is given a trigger, or is referenced by `subProcedure` or a free-form `procedure()` |
| `folder_cycle` | error | A folder contains itself, directly or through another folder |
| `unknown_step` | error | `removeStep`, `insertAt` or `replaceStep` is given an index out of range |
| `unresolved_tool` / `unresolved_procedure` | error | `toJSON()` / `build()` without an id for a referenced object. Never reported by `validate()`. |
| `missing_tool_failure_handler` | warning | A `tool` step has no `onFailure`, so a failed call ends the conversation |
| `unknown_step_type` | warning | A loaded step's type has no verb in this SDK version; it round-trips but can't be edited |

`Agent.validate()` adds:

| Code | Severity | When |
|---|---|---|
| `duplicate_procedure_name` | error | Two different `Procedure` objects share a name |
| `invalid_procedure` | error | A procedure's own `validate()` fails. `path` is `procedures.<name>`. |
| `duplicate_folder_member` | error | A procedure is a member of two folders |
| `uncalled_sub_procedure` | warning | A procedure has no trigger and nothing references it |

## Portability

- **The visibility call may not be in a generated client.** When the reference implementation was written, the JS SDK's generated client had no `PATCH …/procedures/{id}/visibility`, so it sends that request through the client's own transport. An SDK whose generated client has the endpoint should call it instead.
- **A step's `constant_value` is opaque.** Everything that walks steps for `tool_id` and `procedure_id` (loading, resolving ids, collecting the tools to attach or fetch) skips the inside of a schema override's `constant_value`: it is the user's data, even when it looks like a step.
- **`fromJSON` takes the client's response objects too.** An SDK whose client returns models with other key names than the API's (camelCase `procedureId`, `folderParentId`) converts them to API JSON first, so the folder isn't lost and response metadata stays out of the config.

The workflow spec's rules apply. Procedure-specific notes:

1. **`otherwise`, not `else`**, which is reserved everywhere. `when` is the workflow builder's name and has the same Kotlin caveat.
2. **Arms and handlers are callbacks**, as in `onResult`. Go passes `func(*StepList)`; Rust takes `impl FnOnce(&mut StepList)`.
3. **A `Tool` or `Procedure` object and its id are separate verbs** (`tool` / `toolById`, `subProcedure` / `subProcedureById`), because positional parameters have one fixed type.
4. **`translations` and `schemaOverrides` are maps**, emitted with sorted keys, so map order doesn't matter.
5. **`Ref` returns plain strings**, interpolated with the language's own string formatting. It takes ids only; objects go through the `tool()` and `procedure()` verbs, so no SDK needs a global registry to find the object behind a string.
6. **Python may use `with` blocks in place of the callbacks** (`with p.when(cond) as arm:`, `with p.tool(t).on_failure() as h:`), since a lambda holds one expression. It may also add a `@procedure` decorator as sugar over the constructors, as `@client_tool` is over `Tool.client`: the docstring is the free-form content, with `{name}` placeholders resolved to the tool or procedure of that name in the function's scope. Neither adds capability, and both must produce the same output as the builder.

## Fixtures

`fixtures/procedures/*.json`, run like the workflow fixtures.

```jsonc
{
  "name": "…", "description": "…",
  "procedure": { "structured": ["Cancel order", { "trigger": "…" }] },  // or "freeForm": [name, options], "folder": [name, members, options], or "from": <config>
  "load": { "tools": { "tool_1": "get_order" }, "procedures": { "agtprc_1": "Escalate" } },  // with "from": ids that stand for objects
  "ops": [ … ],
  "ids": { "tools": { "get_order": "tool_1" }, "procedures": { "Escalate": "agtprc_1" } },
  "expected": { … },            // toJSON(ids) output
  "expectedContent": "…",       // optional: the content string of build(ids)
  "errors": ["code", …]         // instead of "expected": sorted error codes
}
```

Each op is `{"op": "<verb>", "args": [ … ]}`.

- A tool argument is `{"tool": NAME}`: a minimal client tool of that name (`end_call` is the system tool). The same name is the same object.
- A procedure argument is `{"procedure": NAME, "kind"?: "freeForm" | "folder"}`: a minimal procedure of that name, structured by default, or the fixture's own procedure if the name is its own. `{"folder": [name, members, options]}` builds a folder. In `load.procedures`, a name starting `folder:` is a folder.
- Callback arguments are `{"steps": [ops]}`.
- Conditions are a string, `{"llm": text}`, `{"expr": <AST>}`, or `{"always": true}` for a condition that isn't allowed. `visibility` is an AST.
- Overrides are `{"constant": v}`, `{"variable": name}`, `{"llm": {"prompt"?}}` or `{"omit": true}`.
- Text arguments (`content`, `write`) are a string or a list of strings and by-id references: `{"toolId"}`, `{"kb"}`, `{"procedureId"}`, `{"systemTool"}`, `{"variable"}`.

The runner calls `validate()`, then `toJSON(ids)`. `errors` holds the codes of whichever fails first, so a fixture for the missing-id errors must otherwise be valid.

The fixtures cover the example above, every step type, both condition types, merging consecutive `when` calls, every override source, a failure handler with `retry`, free-form references of every kind, editing a loaded procedure, a folder with a nested folder, visibility on a folder and on a procedure, a byte-identical round-trip with an unknown step type and unknown fields, and every validation error. `fixtures/project/procedures/` is a project with procedures: one of each kind, a sub-procedure, a reference to a tool the project doesn't list, a folder with visibility, an unknown step type and an unknown config field. An implementation must load it, give back every file byte for byte, and push it to a server that already holds it without writing a procedure or a tool.

## Not yet covered

- **`invalid_schema_override`**: checking an override path against the `Tool` object's schema. The docs give one example path (`request_body.status`) and no grammar for query and path parameters or nested objects, so a local check could reject valid paths. The API rejects a wrong path at publish.
- Moving an existing procedure between folders. The API has no call for it.
- The `start_procedure` and `end_procedure` system tools, and the `start_procedure` workflow node. Both will take `Procedure` objects, resolved by `push` like tools.
- `procedure_ids` and `start_procedure_ids` in the conversation initiation data, including the limit of five start ids. They belong to the conversation session, not to the agent's config.
- Procedure `guardrails`, a list the draft response carries. A loaded value round-trips in files; `push` doesn't set it.
- A dry run. `POST /v1/convai/agents/{id}/drafts` validates structured procedures without publishing and could back one.
- Checking `{{variables}}` in instructions and expressions against declared dynamic variables.

## Spike findings

Checked on 2026-12-22 against a scratch agent in the US region, through the CLI (1.21.0). The agent and its tool were deleted afterwards.

| Question | Finding |
|---|---|
| Does `content` carry the trigger? | No. The trigger is the top-level field and `content` is `{ "steps": [...] }`, as the public docs say. A `trigger` key inside `content` is accepted, ignored, and dropped: the draft update returned the content rewritten without it. |
| Which steps may a failure handler hold? | `tell`, `sub_procedure` and `system_tool` (`end_call`) in a `fallback` all published. The docs are right; the narrower internal list is not. |
| Are procedure ids the same on every branch? | Yes. A branch created from main lists the same `procedure_id` and `version_id` values. |
| Where is the main branch id? | `main_branch_id`, on the create-agent response and on get-agent. A new agent has versioning and a main branch without asking. |
| Can a procedure be created with `name` and `type` only? | Yes, also with an empty body and with `type: "folder"`. Content stays `""` and nothing is validated until publish. |
| Does `include_procedure_generated_workflow_elements=false` round-trip? | Yes. It returned only the authored nodes (1 of 15). Pushing that workflow back kept all 15 compiled nodes. Pushing the workflow *with* the generated nodes back was also harmless: the API recompiled and did not turn them into authored nodes. |
| Is a visibility change a draft? | Yes. It sets `has_draft` and is published by the next agent update. |
| Can a draft be published selectively? | No. An entry in the `procedures` map without a `version_id` is rejected with `422`. |

Other behaviour the implementation must allow for:

- **Every agent update creates a new agent version**, including one with an empty body and nothing to publish. `push` must skip the request when nothing changed.
- **A procedure with a draft lists `version_id: null`**, even if it has been published, because the list shows drafts first.
- **A referenced procedure can't be removed.** `DELETE …/procedures/{id}` returns `400` while another procedure references it.
- **A staged removal leaves the list at once**, with no `has_draft` marker anywhere, so a removal staged by hand can't be detected before publishing.
- **Validation errors** arrive as `400` with `detail.status: "procedure_validation_failed"` and `detail.data.errors` keyed by procedure id. A path includes the step's type: `steps[0].ask.instruction`.
- **A draft carries a `guardrails` list**, which the API reference copy used for this spec doesn't describe.
- **The get-agent `workflow` has keys the update request doesn't list** (`analysis_settings`, `frames`, `subgraphs`, `version`). The CLI's request validation rejects them, so a workflow read from the API has to be reduced to `nodes`, `edges` and `prevent_subagent_loops` before it is sent back.

Confirmed by the TypeScript live test (2026-12-23), which pushes, re-pushes and pulls a scratch agent:

- **A `branch` step without `fallback` is accepted.**
- **Nested error paths** have the form the builder produces: `steps[1].tool_call.on_failure.fallback[0].tell.instruction` and `steps[2].branch.branches[0].steps[1].ask.instruction`.
- **Content and visibility come back as sent.** A second push of the same definition finds every procedure, the folder's visibility included, unchanged.
- **Pull writes the same procedure files a push does.**
- **An unchanged webhook tool was updated again on every push.** The API fills a stored tool with defaults, so a tool read back never equalled one built in code. Fixed in the tool comparison: `tool-spec.md`, "Comparing with the API". The fake server stores configs as sent, which is why the unit tests hadn't shown it.
- **Get-agent always returns a `workflow`**, even for an agent without one. With `include_procedure_generated_workflow_elements=false` it holds the start node and no edges.

Not checked: how another user's drafts behave. The spike had one user.

## Open questions

1. **Can the step schema be added to the OpenAPI spec?** Then step types generate in every SDK, loaded steps get real types, and this spec stops being the only definition of the format. Until then the public Structured procedures page is the source, and drift is a risk.
2. **Drafts are per user.** `push` writes drafts as the API key's owner and publishes every draft that user has on the branch. Step 6 refuses when it would publish that user's unrelated edits; confirm that is the wanted default. Selective publishing is not available, so there is no alternative that publishes only what `push` wrote.

## Rollout

The order is a live-API spike, the TypeScript SDK, a gate, the CLI, then the other seven SDKs.

1. **Spike. Done**; see "Spike findings".
2. **TypeScript SDK**, the reference implementation:
   - the builder and `Procedure.fromJSON` / `toJSON`, with the builder fixtures;
   - `Agent` integration, the project layout, `push` and `pull`, which produce `fixtures/project/`;
   - tests against a live agent.
3. **Gate: the TypeScript pull request is in a mergeable state.** Reviews usually find problems with the implementation, and each one fixed after porting has to be fixed again in every port. No work starts on the CLI or on any other SDK before this. Before the gate is passed:
   - review findings are fixed in the TypeScript SDK;
   - this spec and the fixtures are updated to match what review changed.
4. **CLI.** The project layout, validation, and `agents push` / `agents pull` with procedures, ported from the spec and fixtures as they stand after the gate. It is tested against a live agent and against the TypeScript SDK in both directions: a project written by one is pushed by the other, and a second push makes no request that writes. The CLI goes through its own review before step 5; a finding that changes the format or `push` / `pull` is fixed in the TypeScript SDK, the spec and the fixtures too.
5. **The other seven SDKs**, from the spec and fixtures as they stand after the CLI is mergeable:
   - first `Procedure.fromJSON` / `toJSON` and project load and save in all of them, so every SDK reads and writes what the CLI generates;
   - then the builder, which ports from fixtures alone;
   - then `push` / `pull`.
6. A "Procedures as code" docs page beside workflows and tools, covering the CLI and the SDKs.
