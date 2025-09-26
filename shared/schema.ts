import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  boolean,
  decimal,
  integer,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// Session storage table (required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  isApproved: boolean("is_approved").default(false),
  isAdmin: boolean("is_admin").default(false),
  professionalBackground: varchar("professional_background"),
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Services table
export const services = pgTable("services", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  features: text("features").array().notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  icon: varchar("icon").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Courses table
export const courses = pgTable("courses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  level: varchar("level").notNull(), // Beginner, Intermediate, Advanced
  duration: varchar("duration").notNull(),
  imageUrl: varchar("image_url"),
  rating: decimal("rating", { precision: 2, scale: 1 }).default("0.0"),
  studentsCount: integer("students_count").default(0),
  reviewsCount: integer("reviews_count").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Course enrollments table
export const courseEnrollments = pgTable("course_enrollments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  courseId: varchar("course_id").notNull().references(() => courses.id),
  enrolledAt: timestamp("enrolled_at").defaultNow(),
  completedAt: timestamp("completed_at"),
  progress: integer("progress").default(0),
});

// Team members table
export const teamMembers = pgTable("team_members", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name").notNull(),
  title: varchar("title").notNull(),
  description: text("description").notNull(),
  imageUrl: varchar("image_url"),
  linkedinUrl: varchar("linkedin_url"),
  twitterUrl: varchar("twitter_url"),
  githubUrl: varchar("github_url"),
  order: integer("order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Contact messages table
export const contactMessages = pgTable("contact_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  email: varchar("email").notNull(),
  serviceInterest: varchar("service_interest").notNull(),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Service inquiries table
export const serviceInquiries = pgTable("service_inquiries", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  serviceId: varchar("service_id").notNull().references(() => services.id),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  email: varchar("email").notNull(),
  company: varchar("company"),
  requirements: text("requirements").notNull(),
  budget: varchar("budget"),
  timeline: varchar("timeline"),
  status: varchar("status").default("pending"), // pending, contacted, quoted, closed
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Payment submissions table (for Pakistan-friendly credit/debit card collection)
export const paymentSubmissions = pgTable("payment_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  courseId: varchar("course_id").references(() => courses.id),
  serviceId: varchar("service_id").references(() => services.id),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  cardHolderName: varchar("card_holder_name").notNull(),
  cardNumber: varchar("card_number").notNull(), // Last 4 digits only for security
  expiryMonth: varchar("expiry_month").notNull(),
  expiryYear: varchar("expiry_year").notNull(),
  email: varchar("email").notNull(),
  phone: varchar("phone"),
  billingAddress: text("billing_address"),
  status: varchar("status").default("pending"), // pending, verified, processed, declined
  paymentMethod: varchar("payment_method").default("manual"), // manual, bank_transfer, etc.
  notes: text("notes"), // For admin notes
  isProcessed: boolean("is_processed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  enrollments: many(courseEnrollments),
  inquiries: many(serviceInquiries),
}));

export const coursesRelations = relations(courses, ({ many }) => ({
  enrollments: many(courseEnrollments),
}));

export const courseEnrollmentsRelations = relations(courseEnrollments, ({ one }) => ({
  user: one(users, {
    fields: [courseEnrollments.userId],
    references: [users.id],
  }),
  course: one(courses, {
    fields: [courseEnrollments.courseId],
    references: [courses.id],
  }),
}));

export const servicesRelations = relations(services, ({ many }) => ({
  inquiries: many(serviceInquiries),
}));

export const serviceInquiriesRelations = relations(serviceInquiries, ({ one }) => ({
  user: one(users, {
    fields: [serviceInquiries.userId],
    references: [users.id],
  }),
  service: one(services, {
    fields: [serviceInquiries.serviceId],
    references: [services.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  professionalBackground: true,
});

export const upsertUserSchema = createInsertSchema(users).pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

export const insertServiceSchema = createInsertSchema(services).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCourseSchema = createInsertSchema(courses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTeamMemberSchema = createInsertSchema(teamMembers).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertContactMessageSchema = createInsertSchema(contactMessages).omit({
  id: true,
  isRead: true,
  createdAt: true,
});

export const insertServiceInquirySchema = createInsertSchema(serviceInquiries).omit({
  id: true,
  isRead: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCourseEnrollmentSchema = createInsertSchema(courseEnrollments).omit({
  id: true,
  enrolledAt: true,
  completedAt: true,
  progress: true,
});

export const insertPaymentSubmissionSchema = createInsertSchema(paymentSubmissions).omit({
  id: true,
  status: true,
  isProcessed: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
});

// Types
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type User = typeof users.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Course = typeof courses.$inferSelect;
export type TeamMember = typeof teamMembers.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;
export type ServiceInquiry = typeof serviceInquiries.$inferSelect;
export type CourseEnrollment = typeof courseEnrollments.$inferSelect;
export type InsertService = z.infer<typeof insertServiceSchema>;
export type InsertCourse = z.infer<typeof insertCourseSchema>;
export type InsertTeamMember = z.infer<typeof insertTeamMemberSchema>;
export type InsertContactMessage = z.infer<typeof insertContactMessageSchema>;
export type InsertServiceInquiry = z.infer<typeof insertServiceInquirySchema>;
export type InsertCourseEnrollment = z.infer<typeof insertCourseEnrollmentSchema>;
export type PaymentSubmission = typeof paymentSubmissions.$inferSelect;
export type InsertPaymentSubmission = z.infer<typeof insertPaymentSubmissionSchema>;
