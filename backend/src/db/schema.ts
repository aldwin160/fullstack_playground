import {
  pgTable,
  timestamp,
  varchar,
  integer,
  serial
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    timestamp: timestamp("timestamp").defaultNow().notNull(),
    name: varchar("name", { length: 256}).unique().notNull(),
    age: integer("age").notNull()
});

export type NewUser = typeof users.$inferInsert;
