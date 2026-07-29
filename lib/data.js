import { prisma } from '@/lib/prisma'

export async function getStudio() {
  return prisma.studio.findFirst()
}

export async function getNavigationLinks() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.navigationLink.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getSocialLinks() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.socialLink.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getServices() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.service.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getPortfolioProjects() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.portfolioProject.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getProcessSteps() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.processStep.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getStrengths() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.strength.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getTestimonials() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.testimonial.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getClients() {
  const studio = await prisma.studio.findFirst()
  if (!studio) return []
  return prisma.client.findMany({
    where: { studioId: studio.id },
    orderBy: { sortOrder: 'asc' },
  })
}

export async function getAllData() {
  const studio = await getStudio()
  if (!studio) return null

  const [navigationLinks, socialLinks, services, portfolioProjects, processSteps, strengths, testimonials, clients] =
    await Promise.all([
      getNavigationLinks(),
      getSocialLinks(),
      getServices(),
      getPortfolioProjects(),
      getProcessSteps(),
      getStrengths(),
      getTestimonials(),
      getClients(),
    ])

  return {
    studio,
    navigationLinks,
    socialLinks,
    services,
    portfolioProjects,
    processSteps,
    strengths,
    testimonials,
    clients,
  }
}
