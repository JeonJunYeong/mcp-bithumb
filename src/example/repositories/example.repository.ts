import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExampleEntity } from '../entities/example.entity';

@Injectable()
export class ExampleRepository {
  constructor(
    @InjectRepository(ExampleEntity)
    private readonly repository: Repository<ExampleEntity>,
  ) {}

  findAll(): Promise<ExampleEntity[]> {
    return this.repository.find({ where: { isActive: true } });
  }

  findOne(id: number): Promise<ExampleEntity | null> {
    return this.repository.findOne({ where: { id } });
  }

  create(data: Pick<ExampleEntity, 'name' | 'description'>): Promise<ExampleEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async remove(id: number): Promise<void> {
    await this.repository.delete(id);
  }
}
