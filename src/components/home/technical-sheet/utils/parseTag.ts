export function parseTag(raw: string): { text: string; tag: string | null } {
    const match = raw.match(/^(.*?)\s*\(([^)]+)\)\s*$/);

    if (!match) {
        return {
            text: raw,
            tag: null,
        };
    }

    return {
        text: match[1].trim(),
        tag: match[2].trim(),
    };
}
