import { readFileSync } from "fs";

export function orbitMap(text: string): Map<string, string> {
    const parents = new Map<string, string>();
    for (const line of text.trim().split(/\r?\n/)) {
        const [parent, child] = line.split(")");
        parents.set(child, parent);
    }
    return parents;
}

export function* ancestors(parents: Map<string, string>, object: string) {
    let parent = parents.get(object);
    while (parent !== undefined) {
        yield parent;
        parent = parents.get(parent);
    }
}

if (require.main === module) {
    const parents = orbitMap(readFileSync(0, "utf8"));
    let total = 0;
    for (const object of parents.keys()) {
        for (const _ of ancestors(parents, object)) total++;
    }
    console.log(total);
}
