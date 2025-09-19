export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;
type CommandsRegistry = Record<string, CommandHandler>
export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler) {
    if (!registry[cmdName]) {
        registry[cmdName] = handler
    }
}
export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]) {
    await registry[cmdName](cmdName, ...args)
}