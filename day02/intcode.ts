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

    run(): void {
        while (this.read(this.ip) !== 99) {
            const opcode = this.read(this.ip);
            const left = this.read(this.read(this.ip + 1));
            const right = this.read(this.read(this.ip + 2));
            const destination = this.read(this.ip + 3);

            switch (opcode) {
                case 1: this.write(destination, left + right); break;
                case 2: this.write(destination, left * right); break;
                default: throw new Error("Unknown opcode " + opcode);
            }
            this.ip += 4;
        }
    }
}
