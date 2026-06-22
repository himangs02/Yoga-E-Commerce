// ─────────────────────────────────────────────
// Shared TypeScript types for the Yoga Learning Platform
// ─────────────────────────────────────────────

export type Role = "USER" | "ADMIN";

export type ProgramType =
  | "BEGINNER_15"
  | "WEIGHT_LOSS_30"
  | "FLEXIBILITY_21"
  | "MEDITATION"
  | "LIVE_CLASS"
  | "PREMIUM_TIPS"
  | "GUIDE_DOWNLOAD";

export type PaymentStatus = "PENDING" | "SUCCESS" | "FAILED" | "REFUNDED";

export type EnrollmentStatus = "ACTIVE" | "EXPIRED" | "CANCELLED";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: Role;
}

export interface ProgramSummary {
  id: string;
  title: string;
  slug: string;
  type: ProgramType;
  durationDays: number;
  price: number;
  thumbnailUrl?: string;
  instructorName?: string;
  lessonCount: number;
  enrollmentCount: number;
}

export interface LessonDetail {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  durationSec: number;
  orderIndex: number;
  isFree: boolean;
}

export interface EnrollmentInfo {
  id: string;
  status: EnrollmentStatus;
  programTitle: string;
  startedAt: string;
  expiresAt?: string;
  progressPercent: number;
}
