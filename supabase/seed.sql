-- Studio
INSERT INTO "Studio" ("name", "tagline", "description", "email", "location", "statsProjectsDelivered", "statsGlobalClients", "statsYearsExperience", "copyrightYear", "showreelDuration", "showreelLabel", "showreelVideoUrl", "updatedAt")
VALUES ('STUDIO XENO', 'We Build Worlds. You Tell Stories', 'Game-ready assets. Cinematic VFX. Built for performance and impact.', 'hello@studioxeno.com', 'Worldwide — Remote First', '120+', '50+', '6+', 2025, '02:47', 'Studio Reel 2025', '', NOW());

-- Navigation Links
INSERT INTO "NavigationLink" ("studioId", "label", "href", "sortOrder", "isCta") VALUES
(1, 'Services', '#services', 1, false),
(1, 'Work', '#portfolio', 2, false),
(1, 'Showreel', '#showreel', 3, false),
(1, 'About', '#about', 4, false),
(1, 'Contact', '#contact', 5, false),
(1, 'Start a Project', '#contact', 6, true);

-- Social Links
INSERT INTO "SocialLink" ("studioId", "platform", "url", "sortOrder") VALUES
(1, 'Instagram', '#', 1),
(1, 'Behance', '#', 2),
(1, 'LinkedIn', '#', 3),
(1, 'ArtStation', '#', 4);

-- Services
INSERT INTO "Service" ("studioId", "sortOrder", "icon", "label", "name", "desc", "tags") VALUES
(1, 1, E'\U0001F3AE', '01 / Game Development', 'Game Assets', 'Production-grade 3D assets built for real-time engines. From modular environment kits to hero props and characters — optimized, rigged, and game-ready.', '["Unreal Engine","Unity","Characters","Environments","Modular Kits"]'),
(1, 2, E'\U0001F3AC', '02 / Film & VFX', 'VFX for Film', 'Cinematic-grade visual effects for indie films, commercials, and music videos. Simulations, compositing, and full CG integration.', '["Houdini","Compositing","CGI Integration","Simulations"]'),
(1, 3, E'\u2726', '03 / Creative Visuals', 'Artist Creative', 'Experimental visuals and stylized renders for artists, brands, and immersive experiences. Pushing the boundaries of what 3D can communicate.', '["Music Visuals","Stylized Renders","Experimental","Blender"]');

-- Portfolio Projects
INSERT INTO "PortfolioProject" ("studioId", "slug", "category", "label", "title", "emoji", "desc", "breakdown", "tools", "toolsDisplay", "bgClass", "sortOrder") VALUES
(1, 'project-01', 'game', 'Game Asset', 'Nexus Station', E'\U0001F3D7\uFE0F', 'A fully modular sci-fi space station environment built for Unreal Engine 5. Designed for seamless level assembly with interchangeable modules.', '240 individual mesh pieces, 12 material instances, 4 LODs per module, real-time lighting with Lumen, 8K PBR textures.', '["Blender","Unreal Engine 5","Substance Painter","Marmoset"]', 'Blender · Unreal Engine · Substance', 'p1', 1),
(1, 'project-02', 'vfx', 'VFX Shot', 'Ignition Sequence', E'\U0001F4A5', 'A hero VFX shot for an indie sci-fi short film featuring a ship ignition sequence with volumetric flames, energy arcs, and debris simulation.', '6 million particle simulation, 28-layer composite, 110 frames at 24fps, rendered in Mantra, final grade in DaVinci.', '["Houdini","Nuke X","After Effects","DaVinci Resolve"]', 'Houdini · Nuke · After Effects', 'p2', 2),
(1, 'project-03', 'cinematic', 'Cinematic', 'Eclipse Protocol', E'\U0001F311', 'A 90-second cinematic teaser for a cyberpunk thriller. Full CG environment with dynamic camera work, atmospheric lighting, and post-processing.', '47 unique shots across 90 seconds, 8 environment builds, custom matte paintings, Octane render with multi-pass compositing.', '["Cinema 4D","Octane Render","DaVinci Resolve","After Effects"]', 'Cinema 4D · Octane · DaVinci', 'p3', 3),
(1, 'project-04', 'game', 'Game Asset', 'Void Citadel', E'\U0001F3F0', 'A sprawling dark-fantasy fortress environment with modular architecture, dynamic lighting, and atmospheric FX for a upcoming RPG title.', '300+ mesh assets, 15 tiling materials, 8 unique trim sheets, real-time volumetric fog, cascaded shadow maps.', '["ZBrush","Maya","Unreal Engine","Substance Designer"]', 'ZBrush · Maya · Unreal Engine', 'p4', 4),
(1, 'project-05', 'vfx', 'VFX Shot', 'Orbital Decay', E'\U0001F6F8', '12 space-environment VFX shots for a sci-fi documentary series. Procedural asteroid fields, nebula renders, and hard-surface ship destruction.', '12 shots, 18–72 frames each, procedural Houdini destruction, 13-layer Nuke composites, Pyro simulations for gas giant atmosphere.', '["Houdini","Mantra","Nuke","Katana"]', 'Houdini · Mantra · Nuke', 'p5', 5),
(1, 'project-06', 'cinematic', 'Cinematic', 'Aurum City', E'\U0001F306', 'A stylized golden-hour city timelapse cinematic featuring procedural architecture, dynamic lighting, and atmospheric depth of field.', 'City generated procedurally using custom Geometry Nodes, 35mm lens simulation, atmospheric scattering, color graded to warm gold/amber palette.', '["Blender","Cycles","DaVinci Resolve","Audacity"]', 'Blender · Cycles · Davinci', 'p6', 6);

-- Process Steps
INSERT INTO "ProcessStep" ("studioId", "sortOrder", "icon", "title", "desc") VALUES
(1, 1, E'\U0001F4A1', 'Concept & Brief', 'We align on vision, scope, and technical requirements. You share references, we ask the right questions, and a clear roadmap takes shape.'),
(1, 2, E'\u26A1', 'Production', 'Our team goes deep — modeling, simulation, rendering, and compositing. You get regular updates and preview checkpoints along the way.'),
(1, 3, E'\U0001F504', 'Review & Iteration', 'Two structured revision rounds ensure the output meets your exact vision. Feedback is integrated with precision and care.'),
(1, 4, E'\u2714\uFE0F', 'Final Delivery', 'Clean, organized, format-ready deliverables. Source files, engine-ready exports, or graded finals — whatever your pipeline needs.');

-- Strengths
INSERT INTO "Strength" ("studioId", "sortOrder", "icon", "title", "sub") VALUES
(1, 1, E'\u26A1', 'Technical Excellence', 'Blender, Houdini, Unreal, ZBrush, Nuke'),
(1, 2, E'\U0001F680', 'Studio Speed', 'Production timelines that match real deadlines'),
(1, 3, E'\U0001F3A8', 'Creative Direction', 'Stylized to photorealistic, we own the full range'),
(1, 4, E'\U0001F310', 'Global Clients', 'Indie studios to international productions');

-- Testimonials
INSERT INTO "Testimonial" ("studioId", "sortOrder", "stars", "text", "avatarLetter", "authorName", "authorRole") VALUES
(1, 1, '★★★★★', '"STUDIO XENO delivered assets that looked straight out of an AAA title. The level of polish and the speed of turnaround were unlike anything we''d experienced with other studios."', 'M', 'Marcus Holt', 'Lead Dev · Ironfall Games'),
(1, 2, '★★★★★', '"The VFX shots they produced for our short film were genuinely indistinguishable from the big-budget references we provided. Houdini work was next level."', 'S', 'Sofia Reyes', 'Director · Lux Films'),
(1, 3, '★★★★★', '"They took my visual concept and turned it into something I couldn''t have dreamed up alone. The creative collaboration was seamless from start to finish."', 'K', 'KYLIX', 'Electronic Artist');

-- Clients
INSERT INTO "Client" ("studioId", "name", "sortOrder") VALUES
(1, 'IRONFALL', 1),
(1, 'LUX FILMS', 2),
(1, 'NOVA STUDIO', 3),
(1, 'ARCANE CO', 4),
(1, 'VOID LABS', 5),
(1, 'PULSE MEDIA', 6);
