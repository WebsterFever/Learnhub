import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { MessagesModule } from './messages/messages.module';
import { CertificatesModule } from './certificates/certificates.module';
import { PaymentsModule } from './payments/payments.module';
import { ProgressModule } from './progress/progress.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { LessonsModule } from './lessons/lessons.module';
import { CoursesModule } from './courses/courses.module';
import { AuthModule } from './auth/auth.module';
import { NotesModule } from './notes/notes.module';
import { QuizzesModule } from './quizzes/quizzes.module';
import { QuizQuestionsModule } from './quiz-questions/quiz-questions.module';
import { QuizAttemptsModule } from './quiz-attempts/quiz-attempts.module';
import { CategoriesModule } from './categories/categories.module';
import { ReviewsModule } from './reviews/reviews.module';
import { ResourcesModule } from './resources/resources.module';
import { VideoProgressModule } from './video-progress/video-progress.module';
import { AssignmentsModule } from './assignments/assignments.module';
import { AssignmentSubmissionsModule } from './assignment-submissions/assignment-submissions.module';
import { CommentsModule } from './comments/comments.module';
import { AnnouncementsModule } from './announcements/announcements.module';
import { NotificationsModule } from './notifications/notifications.module';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { RefreshTokensModule } from './refresh-tokens/refresh-tokens.module';
import { CouponsModule } from './coupons/coupons.module';

@Module({
  imports: [
    UsersModule,
    AuthModule,
    CoursesModule,
    LessonsModule,
    EnrollmentsModule,
    ProgressModule,
    PaymentsModule,
    CertificatesModule,
    MessagesModule,
    NotesModule,
    QuizzesModule,
    QuizQuestionsModule,
    QuizAttemptsModule,
    CategoriesModule,
    ReviewsModule,
    ResourcesModule,
    VideoProgressModule,
    AssignmentsModule,
    AssignmentSubmissionsModule,
    CommentsModule,
    AnnouncementsModule,
    NotificationsModule,
    SubscriptionsModule,
    RefreshTokensModule,
    CouponsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
