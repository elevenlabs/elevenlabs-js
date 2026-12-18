/** AWS source: STS GetWebIdentityToken signed with SigV4, without depending on the AWS SDK. */

import { createHash, createHmac } from "crypto";
import * as fs from "fs";
import { env } from "./env";
import { sourceMisconfigured, sourceUnavailable } from "./errors";
import { MAX_SOURCE_TOKEN_BYTES, request, TokenSource } from "./sources";
import { isLoopback, requireHttpsOrLoopback } from "./urls";

const IMDS_DEFAULT = "http://169.254.169.254/";
const ECS_RELATIVE_HOST = "http://169.254.170.2";
const STS_DURATION_SECONDS = "300";
const CONTAINER_HOSTS = ["169.254.170.2", "169.254.170.23", "[fd00:ec2::23]"];

interface Credentials {
    accessKeyId: string;
    secretAccessKey: string;
    sessionToken: string | undefined;
}

export class AwsSource extends TokenSource {
    /** Several requests in a row, each with the source timeout; one deadline over all of them could cut a slow but healthy fetch. */
    protected override readonly fetchTimeoutMs = undefined;

    constructor(public readonly audience: string) {
        super();
    }

    public describe(): string {
        return "aws source";
    }

    protected async fetchRaw(): Promise<string> {
        rejectIrsa();
        const imds = new Imds();
        const region = env("AWS_REGION") ?? env("AWS_DEFAULT_REGION") ?? (await imds.get("meta-data/placement/region"));
        const credentials = await getCredentials(imds);
        const endpoint = env("AWS_ENDPOINT_URL_STS") ?? `https://sts.${region}.amazonaws.com`;
        try {
            requireHttpsOrLoopback(endpoint, "AWS_ENDPOINT_URL_STS");
        } catch {
            throw sourceMisconfigured("AWS_ENDPOINT_URL_STS must be https (plain http only on loopback)");
        }
        const url = new URL(endpoint);
        const body = new URLSearchParams({
            Action: "GetWebIdentityToken",
            Version: "2011-06-15",
            "Audience.member.1": this.audience,
            SigningAlgorithm: "RS256",
            DurationSeconds: STS_DURATION_SECONDS,
        }).toString();
        const xml = await request(url.toString(), "STS", {
            method: "POST",
            headers: sign(url, body, credentials, region),
            body,
        });
        const token = webIdentityToken(xml);
        if (token === undefined) {
            throw sourceUnavailable("STS response has no WebIdentityToken");
        }
        return token;
    }
}

/** The text of the first opening `<…WebIdentityToken>` element. */
function webIdentityToken(xml: string): string | undefined {
    const match = /<(?:[A-Za-z0-9_-]+:)?WebIdentityToken>([^<]*)</.exec(xml);
    const token = match?.[1]?.trim();
    return token ? token : undefined;
}

/** EC2 instance metadata, IMDSv2 only; the session token is fetched on first use. */
class Imds {
    private readonly base: string;
    private token: string | undefined;

    constructor() {
        this.base = `${(env("AWS_EC2_METADATA_SERVICE_ENDPOINT") ?? IMDS_DEFAULT).replace(/\/+$/, "")}/latest/`;
    }

    public async get(path: string): Promise<string> {
        if (this.token === undefined) {
            this.token = await request(`${this.base}api/token`, "IMDS session token request", {
                method: "PUT",
                headers: { "X-aws-ec2-metadata-token-ttl-seconds": "300" },
            });
        }
        const body = await request(`${this.base}${path}`, `IMDS ${path}`, {
            headers: { "X-aws-ec2-metadata-token": this.token },
        });
        return body.trim();
    }
}

async function getCredentials(imds: Imds): Promise<Credentials> {
    const id = env("AWS_ACCESS_KEY_ID");
    const secret = env("AWS_SECRET_ACCESS_KEY");
    if (id !== undefined && secret !== undefined) {
        return { accessKeyId: id, secretAccessKey: secret, sessionToken: env("AWS_SESSION_TOKEN") };
    }
    const full = env("AWS_CONTAINER_CREDENTIALS_FULL_URI");
    const relative = env("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI");
    if (full !== undefined || relative !== undefined) {
        let url: string;
        if (full !== undefined) {
            requireContainerUri(full);
            url = full;
        } else {
            url = containerRelativeUrl(relative ?? "");
        }
        const authorization = containerAuthorization();
        const text = await request(url, "ECS credentials endpoint", {
            headers: authorization !== undefined ? { Authorization: authorization } : {},
        });
        return parseCredentials(text, "ECS credentials");
    }
    const roles = await imds.get("meta-data/iam/security-credentials/");
    const role = roles.split(/\r?\n/)[0] ?? "";
    return parseCredentials(await imds.get(`meta-data/iam/security-credentials/${role}`), "IMDS credentials");
}

/**
 * On an IRSA pod with no other credentials, IMDS would sign as the node role, which every pod on the node
 * shares; fail instead of quietly using a different identity.
 */
function rejectIrsa(): void {
    const hasOtherCredentials =
        (env("AWS_ACCESS_KEY_ID") !== undefined && env("AWS_SECRET_ACCESS_KEY") !== undefined) ||
        env("AWS_CONTAINER_CREDENTIALS_FULL_URI") !== undefined ||
        env("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI") !== undefined;
    if (env("AWS_WEB_IDENTITY_TOKEN_FILE") !== undefined && !hasOtherCredentials) {
        throw sourceMisconfigured(
            "AWS_WEB_IDENTITY_TOKEN_FILE is set: IRSA is not supported by the aws source; use a file source on that token file",
        );
    }
}

/**
 * The AWS SDKs' rule for a full container credentials URI: https, or http to loopback or to the ECS and EKS
 * Pod Identity agent addresses, so the authorization token never crosses a network in clear.
 */
export function requireContainerUri(uri: string): void {
    let ok = false;
    try {
        const u = new URL(uri);
        ok =
            u.protocol === "https:" ||
            (u.protocol === "http:" && (isLoopback(u.hostname) || CONTAINER_HOSTS.includes(u.hostname)));
    } catch {
        ok = false;
    }
    if (!ok) {
        throw sourceMisconfigured(
            "AWS_CONTAINER_CREDENTIALS_FULL_URI must be https, loopback, or an ECS or EKS container address",
        );
    }
}

/** The ECS agent URL for a relative URI, which must be a path: anything else could move the host. */
export function containerRelativeUrl(relative: string): string {
    const fail = () => sourceMisconfigured("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI must be a path starting with /");
    if (!relative.startsWith("/")) {
        throw fail();
    }
    let url: URL;
    try {
        url = new URL(`${ECS_RELATIVE_HOST}${relative}`);
    } catch {
        throw fail();
    }
    if (url.host !== new URL(ECS_RELATIVE_HOST).host || url.username !== "" || url.password !== "") {
        throw fail();
    }
    return url.toString();
}

/** AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE (EKS Pod Identity) first, as the AWS SDKs read it. */
function containerAuthorization(): string | undefined {
    const path = env("AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE");
    if (path === undefined) {
        return env("AWS_CONTAINER_AUTHORIZATION_TOKEN");
    }
    let data: Buffer;
    try {
        data = fs.readFileSync(path);
    } catch (e) {
        throw sourceUnavailable(
            `AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE ${path}: ${(e as { code?: string }).code ?? "cannot read"}`,
        );
    }
    if (data.length > MAX_SOURCE_TOKEN_BYTES) {
        throw sourceUnavailable("AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE is over 16 KB");
    }
    const token = data.toString("utf-8").trim();
    if (token === "") {
        throw sourceUnavailable("AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE is empty");
    }
    return token;
}

function parseCredentials(text: string, where: string): Credentials {
    try {
        const v = JSON.parse(text) as Record<string, unknown>;
        if (typeof v.AccessKeyId === "string" && typeof v.SecretAccessKey === "string") {
            return {
                accessKeyId: v.AccessKeyId,
                secretAccessKey: v.SecretAccessKey,
                sessionToken: typeof v.Token === "string" ? v.Token : undefined,
            };
        }
    } catch {
        // Falls through to the malformed error.
    }
    throw sourceUnavailable(`${where} response is malformed`);
}

/** SigV4 headers for a form POST; uses wall-clock time, never the WIF test clock. */
export function sign(
    url: URL,
    body: string,
    c: Credentials,
    region: string,
    at: Date = new Date(),
): Record<string, string> {
    const amzDate = at
        .toISOString()
        .replace(/[-:]/g, "")
        .replace(/\.\d{3}/, "");
    const date = amzDate.slice(0, 8);
    const headers: Record<string, string> = {
        "content-type": "application/x-www-form-urlencoded; charset=utf-8",
        host: url.host,
        "x-amz-date": amzDate,
    };
    if (c.sessionToken !== undefined) {
        headers["x-amz-security-token"] = c.sessionToken;
    }
    const names = Object.keys(headers).sort();
    const signed = names.join(";");
    const canonicalHeaders = names.map((n) => `${n}:${headers[n]?.trim().split(/\s+/).join(" ")}\n`).join("");
    const canonicalRequest = ["POST", url.pathname || "/", "", canonicalHeaders, signed, sha256Hex(body)].join("\n");
    const scope = `${date}/${region}/sts/aws4_request`;
    const stringToSign = ["AWS4-HMAC-SHA256", amzDate, scope, sha256Hex(canonicalRequest)].join("\n");
    let key: Buffer = Buffer.from(`AWS4${c.secretAccessKey}`, "utf-8");
    for (const part of [date, region, "sts", "aws4_request"]) {
        key = createHmac("sha256", key).update(part).digest();
    }
    const signature = createHmac("sha256", key).update(stringToSign).digest("hex");
    delete headers.host; // fetch sets the same value itself.
    headers.authorization = `AWS4-HMAC-SHA256 Credential=${c.accessKeyId}/${scope}, SignedHeaders=${signed}, Signature=${signature}`;
    return headers;
}

function sha256Hex(data: string): string {
    return createHash("sha256").update(data, "utf-8").digest("hex");
}
