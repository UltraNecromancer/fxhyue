// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Command, type CommandContext, Declare } from "seyfert";

@Declare({
  name: "ping",
  description: "Reply with pong",
})
export default class PingCommand extends Command {
  run(ctx: CommandContext) {
    return ctx.write({ content: "Pong!" });
  }
}
