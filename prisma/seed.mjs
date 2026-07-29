import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  const studio = await prisma.studio.create({
    data: {
      name: 'STUDIO XENO',
      tagline: 'We Build Worlds. You Tell Stories',
      description: 'Game-ready assets. Cinematic VFX. Built for performance and impact.',
      email: 'hello@studioxeno.com',
      location: 'Worldwide — Remote First',
      statsProjectsDelivered: '120+',
      statsGlobalClients: '50+',
      statsYearsExperience: '6+',
      copyrightYear: 2025,
      showreelDuration: '02:47',
      showreelLabel: 'Studio Reel 2025',
      showreelVideoUrl: '',
      navigationLinks: {
        create: [
          { label: 'Services', href: '#services', sortOrder: 1, isCta: false },
          { label: 'Work', href: '#portfolio', sortOrder: 2, isCta: false },
          { label: 'Showreel', href: '#showreel', sortOrder: 3, isCta: false },
          { label: 'About', href: '#about', sortOrder: 4, isCta: false },
          { label: 'Contact', href: '#contact', sortOrder: 5, isCta: false },
          { label: 'Start a Project', href: '#contact', sortOrder: 6, isCta: true },
        ],
      },
      socialLinks: {
        create: [
          { platform: 'Instagram', url: '#', sortOrder: 1 },
          { platform: 'Behance', url: '#', sortOrder: 2 },
          { platform: 'LinkedIn', url: '#', sortOrder: 3 },
          { platform: 'ArtStation', url: '#', sortOrder: 4 },
        ],
      },
      services: {
        create: [
          {
            sortOrder: 1,
            icon: '\u{1F3AE}',
            label: '01 / Game Development',
            name: 'Game Assets',
            desc: 'Production-grade 3D assets built for real-time engines. From modular environment kits to hero props and characters — optimized, rigged, and game-ready.',
            tags: JSON.stringify(['Unreal Engine', 'Unity', 'Characters', 'Environments', 'Modular Kits']),
          },
          {
            sortOrder: 2,
            icon: '\u{1F3AC}',
            label: '02 / Film & VFX',
            name: 'VFX for Film',
            desc: 'Cinematic-grade visual effects for indie films, commercials, and music videos. Simulations, compositing, and full CG integration.',
            tags: JSON.stringify(['Houdini', 'Compositing', 'CGI Integration', 'Simulations']),
          },
          {
            sortOrder: 3,
            icon: '\u2726',
            label: '03 / Creative Visuals',
            name: 'Artist Creative',
            desc: 'Experimental visuals and stylized renders for artists, brands, and immersive experiences. Pushing the boundaries of what 3D can communicate.',
            tags: JSON.stringify(['Music Visuals', 'Stylized Renders', 'Experimental', 'Blender']),
          },
        ],
      },
      portfolioProjects: {
        create: [
          {
            slug: 'project-01',
            category: 'game',
            label: 'Game Asset',
            title: 'Nexus Station',
            emoji: '\u{1F3D7}\u{FE0F}',
            desc: 'A fully modular sci-fi space station environment built for Unreal Engine 5. Designed for seamless level assembly with interchangeable modules.',
            breakdown: '240 individual mesh pieces, 12 material instances, 4 LODs per module, real-time lighting with Lumen, 8K PBR textures.',
            tools: JSON.stringify(['Blender', 'Unreal Engine 5', 'Substance Painter', 'Marmoset']),
            toolsDisplay: 'Blender \u00B7 Unreal Engine \u00B7 Substance',
            bgClass: 'p1',
            sortOrder: 1,
          },
          {
            slug: 'project-02',
            category: 'vfx',
            label: 'VFX Shot',
            title: 'Ignition Sequence',
            emoji: '\u{1F4A5}',
            desc: 'A hero VFX shot for an indie sci-fi short film featuring a ship ignition sequence with volumetric flames, energy arcs, and debris simulation.',
            breakdown: '6 million particle simulation, 28-layer composite, 110 frames at 24fps, rendered in Mantra, final grade in DaVinci.',
            tools: JSON.stringify(['Houdini', 'Nuke X', 'After Effects', 'DaVinci Resolve']),
            toolsDisplay: 'Houdini \u00B7 Nuke \u00B7 After Effects',
            bgClass: 'p2',
            sortOrder: 2,
          },
          {
            slug: 'project-03',
            category: 'cinematic',
            label: 'Cinematic',
            title: 'Eclipse Protocol',
            emoji: '\u{1F311}',
            desc: 'A 90-second cinematic teaser for a cyberpunk thriller. Full CG environment with dynamic camera work, atmospheric lighting, and post-processing.',
            breakdown: '47 unique shots across 90 seconds, 8 environment builds, custom matte paintings, Octane render with multi-pass compositing.',
            tools: JSON.stringify(['Cinema 4D', 'Octane Render', 'DaVinci Resolve', 'After Effects']),
            toolsDisplay: 'Cinema 4D \u00B7 Octane \u00B7 DaVinci',
            bgClass: 'p3',
            sortOrder: 3,
          },
          {
            slug: 'project-04',
            category: 'game',
            label: 'Game Asset',
            title: 'Void Citadel',
            emoji: '\u{1F3F0}',
            desc: 'A sprawling dark-fantasy fortress environment with modular architecture, dynamic lighting, and atmospheric FX for a upcoming RPG title.',
            breakdown: '300+ mesh assets, 15 tiling materials, 8 unique trim sheets, real-time volumetric fog, cascaded shadow maps.',
            tools: JSON.stringify(['ZBrush', 'Maya', 'Unreal Engine', 'Substance Designer']),
            toolsDisplay: 'ZBrush \u00B7 Maya \u00B7 Unreal Engine',
            bgClass: 'p4',
            sortOrder: 4,
          },
          {
            slug: 'project-05',
            category: 'vfx',
            label: 'VFX Shot',
            title: 'Orbital Decay',
            emoji: '\u{1F6F8}',
            desc: '12 space-environment VFX shots for a sci-fi documentary series. Procedural asteroid fields, nebula renders, and hard-surface ship destruction.',
            breakdown: '12 shots, 18\u201372 frames each, procedural Houdini destruction, 13-layer Nuke composites, Pyro simulations for gas giant atmosphere.',
            tools: JSON.stringify(['Houdini', 'Mantra', 'Nuke', 'Katana']),
            toolsDisplay: 'Houdini \u00B7 Mantra \u00B7 Nuke',
            bgClass: 'p5',
            sortOrder: 5,
          },
          {
            slug: 'project-06',
            category: 'cinematic',
            label: 'Cinematic',
            title: 'Aurum City',
            emoji: '\u{1F306}',
            desc: 'A stylized golden-hour city timelapse cinematic featuring procedural architecture, dynamic lighting, and atmospheric depth of field.',
            breakdown: 'City generated procedurally using custom Geometry Nodes, 35mm lens simulation, atmospheric scattering, color graded to warm gold/amber palette.',
            tools: JSON.stringify(['Blender', 'Cycles', 'DaVinci Resolve', 'Audacity']),
            toolsDisplay: 'Blender \u00B7 Cycles \u00B7 Davinci',
            bgClass: 'p6',
            sortOrder: 6,
          },
        ],
      },
      processSteps: {
        create: [
          {
            sortOrder: 1,
            icon: '\u{1F4A1}',
            title: 'Concept & Brief',
            desc: 'We align on vision, scope, and technical requirements. You share references, we ask the right questions, and a clear roadmap takes shape.',
          },
          {
            sortOrder: 2,
            icon: '\u26A1',
            title: 'Production',
            desc: 'Our team goes deep \u2014 modeling, simulation, rendering, and compositing. You get regular updates and preview checkpoints along the way.',
          },
          {
            sortOrder: 3,
            icon: '\u{1F504}',
            title: 'Review & Iteration',
            desc: 'Two structured revision rounds ensure the output meets your exact vision. Feedback is integrated with precision and care.',
          },
          {
            sortOrder: 4,
            icon: '\u2714\uFE0F',
            title: 'Final Delivery',
            desc: 'Clean, organized, format-ready deliverables. Source files, engine-ready exports, or graded finals \u2014 whatever your pipeline needs.',
          },
        ],
      },
      strengths: {
        create: [
          {
            sortOrder: 1,
            icon: '\u26A1',
            title: 'Technical Excellence',
            sub: 'Blender, Houdini, Unreal, ZBrush, Nuke',
          },
          {
            sortOrder: 2,
            icon: '\u{1F680}',
            title: 'Studio Speed',
            sub: 'Production timelines that match real deadlines',
          },
          {
            sortOrder: 3,
            icon: '\u{1F3A8}',
            title: 'Creative Direction',
            sub: 'Stylized to photorealistic, we own the full range',
          },
          {
            sortOrder: 4,
            icon: '\u{1F310}',
            title: 'Global Clients',
            sub: 'Indie studios to international productions',
          },
        ],
      },
      testimonials: {
        create: [
          {
            sortOrder: 1,
            stars: '\u2605\u2605\u2605\u2605\u2605',
            text: '"STUDIO XENO delivered assets that looked straight out of an AAA title. The level of polish and the speed of turnaround were unlike anything we\'d experienced with other studios."',
            avatarLetter: 'M',
            authorName: 'Marcus Holt',
            authorRole: 'Lead Dev \u00B7 Ironfall Games',
          },
          {
            sortOrder: 2,
            stars: '\u2605\u2605\u2605\u2605\u2605',
            text: '"The VFX shots they produced for our short film were genuinely indistinguishable from the big-budget references we provided. Houdini work was next level."',
            avatarLetter: 'S',
            authorName: 'Sofia Reyes',
            authorRole: 'Director \u00B7 Lux Films',
          },
          {
            sortOrder: 3,
            stars: '\u2605\u2605\u2605\u2605\u2605',
            text: '"They took my visual concept and turned it into something I couldn\'t have dreamed up alone. The creative collaboration was seamless from start to finish."',
            avatarLetter: 'K',
            authorName: 'KYLIX',
            authorRole: 'Electronic Artist',
          },
        ],
      },
      clients: {
        create: [
          { name: 'IRONFALL', sortOrder: 1 },
          { name: 'LUX FILMS', sortOrder: 2 },
          { name: 'NOVA STUDIO', sortOrder: 3 },
          { name: 'ARCANE CO', sortOrder: 4 },
          { name: 'VOID LABS', sortOrder: 5 },
          { name: 'PULSE MEDIA', sortOrder: 6 },
        ],
      },
    },
  })

  console.log('Seeded studio:', studio.name)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
