import {
  users,
  services,
  courses,
  teamMembers,
  contactMessages,
  serviceInquiries,
  courseEnrollments,
  paymentSubmissions,
  type User,
  type UpsertUser,
  type Service,
  type Course,
  type TeamMember,
  type ContactMessage,
  type ServiceInquiry,
  type CourseEnrollment,
  type PaymentSubmission,
  type InsertService,
  type InsertCourse,
  type InsertTeamMember,
  type InsertContactMessage,
  type InsertServiceInquiry,
  type InsertCourseEnrollment,
  type InsertPaymentSubmission,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserApproval(id: string, isApproved: boolean): Promise<User | undefined>;
  updateStripeCustomerId(userId: string, customerId: string): Promise<User | undefined>;
  updateUserStripeInfo(userId: string, data: { customerId: string; subscriptionId: string }): Promise<User | undefined>;
  getPendingUsers(): Promise<User[]>;
  
  // Service operations
  getServices(): Promise<Service[]>;
  getService(id: string): Promise<Service | undefined>;
  createService(service: InsertService): Promise<Service>;
  updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined>;
  deleteService(id: string): Promise<boolean>;
  
  // Course operations
  getCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  createCourse(course: InsertCourse): Promise<Course>;
  updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined>;
  deleteCourse(id: string): Promise<boolean>;
  
  // Team member operations
  getTeamMembers(): Promise<TeamMember[]>;
  getTeamMember(id: string): Promise<TeamMember | undefined>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
  updateTeamMember(id: string, member: Partial<InsertTeamMember>): Promise<TeamMember | undefined>;
  deleteTeamMember(id: string): Promise<boolean>;
  
  // Contact message operations
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  markMessageAsRead(id: string): Promise<ContactMessage | undefined>;
  
  // Service inquiry operations
  getServiceInquiries(): Promise<ServiceInquiry[]>;
  createServiceInquiry(inquiry: InsertServiceInquiry): Promise<ServiceInquiry>;
  updateServiceInquiryStatus(id: string, status: string): Promise<ServiceInquiry | undefined>;
  markInquiryAsRead(id: string): Promise<ServiceInquiry | undefined>;
  
  // Course enrollment operations
  getUserEnrollments(userId: string): Promise<CourseEnrollment[]>;
  createEnrollment(enrollment: InsertCourseEnrollment): Promise<CourseEnrollment>;
  isUserEnrolled(userId: string, courseId: string): Promise<boolean>;
  
  // Payment submission operations
  getPaymentSubmissions(): Promise<PaymentSubmission[]>;
  createPaymentSubmission(submission: InsertPaymentSubmission): Promise<PaymentSubmission>;
  updatePaymentStatus(id: string, status: string, notes?: string): Promise<PaymentSubmission | undefined>;
  markPaymentAsProcessed(id: string): Promise<PaymentSubmission | undefined>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserApproval(id: string, isApproved: boolean): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ isApproved, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateStripeCustomerId(userId: string, customerId: string): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ stripeCustomerId: customerId, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, data: { customerId: string; subscriptionId: string }): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set({ 
        stripeCustomerId: data.customerId, 
        stripeSubscriptionId: data.subscriptionId,
        updatedAt: new Date() 
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  async getPendingUsers(): Promise<User[]> {
    return await db.select().from(users).where(eq(users.isApproved, false)).orderBy(desc(users.createdAt));
  }

  // Service operations
  async getServices(): Promise<Service[]> {
    return await db.select().from(services).where(eq(services.isActive, true)).orderBy(services.title);
  }

  async getService(id: string): Promise<Service | undefined> {
    const [service] = await db.select().from(services).where(eq(services.id, id));
    return service;
  }

  async createService(service: InsertService): Promise<Service> {
    const [newService] = await db.insert(services).values(service).returning();
    return newService;
  }

  async updateService(id: string, service: Partial<InsertService>): Promise<Service | undefined> {
    const [updatedService] = await db
      .update(services)
      .set({ ...service, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning();
    return updatedService;
  }

  async deleteService(id: string): Promise<boolean> {
    const result = await db.update(services).set({ isActive: false }).where(eq(services.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Course operations
  async getCourses(): Promise<Course[]> {
    return await db.select().from(courses).where(eq(courses.isActive, true)).orderBy(courses.title);
  }

  async getCourse(id: string): Promise<Course | undefined> {
    const [course] = await db.select().from(courses).where(eq(courses.id, id));
    return course;
  }

  async createCourse(course: InsertCourse): Promise<Course> {
    const [newCourse] = await db.insert(courses).values(course).returning();
    return newCourse;
  }

  async updateCourse(id: string, course: Partial<InsertCourse>): Promise<Course | undefined> {
    const [updatedCourse] = await db
      .update(courses)
      .set({ ...course, updatedAt: new Date() })
      .where(eq(courses.id, id))
      .returning();
    return updatedCourse;
  }

  async deleteCourse(id: string): Promise<boolean> {
    const result = await db.update(courses).set({ isActive: false }).where(eq(courses.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Team member operations
  async getTeamMembers(): Promise<TeamMember[]> {
    return await db.select().from(teamMembers).where(eq(teamMembers.isActive, true)).orderBy(teamMembers.order, teamMembers.name);
  }

  async getTeamMember(id: string): Promise<TeamMember | undefined> {
    const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id));
    return member;
  }

  async createTeamMember(member: InsertTeamMember): Promise<TeamMember> {
    const [newMember] = await db.insert(teamMembers).values(member).returning();
    return newMember;
  }

  async updateTeamMember(id: string, member: Partial<InsertTeamMember>): Promise<TeamMember | undefined> {
    const [updatedMember] = await db
      .update(teamMembers)
      .set({ ...member, updatedAt: new Date() })
      .where(eq(teamMembers.id, id))
      .returning();
    return updatedMember;
  }

  async deleteTeamMember(id: string): Promise<boolean> {
    const result = await db.update(teamMembers).set({ isActive: false }).where(eq(teamMembers.id, id));
    return (result.rowCount ?? 0) > 0;
  }

  // Contact message operations
  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt));
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [newMessage] = await db.insert(contactMessages).values(message).returning();
    return newMessage;
  }

  async markMessageAsRead(id: string): Promise<ContactMessage | undefined> {
    const [message] = await db
      .update(contactMessages)
      .set({ isRead: true })
      .where(eq(contactMessages.id, id))
      .returning();
    return message;
  }

  // Service inquiry operations
  async getServiceInquiries(): Promise<ServiceInquiry[]> {
    return await db.select().from(serviceInquiries).orderBy(desc(serviceInquiries.createdAt));
  }

  async createServiceInquiry(inquiry: InsertServiceInquiry): Promise<ServiceInquiry> {
    const [newInquiry] = await db.insert(serviceInquiries).values(inquiry).returning();
    return newInquiry;
  }

  async updateServiceInquiryStatus(id: string, status: string): Promise<ServiceInquiry | undefined> {
    const [inquiry] = await db
      .update(serviceInquiries)
      .set({ status, updatedAt: new Date() })
      .where(eq(serviceInquiries.id, id))
      .returning();
    return inquiry;
  }

  async markInquiryAsRead(id: string): Promise<ServiceInquiry | undefined> {
    const [inquiry] = await db
      .update(serviceInquiries)
      .set({ isRead: true })
      .where(eq(serviceInquiries.id, id))
      .returning();
    return inquiry;
  }

  // Course enrollment operations
  async getUserEnrollments(userId: string): Promise<CourseEnrollment[]> {
    return await db.select().from(courseEnrollments).where(eq(courseEnrollments.userId, userId));
  }

  async createEnrollment(enrollment: InsertCourseEnrollment): Promise<CourseEnrollment> {
    const [newEnrollment] = await db.insert(courseEnrollments).values(enrollment).returning();
    return newEnrollment;
  }

  async isUserEnrolled(userId: string, courseId: string): Promise<boolean> {
    const [enrollment] = await db
      .select()
      .from(courseEnrollments)
      .where(and(eq(courseEnrollments.userId, userId), eq(courseEnrollments.courseId, courseId)))
      .limit(1);
    return !!enrollment;
  }

  // Payment submission operations
  async getPaymentSubmissions(): Promise<PaymentSubmission[]> {
    return await db.select().from(paymentSubmissions).orderBy(desc(paymentSubmissions.createdAt));
  }

  async createPaymentSubmission(submission: InsertPaymentSubmission): Promise<PaymentSubmission> {
    const [newSubmission] = await db.insert(paymentSubmissions).values(submission).returning();
    return newSubmission;
  }

  async updatePaymentStatus(id: string, status: string, notes?: string): Promise<PaymentSubmission | undefined> {
    const updateData: any = { status, updatedAt: new Date() };
    if (notes) {
      updateData.notes = notes;
    }
    
    const [updatedSubmission] = await db
      .update(paymentSubmissions)
      .set(updateData)
      .where(eq(paymentSubmissions.id, id))
      .returning();
    return updatedSubmission;
  }

  async markPaymentAsProcessed(id: string): Promise<PaymentSubmission | undefined> {
    const [updatedSubmission] = await db
      .update(paymentSubmissions)
      .set({ isProcessed: true, updatedAt: new Date() })
      .where(eq(paymentSubmissions.id, id))
      .returning();
    return updatedSubmission;
  }
}

export const storage = new DatabaseStorage();
