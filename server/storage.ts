import { db } from "./db";
import { stages, tasks, type StageWithTasks, type InsertStage, type InsertTask } from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getRoadmap(): Promise<StageWithTasks[]>;
  seedRoadmap(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getRoadmap(): Promise<StageWithTasks[]> {
    const allStages = await db.select().from(stages).orderBy(asc(stages.order));
    const allTasks = await db.select().from(tasks).orderBy(asc(tasks.order));

    return allStages.map(stage => ({
      ...stage,
      tasks: allTasks.filter(task => task.stageId === stage.id)
    }));
  }

  async seedRoadmap(): Promise<void> {
    const existingStages = await db.select().from(stages);
    if (existingStages.length > 0) return;

    const roadmapData = [
      {
        title: "Enrollment",
        slug: "enrollment",
        description: "Complete these official steps to secure your spot.",
        tasks: [
          "Accept Offer of Admission",
          "Pay Enrollment Deposit",
          "Submit Final High School Transcripts",
          "Activate University Email Account",
          "Submit Immunization Records"
        ]
      },
      {
        title: "Orientation",
        slug: "orientation",
        description: "Prepare for campus life and meet your peers.",
        tasks: [
          "Register for Orientation Session",
          "Complete Pre-Orientation Modules",
          "Meet with Academic Advisor",
          "Upload Student ID Photo",
          "Review Student Handbook"
        ]
      },
      {
        title: "Tuition & Fees",
        slug: "tuition",
        description: "Manage your financial obligations.",
        tasks: [
          "Complete FAFSA / Financial Aid",
          "Review Tuition Bill",
          "Set Up Payment Plan (if needed)",
          "Waive/Enroll in Health Insurance",
          "Apply for Scholarships"
        ]
      },
      {
        title: "Settling In",
        slug: "settling-in",
        description: "Get your living situation sorted.",
        tasks: [
          "Submit Housing Application",
          "Select Roommate(s)",
          "Purchase Dorm Essentials (Bedding, etc.)",
          "Check Move-In Date & Time",
          "Register Electronics/Devices on Campus Wi-Fi"
        ]
      },
      {
        title: "First Week of Class",
        slug: "first-week",
        description: "Start your academic journey strong.",
        tasks: [
          "Walk Your Class Schedule",
          "Purchase Textbooks & Supplies",
          "Attend Campus Organization Fair",
          "Locate Dining Halls & Library",
          "Review Syllabi for All Classes"
        ]
      }
    ];

    for (let i = 0; i < roadmapData.length; i++) {
      const stageData = roadmapData[i];
      const [stage] = await db.insert(stages).values({
        title: stageData.title,
        slug: stageData.slug,
        description: stageData.description,
        order: i + 1
      }).returning();

      for (let j = 0; j < stageData.tasks.length; j++) {
        await db.insert(tasks).values({
          stageId: stage.id,
          text: stageData.tasks[j],
          order: j + 1
        });
      }
    }
  }
}

export const storage = new DatabaseStorage();
