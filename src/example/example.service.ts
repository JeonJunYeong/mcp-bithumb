import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ExampleEntity } from './entities/example.entity';
import { ExampleRepository } from './repositories/example.repository';

export interface CreateExampleDto {
  name: string;
  description?: string;
}

@Injectable()
export class ExampleService {
  private readonly logger = new Logger(ExampleService.name);

  constructor(private readonly exampleRepository: ExampleRepository) {}

  findAll(): Promise<ExampleEntity[]> {
    return this.exampleRepository.findAll();
  }

  async findOne(id: number): Promise<ExampleEntity> {
    const entity = await this.exampleRepository.findOne(id);
    if (!entity) throw new NotFoundException(`Example #${id} not found`);
    return entity;
  }

  async create(dto: CreateExampleDto): Promise<ExampleEntity> {
    const saved = await this.exampleRepository.create({
      name: dto.name,
      description: dto.description ?? null,
    });
    this.logger.log(`Created example: id=${saved.id}, name="${saved.name}"`);
    return saved;
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id); // 존재 여부 확인
    await this.exampleRepository.remove(id);
    this.logger.log(`Deleted example: id=${id}`);
  }
}
