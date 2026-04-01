import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // 1. Feature Flags
  const flags = [
    { key: 'maintenance_mode', displayName: 'Maintenance Mode', isEnabled: false },
    { key: 'ai_assistant', displayName: 'AI Assistant Active', isEnabled: true },
    { key: 'recruiter_portal', displayName: 'Recruiter Match Engine', isEnabled: true },
  ]
  for (const flag of flags) {
    await prisma.featureFlag.upsert({
      where: { key: flag.key },
      update: flag,
      create: flag,
    })
  }

  // 2. Roles
  const roles = [
    { name: 'student', displayName: 'Student', isSystem: false },
    { name: 'faculty', displayName: 'Faculty', isSystem: false },
    { name: 'management', displayName: 'Management', isSystem: false },
    { name: 'admin', displayName: 'Administrator', isSystem: true },
    { name: 'recruiter', displayName: 'Recruiter', isSystem: false },
    { name: 'system', displayName: 'System Auto', isSystem: true }
  ]
  
  for (const role of roles) {
    await prisma.role.upsert({
      where: { name: role.name },
      update: role,
      create: role,
    })
  }

  // 3. Institution, Campus, Department
  const institution = await prisma.institution.upsert({
    where: { domain: 'synergy.edu' },
    update: {},
    create: {
      name: 'Synergy University',
      domain: 'synergy.edu',
      type: 'University',
      status: 'active',
    }
  })

  const campus = await prisma.campus.create({
    data: {
      institutionId: institution.id,
      name: 'Main Campus',
      location: 'San Francisco, CA',
    }
  })

  const departments = [
    { name: 'Computer Science', code: 'CS' },
    { name: 'Design', code: 'DES' },
    { name: 'Business Administration', code: 'BBA' }
  ]

  for (const dept of departments) {
    await prisma.department.create({
      data: {
        ...dept,
        campusId: campus.id,
        institutionId: institution.id
      }
    })
  }

  // 4. Activity Types
  const activityTypes = [
    { name: 'Hackathon', baseWeight: 1.5, requiresUrl: true },
    { name: 'Project', baseWeight: 1.0, requiresUrl: true },
    { name: 'Certification', baseWeight: 1.2, requiresUrl: true },
    { name: 'Research Paper', baseWeight: 2.0, requiresUrl: true },
    { name: 'Internship', baseWeight: 2.5, requiresUrl: false }
  ]
  for (const at of activityTypes) {
    await prisma.activityType.upsert({
      where: { name: at.name },
      update: at,
      create: at,
    })
  }

  // 5. Skill Categories & Skills
  const csCat = await prisma.skillCategory.upsert({
    where: { name: 'Engineering' },
    update: {},
    create: {
      name: 'Engineering',
      skills: {
        create: [
          { name: 'React' },
          { name: 'TypeScript' },
          { name: 'Node.js' },
          { name: 'Python' },
          { name: 'System Design' }
        ]
      }
    }
  })

  const desCat = await prisma.skillCategory.upsert({
    where: { name: 'Design' },
    update: {},
    create: {
      name: 'Design',
      skills: {
        create: [
          { name: 'Figma' },
          { name: 'UI/UX' },
          { name: 'User Research' }
        ]
      }
    }
  })

  // 6. AI Models
  const aiModels = [
    { name: 'qwen-2.5-1.5b', modelType: 'LLM', provider: 'local', capabilities: ['chat', 'summary'] },
    { name: 'all-MiniLM-L6-v2', modelType: 'Embedding', provider: 'huggingface', capabilities: ['embedding'] }
  ]
  for (const model of aiModels) {
    await prisma.aiModel.upsert({
      where: { name: model.name },
      update: model,
      create: model,
    })
  }

  console.log('✅ Seeding complete.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
