import { Link } from 'react-router-dom';
import { SvgIcon } from '../ui/SvgIcon';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const formattedDate = new Date(project.created_at).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  return (
    <div className="flex flex-col rounded-xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <h3 className="mb-2 text-h3 font-bold text-primary-active">{project.name}</h3>
      <p className="mb-4 line-clamp-2 text-body-sm text-text-secondary">
        {project.description || 'No description provided.'}
      </p>

      <div className="mb-4 flex items-center gap-4 text-sm font-medium text-primary-active/80">
        <Link to={`/project/${project.id}/epics`} className="flex items-center gap-1.5 hover:text-primary">
          <SvgIcon src="/Epics-icon.svg" size={18} />
          <span>Epics</span>
        </Link>
        <Link to={`/project/${project.id}/tasks`} className="flex items-center gap-1.5 hover:text-primary">
          <SvgIcon src="/Tasks-icon.svg" size={18} />
          <span>Tasks</span>
        </Link>
        <Link to={`/project/${project.id}/members`} className="flex items-center gap-1.5 hover:text-primary">
          <SvgIcon src="/Members-icon.svg" size={18} />
          <span>Members</span>
        </Link>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-border-20 pt-4 text-xs font-medium uppercase text-text-tertiary">
        <span>Created at</span>
        <span>{formattedDate}</span>
      </div>
    </div>
  );
}