import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { McpService } from './mcp/mcp.service';
import { McpLogger } from './util/mcp-logger';

process.on('unhandledRejection', (reason) => {
  process.stderr.write(`[UnhandledRejection] ${String(reason)}\n`);
});

process.on('uncaughtException', (error) => {
  process.stderr.write(`[UncaughtException] ${String(error)}\n`);
});

async function bootstrap(): Promise<void> {
  const transport = process.env.TRANSPORT ?? 'stdio';
  const port = parseInt(process.env.PORT ?? '3000', 10);

  if (transport === 'http') {
    const app = await NestFactory.create(AppModule, {
      logger: ['error', 'warn', 'log', 'debug'],
    });

    app.enableCors();
    await app.listen(port);

    const logger = new Logger('Bootstrap');
    logger.log(`MCP HTTP Server running at http://localhost:${port}/mcp`);
    return;
  }

  // stdio 모드: NestFactory 호출 전에 Logger를 가로채 모든 출력을 stderr로 리다이렉트
  // (logger: false 옵션은 첫 번째 시작 메시지를 막지 못함)
  Logger.overrideLogger({
    log: (msg: string) => process.stderr.write(`[Nest:log] ${msg}\n`),
    warn: (msg: string) => process.stderr.write(`[Nest:warn] ${msg}\n`),
    error: (msg: string) => process.stderr.write(`[Nest:error] ${msg}\n`),
    debug: () => {},
    verbose: () => {},
    fatal: (msg: string) => process.stderr.write(`[Nest:fatal] ${msg}\n`),
  });

  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: new McpLogger(),
  });

  process.stderr.write(
    `[ENV] DB_TYPE=${process.env.DB_TYPE ?? '(not set)'}` +
      ` DB_HOST=${process.env.DB_HOST ?? '(not set)'}` +
      ` DB_PORT=${process.env.DB_PORT ?? '(not set)'}` +
      ` DB_NAME=${process.env.DB_NAME ?? '(not set)'}` +
      ` DB_USERNAME=${process.env.DB_USERNAME ?? '(not set)'}\n`,
  );

  const mcpService = app.get(McpService);
  await mcpService.start();
}

bootstrap().catch((error: unknown) => {
  process.stderr.write(`Fatal error: ${String(error)}\n`);
  process.exit(1);
});
