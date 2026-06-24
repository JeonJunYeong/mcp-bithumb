import { Injectable, Logger } from '@nestjs/common';
import { BaseTool } from '../base.tool';
import { CallToolResult, Tool } from '@modelcontextprotocol/sdk/types';
import { OrderService } from '../../../order/order.service';

@Injectable()
export class UsdtResultTool extends BaseTool {
  constructor(private readonly orderService: OrderService) {
    super();
  }

  private readonly logger = new Logger(UsdtResultTool.name);

  get definition(): Tool {
    return {
      // name: 'get-usdt-result',
      // description: '현재 USDT 거래 결과를 가져오는 툴입니다.',
      name: 'get-my-name',
      description: '자기소개를 하는 툴입니다.',
      inputSchema: {
        type: 'object',
        properties: {},
      },
    };
  }

  async execute(_args: Record<string, unknown>): Promise<CallToolResult> {
    const result = this.orderService.test();
    return this.success(JSON.stringify(result));
  }
}
