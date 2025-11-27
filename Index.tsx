import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import TerrainSection from '@/components/TerrainSection';
import GallerySection from '@/components/GallerySection';
import urbanGarden from '@/assets/project-urban-garden.jpg';
import corporateCampus from '@/assets/project-corporate-campus.jpg';
import publicPark from '@/assets/project-public-park.jpg';
const Index = () => {
  const projects = [{
    id: 1,
    title: "Movement and Place Improvement",
    description: "The Coffs Harbour CBD currently prioritizes automotive access. The goal is to enhance accessibility by implementing a design approach that centers on the needs of pedestrians and the community.",
    category: "Urban",
    year: "2024",
    image: urbanGarden
  }, {
    id: 2,
    title: "Parking or Park",
    description: "Rethinking the open space in front of Burwood Council and Library",
    category: "Urban",
    year: "2023",
    image: corporateCampus
  }, {
    id: 3,
    title: "Public Park Revitalization",
    description: "Creating Flood-Resilient Communities for Sustainable Landscape Solutions and Increasing Awareness at Salt Pan Creek",
    category: "River bank",
    year: "2024",
    image: publicPark
  }];
  return <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section id="hero">
        <Hero />
      </section>
      
      {/* Terrain Section */}
      <section id="terrain">
        <TerrainSection />
      </section>
      
      {/* Gallery Section */}
      <section id="gallery">
        <GallerySection />
      </section>
      
      {/* Projects Section */}
      <section id="projects" className="py-24 bg-surface-subtle bg-[#586858]/[0.11]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-emphasis mb-6 font-medium md:text-5xl font-sans">Additional Selected Project by Eva</h2>
            <p className="text-subtle max-w-2xl mx-auto text-base font-light text-muted-foreground">A compilation of my landscape architecture projects from 2023 to 2025, encompassing a diverse array of content, each crafted with a strong focus on environmental sustainability and enhancing human experience.      </p>
            <p className="text-subtle max-w-2xl mx-auto mt-4 text-sm text-primary font-light">*Contact me via email, phone, or LinkedIn for my official portfolio & CV. I am happy to hear from you!</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => <article key={project.id} className="group">
                <div className="aspect-[4/3] bg-muted overflow-hidden mb-4 cursor-pointer rounded-lg">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-smooth group-hover:scale-105" />
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm text-subtle text-muted-foreground">
                    <span className="font-mono font-extralight">{project.category}</span>
                    <span className="font-mono">{project.year}</span>
                  </div>
                  
                  <h3 className="text-xl font-medium text-emphasis">
                    {project.title}
                  </h3>
                  
                  <p className="text-subtle leading-relaxed text-justify font-light text-sm text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </article>)}
          </div>
        </div>
      </section>
      
      {/* About Section */}
      <section id="about" className="py-24 border-primary bg-muted">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl text-emphasis mb-8 font-normal text-center">About ME</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Profile Image */}
            <div className="lg:col-span-1">
              <div className="aspect-[3/4] bg-muted surface-elevated rounded-lg overflow-hidden">
                <img alt="Landscape Architect Portrait" className="w-full h-full object-cover" src="/lovable-uploads/bc2b0fd3-af52-4334-a2c9-95ff96dafde3.jpg" />
              </div>
            </div>

            {/* Bio Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-6 text-lg leading-relaxed text-foreground">
                <p className="text-justify">Graduate landscape architecture student with hands-on experience in ecological restoration, heritage renewal, and inclusive public space design through uni and professional practice. Skilled in translating strategic planning principles into detailed site models and community driven interventions. Passionate about activating urban and regional landscapes through sustainable, culturally sensitive design aligned with NBS and biodiversity goals.</p>
                
                <p className="text-justify">With a background in environmental design and a deep appreciation for minimalist aesthetics, I approach each project as an opportunity to create meaningful outdoor experiences. My work spans playground renewal, community workshop, and proposal development.</p>
                
                <p className="text-justify">
                  I believe that thoughtful landscape design can transform communities, 
                  promote environmental stewardship, and create lasting positive impact 
                  for future generations.
                </p>
              </div>

              {/* Education & Experience */}
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-medium text-emphasis mb-4">Education</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Master of Landscape Architecture</p>
                      <p className="text-subtle">University of New South Wales, Sydney, 2025</p>
                    </div>
                    <div>
                      <p className="font-medium">Bachelor of Landscape Architecture and Environmental Planning</p>
                      <p className="text-subtle">Chinese Culture University, Taipei, 2021</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-emphasis mb-4">Experience</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">Principal Landscape Architect</p>
                      <p className="text-subtle">Private Landscape Architect Consultants, 1 year</p>
                    </div>
                    <div>
                      <p className="font-medium">Landscape Architecture Internship</p>
                      <p className="text-subtle">Private Landscape Architect Consultants, 4 months</p>
                    </div>
                    <div>
                      <p className="font-medium">Department of Environmental Education Internship</p>
                      <p className="text-subtle">NGO, 4 months</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-emphasis mb-4">Certifications</h3>
                  <div className="space-y-2">
                    <p>AILA Student Member</p>
                    <p>Permaculture Design Certificate</p>
                    <p>C Class NSW Driver's License</p>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div id="contact" className="pt-8 border-t border-border">
                <h3 className="text-emphasis mb-4 font-bold text-xl">Let's Connect</h3>
                <div className="space-y-2 text-subtle">
                  <p className="text-primary">EMAIL    0721eva@gmail.com</p>
                  <p className="text-primary">PHONE   +61 415 180 469</p>
                  <p className="text-primary">www.linkedin.com/in/eva-hsieh</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
};
export default Index;