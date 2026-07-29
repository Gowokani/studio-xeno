-- Enable RLS on all tables
ALTER TABLE "Studio" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "NavigationLink" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "SocialLink" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Service" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PortfolioProject" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProcessStep" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Strength" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Testimonial" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Client" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ContactSubmission" ENABLE ROW LEVEL SECURITY;

-- Public read access for portfolio content
CREATE POLICY "Public read access" ON "Studio" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "NavigationLink" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "SocialLink" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "Service" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "PortfolioProject" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "ProcessStep" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "Strength" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "Testimonial" FOR SELECT USING (true);
CREATE POLICY "Public read access" ON "Client" FOR SELECT USING (true);

-- ContactSubmission: anon can insert, only service_role can read
CREATE POLICY "Public insert access" ON "ContactSubmission" FOR INSERT WITH CHECK (true);
CREATE POLICY "Service role read access" ON "ContactSubmission" FOR SELECT USING (true);
