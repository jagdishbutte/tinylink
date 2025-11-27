export type Link = {
    code: string;
    url: string;
    clicks: number;
    last_clicked: string | null; // ISO string or null
    created_at: string; // ISO
};

const STORAGE_KEY = "tinylink_links_v1";

function readStore(): Link[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        return JSON.parse(raw) as Link[];
    } catch {
        return [];
    }
}

function writeStore(list: Link[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function generateCode(): string {
    const chars =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    const len = 6;
    let out = "";
    for (let i = 0; i < len; i++)
        out += chars[Math.floor(Math.random() * chars.length)];
    return out;
}

export async function listLinks(): Promise<Link[]> {
    // simulate network latency
    await new Promise((r) => setTimeout(r, 120));
    return readStore();
}

export async function createLink(
    url: string,
    code?: string
): Promise<{ ok: boolean; error?: string; link?: Link }> {
    await new Promise((r) => setTimeout(r, 150));
    const current = readStore();

    // normalize code
    if (code) code = code.trim();

    // check duplicate code
    let finalCode = code;
    if (finalCode) {
        if (current.find((l) => l.code === finalCode)) {
            return { ok: false, error: "Code already exists" };
        }
        if (!/^[A-Za-z0-9]{6,8}$/.test(finalCode)) {
            return { ok: false, error: "Code must match [A-Za-z0-9]{6,8}" };
        }
    } else {
        // generate unique code
        let tries = 0;
        do {
            finalCode = generateCode();
            tries++;
            if (tries > 10)
                return { ok: false, error: "Failed to generate unique code" };
        } while (current.find((l) => l.code === finalCode));
    }

    const now = new Date().toISOString();
    const newLink: Link = {
        code: finalCode!,
        url,
        clicks: 0,
        last_clicked: null,
        created_at: now,
    };

    current.unshift(newLink);
    writeStore(current);
    return { ok: true, link: newLink };
}

export async function deleteLink(
    code: string
): Promise<{ ok: boolean; error?: string }> {
    await new Promise((r) => setTimeout(r, 120));
    const current = readStore();
    const idx = current.findIndex((l) => l.code === code);
    if (idx === -1) return { ok: false, error: "Not found" };
    current.splice(idx, 1);
    writeStore(current);
    return { ok: true };
}

export async function getLink(code: string): Promise<Link | null> {
    await new Promise((r) => setTimeout(r, 100));
    const current = readStore();
    return current.find((l) => l.code === code) ?? null;
}

// optional: increment click (used later by backend)
export async function incrementClick(
    code: string
): Promise<{ ok: boolean; error?: string; link?: Link }> {
    await new Promise((r) => setTimeout(r, 50));
    const current = readStore();
    const idx = current.findIndex((l) => l.code === code);
    if (idx === -1) return { ok: false, error: "Not found" };
    current[idx].clicks += 1;
    current[idx].last_clicked = new Date().toISOString();
    writeStore(current);
    return { ok: true, link: current[idx] };
}
