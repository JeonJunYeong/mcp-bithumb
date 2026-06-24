import { Logger, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { resolve } from 'path';
import appConfig from './config/app.config';
import databaseConfig from './config/database.config';
import { McpModule } from './mcp/mcp.module';
import { DatabaseModule } from './database/database.module';
import { ExampleModule } from './example/example.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig],
      envFilePath: [
        resolve(__dirname, '../.env'),
        resolve(__dirname, '../.env.local'),
      ],
    }),
    DatabaseModule,
    ExampleModule,
    McpModule,
  ],
  providers: [Logger],
})
export class AppModule {}
