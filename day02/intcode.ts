export function parseProgram(text: string): number[] {
    return text.trim().split(",").map(Number);
}

export class Intcode {
    private readonly memory: number[];
    private ip = 0;
    private relativeBase = 0;

    constructor(program: number[]) {
        this.memory = program.slice();
    }

    read(address: number): number {
        if (address < 0) throw new RangeError("Negative memory address");
        return this.memory[address] ?? 0;
    }

    write(address: number, value: number): void {
        if (address < 0) throw new RangeError("Negative memory address");
        if (!Number.isSafeInteger(value)) throw new RangeError("Inexact Intcode value");
        this.memory[address] = value;
    }

    private address(offset: number, writing = false): number {
        const mode = Math.floor(this.read(this.ip) / 10 ** (offset + 1)) % 10;
        const slot = this.ip + offset;
        if (mode === 0) return this.read(slot);
        if (mode === 1 && !writing) return slot;
        if (mode === 2) return this.relativeBase + this.read(slot);
        throw new Error("Invalid parameter mode " + mode);
    }

    private parameter(offset: number): number {
        return this.read(this.address(offset));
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
                    this.write(this.address(3, true), opcode === 1 ? a + b : a * b);
                    this.ip += 4;
                    break;
                }
                case 3: {
                    const input = inputs.shift();
                    if (input === undefined) throw new Error("Missing Intcode input");
                    this.write(this.address(1, true), input);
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
                    this.write(this.address(3, true), Number(result));
                    this.ip += 4;
                    break;
                }
                case 9:
                    this.relativeBase += this.parameter(1);
                    this.ip += 2;
                    break;
                case 99: return undefined;
                default: throw new Error("Unknown opcode " + opcode);
            }
        }
    }
}
