import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import type { DatabaseConfig } from '../config/database.config';

/**
 * DatabaseModule
 *
 * TypeOrmModule.forRootAsync 를 통해 ConfigService 에서 DB 설정을 주입받아
 * 데이터소스를 초기화합니다.
 *
 * autoLoadEntities: true — TypeOrmModule.forFeature() 로 등록된 엔티티를
 * 자동으로 수집하므로, entities 배열을 직접 관리할 필요가 없습니다.
 */
@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const db = configService.get<DatabaseConfig>('database')!;

        process.stderr.write(
          `[DatabaseModule] Connecting → type=${db.type} host=${db.host} port=${db.port} database=${db.database} username=${db.username}\n`,
        );

        return {
          type: db.type,
          host: db.host,
          port: db.port,
          database: db.database,
          username: db.username,
          password: db.password,
          synchronize: db.synchronize,
          logging: db.logging,
          autoLoadEntities: true,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
