import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { JsonPlaceholderController } from './jsonplaceholder/jsonplaceholder.controller';
import { JsonPlaceholderService } from './jsonplaceholder/jsonplaceholder.service';

@Module({
  controllers: [AppController, JsonPlaceholderController],
  providers: [JsonPlaceholderService],
})
export class AppModule {}
