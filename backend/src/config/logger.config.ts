import { utilities as nestWinstonUtilities } from "nest-winston";
import { format, transports } from "winston";

export function createWinstonOptions() {
  return {
    level: process.env.LOG_LEVEL ?? "info",
    format: format.combine(
      format.timestamp(),
      format.errors({ stack: true }),
      nestWinstonUtilities.format.nestLike("E-Com API", {
        colors: false,
        prettyPrint: true,
      }),
    ),
    transports: [new transports.Console()],
  };
}
