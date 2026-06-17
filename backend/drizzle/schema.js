import { mysqlTable, serial, varchar, text, timestamp } from 'drizzle-orm/mysql-core';

// Defining the contact inquiries table
export const contactInquiries = mysqlTable('contact_inquiries', {
  // Automatically generates a unique incrementing ID for every submission
  id: serial('id').primaryKey(),
  
  // Captures the "NAME" field
  name: varchar('name', { length: 255 }).notNull(),
  
  // Captures the "EMAIL ADDRESS" field
  email: varchar('email', { length: 255 }).notNull(),
  
  // Captures the "MESSAGE" text area field
  message: text('message').notNull(),
  
  // Automatically records exactly when the user clicked "Submit Inquiry"
  createdAt: timestamp('created_at').defaultNow().notNull(),
});