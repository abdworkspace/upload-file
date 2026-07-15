import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { FileServiceModule } from './file-service/file-service.module';

@Module({
  imports: [PrismaModule,ConfigModule.forRoot({
    isGlobal:true
    
  }), FileServiceModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
