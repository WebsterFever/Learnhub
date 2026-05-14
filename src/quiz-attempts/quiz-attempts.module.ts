import { Module } from '@nestjs/common';
import { QuizAttemptsController } from './quiz-attempts.controller';
import { QuizAttemptsService } from './quiz-attempts.service';

@Module({
  controllers: [QuizAttemptsController],
  providers: [QuizAttemptsService]
})
export class QuizAttemptsModule {}
