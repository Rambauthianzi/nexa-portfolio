import { ArrowUp, Brush, Layers3, MousePointer2, PenTool, Type, X, ZoomIn } from 'lucide-react'
import { useRef, useState } from 'react'
import Nexa from '@/components/ui/nexa-canvas-hero'
import { CHARACTER } from './character'
import { ProjectArtwork } from './ProjectArtwork'
import { ProjectBrief } from './ProjectBrief'
import { projects, type Project } from './projects'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Playground', href: '#playground' },
  { label: 'Experience', href: '#experience' },
  { label: 'Toolkit', href: '#toolkit' },
  { label: 'Contact', href: '#contact' },
]

const tools = [
  { icon: MousePointer2, label: 'Edit the headline', shortcut: 'V', detail: 'Select the headline to make it your own.' },
  { icon: Brush, label: 'Paint a stroke', shortcut: 'B', detail: 'Draw with the brush and watch the stroke fade.' },
  { icon: PenTool, label: 'Draw a path', shortcut: 'P', detail: 'Place points, drag for curves, and press Enter to finish.' },
  { icon: Type, label: 'Add text', shortcut: 'T', detail: 'Click the canvas to place and edit a label.' },
  { icon: ZoomIn, label: 'Zoom into a detail', shortcut: 'Z', detail: 'Drag over an area to take a closer look.' },
]

const experience = [
  { title: 'Product design', detail: 'Map the flow, identify where decisions happen, and design the screens and states that support them.' },
  { title: 'Interaction & motion', detail: 'Prototype feedback, transitions, and gestures to see how a product feels in use.' },
  { title: 'Visual systems', detail: 'Build a consistent visual language that can carry across interfaces, campaigns, and formats.' },
]

const toolkit = [
  { title: 'Interface design', tools: 'Figma · FigJam' },
  { title: '3D & motion', tools: 'Blender · After Effects' },
  { title: 'Web prototyping', tools: 'React · Motion · Tailwind CSS' },
]

export default function App() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [project, setProject] = useState<Project>()

  function openProject(selectedProject: Project) {
    setProject(selectedProject)
    dialogRef.current?.showModal()
  }

  return (
    <>
      <a href="#work" className="skip-link">Skip to selected work</a>
      <main>
        <Nexa
          id="top"
          brand={{ mark: 'NX', name: 'NEXA', sup: '®', href: '#top' }}
          navLinks={navLinks}
          status={{ label: 'Available for projects', href: '#contact' }}
          title={'ALEX\nCARTER\nSTUDIO'}
          description="A digital designer who creates meaningful experiences through design, motion and technology."
          disciplines={['Product Design', 'Interaction', '3D & Motion', 'Visual Systems']}
          craftLabel="I craft"
          craftInterval={2400}
          primaryAction={{ label: 'View Selected Work', href: '#work' }}
          secondaryAction={{ label: "Let's Talk", href: '#contact' }}
          stats={[
            { id: 'projects', icon: 'folder', label: 'Projects', value: '120+', caption: 'Projects Completed' },
            { id: 'experience', icon: 'calendar', label: 'Experience', value: '08', caption: 'Years Experience' },
            { id: 'clients', icon: 'globe', label: 'Clients', value: '25+', caption: 'Global Clients' },
          ]}
          canvasLabel="2160 × 3840 px"
          greeting="👋 Hi, my name is {name}"
          character={CHARACTER}
          grid={{ cell: 80, line: 0.05, glow: 0.75 }}
          displayFontFamily="Archivo Variable, sans-serif"
          bodyFontFamily="Figtree Variable, sans-serif"
        />

        <section id="work" className="portfolio-section work-section" aria-labelledby="work-heading">
          <div className="portfolio-inner">
            <div className="section-heading">
              <h2 id="work-heading">Selected work</h2>
              <p>Three concept projects across interfaces, identity, and motion.</p>
            </div>
            <div className="project-grid">
              {projects.map(item => (
                <article key={item.id} className="project-card">
                  <ProjectArtwork project={item} />
                  <div className="project-copy">
                    <p className="eyebrow">{item.discipline}</p>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                    <button type="button" className="project-link" onClick={() => openProject(item)}>
                      View project<span className="sr-only"> {item.name}</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="portfolio-section" aria-labelledby="about-heading">
          <div className="portfolio-inner studio-grid">
            <div>
              <p className="eyebrow">About the studio</p>
              <h2 id="about-heading">Design in motion.</h2>
            </div>
            <div className="studio-copy">
              <p>I’m Alex, a digital designer working across product design, interaction, and visual systems. I use prototypes to explore how an idea behaves before deciding how it should look.</p>
              <p className="demo-note">Demo portfolio. Projects and headline figures are illustrative.</p>
            </div>
          </div>
        </section>

        <section id="playground" className="portfolio-section playground-section" aria-labelledby="play-heading">
          <div className="portfolio-inner">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Interactive canvas</p>
                <h2 id="play-heading">Make a mark.</h2>
              </div>
              <a className="button button-primary" href="#top">Open the canvas</a>
            </div>
            <ul className="play-grid">
              {tools.map(({ icon: Icon, label, shortcut, detail }) => (
                <li key={shortcut}>
                  <span className="play-icon"><Icon size={20} aria-hidden="true" /><kbd>{shortcut}</kbd></span>
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="portfolio-section">
          <div className="portfolio-inner practice-grid">
            <section id="experience" aria-labelledby="experience-heading">
              <h2 id="experience-heading">Experience</h2>
              <dl className="practice-list">
                {experience.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.detail}</dd></div>)}
              </dl>
            </section>
            <section id="toolkit" aria-labelledby="toolkit-heading">
              <h2 id="toolkit-heading">Toolkit</h2>
              <dl className="practice-list">
                {toolkit.map(item => (
                  <div key={item.title} className="toolkit-item">
                    <Layers3 size={18} aria-hidden="true" />
                    <div><dt>{item.title}</dt><dd>{item.tools}</dd></div>
                  </div>
                ))}
              </dl>
            </section>
          </div>
        </div>

        <section id="contact" className="portfolio-section contact-section" aria-labelledby="contact-heading">
          <div className="portfolio-inner studio-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2 id="contact-heading">Let’s talk.</h2>
              <p className="contact-intro">Put your idea into a short project brief. You can copy it or download it to share separately.</p>
            </div>
            <ProjectBrief />
          </div>
        </section>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-inner footer-inner">
          <a className="footer-brand" href="#top"><span>NX</span> Alex Carter Studio</a>
          <a className="back-top" href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
      </footer>

      <dialog className="project-dialog" ref={dialogRef} aria-labelledby="project-title">
        <form method="dialog"><button aria-label="Close project" className="dialog-close"><X size={22} /></button></form>
        {project && (
          <>
            <ProjectArtwork project={project} />
            <div className="dialog-body">
              <p className="eyebrow">{project.discipline} · Concept project</p>
              <h2 id="project-title">{project.name}</h2>
              <p>{project.summary}</p>
              <dl className="practice-list">
                <div><dt>Brief</dt><dd>{project.brief}</dd></div>
                <div><dt>Approach</dt><dd>{project.approach}</dd></div>
                <div><dt>Deliverables</dt><dd>{project.deliverables}</dd></div>
              </dl>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
