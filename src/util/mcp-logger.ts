import { LoggerService } from '@nestjs/common';

export class McpLogger implements LoggerService {
  log(message: string) {
    process.stderr.write(`[LOG] ${message}\n`);
  }

  error(message: string) {
    process.stderr.write(`[ERROR] ${message}\n`);
  }

  warn(message: string) {
    process.stderr.write(`[WARN] ${message}\n`);
  }
}
