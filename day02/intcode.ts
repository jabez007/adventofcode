export function parseProgram(text: string): number[] {
    return text.trim().split(",").map(Number);
}

export class Intcode {
    private readonly memory: number[];
    private ip = 0;

    constructor(program: number[]) {
        this.memory = program.slice();
    }

    read(address: number): number {
        return this.memory[address] ?? 0;
    }

    write(address: number, value: number): void {
        this.memory[address] = value;
    }

    private parameter(offset: number): number {
        const mode = Math.floor(this.read(this.ip) / 10 ** (offset + 1)) % 10;
        const value = this.read(this.ip + offset);
        if (mode === 0) return this.read(value);
        if (mode === 1) return value;
        throw new Error("Unknown parameter mode " + mode);
    }

    run(...inputs: number[]): number[] {
        const outputs: number[] = [];
        let output: number | undefined;
        while ((output = this.nextOutput(inputs)) !== undefined) {
            outputs.push(output);
        }
        return outputs;
    }

    // Resume at the saved instruction pointer and consume only the inputs needed.
    nextOutput(inputs: number[]): number | undefined {
        while (true) {
            const opcode = this.read(this.ip) % 100;
            switch (opcode) {
                case 1:
                case 2: {
                    const a = this.parameter(1);
                    const b = this.parameter(2);
                    this.write(this.read(this.ip + 3), opcode === 1 ? a + b : a * b);
                    this.ip += 4;
                    break;
                }
                case 3: {
                    const input = inputs.shift();
                    if (input === undefined) throw new Error("Missing Intcode input");
                    this.write(this.read(this.ip + 1), input);
                    this.ip += 2;
                    break;
                }
                case 4: {
                    const output = this.parameter(1);
                    this.ip += 2;
                    return output;
                }
                case 5:
                case 6: {
                    const nonzero = this.parameter(1) !== 0;
                    const jump = opcode === 5 ? nonzero : !nonzero;
                    this.ip = jump ? this.parameter(2) : this.ip + 3;
                    break;
                }
                case 7:
                case 8: {
                    const a = this.parameter(1);
                    const b = this.parameter(2);
                    const result = opcode === 7 ? a < b : a === b;
                    this.write(this.read(this.ip + 3), Number(result));
                    this.ip += 4;
                    break;
                }
                case 99: return undefined;
                default: throw new Error("Unknown opcode " + opcode);
            }
        }
    }
}
