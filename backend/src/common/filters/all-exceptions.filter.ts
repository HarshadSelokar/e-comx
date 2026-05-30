import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus, Inject, LoggerService } from "@nestjs/common";
import { WINSTON_MODULE_NEST_PROVIDER } from "nest-winston";

import { getRequestPath } from "../utils/request.util";

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(@Inject(WINSTON_MODULE_NEST_PROVIDER) private readonly logger: LoggerService) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const context = host.switchToHttp();
    const response = context.getResponse();
    const request = context.getRequest();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const payload = exception instanceof HttpException ? exception.getResponse() : null;

    const message =
      typeof payload === "string"
        ? payload
        : Array.isArray((payload as { message?: unknown })?.message)
          ? ((payload as { message?: string[] }).message ?? ["Unexpected error"]).join(", ")
          : (payload as { message?: string } | null)?.message ?? (exception instanceof Error ? exception.message : "Unexpected error");

    this.logger.error(message, exception instanceof Error ? exception.stack : undefined, "AllExceptionsFilter");

    response.status(status).json({
      success: false,
      statusCode: status,
      message,
      path: getRequestPath(request),
      timestamp: new Date().toISOString(),
    });
  }
}
