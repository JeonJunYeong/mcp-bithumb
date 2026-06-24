import { Module } from '@nestjs/common';
import { OrderService } from './order.service';

@Module({
  imports: [],
  providers: [OrderService],
  exports: [OrderService],
})
export class OrderModule {}
