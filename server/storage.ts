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
        title: "入学确认 Enrollment",
        slug: "enrollment",
        description: "完成这些官方步骤，确保你的入学名额。",
        tasks: [
          "接受 Offer (Accept Admission)",
          "缴纳入学押金 (Enrollment Deposit)",
          "提交最终高中成绩单",
          "激活学校邮箱 (.edu Email)",
          "提交疫苗接种记录 (Immunization Records)"
        ]
      },
      {
        title: "新生培训 Orientation",
        slug: "orientation",
        description: "为校园生活做准备，认识新同学。",
        tasks: [
          "注册 Orientation Session",
          "完成 Pre-Orientation 在线模块",
          "与 Academic Advisor 见面",
          "上传学生证照片 (Student ID Photo)",
          "阅读学生手册 (Student Handbook)"
        ]
      },
      {
        title: "学费与费用 Tuition & Fees",
        slug: "tuition",
        description: "处理财务相关事项。",
        tasks: [
          "了解 FAFSA / Financial Aid（国际生可跳过）",
          "查看学费账单 (Tuition Bill)",
          "设置分期付款计划 (Payment Plan)",
          "购买或豁免医疗保险 (Health Insurance)",
          "申请奖学金 (Scholarships)"
        ]
      },
      {
        title: "安顿入住 Settling In",
        slug: "settling-in",
        description: "搞定你的住宿和生活安排。",
        tasks: [
          "提交住宿申请 (Housing Application)",
          "选择室友 (Roommate Selection)",
          "购买宿舍必需品（床上用品等）",
          "确认 Move-In 日期和时间",
          "注册校园 Wi-Fi"
        ]
      },
      {
        title: "开学第一周 First Week",
        slug: "first-week",
        description: "开启你的学术之旅！",
        tasks: [
          "提前走一遍教室路线",
          "购买教材和学习用品",
          "参加社团招新 (Organization Fair)",
          "找到 Dining Hall 和图书馆",
          "阅读每门课的 Syllabus"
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
