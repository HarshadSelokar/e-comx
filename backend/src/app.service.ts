import { Injectable } from "@nestjs/common";

@Injectable()
export class AppService {
  getInfo() {
    return {
      name: "E-Com API",
      version: "1.0.0",
      environment: process.env.NODE_ENV ?? "development",
    };
  }
}
