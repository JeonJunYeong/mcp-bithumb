import { LoggerService } from '@nestjs/common';

export class McpLogger implements LoggerService {
  log(message: string) {
    process.stderr.write(`[LOG] ${message}\n`);
  }
  error(message: string) {
    process.stderr.write(`[ERR] ${message}\n`);
  }
  warn(message: string) {
    process.stderr.write(`[WARN] ${message}\n`);
  }
  debug(message: string) {
    process.stderr.write(`[DBG] ${message}\n`);
  }
  verbose(message: string) {
    process.stderr.write(`[VRB] ${message}\n`);
  }
}
