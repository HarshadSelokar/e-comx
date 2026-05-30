import { Controller, Get } from "@nestjs/common";

import { ResponseMessage } from "../../common/decorators/response-message.decorator";

import { HealthService } from "./health.service";

@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ResponseMessage("Service is healthy")
  checkHealth() {
    return this.healthService.check();
  }
}
