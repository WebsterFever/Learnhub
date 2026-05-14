import { Module } from '@nestjs/common';
import { QuizQuestionsController } from './quiz-questions.controller';
import { QuizQuestionsService } from './quiz-questions.service';

@Module({
  controllers: [QuizQuestionsController],
  providers: [QuizQuestionsService]
})
export class QuizQuestionsModule {}
