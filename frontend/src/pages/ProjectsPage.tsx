import { useEffect, useState } from 'react';
import { getProjects } from '../lib/supabase';
import { ProjectCard } from '../components/shared/ProjectCard';
import { Button } from '../components/ui/Button';
import { SvgIcon } from '../components/ui/SvgIcon';
import type { Project } from '../types';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProjects();
      setProjects(data || []);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 1. Loading State
  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-border-20" />
        ))}
      </div>
    );
  }

  // 2. Error State
  if (error) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-error-light text-error">
          <span className="text-3xl font-bold">!</span>
        </div>
        <h2 className="mb-2 text-h2 font-bold text-primary-active">Something went wrong</h2>
        <p className="mb-6 max-w-md text-body-md text-text-secondary">{error}</p>
        <Button onClick={fetchProjects}>Retry Connection</Button>
      </div>
    );
  }

  // 3. Empty State
  if (projects.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-subtle text-primary-active">
          <SvgIcon src="/Projects-icon.svg" size={32} />
        </div>
        <h2 className="mb-2 text-h2 font-bold text-primary-active">No Projects</h2>
        <p className="mb-6 max-w-md text-body-md text-text-secondary">
          You don't have any projects yet. Start by creating your first workspace.
        </p>
        <Button>Create New Project</Button>
      </div>
    );
  }

  // 4. Success State
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-h1 font-bold text-primary-active">Projects</h1>
          <p className="text-body-md text-text-secondary">Manage and curate your projects</p>
        </div>
        <Button>Create New Project</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}

        <button className="flex h-full min-h-[250px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-border-20 text-text-tertiary transition-colors hover:border-primary hover:text-primary">
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary-subtle text-2xl text-primary-active">
            +
          </div>
          <span className="font-medium">ADD PROJECT</span>
        </button>
      </div>
    </div>
  );
}