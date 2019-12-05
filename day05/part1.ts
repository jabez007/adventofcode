import { readFileSync } from "fs";
import { Intcode, parseProgram } from "../day02/intcode";

export function diagnose(text: string, system: number): number {
    const computer = new Intcode(parseProgram(text));
    const outputs = computer.run(system);
    const code = outputs.pop();
    if (code === undefined || outputs.some(value => value !== 0)) {
        throw new Error("Diagnostic checks failed");
    }
    return code;
}

if (require.main === module) {
    console.log(diagnose(readFileSync(0, "utf8"), 1));
}
