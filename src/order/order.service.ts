import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class OrderService {
  private readonly logger = new Logger(OrderService.name);

  constructor() {}

  test() {
    return '내 이름은 니콜라스 석배 최야';
  }
}
