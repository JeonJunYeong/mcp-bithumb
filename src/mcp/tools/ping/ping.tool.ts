import { Injectable, Logger } from '@nestjs/common';
import type { CallToolResult, Tool } from '@modelcontextprotocol/sdk/types.js';
import { BaseTool } from '../base.tool';
import { PingInputSchema, type PingOutput } from './ping.dto';

/**
 * ping 툴 — 가장 단순한 MCP 툴 예제
 *
 * 새 툴을 만들 때 이 파일을 템플릿으로 사용하세요:
 *   1. 클래스명과 파일명을 변경한다.
 *   2. `definition`의 name·description·inputSchema를 수정한다.
 *   3. `execute`에 비즈니스 로직을 구현한다.
 *   4. dto 파일에서 Zod 스키마와 타입을 정의한다.
 */
@Injectable()
export class PingTool extends BaseTool {
  private readonly logger = new Logger(PingTool.name);

  get definition(): Tool {
    return {
      name: 'ping',
      description: 'MCP 서버 연결 상태를 확인하는 헬스체크 툴입니다. 입력 메시지를 그대로 되돌려 줍니다.',
      inputSchema: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            description: 'Echo할 메시지',
          },
        },
        required: ['message'],
      },
    };
  }

  async execute(args: Record<string, unknown>): Promise<CallToolResult> {
    const parsed = PingInputSchema.safeParse(args);

    if (!parsed.success) {
      const messages = parsed.error.errors
        .map((e) => `${e.path.join('.')}: ${e.message}`)
        .join(', ');
      this.logger.warn(`Invalid ping input: ${messages}`);
      return this.error(`Invalid input: ${messages}`);
    }

    const { message } = parsed.data;
    this.logger.debug(`Ping received: "${message}"`);

    const output: PingOutput = {
      pong: message,
      receivedAt: new Date().toISOString(),
    };

    return this.success(JSON.stringify(output, null, 2));
  }
}
