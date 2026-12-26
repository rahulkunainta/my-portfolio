import { useState } from 'react';
import projects from '../../data/projects';
import ProjectCard from './ProjectCard';
import CertificatesSection from '../certificates/CertificatesSection';
import TechStack from '../skills/TechStack';

const tabs = [['projects', 'PROJECTS'], ['certificates', 'CERTIFICATES'], ['techstack', 'TECH STACK']];

export default function ProjectsSection() {
  const [tab, setTab] = useState('projects');
  const [expanded, setExpanded] = useState({ projects: false, certificates: false });
  const [run, setRun] = useState(0);
  const open = expanded[tab];
  const view = (name) => (tab === name ? 'showcase-view active' : 'showcase-view');
  const select = (name) => { setTab(name); if (name === 'techstack') setRun((n) => n + 1); };

  return (
    <section className="showcase-section" id="showcase">
      <div className="showcase-container">
<p className="showcase-small-title">PORTFOLIO REEL</p>

    <div className="showcase-header">
      <h2 className="showcase-title">Featured <span>Showcase</span></h2>
      <p className="showcase-subtitle">
        Explore my best projects, certifications, and technologies crafted with precision and creativity.
      </p>
    </div>
        <div className="showcase-tabs">
          {tabs.map(([name, label]) => (
            <div key={name} className={tab === name ? 'tab-btn active' : 'tab-btn'} onClick={() => select(name)}>{label}</div>
          ))}
        </div>
        <button className="view-all-btn" id="toggleProjectsBtn" style={{ display: tab === 'techstack' ? 'none' : undefined }}
          onClick={() => setExpanded((e) => ({ ...e, [tab]: !e[tab] }))}>
          <span>{open ? 'See Less' : tab === 'certificates' ? 'View All Certificates' : 'View All Projects'}</span>{' '}
          <i key={String(open)} className={`fa-solid ${open ? 'fa-arrow-up' : 'fa-arrow-right-long'}`}></i>
        </button>
        <div className="showcase-views">
          <div id="projects-view" className={view('projects')}>
            <div className={expanded.projects ? 'projects-grid show-all' : 'projects-grid'}>
              {projects.map((p) => <ProjectCard key={p.title} {...p} />)}
            </div>
          </div>
          <div id="certificates-view" className={view('certificates')}><CertificatesSection /></div>
          <div id="tech-orbit-view-v3" className={view('techstack')}><TechStack run={run} /></div>
        </div>
      </div>
    </section>
  );
}
