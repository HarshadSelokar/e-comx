import { Injectable } from "@nestjs/common";
import { InjectConnection } from "@nestjs/mongoose";
import { Connection } from "mongoose";

import { RedisService } from "../../cache/redis.service";

@Injectable()
export class HealthService {
  constructor(
    @InjectConnection() private readonly connection: Connection,
    private readonly redisService: RedisService,
  ) {}

  async check() {
    const mongoReady = this.connection.readyState === 1;
    const redisPing = await this.redisService.ping();

    return {
      status: mongoReady && redisPing === "PONG" ? "healthy" : "degraded",
      services: {
        mongodb: mongoReady ? "connected" : "disconnected",
        redis: redisPing === "PONG" ? "connected" : "disconnected",
      },
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}
