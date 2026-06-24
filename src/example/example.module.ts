import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExampleEntity } from './entities/example.entity';
import { ExampleRepository } from './repositories/example.repository';
import { ExampleService } from './example.service';

@Module({
  imports: [TypeOrmModule.forFeature([ExampleEntity])],
  providers: [ExampleRepository, ExampleService],
  exports: [ExampleRepository, ExampleService],
})
export class ExampleModule {}
