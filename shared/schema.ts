import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Define the content structure for the roadmap
export const stages = pgTable("stages", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull(),
  description: text("description").notNull(),
  order: integer("order").notNull(),
});

export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  stageId: integer("stage_id").notNull(),
  text: text("text").notNull(),
  order: integer("order").notNull(),
});

export const insertStageSchema = createInsertSchema(stages);
export const insertTaskSchema = createInsertSchema(tasks);

export type Stage = typeof stages.$inferSelect;
export type Task = typeof tasks.$inferSelect;
export type InsertStage = z.infer<typeof insertStageSchema>;
export type InsertTask = z.infer<typeof insertTaskSchema>;

export type StageWithTasks = Stage & { tasks: Task[] };
