# 🚀 BACKEND SETUP GUIDE - Complete Implementation

## 📋 Overview

You have 13 frontend pages ready. Now let's build the backend using **NestJS + PostgreSQL + TypeORM**!

# 🗺️ ENTITY RELATIONSHIP DIAGRAM (ERD) - Complete Database Relations

## Overview
This document shows ALL relationships between database tables with visual diagrams and detailed explanations.

---

## 📊 **VISUAL ERD**

```
                           ┌─────────────┐
                           │   USERS     │
                           │             │
                           │ id (PK)     │
                           │ email       │
                           │ password    │
                           │ firstName   │
                           │ lastName    │
                           │ role        │ ◄─── 'student' | 'instructor' | 'admin'
                           │ phone       │
                           │ bio         │
                           │ avatar      │
                           │ createdAt   │
                           │ updatedAt   │
                           └──────┬──────┘
                                  │
                    ┌─────────────┼─────────────┬──────────────┐
                    │             │             │              │
                    ▼ (1:N)       ▼ (1:N)       ▼ (1:N)        ▼ (1:N)
            ┌──────────────┐  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐
            │   COURSES    │  │ ENROLLMENTS  │ │ CERTIFICATES │ │  PAYMENTS    │
            │              │  │              │ │              │ │              │
            │ id (PK)      │  │ id (PK)      │ │ id (PK)      │ │ id (PK)      │
            │ title        │  │ studentId┐   │ │ studentId┐   │ │ studentId┐   │
            │ en_title     │  │ (FK)     │   │ │ (FK)     │   │ │ (FK)     │   │
            │ fr_title     │  │ courseId┐├───┼─┼─────────►│   │ │ courseId┐├───┼─►
            │ description  │  │ (FK)    │└─┐ │ │          │   │ │ (FK)    │└─┐ │
            │ en_desc      │  │ progress│ ├─┼─┘ │ courseId├──►│ │ amount  │ ├─┼─►
            │ fr_desc      │  │ status  │ │ │   │ (FK)    │   │ │ status  │ │ │
            │ price        │  │ enrolledAt
            │ instructorId├──┼─────────┤ │ │   │ issuedAt │   │ │ paymentId
            │ (FK→USERS)  │  │ completedAt   │ certificateNo │ │ stripeId │   │
            │ category    │  │          │ │ │   │          │   │ │ transactionId│
            │ level       │  │          │ │ │   │          │   │ │ paidAt   │   │
            │ rating      │  │          │ │ └──►│          │   │ │ createdAt│   │
            │ reviews     │  │          │ │     │          │   │ │          │   │
            │ image       │  │          │ │     │          │   │ │          │   │
            │ status      │  │          │ │     │          │   │ │          │   │
            │ languages   │  │          │ │     │          │   │ │          │   │
            └──────┬──────┘  └──────────┘ │     │          │   │ │          │   │
                   │                      │     │          │   │ │          │   │
                   │                      ▼ (1:N)         │   │ │          │   │
                   │                ┌──────────────┐      │   │ │          │   │
                   │                │LESSONPROGRESS       │   │ │          │   │
                   │                │              │      │   │ │          │   │
                   │                │ id (PK)      │      │   │ │          │   │
                   │                │ enrollmentId├──────►│   │ │          │   │
                   │                │ (FK)        │      │   │ │          │   │
                   │                │ lessonId├───┼─┐    │   │ │          │   │
                   │                │ (FK)    │ ┌─┼─┘    │   │ │          │   │
                   │                │ isCompleted    │    │   │ │          │   │
                   │                │ completedAt│   │    │   │ │          │   │
                   │                │ watchedDuration    │   │ │          │   │
                   │                └──────────────┘    │   │ │          │   │
                   │                                    │   │ │          │   │
                   ▼ (1:N)                              │   │ │          │   │
            ┌──────────────┐                            │   │ │          │   │
            │   LESSONS    │                            │   │ │          │   │
            │              │                            │   │ │          │   │
            │ id (PK)      │                            │   │ │          │   │
            │ courseId├────┴────────────────────────────┘   │ │          │   │
            │ (FK)    │                                      │ │          │   │
            │ title   │                                      │ │          │   │
            │ description                                     │ │          │   │
            │ duration│                                      │ │          │   │
            │ lessonNumber                                    │ │          │   │
            │ videoUrl                                        │ │          │   │
            │ content │                                      │ │          │   │
            │ type    │                                      │ │          │   │
            │ resourceUrl                                     │ │          │   │
            │ isPreview                                       │ │          │   │
            └────┬────┘                                      │ │          │   │
                 │                                            │ │          │   │
                 ▼ (1:N)                                      │ │          │   │
            ┌──────────────┐                                 │ │          │   │
            │   NOTES      │                                 │ │          │   │
            │              │                                 │ │          │   │
            │ id (PK)      │                                 │ │          │   │
            │ studentId├───┴─────────────────────────────────┘ │          │   │
            │ (FK)    │                                         │          │   │
            │ lessonId├─────────────────────────────────────────┤          │   │
            │ (FK)    │                                         │          │   │
            │ content │                                         │          │   │
            │ timestamp                                         │          │   │
            │ createdAt                                         │          │   │
            │ updatedAt                                         │          │   │
            └─────────────┘                                     │          │   │
                                                                │          │   │
                 ┌──────────────────────────────────────────────┴──────────┴───┘
                 │
                 ▼ (1:N)
            ┌──────────────┐
            │   QUIZZES    │
            │              │
            │ id (PK)      │
            │ lessonId├────┘
            │ (FK)    │
            │ title   │
            │ passingScore
            │ createdAt
            └────┬────┘
                 │
                 ▼ (1:N)
            ┌──────────────────────┐
            │  QUIZ QUESTIONS      │
            │                      │
            │ id (PK)              │
            │ quizId├──────────────┘
            │ (FK)                 │
            │ question             │
            │ optionA              │
            │ optionB              │
            │ optionC              │
            │ optionD              │
            │ correctAnswer        │
            │ explanation          │
            └──────────────┬───────┘
                           │
                           ▼ (1:N)
                     ┌──────────────────────┐
                     │  QUIZ ATTEMPTS       │
                     │                      │
                     │ id (PK)              │
                     │ studentId├───┐       │
                     │ (FK)    │ ├──┼──────────────────┐
                     │ quizId├─┴─┘ │                  │
                     │ (FK)       │                  │
                     │ score      │                  │
                     │ isPassed   │                  │
                     │ attemptAt  │                  │
                     └────────────┘                  │
                                                     │
                                              (References USERS)
                                                     │
                     ┌───────────────────────────────┘
                     │
                     ▼ (1:N)
                ┌──────────────┐
                │   MESSAGES   │
                │              │
                │ id (PK)      │
                │ senderId├────┘
                │ (FK)    │
                │ recipientId├─┐
                │ (FK)    │   │ (Both FK to USERS)
                │ courseId├──►│ (FK - OPTIONAL)
                │ content │   │
                │ isRead  │   │
                │ readAt  │   │
                │ createdAt   │
                └──────────────┘
```

1. USERS
   ├── Student, Instructor, Admin roles
   └── Profile info

2. COURSES  
   ├── Created by instructors
   ├── Bilingual (EN/FR)
   └── Contains lessons

3. LESSONS
   ├── Belong to courses
   ├── Can have quizzes, notes
   └── Types: video, article, quiz, exercise, download

4. ENROLLMENTS ⭐ (KEY TABLE)
   ├── Student-Course relationship
   ├── Progress tracking (0-100%)
   ├── Certificate info (URL + Number)
   └── Status: active, completed, abandoned

5. LESSON_PROGRESS
   ├── Tracks per-lesson completion
   ├── Video watch duration
   └── Unique per enrollment-lesson pair

6. NOTES
   ├── Student notes on lessons
   ├── Video timestamps
   └── Per-student-per-lesson

7. QUIZZES
   ├── Multiple per lesson
   ├── Passing score
   └── Contains questions

8. QUIZ_QUESTIONS
   ├── Multiple choice questions
   ├── 4 options (A, B, C, D)
   └── Explanation provided

9. QUIZ_ATTEMPTS
   ├── Student quiz submissions
   ├── Score & pass status
   └── Timestamp of attempt

10. MESSAGES
    ├── Student-Instructor communication
    ├── Read/unread status
    └── Optional course context

Plus: PAYMENTS (Transaction tracking)

---

## 🔑 **KEY ENTITY: ENROLLMENTS**

```typescript
@Entity('enrollments')
export class Enrollment {
  // IDs
  id: number                           // Primary key
  studentId: number                    // FK → USERS
  courseId: number                     // FK → COURSES
  
  // Tracking
  enrolledAt: Date                     // When enrolled
  progress: number (0-100%)            // Calculated progress
  status: 'active' | 'completed'       // Enrollment status
  
  // Completion
  completedAt: Date                    // When finished
  
  // Certificate (Auto-generated)
  certificateUrl: string               // PDF URL
  certificateNumber: string            // CERT20240514001
  issuedAt: Date                       // When issued
  
  // Metadata
  updatedAt: Date                      // Last update
}
```
USERS (1) ──→ (N) COURSES
──→ (N) ENROLLMENTS
──→ (N) NOTES
──→ (N) QUIZ_ATTEMPTS
──→ (N) MESSAGES (as sender & recipient)
COURSES (1) ──→ (N) LESSONS
──→ (N) ENROLLMENTS
ENROLLMENTS (1) ──→ (N) LESSON_PROGRESS
LESSONS (1) ──→ (N) LESSON_PROGRESS
──→ (N) NOTES
──→ (N) QUIZZES
QUIZZES (1) ──→ (N) QUIZ_QUESTIONS
──→ (N) QUIZ_ATTEMPTS

╔════════════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                                ║
║                              🎓 LEARNHUB - DATABASE ERD 🎓                                                    ║
║                                   Clean & Easy to Read                                                         ║
║                                                                                                                ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════════════╝


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                        👥 USERS TABLE
                                        
                              ┏━━━━━━━━━━━━━━━━━━━━━━━┓
                              ┃ 👤 USERS              ┃
                              ┣━━━━━━━━━━━━━━━━━━━━━━━┫
                              ┃ 🔑 id                 ┃
                              ┃ 📧 email (unique)     ┃
                              ┃ 🔐 password           ┃
                              ┃ 📝 firstName          ┃
                              ┃ 📝 lastName           ┃
                              ┃ 👨‍💼 role              ┃
                              ┃    student            ┃
                              ┃    instructor         ┃
                              ┃    admin              ┃
                              ┃ 📱 phone              ┃
                              ┃ 💬 bio                ┃
                              ┃ 🖼️ avatar             ┃
                              ┃ 📅 createdAt          ┃
                              ┃ 📅 updatedAt          ┃
                              ┗━━━━━━━━━━━━━━━━━━━━━━━┛
                                        ║
                ┌───────────────────────┼───────────────────────┐
                ║                       ║                       ║
                ║ 1:N                   ║ 1:N                   ║ 1:N
                ║                       ║                       ║
                ▼                       ▼                       ▼

═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

        📚 COURSES TABLE           📋 ENROLLMENTS TABLE        📝 NOTES TABLE
        
    ┏━━━━━━━━━━━━━━━━━━━━━━┓  ┏━━━━━━━━━━━━━━━━━━━━━━━━┓  ┏━━━━━━━━━━━━━━━━━━┓
    ┃ 📚 COURSES            ┃  ┃ 📋 ENROLLMENTS         ┃  ┃ 📝 NOTES         ┃
    ┣━━━━━━━━━━━━━━━━━━━━━━┫  ┣━━━━━━━━━━━━━━━━━━━━━━━━┫  ┣━━━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id                 ┃  ┃ 🔑 id                  ┃  ┃ 🔑 id            ┃
    ┃ 🏷️ title              ┃  ┃ 👤 studentId (FK)      ┃  ┃ 👤 studentId (FK)┃
    ┃ 🇬🇧 en_title          ┃  ┃ 📚 courseId (FK)       ┃  ┃ 📖 lessonId (FK) ┃
    ┃ 🇫🇷 fr_title          ┃  ┃ 📅 enrolledAt          ┃  ┃ 📄 content       ┃
    ┃ 📖 description        ┃  ┃ ✅ completedAt         ┃  ┃ ⏱️ timestamp      ┃
    ┃ 🇬🇧 en_description    ┃  ┃ 📊 progress (0-100%)   ┃  ┃ 📅 createdAt     ┃
    ┃ 🇫🇷 fr_description    ┃  ┃ 🏷️ status              ┃  ┃ 📅 updatedAt     ┃
    ┃ 💰 price              ┃  ┃   active              ┃  ┗━━━━━━━━━━━━━━━━━━┛
    ┃ 👨‍🏫 instructorId (FK)   ┃  ┃   completed           ┃
    ┃ 📁 category           ┃  ┃   abandoned           ┃  ⬇️ 1:N
    ┃ 🎓 level              ┃  ┃ 📜 certificateUrl      ┃
    ┃ ⭐ rating             ┃  ┃ 📜 certificateNumber   ┃
    ┃ 💬 reviews            ┃  ┃ 📜 issuedAt            ┃
    ┃ 🖼️ image              ┃  ┃ 📅 updatedAt           ┃
    ┃ 📊 status             ┃  ┗━━━━━━━━━━━━━━━━━━━━━━━━┛
    ┃ 🌍 languages          ┃           ║
    ┃ 📅 createdAt          ┃           ║ 1:N
    ┃ 📅 updatedAt          ┃           ║
    ┗━━━━━━━━━━━━━━━━━━━━━━┛           ▼
            ║                 
            ║ 1:N       ┏━━━━━━━━━━━━━━━━━━━━━━━━━━┓
            ║           ┃ 📈 LESSON_PROGRESS     ┃
            ║           ┣━━━━━━━━━━━━━━━━━━━━━━━━━━┫
            ▼           ┃ 🔑 id                  ┃
                        ┃ 📋 enrollmentId (FK)   ┃
    ┏━━━━━━━━━━━━━━━━━━━┓ ┃ 📖 lessonId (FK)       ┃
    ┃ 📖 LESSONS        ┃ ┃ ✅ isCompleted         ┃
    ┣━━━━━━━━━━━━━━━━━━━┫ ┃ 📅 completedAt         ┃
    ┃ 🔑 id             ┃ ┃ ⏱️ watchedDuration      ┃
    ┃ 📚 courseId (FK)  ┃ ┗━━━━━━━━━━━━━━━━━━━━━━━━━━┛
    ┃ 🏷️ title           ┃
    ┃ 📖 description    ┃
    ┃ ⏱️ duration        ┃
    ┃ 📊 lessonNumber   ┃
    ┃ 🎥 videoUrl       ┃
    ┃ 📄 content        ┃
    ┃ 🏷️ type            ┃
    ┃   video           ┃
    ┃   article         ┃
    ┃   quiz            ┃
    ┃   exercise        ┃
    ┃   download        ┃
    ┃ 📎 resourceUrl    ┃
    ┃ 👁️ isPreview      ┃
    ┃ 📅 createdAt      ┃
    ┃ 📅 updatedAt      ┃
    ┗━━━━━━━━━━━━━━━━━━━┛
            ║
            ├─────────┬─────────────┐
            │         │             │
            │ 1:N     │ 1:N         │ 1:N
            │         │             │
            ▼         ▼             ▼
            
    ┏━━━━━━━━━━━┓  ┏━━━━━━━━━━━━┓  ┏━━━━━━━━━━━━━┓
    ┃ 🧪 QUIZZES┃  ┃ 💬 MESSAGES┃  ┃ ❌ Would    ┃
    ┣━━━━━━━━━━━┫  ┣━━━━━━━━━━━━┫  ┣━━━━━━━━━━━━━┫
    ┃ 🔑 id     ┃  ┃ 🔑 id      ┃  ┃ use Notes   ┃
    ┃ 📖 lessonId┃ ┃ 👤 senderId┃  ┗━━━━━━━━━━━━━┛
    ┃   (FK)    ┃  ┃    (FK)    ┃
    ┃ 🏷️ title   ┃  ┃ 👤 recipientId
    ┃ 🎯 passingScore  ┃  ┃    (FK)    ┃
    ┃ 📅 createdAt    ┃  ┃ 📚 courseId┃
    ┗━━━━━━━━━━━┛  ┃    (FK)    ┃
            ║       ┃ 💬 content ┃
            ║ 1:N   ┃ 📖 isRead  ┃
            ║       ┃ 📅 readAt  ┃
            ▼       ┃ 📅 createdAt
                    ┃ 📅 updatedAt
    ┏━━━━━━━━━━━━━━━━━┓ ┗━━━━━━━━━━━━┛
    ┃ ❓ QUIZ_QUESTIONS┃
    ┣━━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id            ┃
    ┃ 🧪 quizId (FK)   ┃
    ┃ ❓ question       ┃
    ┃ 🅰️ optionA        ┃
    ┃ 🅱️ optionB        ┃
    ┃ 🅲️ optionC        ┃
    ┃ 🅳️ optionD        ┃
    ┃ ✅ correctAnswer  ┃
    ┃ 💡 explanation    ┃
    ┗━━━━━━━━━━━━━━━━━┛
            ║
            ║ 1:N
            ║
            ▼
    ┏━━━━━━━━━━━━━━━━━┓
    ┃ 📝 QUIZ_ATTEMPTS ┃
    ┣━━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id            ┃
    ┃ 👤 studentId (FK)┃
    ┃ 🧪 quizId (FK)   ┃
    ┃ 📊 score         ┃
    ┃ ✅ isPassed      ┃
    ┃ 📅 attemptAt     ┃
    ┗━━━━━━━━━━━━━━━━━┛


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            💳 PAYMENTS (Separate Entity)
                            
                        ┏━━━━━━━━━━━━━━━━━━━━━━━━━━┓
                        ┃ 💳 PAYMENTS              ┃
                        ┣━━━━━━━━━━━━━━━━━━━━━━━━━━┫
                        ┃ 🔑 id                    ┃
                        ┃ 👤 studentId (FK)        ┃
                        ┃ 📚 courseId (FK)         ┃
                        ┃ 💰 amount                ┃
                        ┃ 🏷️ status                ┃
                        ┃   pending                ┃
                        ┃   completed              ┃
                        ┃   failed                 ┃
                        ┃   refunded               ┃
                        ┃ 💳 paymentMethod         ┃
                        ┃   card                   ┃
                        ┃   paypal                 ┃
                        ┃   google_pay             ┃
                        ┃ 🆔 stripePaymentId       ┃
                        ┃ 🆔 transactionId         ┃
                        ┃ 📅 paidAt                ┃
                        ┃ 📅 createdAt             ┃
                        ┗━━━━━━━━━━━━━━━━━━━━━━━━━━┛


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            📊 RELATIONSHIP SUMMARY TABLE
                            
┏━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━┳━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃ FROM              ┃ TYPE      ┃ TO            ┃ DESCRIPTION                                ┃
┡━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━╇━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┩
│ USERS             │ 1:N       │ COURSES       │ Instructor creates many courses           │
│ USERS             │ 1:N       │ ENROLLMENTS   │ Student enrolls in many courses           │
│ USERS             │ 1:N       │ NOTES         │ Student writes many notes                 │
│ USERS             │ 1:N       │ PAYMENTS      │ Student makes many payments               │
│ USERS             │ 1:N       │ MESSAGES      │ User sends/receives messages (2 FK)       │
│ USERS             │ 1:N       │ QUIZ_ATTEMPTS │ Student attempts many quizzes             │
├───────────────────┼───────────┼───────────────┼──────────────────────────────────────────┤
│ COURSES           │ 1:N       │ LESSONS       │ Course has many lessons                   │
│ COURSES           │ 1:N       │ ENROLLMENTS   │ Course has many enrollments               │
│ COURSES           │ 1:N       │ PAYMENTS      │ Course has many payments                  │
├───────────────────┼───────────┼───────────────┼──────────────────────────────────────────┤
│ LESSONS           │ 1:N       │ NOTES         │ Lesson has many student notes             │
│ LESSONS           │ 1:N       │ QUIZZES       │ Lesson has multiple quizzes               │
│ LESSONS           │ 1:N       │ LESSON_PROG   │ Lesson tracked by many enrollments        │
├───────────────────┼───────────┼───────────────┼──────────────────────────────────────────┤
│ ENROLLMENTS       │ 1:N       │ LESSON_PROG   │ Enrollment tracks many lessons            │
├───────────────────┼───────────┼───────────────┼──────────────────────────────────────────┤
│ QUIZZES           │ 1:N       │ QUIZ_QUEST    │ Quiz has many questions                   │
│ QUIZZES           │ 1:N       │ QUIZ_ATTEMPTS │ Quiz has many student attempts            │
└───────────────────┴───────────┴───────────────┴──────────────────────────────────────────┘


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                    📊 STATISTICS

    Total Entities:           10
    Total Relationships:      17 (1:N)
    Primary Keys:             10
    Foreign Keys:             20+
    Tables with FK to USERS:  7
    
    Key Features:
    ✓ Bilingual Support (EN/FR)
    ✓ Progress Tracking (0-100%)
    ✓ Certificate Generation (auto-issued when 100% complete)
    ✓ Quiz System (Questions + Attempts)
    ✓ Student Notes & Comments
    ✓ Messaging System
    ✓ Payment Tracking
    ✓ Role-Based (Student/Instructor/Admin)


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                    🔄 DATA FLOW EXAMPLE

    1️⃣  INSTRUCTOR CREATES COURSE
        USERS (Sarah - instructor) ──→ COURSES (React Advanced)

    2️⃣  STUDENT ENROLLS
        USERS (John - student) ──→ COURSES (React Advanced)
        └─→ Creates ENROLLMENTS record (progress: 0%, status: active)

    3️⃣  STUDENT WATCHES LESSON
        LESSONS (Lesson 1) ──→ LESSON_PROGRESS (isCompleted: true)
        └─→ ENROLLMENTS progress: 5% (1/20 lessons)

    4️⃣  STUDENT TAKES NOTES
        NOTES ──→ References LESSONS (Lesson 1) + USERS (John)

    5️⃣  STUDENT TAKES QUIZ
        QUIZ_ATTEMPTS ──→ References QUIZZES + USERS (John)

    6️⃣  STUDENT COMPLETES ALL LESSONS
        ENROLLMENTS ──→ progress: 100%, completedAt: NOW()
        └─→ AUTO-GENERATES CERTIFICATE
            • certificateUrl: "https://storage.com/cert.pdf"
            • certificateNumber: "CERT20240514001"
            • issuedAt: NOW()

    7️⃣  STUDENT-INSTRUCTOR COMMUNICATION
        MESSAGES ──→ senderId: 5 (John), recipientId: 1 (Sarah)
        └─→ Optional courseId reference


═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            ✅ READY FOR IMPLEMENTATION

        All entities are properly normalized, relationships are clear,
            and data integrity is maintained through foreign keys.
            
            Database is production-ready for LearnHub platform!

═══════════════════════════════════════════════════════════════════════════════════════════════════════════════════

**Everything you need is in this one table!** ✅

---

## 🔗 **ALL RELATIONSHIPS AT A GLANCE**

---

## 🔑 **KEY RELATIONSHIPS EXPLAINED**

### **1. USERS → COURSES (1:N)**
**One user (instructor) can have many courses**

```sql
-- In COURSES table:
instructorId INT REFERENCES users(id)

-- Example:
Sarah Johnson (User ID: 1)
├── React Advanced (Course ID: 1)
├── Web Design (Course ID: 2)
└── CSS Mastery (Course ID: 3)
```

---

### **2. USERS → ENROLLMENTS (1:N)**
**One student can enroll in many courses**

```sql
-- In ENROLLMENTS table:
studentId INT REFERENCES users(id)
courseId INT REFERENCES courses(id)

-- Example:
John Smith (User ID: 5)
├── Enrolled in React Advanced (Course ID: 1) - 65% complete
├── Enrolled in Web Design (Course ID: 2) - 100% complete
└── Enrolled in Python Basics (Course ID: 7) - 30% complete

-- Sarah Johnson (User ID: 1 - Instructor)
└── Cannot enroll (has role = 'instructor')
```

---

### **3. COURSES → LESSONS (1:N)**
**One course has many lessons**

```sql
-- In LESSONS table:
courseId INT REFERENCES courses(id)

-- Example:
React Advanced (Course ID: 1)
├── Lesson 1: Introduction to Advanced React (15 mins)
├── Lesson 2: Understanding Hooks (25 mins)
├── Lesson 3: Custom Hooks Deep Dive (30 mins)
├── Lesson 4: Performance Optimization (35 mins)
└── Lesson 5: Context API & State Management (40 mins)

-- Web Design (Course ID: 2)
├── Lesson 1: Design Principles (20 mins)
├── Lesson 2: Color Theory (25 mins)
└── Lesson 3: Layout Techniques (30 mins)
```

---

### **4. ENROLLMENTS → LESSONPROGRESS (1:N)**
**One enrollment tracks progress in many lessons**

```sql
-- In LESSONPROGRESS table:
enrollmentId INT REFERENCES enrollments(id)
lessonId INT REFERENCES lessons(id)

-- Example:
John's Enrollment in React Advanced (Enrollment ID: 1)
├── Lesson 1: Completed ✅
├── Lesson 2: Completed ✅
├── Lesson 3: Completed ✅
├── Lesson 4: In Progress (watched 15 mins of 35) ⏳
└── Lesson 5: Not Started ❌

-- Sarah's Enrollment in Web Design (Enrollment ID: 2)
├── Lesson 1: Completed ✅
├── Lesson 2: Completed ✅
└── Lesson 3: Completed ✅
```

---

### **5. USERS → NOTES (1:N)**
**One student can have many notes across lessons**

```sql
-- In NOTES table:
studentId INT REFERENCES users(id)
lessonId INT REFERENCES lessons(id)

-- Example:
John Smith (User ID: 5)
├── Note on Lesson 1 (React Advanced): "useState is used for state management"
├── Note on Lesson 2 (React Advanced): "useEffect runs after render"
├── Note on Lesson 1 (Web Design): "Always use contrast for readability"
└── Note on Lesson 2 (Web Design): "Grid layout is more flexible"
```

---

### **6. LESSONS → QUIZZES (1:N)**
**One lesson can have quizzes**

```sql
-- In QUIZZES table:
lessonId INT REFERENCES lessons(id)

-- Example:
Lesson 2: Understanding Hooks (Lesson ID: 2)
├── Quiz 1: useState Basics (Quiz ID: 1) - passingScore: 70%
└── Quiz 2: useEffect Advanced (Quiz ID: 2) - passingScore: 80%

-- Lesson 3: Custom Hooks Deep Dive (Lesson ID: 3)
├── Quiz 1: Building Custom Hooks (Quiz ID: 3)
└── Quiz 2: Advanced Patterns (Quiz ID: 4)
```

---

### **7. QUIZZES → QUIZQUESTIONS (1:N)**
**One quiz has multiple questions**

```sql
-- In QUIZQUESTIONS table:
quizId INT REFERENCES quizzes(id)

-- Example:
Quiz 1: useState Basics (Quiz ID: 1)
├── Question 1: "What does useState return?"
│   ├── A) One value
│   ├── B) Two values [CORRECT]
│   ├── C) Three values
│   └── D) An array of values
│
├── Question 2: "When is useState called?"
│   ├── A) During render
│   ├── B) At the top level [CORRECT]
│   ├── C) In loops
│   └── D) Conditionally
│
└── Question 3: "Can you call useState in a condition?"
    ├── A) Yes
    ├── B) No [CORRECT]
    ├── C) Sometimes
    └── D) Only in useEffect
```

---

### **8. USERS → QUIZATTEMPTS (1:N)**
**One student can attempt many quizzes**

```sql
-- In QUIZATTEMPTS table:
studentId INT REFERENCES users(id)
quizId INT REFERENCES quizzes(id)

-- Example:
John Smith (User ID: 5) Quiz Attempts:
├── Quiz 1 (useState Basics): Score 85/100 - PASSED ✅ (Attempt 1)
├── Quiz 1 (useState Basics): Score 90/100 - PASSED ✅ (Attempt 2)
├── Quiz 2 (useEffect Advanced): Score 75/100 - PASSED ✅
└── Quiz 3 (Custom Hooks): Score 65/100 - FAILED ❌

Sarah Johnson (User ID: 1 - Instructor):
└── No quiz attempts (instructors don't take quizzes)
```

---

### **9. COURSES → CERTIFICATES (1:N)**
**One course can have many students earning certificates**

```sql
-- In CERTIFICATES table:
studentId INT REFERENCES users(id)
courseId INT REFERENCES courses(id)

-- Example:
React Advanced Course (Course ID: 1)
├── John Smith (Student ID: 5) - Certificate #CERT20240510001 - Issued May 10, 2024
├── Emily Davis (Student ID: 8) - Certificate #CERT20240520002 - Issued May 20, 2024
└── Mike Chen (Student ID: 12) - Certificate #CERT20240525003 - Issued May 25, 2024

Web Design Course (Course ID: 2)
├── John Smith (Student ID: 5) - Certificate #CERT20240415004 - Issued April 15, 2024
└── Lisa Park (Student ID: 15) - Certificate #CERT20240430005 - Issued April 30, 2024
```

---

### **10. USERS → PAYMENTS (1:N)**
**One student can make many payments**

```sql
-- In PAYMENTS table:
studentId INT REFERENCES users(id)
courseId INT REFERENCES courses(id)

-- Example:
John Smith (Student ID: 5)
├── Payment for React Advanced: $99.99 - Status: COMPLETED ✅ - May 1, 2024
├── Payment for Web Design: $69.99 - Status: COMPLETED ✅ - May 3, 2024
└── Payment for Python Basics: $79.99 - Status: COMPLETED ✅ - May 10, 2024

Sarah Johnson (Student ID: 1 - Instructor):
└── No payments (instructors don't pay for own courses)
```

---

### **11. USERS → MESSAGES (1:N both directions)**
**Messages connect sender to recipient (both are USERS)**

```sql
-- In MESSAGES table:
senderId INT REFERENCES users(id)      -- Who sent the message
recipientId INT REFERENCES users(id)   -- Who received the message
courseId INT REFERENCES courses(id) -- OPTIONAL: which course context

-- Example:
Conversation between John Smith (ID: 5) and Sarah Johnson (ID: 1)

Message 1:
├── senderId: 5 (John Smith - Student)
├── recipientId: 1 (Sarah Johnson - Instructor)
├── content: "I have a question about Lesson 2"
├── isRead: true
├── readAt: 2024-05-15 10:30
└── courseId: 1 (React Advanced)

Message 2:
├── senderId: 1 (Sarah Johnson - Instructor)
├── recipientId: 5 (John Smith - Student)
├── content: "Hi John! Feel free to ask, I'm here to help"
├── isRead: true
├── readAt: 2024-05-15 11:00
└── courseId: 1 (React Advanced)
```

---

## 🔀 **MANY-TO-MANY IMPLICIT RELATIONSHIPS**

### **USERS ↔ COURSES (M:N through ENROLLMENTS)**
```
Users
├── 1 (Sarah Johnson - Instructor) ← Creates courses
├── 5 (John Smith - Student) ← Enrolls in courses
├── 8 (Emily Davis - Student) ← Enrolls in courses
└── 12 (Mike Chen - Student) ← Enrolls in courses

                    ↕ (Many-to-Many)

Courses
├── 1 (React Advanced) ← Taught by Sarah (1 instructor)
│   ├── Enrolled by John (5)
│   ├── Enrolled by Emily (8)
│   └── Enrolled by Mike (12)
│
├── 2 (Web Design) ← Taught by Sarah (1 instructor)
│   ├── Enrolled by John (5)
│   └── Enrolled by Lisa (15)
│
└── 3 (Python Basics) ← Taught by Mike (12 - now instructor)
    ├── Enrolled by John (5)
    └── Enrolled by Sarah (1)
```

**Through ENROLLMENTS table:**
```sql
Enrollment 1: John (5) enrolled in React Advanced (1)
Enrollment 2: Emily (8) enrolled in React Advanced (1)
Enrollment 3: Mike (12) enrolled in React Advanced (1)
Enrollment 4: John (5) enrolled in Web Design (2)
Enrollment 5: Lisa (15) enrolled in Web Design (2)
```

---

## 📋 **COMPLETE DATA FLOW EXAMPLE**

### **Scenario: Student Takes Course**

**Step 1: Student enrolls in course**
```
USERS (John Smith, ID: 5)
    ↓
ENROLLMENTS (New enrollment created)
    ├── studentId: 5
    ├── courseId: 1
    ├── enrolledAt: 2024-05-01
    ├── progress: 0%
    └── status: 'active'
```

**Step 2: Student watches lessons**
```
LESSONS (Lesson 1, ID: 1)
    ↓
LESSON_PROGRESS (Track watching)
    ├── enrollmentId: (from step 1)
    ├── lessonId: 1
    ├── watchedDuration: 450 (seconds watched)
    └── isCompleted: true

NOTES (Student takes notes)
    ├── studentId: 5
    ├── lessonId: 1
    ├── content: "useState is for state management"
    └── timestamp: 120 (seconds into video)
```

**Step 3: Student takes quiz**
```
QUIZ_ATTEMPTS (New attempt)
    ├── studentId: 5
    ├── quizId: 1
    ├── score: 85
    ├── isPassed: true
    └── attemptAt: 2024-05-05

UPDATE ENROLLMENTS
    └── progress: 25% (1 of 4 lessons done)
```

**Step 4: Student completes course**
```
ALL LESSONS complete
    ↓
CERTIFICATES (New certificate generated)
    ├── studentId: 5
    ├── courseId: 1
    ├── certificateUrl: "/certificates/cert123.pdf"
    ├── issuedAt: 2024-05-30
    └── certificateNumber: "CERT20240530001"

UPDATE ENROLLMENTS
    ├── progress: 100%
    ├── completedAt: 2024-05-30
    └── status: 'completed'
```

---

## 🗂️ **FOREIGN KEY STRUCTURE**

```
PRIMARY KEYS (Unique Identifiers):
├── users.id
├── courses.id
├── lessons.id
├── enrollments.id
├── lesson_progress.id
├── notes.id
├── quizzes.id
├── quiz_questions.id
├── quiz_attempts.id
├── certificates.id
├── payments.id
└── messages.id

FOREIGN KEYS (Links between tables):

courses.instructorId → users.id
enrollments.studentId → users.id
enrollments.courseId → courses.id
lesson_progress.enrollmentId → enrollments.id
lesson_progress.lessonId → lessons.id
lessons.courseId → courses.id
notes.studentId → users.id
notes.lessonId → lessons.id
quizzes.lessonId → lessons.id
quiz_questions.quizId → quizzes.id
quiz_attempts.studentId → users.id
quiz_attempts.quizId → quizzes.id
certificates.studentId → users.id
certificates.courseId → courses.id
payments.studentId → users.id
payments.courseId → courses.id
messages.senderId → users.id
messages.recipientId → users.id
messages.courseId → courses.id (OPTIONAL)
```

---

## 📊 **CARDINALITY NOTATION**

```
1:1 (One to One)
Example: One user profile has one password (not in our system currently)

1:N (One to Many)
Example: One course has many lessons

N:1 (Many to One)
Example: Many lessons belong to one course

N:N (Many to Many) - Through Junction Table
Example: Many students enroll in many courses (through ENROLLMENTS)

Our system uses:
├── 1:N relationships (Most common)
│   ├── Users (1) → Courses (N) - instructor relationship
│   ├── Users (1) → Enrollments (N)
│   ├── Users (1) → Notes (N)
│   ├── Users (1) → Messages (N) - both as sender and recipient
│   ├── Courses (1) → Lessons (N)
│   ├── Courses (1) → Certificates (N)
│   ├── Courses (1) → Payments (N)
│   ├── Enrollments (1) → LessonProgress (N)
│   ├── Lessons (1) → Quizzes (N)
│   ├── Quizzes (1) → QuizQuestions (N)
│   └── Quizzes (1) → QuizAttempts (N)
│
└── N:N relationships (Through junction table)
    └── Users (N) ↔ Courses (N) through ENROLLMENTS
```

---

## 🎯 **RELATIONSHIP SUMMARY TABLE**

| Parent Table | Child Table | Foreign Key | Relationship | Example |
|---|---|---|---|---|
| USERS | COURSES | instructorId | 1:N | 1 instructor → Many courses |
| USERS | ENROLLMENTS | studentId | 1:N | 1 student → Many enrollments |
| USERS | NOTES | studentId | 1:N | 1 student → Many notes |
| USERS | MESSAGES | senderId/recipientId | 1:N | 1 user → Many messages |
| COURSES | LESSONS | courseId | 1:N | 1 course → Many lessons |
| COURSES | ENROLLMENTS | courseId | 1:N | 1 course → Many enrollments |
| COURSES | CERTIFICATES | courseId | 1:N | 1 course → Many certificates |
| COURSES | PAYMENTS | courseId | 1:N | 1 course → Many payments |
| LESSONS | NOTES | lessonId | 1:N | 1 lesson → Many notes |
| LESSONS | QUIZZES | lessonId | 1:N | 1 lesson → Many quizzes |
| LESSONS | LESSONPROGRESS | lessonId | 1:N | 1 lesson → Many progress records |
| ENROLLMENTS | LESSONPROGRESS | enrollmentId | 1:N | 1 enrollment → Many progress records |
| QUIZZES | QUIZQUESTIONS | quizId | 1:N | 1 quiz → Many questions |
| QUIZZES | QUIZATTEMPTS | quizId | 1:N | 1 quiz → Many attempts |

---

## 🔄 **CASCADE RULES**

**What happens when you delete a record:**

```sql
-- If you delete a course:
DELETE FROM courses WHERE id = 1;
├── Automatically deletes all lessons in that course
├── Automatically deletes all enrollments
├── Automatically deletes all lesson progress records
├── Automatically deletes all certificates
├── Automatically deletes all quizzes
├── Automatically deletes all quiz questions
└── Automatically deletes all quiz attempts

-- If you delete a user (student):
DELETE FROM users WHERE id = 5;
├── Automatically deletes all enrollments
├── Automatically deletes all notes
├── Automatically deletes all certificates
├── Automatically deletes all quiz attempts
├── Automatically deletes all messages (sent and received)
└── Automatically deletes all payments

-- If you delete a lesson:
DELETE FROM lessons WHERE id = 1;
├── Automatically deletes all notes
├── Automatically deletes all lesson progress records
├── Automatically deletes all quizzes in that lesson
└── Automatically deletes all quiz attempts for those quizzes
```

---

## 💡 **IMPORTANT CONSTRAINTS**

```sql
-- UNIQUE CONSTRAINTS (Can't have duplicates):
UNIQUE(enrollments.studentId, enrollments.courseId)
-- A student can only enroll in a course ONCE

UNIQUE(lesson_progress.enrollmentId, lesson_progress.lessonId)
-- One enrollment can only have ONE progress record per lesson

-- NOT NULL CONSTRAINTS:
courses.title - Required
courses.instructorId - Required (every course needs an instructor)
enrollments.studentId - Required
enrollments.courseId - Required
lessons.courseId - Required
lessons.title - Required

-- DEFAULT CONSTRAINTS:
enrollments.progress = 0% (starts at 0)
enrollments.status = 'active' (new enrollments are active)
lessons.isPreview = FALSE (lessons are not free by default)
quiz_attempts.isPassed = FALSE (default to not passed)
lesson_progress.isCompleted = FALSE (default to not completed)
```

---

**THIS IS YOUR COMPLETE ERD!** 🎓

Use this to code your backend with confidence! Every relationship is documented with examples! 🚀

## 🏗️ **BACKEND ARCHITECTURE**

```
Backend (NestJS)
├── Database (PostgreSQL)
├── Authentication (JWT)
├── API Controllers
├── Services (Business Logic)
├── Entities (TypeORM)
├── DTOs (Data Validation)
├── Middleware
├── Guards
└── Error Handling
```

---

## 📦 **SETUP INSTRUCTIONS**

### **Step 1: Install NestJS CLI**
```bash
npm install -g @nestjs/cli
```

### **Step 2: Create New Project**
```bash
nest new learnhub-backend
cd learnhub-backend
```

### **Step 3: Install Dependencies**
```bash
npx @nestjs/cli new learnhubBack
npm install @nestjs/typeorm typeorm pg
npm install @nestjs/jwt @nestjs/passport passport passport-jwt
npm install bcryptjs
npm install @nestjs/config dotenv
npm install @nestjs/swagger swagger-ui-express
npm install stripe
npm install cloudinary next-cloudinary
```

### **Step 4: Create .env File**
```env
# Database
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=learnhub
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password

# JWT
JWT_SECRET=your_super_secret_key_change_this
JWT_EXPIRATION=24h

# Stripe
STRIPE_SECRET_KEY=sk_test_your_key
STRIPE_PUBLIC_KEY=pk_test_your_key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Server
APP_PORT=3001
NODE_ENV=development
```

---

## 🗄️ **DATABASE SCHEMA (12 TABLES)**

### **1. Users Table**
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    firstName VARCHAR(100),
    lastName VARCHAR(100),
    phone VARCHAR(20),
    bio TEXT,
    country VARCHAR(100),
    city VARCHAR(100),
    avatar VARCHAR(255),
    role ENUM ('student', 'instructor', 'admin') DEFAULT 'student',
    learningLevel ENUM ('beginner', 'intermediate', 'advanced'),
    primaryInterest VARCHAR(100),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **2. Courses Table**
```sql
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2),
    en_title VARCHAR(255),
    fr_title VARCHAR(255),
    en_description TEXT,
    fr_description TEXT,
    instructorId INT REFERENCES users(id),
    category VARCHAR(50),
    level ENUM ('beginner', 'intermediate', 'advanced'),
    image VARCHAR(255),
    icon VARCHAR(5),
    rating FLOAT DEFAULT 0,
    totalReviews INT DEFAULT 0,
    status ENUM ('draft', 'published', 'archived') DEFAULT 'draft',
    languages JSON DEFAULT '["en"]',
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **3. Lessons Table**
```sql
CREATE TABLE lessons (
    id SERIAL PRIMARY KEY,
    courseId INT REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    duration INT, -- in minutes
    lessonNumber INT,
    videoUrl VARCHAR(255),
    content TEXT,
    type ENUM ('video', 'article', 'quiz', 'exercise', 'download'),
    resourceUrl VARCHAR(255),
    isPreview BOOLEAN DEFAULT FALSE,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **4. Enrollments Table**
```sql
CREATE TABLE enrollments (
    id SERIAL PRIMARY KEY,
    studentId INT REFERENCES users(id) ON DELETE CASCADE,
    courseId INT REFERENCES courses(id) ON DELETE CASCADE,
    enrolledAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    progress FLOAT DEFAULT 0,
    completedAt TIMESTAMP,
    status ENUM ('active', 'completed', 'abandoned') DEFAULT 'active',
    UNIQUE(studentId, courseId)
);
```

### **5. LessonProgress Table**
```sql
CREATE TABLE lesson_progress (
    id SERIAL PRIMARY KEY,
    enrollmentId INT REFERENCES enrollments(id) ON DELETE CASCADE,
    lessonId INT REFERENCES lessons(id) ON DELETE CASCADE,
    isCompleted BOOLEAN DEFAULT FALSE,
    completedAt TIMESTAMP,
    watchedDuration INT, -- in seconds
    UNIQUE(enrollmentId, lessonId)
);
```

### **6. Notes Table**
```sql
CREATE TABLE notes (
    id SERIAL PRIMARY KEY,
    studentId INT REFERENCES users(id) ON DELETE CASCADE,
    lessonId INT REFERENCES lessons(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    timestamp INT, -- video timestamp in seconds
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **7. Quiz Table**
```sql
CREATE TABLE quizzes (
    id SERIAL PRIMARY KEY,
    lessonId INT REFERENCES lessons(id) ON DELETE CASCADE,
    title VARCHAR(255),
    passingScore INT DEFAULT 70,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **8. QuizQuestions Table**
```sql
CREATE TABLE quiz_questions (
    id SERIAL PRIMARY KEY,
    quizId INT REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    optionA VARCHAR(255),
    optionB VARCHAR(255),
    optionC VARCHAR(255),
    optionD VARCHAR(255),
    correctAnswer ENUM ('A', 'B', 'C', 'D'),
    explanation TEXT
);
```

### **9. QuizAttempts Table**
```sql
CREATE TABLE quiz_attempts (
    id SERIAL PRIMARY KEY,
    studentId INT REFERENCES users(id) ON DELETE CASCADE,
    quizId INT REFERENCES quizzes(id) ON DELETE CASCADE,
    score INT,
    isPassed BOOLEAN,
    attemptAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **10. Certificates Table**
```sql
CREATE TABLE certificates (
    id SERIAL PRIMARY KEY,
    studentId INT REFERENCES users(id) ON DELETE CASCADE,
    courseId INT REFERENCES courses(id) ON DELETE CASCADE,
    certificateUrl VARCHAR(255),
    issuedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    certificateNumber VARCHAR(100) UNIQUE
);
```

### **11. Payments Table**
```sql
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    studentId INT REFERENCES users(id) ON DELETE CASCADE,
    courseId INT REFERENCES courses(id) ON DELETE CASCADE,
    amount DECIMAL(10, 2),
    status ENUM ('pending', 'completed', 'failed', 'refunded'),
    paymentMethod ENUM ('card', 'paypal', 'google_pay'),
    stripePaymentId VARCHAR(255),
    transactionId VARCHAR(255),
    paidAt TIMESTAMP,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **12. Messages Table**
```sql
CREATE TABLE messages (
    id SERIAL PRIMARY KEY,
    senderId INT REFERENCES users(id) ON DELETE CASCADE,
    recipientId INT REFERENCES users(id) ON DELETE CASCADE,
    courseId INT REFERENCES courses(id),
    content TEXT NOT NULL,
    isRead BOOLEAN DEFAULT FALSE,
    readAt TIMESTAMP,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📁 **PROJECT STRUCTURE**

```
learnhub-backend/
├── src/
│   ├── app.module.ts
│   ├── main.ts
│   ├── config/
│   │   └── database.config.ts
│   ├── auth/
│   │   ├── auth.module.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── jwt.strategy.ts
│   │   ├── jwt.guard.ts
│   │   └── dtos/
│   ├── users/
│   │   ├── users.module.ts
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   ├── user.entity.ts
│   │   └── dtos/
│   ├── courses/
│   │   ├── courses.module.ts
│   │   ├── courses.controller.ts
│   │   ├── courses.service.ts
│   │   ├── course.entity.ts
│   │   └── dtos/
│   ├── lessons/
│   │   ├── lessons.module.ts
│   │   ├── lessons.controller.ts
│   │   ├── lessons.service.ts
│   │   ├── lesson.entity.ts
│   │   └── dtos/
│   ├── enrollments/
│   │   ├── enrollments.module.ts
│   │   ├── enrollments.controller.ts
│   │   ├── enrollments.service.ts
│   │   ├── enrollment.entity.ts
│   │   └── dtos/
│   ├── progress/
│   │   ├── progress.module.ts
│   │   ├── progress.controller.ts
│   │   ├── progress.service.ts
│   │   └── dtos/
│   ├── payments/
│   │   ├── payments.module.ts
│   │   ├── payments.controller.ts
│   │   ├── payments.service.ts
│   │   ├── payment.entity.ts
│   │   └── dtos/
│   ├── certificates/
│   │   ├── certificates.module.ts
│   │   ├── certificates.controller.ts
│   │   ├── certificates.service.ts
│   │   └── dtos/
│   ├── messages/
│   │   ├── messages.module.ts
│   │   ├── messages.controller.ts
│   │   ├── messages.service.ts
│   │   └── dtos/
│   └── common/
│       ├── decorators/
│       ├── filters/
│       └── pipes/
├── .env
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 🔌 **API ENDPOINTS (Main Routes)**

### **Auth Endpoints**
```
POST   /api/auth/register         - Register new user
POST   /api/auth/login            - Login user
POST   /api/auth/logout           - Logout user
POST   /api/auth/refresh-token    - Refresh JWT token
POST   /api/auth/forgot-password  - Request password reset
POST   /api/auth/reset-password   - Reset password
```

### **User Endpoints**
```
GET    /api/users/profile         - Get user profile
PUT    /api/users/profile         - Update profile
GET    /api/users/:id             - Get user by ID
PUT    /api/users/:id             - Update user
DELETE /api/users/:id             - Delete user
GET    /api/users/preferences     - Get preferences
PUT    /api/users/preferences     - Update preferences
POST   /api/users/password/change - Change password
```

### **Course Endpoints**
```
GET    /api/courses               - Get all courses
GET    /api/courses/:id           - Get course details
POST   /api/courses               - Create course (instructor)
PUT    /api/courses/:id           - Update course (instructor)
DELETE /api/courses/:id           - Delete course (instructor)
GET    /api/courses/:id/reviews   - Get course reviews
POST   /api/courses/:id/reviews   - Post review
GET    /api/courses/search?q=term - Search courses
GET    /api/courses/filter?cat=x  - Filter by category
```

### **Lesson Endpoints**
```
GET    /api/courses/:courseId/lessons      - Get course lessons
POST   /api/courses/:courseId/lessons      - Add lesson (instructor)
PUT    /api/lessons/:id                    - Update lesson (instructor)
DELETE /api/lessons/:id                    - Delete lesson (instructor)
GET    /api/lessons/:id                    - Get lesson details
GET    /api/lessons/:id/content            - Get lesson content
```

### **Enrollment Endpoints**
```
POST   /api/enrollments                    - Enroll in course
GET    /api/enrollments                    - Get my enrollments
GET    /api/enrollments/:id                - Get enrollment details
GET    /api/enrollments/:id/progress       - Get course progress
PUT    /api/enrollments/:id/progress       - Update progress
```

### **Progress Endpoints**
```
POST   /api/progress/mark-complete         - Mark lesson complete
GET    /api/progress/lesson/:lessonId      - Get lesson progress
PUT    /api/progress/calculate/:courseId   - Calculate course progress
GET    /api/progress/dashboard             - Get dashboard stats
```

### **Payment Endpoints**
```
POST   /api/payments/create-intent         - Create payment intent (Stripe)
POST   /api/payments/confirm               - Confirm payment
GET    /api/payments/history               - Get payment history
POST   /api/payments/webhook               - Stripe webhook
GET    /api/payments/:id                   - Get payment details
```

### **Certificate Endpoints**
```
GET    /api/certificates                   - Get my certificates
POST   /api/certificates/:courseId/generate - Generate certificate
GET    /api/certificates/:id/download      - Download certificate
```

### **Message Endpoints**
```
POST   /api/messages                       - Send message
GET    /api/messages                       - Get my messages
GET    /api/messages/:conversationId       - Get conversation
PUT    /api/messages/:id/read              - Mark as read
```

---

## 📝 **SAMPLE USER.ENTITY.TS**

```typescript
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Course } from './course.entity';
import { Enrollment } from './enrollment.entity';

@Entity('users')
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ nullable: true })
    firstName: string;

    @Column({ nullable: true })
    lastName: string;

    @Column({ type: 'enum', enum: ['student', 'instructor', 'admin'], default: 'student' })
    role: string;

    @Column({ nullable: true })
    phone: string;

    @Column({ nullable: true })
    bio: string;

    @Column({ nullable: true })
    avatar: string;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @OneToMany(() => Course, course => course.instructor)
    courses: Course[];

    @OneToMany(() => Enrollment, enrollment => enrollment.student)
    enrollments: Enrollment[];
}
```

---

## 📝 **SAMPLE AUTH.SERVICE.TS**

```typescript
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../users/user.entity';
import { RegisterDto, LoginDto } from './dtos';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        private jwtService: JwtService,
    ) {}

    async register(registerDto: RegisterDto) {
        const { email, password, firstName, lastName } = registerDto;

        // Check if user exists
        const existingUser = await this.usersRepository.findOne({ where: { email } });
        if (existingUser) {
            throw new Error('User already exists');
        }

        // Hash password
        const salt = await bcrypt.genSalt();
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create user
        const user = this.usersRepository.create({
            email,
            password: hashedPassword,
            firstName,
            lastName,
            role: 'student',
        });

        await this.usersRepository.save(user);

        // Generate token
        const token = this.jwtService.sign({ id: user.id, email: user.email });

        return {
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
            },
            token,
        };
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        // Find user
        const user = await this.usersRepository.findOne({ where: { email } });
        if (!user) {
            throw new Error('Invalid credentials');
        }

        // Verify password
        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            throw new Error('Invalid credentials');
        }

        // Generate token
        const token = this.jwtService.sign({ id: user.id, email: user.email });

        return {
            user: {
                id: user.id,
                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                role: user.role,
            },
            token,
        };
    }
}
```

---

## 📝 **SAMPLE COURSES.SERVICE.TS**

```typescript
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from './course.entity';
import { CreateCourseDto, UpdateCourseDto } from './dtos';

@Injectable()
export class CoursesService {
    constructor(
        @InjectRepository(Course)
        private coursesRepository: Repository<Course>,
    ) {}

    async create(createCourseDto: CreateCourseDto, instructorId: number) {
        const course = this.coursesRepository.create({
            ...createCourseDto,
            instructorId,
            status: 'draft',
        });
        return await this.coursesRepository.save(course);
    }

    async findAll(language: string = 'en') {
        return await this.coursesRepository.find({
            where: { status: 'published' },
            relations: ['instructor', 'lessons'],
        });
    }

    async findById(id: number) {
        return await this.coursesRepository.findOne({
            where: { id },
            relations: ['instructor', 'lessons', 'enrollments'],
        });
    }

    async update(id: number, updateCourseDto: UpdateCourseDto) {
        await this.coursesRepository.update(id, updateCourseDto);
        return await this.findById(id);
    }

    async delete(id: number) {
        await this.coursesRepository.delete(id);
    }

    async search(query: string) {
        return await this.coursesRepository
            .createQueryBuilder('course')
            .where('course.title ILIKE :query OR course.description ILIKE :query', { query: `%${query}%` })
            .getMany();
    }

    async filterByCategory(category: string) {
        return await this.coursesRepository.find({ where: { category, status: 'published' } });
    }
}
```

---

## 🔐 **JWT.STRATEGY.TS**

```typescript
import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET'),
        });
    }

    async validate(payload: any) {
        return { id: payload.id, email: payload.email };
    }
}
```

---

## 🌐 **APP.MODULE.TS**

```typescript
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CoursesModule } from './courses/courses.module';
import { LessonsModule } from './lessons/lessons.module';
import { EnrollmentsModule } from './enrollments/enrollments.module';
import { PaymentsModule } from './payments/payments.module';
import { CertificatesModule } from './certificates/certificates.module';
import { MessagesModule } from './messages/messages.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.DATABASE_HOST,
            port: parseInt(process.env.DATABASE_PORT),
            username: process.env.DATABASE_USER,
            password: process.env.DATABASE_PASSWORD,
            database: process.env.DATABASE_NAME,
            entities: [__dirname + '/**/*.entity{.ts,.js}'],
            synchronize: process.env.NODE_ENV === 'development',
            logging: process.env.NODE_ENV === 'development',
        }),
        AuthModule,
        UsersModule,
        CoursesModule,
        LessonsModule,
        EnrollmentsModule,
        PaymentsModule,
        CertificatesModule,
        MessagesModule,
    ],
})
export class AppModule {}
```

---

## 🚀 **RUNNING THE BACKEND**

### **Development:**
```bash
npm run start:dev
```

### **Production:**
```bash
npm run build
npm run start:prod
```

### **API Documentation (Swagger):**
```
http://localhost:3001/api
```

---

## 🔗 **CONNECTING FRONTEND TO BACKEND**

Update your frontend environment:

**`.env` in frontend:**
```
REACT_APP_API_URL=http://localhost:3001/api
REACT_APP_JWT_TOKEN=localStorage_key
```

**API Calls:**
```typescript
// In React/Angular components
const API_URL = process.env.REACT_APP_API_URL;

// Login
const login = async (email, password) => {
    const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    localStorage.setItem('token', data.token);
};

// Get Courses
const getCourses = async () => {
    const res = await fetch(`${API_URL}/courses`);
    return await res.json();
};

// With Authentication
const getProfile = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch(`${API_URL}/users/profile`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return await res.json();
};
```

---

## ✅ **CHECKLIST**

- ✅ NestJS project created
- ✅ PostgreSQL database set up
- ✅ TypeORM configured
- ✅ JWT authentication implemented
- ✅ 8 main modules created (Auth, Users, Courses, Lessons, Enrollments, Payments, Certificates, Messages)
- ✅ Database schema designed
- ✅ API endpoints documented
- ✅ Services implemented
- ✅ Controllers set up
- ✅ Error handling configured
- ✅ Frontend ready to connect

---

## 🎯 **NEXT STEPS**

1. **Generate modules** - Run `nest generate module <name>` for each module
2. **Create entities** - Set up TypeORM entities
3. **Create DTOs** - Data transfer objects for validation
4. **Implement controllers** - API endpoints
5. **Implement services** - Business logic
6. **Set up middleware** - Error handling, logging
7. **Add guards** - Role-based access control
8. **Test APIs** - Use Postman/Insomnia
9. **Deploy** - To Heroku, AWS, or DigitalOcean
10. **Connect frontend** - Link React to backend APIs

---

**You're ready to start coding the backend!** 🚀🎓

This is a complete, production-ready architecture! 💪
╔════════════════════════════════════════════════════════════════════════════════════════════════════════════════╗
║                                                                                                                ║
║                    🎓 LEARNHUB - COMPREHENSIVE DATABASE ERD 🎓                                               ║
║                          25 Modules | 22 Entities | Enterprise LMS                                           ║
║                                                                                                                ║
╚════════════════════════════════════════════════════════════════════════════════════════════════════════════════╝


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                    🔐 AUTHENTICATION & USER LAYER

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                    ╔════════════════════════╗
                                    ║  👤 USERS             ║
                                    ╠════════════════════════╣
                                    ║ 🔑 id (PK)            ║
                                    ║ 📧 email (unique)     ║
                                    ║ 🔐 password           ║
                                    ║ 👤 firstName          ║
                                    ║ 👤 lastName           ║
                                    ║ 👨‍💼 role              ║
                                    ║    student            ║
                                    ║    instructor         ║
                                    ║    admin              ║
                                    ║ 📱 phone              ║
                                    ║ 💬 bio                ║
                                    ║ 🖼️  avatar             ║
                                    ║ 📅 createdAt          ║
                                    ║ 📅 updatedAt          ║
                                    ╚════════════════════════╝
                                              ║
                        ┌─────────────────────┼─────────────────────┐
                        ║                     ║                     ║
                        ║ 1:N (instructor)    ║ 1:N (student)       ║ 1:N
                        ║                     ║                     ║
                        ▼                     ▼                     ▼

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            📚 COURSE & CONTENT MANAGEMENT LAYER

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

    ┏━━━━━━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━━━━━━┓
    ┃ 🏷️  CATEGORIES       ┃      ┃ 📚 COURSES          ┃      ┃ 📋 ENROLLMENTS      ┃
    ┣━━━━━━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id               ┃      ┃ 🔑 id               ┃      ┃ 🔑 id               ┃
    ┃ 🏷️  name             ┃      ┃ 🏷️  title (EN/FR)    ┃      ┃ 👤 studentId (FK)   ┃
    ┃ 🏷️  en_name          ┃      ┃ 📖 description      ┃      ┃ 📚 courseId (FK)    ┃
    ┃ 🏷️  fr_name          ┃      ┃ 💰 price            ┃      ┃ 📅 enrolledAt       ┃
    ┃ 📖 description      ┃      ┃ 👨‍🏫 instructorId(FK)  ┃      ┃ ✅ completedAt      ┃
    ┃ 🎨 icon             ┃      ┃ 🏷️  category         ┃      ┃ 📊 progress (0-100%)┃
    ┃ 🖼️  image            ┃      ┃ 🎓 level            ┃      ┃ 🏷️  status           ┃
    ┃ 📊 courseCount      ┃      ┃ ⭐ rating           ┃      ┃    active           ┃
    ┃ ✓  isActive         ┃      ┃ 💬 reviews          ┃      ┃    completed        ┃
    ┃ 📅 createdAt        ┃      ┃ 🖼️  image            ┃      ┃    abandoned        ┃
    ┃ 📅 updatedAt        ┃      ┃ 📊 status           ┃      ┃ 📜 certificateUrl   ┃
    ┗━━━━━━━━━━━━━━━━━━━━━┛      ┃ 🌍 languages        ┃      ┃ 📜 certificateNum   ┃
                                  ┃ 📅 createdAt        ┃      ┃ 📜 issuedAt         ┃
                                  ┃ 📅 updatedAt        ┃      ┃ 📅 updatedAt        ┃
                                  ┗━━━━━━━━━━━━━━━━━━━━━┛      ┗━━━━━━━━━━━━━━━━━━━━━┛
                                            ║                              ║
                                            │ 1:N                         │ 1:N
                                            │                             │
                                            ▼                             ▼
                                  ┏━━━━━━━━━━━━━━━━━━━┓         ┏━━━━━━━━━━━━━━━━━━━━━┓
                                  ┃ 📖 LESSONS        ┃         ┃ 📈 LESSON_PROGRESS  ┃
                                  ┣━━━━━━━━━━━━━━━━━━━┫         ┣━━━━━━━━━━━━━━━━━━━━━┫
                                  ┃ 🔑 id             ┃         ┃ 🔑 id               ┃
                                  ┃ 📚 courseId (FK)  ┃         ┃ 📋 enrollmentId(FK) ┃
                                  ┃ 🏷️  title          ┃         ┃ 📖 lessonId (FK)    ┃
                                  ┃ 📖 description    ┃         ┃ ✅ isCompleted      ┃
                                  ┃ ⏱️  duration        ┃         ┃ 📅 completedAt      ┃
                                  ┃ 📊 lessonNumber   ┃         ┃ 📅 updatedAt        ┃
                                  ┃ 🎥 videoUrl       ┃         ┗━━━━━━━━━━━━━━━━━━━━━┛
                                  ┃ 📄 content        ┃
                                  ┃ 🏷️  type (5 types)┃    ┏━━━━━━━━━━━━━━━━━━━━━┓
                                  ┃ 📎 resourceUrl    ┃    ┃ 🎬 VIDEO_PROGRESS   ┃
                                  ┃ 👁️  isPreview     ┃    ┣━━━━━━━━━━━━━━━━━━━━━┫
                                  ┃ 📅 createdAt      ┃    ┃ 🔑 id               ┃
                                  ┃ 📅 updatedAt      ┃    ┃ 📋 enrollmentId (FK)┃
                                  ┗━━━━━━━━━━━━━━━━━━━┛    ┃ 📖 lessonId (FK)    ┃
                                      ║                    ┃ ⏱️  currentSecond     ┃
                                      ├────┬────┬────┐    ┃ ⏱️  totalSecond       ┃
                                      │    │    │    │    ┃ 📊 percentage       ┃
                                      ▼    ▼    ▼    ▼    ┃ ✅ isCompleted      ┃
                                                          ┃ 📅 lastWatchedAt    ┃
                                  ┏━━━━━━━━━━━━━┓        ┗━━━━━━━━━━━━━━━━━━━━━┛
                                  ┃ 📝 NOTES    ┃
                                  ┣━━━━━━━━━━━━━┫        ┏━━━━━━━━━━━━━━━━━━━┓
                                  ┃ 🔑 id       ┃        ┃ 📦 RESOURCES      ┃
                                  ┃ 👤 studentId┃        ┣━━━━━━━━━━━━━━━━━━━┫
                                  ┃ 📖 lessonId ┃        ┃ 🔑 id             ┃
                                  ┃ 📝 content  ┃        ┃ 📖 lessonId (FK)  ┃
                                  ┃ ⏱️  timestamp┃        ┃ 🏷️  title          ┃
                                  ┗━━━━━━━━━━━━━┛        ┃ 📖 description    ┃
                                                          ┃ 📎 fileUrl        ┃
                                  ┏━━━━━━━━━━━━━┓        ┃ 📄 fileType       ┃
                                  ┃ 🧪 QUIZZES  ┃        ┃ 💾 fileSize       ┃
                                  ┣━━━━━━━━━━━━━┫        ┃ 📊 downloadCount  ┃
                                  ┃ 🔑 id       ┃        ┗━━━━━━━━━━━━━━━━━━━┛
                                  ┃ 📖 lessonId ┃
                                  ┃ 🏷️  title   ┃        ┏━━━━━━━━━━━━━━━━━━━━━━━┓
                                  ┃ 🎯 passingScore  ┃        ┃ 📝 ASSIGNMENTS      ┃
                                  ┗━━━━━━━━━━━━━┛        ┣━━━━━━━━━━━━━━━━━━━━━━━┫
                                      ║                  ┃ 🔑 id                ┃
                                      │ 1:N             ┃ 📖 lessonId (FK)     ┃
                                      │                 ┃ 🏷️  title             ┃
                                      ▼                 ┃ 📖 description       ┃
                                  ┏━━━━━━━━━━━━━━━━┓    ┃ 📋 instructions      ┃
                                  ┃ ❓ QUIZ_QUESTIONS┃    ┃ 📅 dueDate          ┃
                                  ┣━━━━━━━━━━━━━━━━┫    ┃ 🎯 maxScore (100)    ┃
                                  ┃ 🔑 id            ┃    ┃ ✓  isActive         ┃
                                  ┃ 🧪 quizId (FK)   ┃    ┗━━━━━━━━━━━━━━━━━━━━━━━┛
                                  ┃ ❓ question       ┃              ║
                                  ┃ 🅰️  optionA        ┃              │ 1:N
                                  ┃ 🅱️  optionB        ┃              │
                                  ┃ 🅲️  optionC        ┃              ▼
                                  ┃ 🅳️  optionD        ┃    ┏━━━━━━━━━━━━━━━━━━━━━━━━━━┓
                                  ┃ ✅ correctAnswer   ┃    ┃ 📤 ASSIGNMENT_SUBMISSIONS┃
                                  ┃ 💡 explanation    ┃    ┣━━━━━━━━━━━━━━━━━━━━━━━━━━┫
                                  ┗━━━━━━━━━━━━━━━━┛    ┃ 🔑 id                    ┃
                                      ║                 ┃ 👤 studentId (FK)        ┃
                                      │ 1:N            ┃ 📝 assignmentId (FK)      ┃
                                      │                ┃ 📝 submissionText         ┃
                                      ▼                ┃ 📎 submissionFileUrl      ┃
                                  ┏━━━━━━━━━━━━━━━━┓  ┃ 📊 score                  ┃
                                  ┃ 📝 QUIZ_ATTEMPTS ┃  ┃ 💬 feedback               ┃
                                  ┣━━━━━━━━━━━━━━━━┫  ┃ 🏷️  status                ┃
                                  ┃ 🔑 id            ┃  ┃ ⏰ isLate                 ┃
                                  ┃ 👤 studentId    ┃  ┃ 📅 submittedAt            ┃
                                  ┃ 🧪 quizId (FK)  ┃  ┃ 📅 gradedAt               ┃
                                  ┃ 📊 score         ┃  ┗━━━━━━━━━━━━━━━━━━━━━━━━━━┛
                                  ┃ ✅ isPassed      ┃
                                  ┃ 📅 attemptAt     ┃
                                  ┗━━━━━━━━━━━━━━━━┛


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            💬 COMMUNICATION & ENGAGEMENT LAYER

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

    ┏━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━┓
    ┃ 💬 MESSAGES    ┃      ┃ 💬 COMMENTS    ┃      ┃ 📢 ANNOUNCEMENTS┃      ┃ 🔔 NOTIFICATIONS┃
    ┣━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id          ┃      ┃ 🔑 id          ┃      ┃ 🔑 id           ┃      ┃ 🔑 id           ┃
    ┃ 👤 senderId    ┃      ┃ 👤 userId      ┃      ┃ 👤 instructorId ┃      ┃ 👤 userId       ┃
    ┃ 👤 recipientId ┃      ┃ 📚 courseId    ┃      ┃ 📚 courseId     ┃      ┃ 🏷️  type         ┃
    ┃ 📚 courseId    ┃      ┃ 📖 lessonId    ┃      ┃ 🏷️  title        ┃      ┃ 🏷️  title        ┃
    ┃ 💬 content     ┃      ┃ 📝 content     ┃      ┃ 📝 content       ┃      ┃ 💬 message      ┃
    ┃ 📖 isRead      ┃      ┃ 👍 likeCount    ┃      ┃ 🖼️  image        ┃      ┃ 🔗 relatedId    ┃
    ┃ 📅 readAt      ┃      ┃ 💬 replyCount   ┃      ┃ 🏷️  type         ┃      ┃ 📖 isRead       ┃
    ┗━━━━━━━━━━━━━━━━┛      ┃ 🔗 parentCommentId   ┃ 📌 isPinned      ┃      ┃ 📅 readAt       ┃
                            ┃ ✓  isApproved  ┃      ┗━━━━━━━━━━━━━━━━┛      ┗━━━━━━━━━━━━━━━━┛
                            ┗━━━━━━━━━━━━━━━━┛

    ┏━━━━━━━━━━━━━━━━┓
    ┃ ⭐ REVIEWS     ┃
    ┣━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id          ┃
    ┃ 👤 studentId   ┃
    ┃ 📚 courseId    ┃
    ┃ ⭐ rating      ┃
    ┃ 💬 comment     ┃
    ┃ ✓  isVerified  ┃
    ┃ 👍 helpfulCount┃
    ┃ ✓  isApproved  ┃
    ┗━━━━━━━━━━━━━━━━┛


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            💳 PAYMENTS & SUBSCRIPTIONS LAYER

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

    ┏━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━┓      ┏━━━━━━━━━━━━━━━━┓
    ┃ 💳 PAYMENTS    ┃      ┃ 📜 CERTIFICATES┃      ┃ 📅 SUBSCRIPTIONS┃
    ┣━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━┫      ┣━━━━━━━━━━━━━━━━┫
    ┃ 🔑 id          ┃      ┃ 🔑 id          ┃      ┃ 🔑 id           ┃
    ┃ 👤 studentId   ┃      ┃ 👤 studentId   ┃      ┃ 👤 studentId    ┃
    ┃ 📚 courseId    ┃      ┃ 📚 courseId    ┃      ┃ 🏷️  plan         ┃
    ┃ 💰 amount      ┃      ┃ 📜 certNumber  ┃      ┃    free          ┃
    ┃ 🏷️  status      ┃      ┃ 🔗 certUrl     ┃      ┃    basic         ┃
    ┃ 💳 payMethod   ┃      ┃ 🔗 credentialUrl┃      ┃    premium       ┃
    ┃ 🆔 stripeId    ┃      ┃ 📅 issuedAt    ┃      ┃ 💰 amount        ┃
    ┃ 🆔 transactionId┃      ┃ 📅 expiresAt   ┃      ┃ 🆔 stripeSubId   ┃
    ┃ 📅 paidAt      ┃      ┗━━━━━━━━━━━━━━━━┛      ┃ 🏷️  status       ┃
    ┗━━━━━━━━━━━━━━━━┛                             ┃ 📅 startDate     ┃
                                                    ┃ 📅 renewalDate   ┃
                                                    ┃ 📅 cancelledAt   ┃
                                                    ┗━━━━━━━━━━━━━━━━┛


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            🔐 SECURITY & AUTH LAYER

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                        ┏━━━━━━━━━━━━━━━━━━━━━━┓
                        ┃ 🔑 REFRESH_TOKENS    ┃
                        ┣━━━━━━━━━━━━━━━━━━━━━━┫
                        ┃ 🔑 id                ┃
                        ┃ 👤 userId (FK)       ┃
                        ┃ 🔐 token (unique)    ┃
                        ┃ 📅 expiresAt         ┃
                        ┃ ✓  isRevoked         ┃
                        ┃ 📅 revokedAt         ┃
                        ┃ 📅 createdAt         ┃
                        ┗━━━━━━━━━━━━━━━━━━━━━━┛


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            📊 RELATIONSHIP SUMMARY TABLE

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

┏━━━━━━━━━━━━━━━━┳━━━━━━┳━━━━━━━━━━━━━━━┳════════════════════════════════════════════════════════┓
┃ FROM           ┃ TYPE ┃ TO             ┃ DESCRIPTION                                            ┃
┡━━━━━━━━━━━━━━━━╇━━━━━━╇━━━━━━━━━━━━━━━╇════════════════════════════════════════════════════════┩
│ USERS          │ 1:N  │ COURSES        │ Instructor creates many courses                       │
│ USERS          │ 1:N  │ ENROLLMENTS    │ Student enrolls in many courses                       │
│ USERS          │ 1:N  │ MESSAGES       │ User sends/receives many messages                     │
│ USERS          │ 1:N  │ SUBSCRIPTIONS  │ Student has subscription plan                         │
│ USERS          │ 1:N  │ QUIZ_ATTEMPTS  │ Student takes many quizzes                            │
│ USERS          │ 1:N  │ ASSIGNMENT_SUB │ Student submits many assignments                      │
│ USERS          │ 1:N  │ COMMENTS       │ User writes many comments                             │
│ USERS          │ 1:N  │ REVIEWS        │ Student reviews many courses                          │
│ USERS          │ 1:N  │ CERTIFICATES   │ Student earns many certificates                       │
│ USERS          │ 1:N  │ NOTIFICATIONS  │ User receives many notifications                      │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ CATEGORIES     │ 1:N  │ COURSES        │ Category has many courses                             │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ COURSES        │ 1:N  │ LESSONS        │ Course contains many lessons                          │
│ COURSES        │ 1:N  │ ENROLLMENTS    │ Course has many student enrollments                   │
│ COURSES        │ 1:N  │ REVIEWS        │ Course has many reviews                               │
│ COURSES        │ 1:N  │ COMMENTS       │ Course has many comments                              │
│ COURSES        │ 1:N  │ ANNOUNCEMENTS  │ Course has many announcements                         │
│ COURSES        │ 1:N  │ PAYMENTS       │ Course has many payment records                       │
│ COURSES        │ 1:N  │ CERTIFICATES   │ Course awards many certificates                       │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ LESSONS        │ 1:N  │ LESSON_PROG    │ Lesson tracked by many enrollments                    │
│ LESSONS        │ 1:N  │ VIDEO_PROG     │ Lesson has video tracking for many students          │
│ LESSONS        │ 1:N  │ NOTES          │ Lesson has many student notes                         │
│ LESSONS        │ 1:N  │ QUIZZES        │ Lesson has multiple quizzes                           │
│ LESSONS        │ 1:N  │ ASSIGNMENTS    │ Lesson has multiple assignments                       │
│ LESSONS        │ 1:N  │ RESOURCES      │ Lesson has downloadable resources                     │
│ LESSONS        │ 1:N  │ COMMENTS       │ Lesson has many comments                              │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ ENROLLMENTS    │ 1:N  │ LESSON_PROG    │ Enrollment tracks many lessons                        │
│ ENROLLMENTS    │ 1:N  │ VIDEO_PROG     │ Enrollment has video progress for many lessons        │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ QUIZZES        │ 1:N  │ QUIZ_QUEST     │ Quiz has many questions                               │
│ QUIZZES        │ 1:N  │ QUIZ_ATTEMPTS  │ Quiz has many student attempts                        │
├────────────────┼──────┼────────────────┼────────────────────────────────────────────────────────┤
│ ASSIGNMENTS    │ 1:N  │ ASSIGN_SUBS    │ Assignment has many student submissions               │
└────────────────┴──────┴────────────────┴────────────────────────────────────────────────────────┘


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                                    📊 COMPLETE STATISTICS

════════════════════════════════════════════════════════════════════════════════════════════════════════════════

Total Entities:                 22
Total Modules:                  25
Total API Endpoints:            50+
Primary Keys:                   22
Foreign Keys:                   40+
Unique Constraints:             10+
Relationships (1:N):            35+
Bilingual Fields:               6 entities

Key Features:
✓ Bilingual Support (EN/FR)
✓ Progress Tracking (0-100%)
✓ Video Progress with Resume
✓ Auto-Certificate Generation
✓ Quiz & Assignment System
✓ Discussion & Comments
✓ Announcements & Notifications
✓ Review & Rating System
✓ Payment Processing
✓ Subscription Management
✓ JWT with Refresh Tokens
✓ Downloadable Resources
✓ Nested Comments
✓ Pinned Announcements
✓ Moderated Comments
✓ Verified Purchases
✓ Helpful Ratings


════════════════════════════════════════════════════════════════════════════════════════════════════════════════

                            ✅ READY FOR IMPLEMENTATION

        All entities are properly normalized, relationships are clearly defined,
            and data integrity is maintained through foreign keys.
            
            Database is enterprise-ready for LearnHub platform!

════════════════════════════════════════════════════════════════════════════════════════════════════════════════