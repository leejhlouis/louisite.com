'use client'

import { useMemo, useState } from 'react'
import { filters } from '@/constants/projects'
import ProjectCard from '@/components/projects/ProjectCard'
import type ProjectProps from '@/types/components/ProjectProps'
import Badge from '@/components/ui/Badge'
import Heading2 from '@/components/ui/heading/Heading2'

export default function ProjectListClient({
  initialProjects
}: {
  initialProjects: ProjectProps[]
}) {
  const moreProjects = useMemo(
    () =>
      initialProjects
        .filter(project => !project.featured)
        .map(project => ({
          project,
          technologies: new Set([...project.techStacks, ...(project.otherTechStacks ?? [])])
        })),
    [initialProjects]
  )
  const availableFilters = filters.filter(filter =>
    moreProjects.some(({ technologies }) => technologies.has(filter))
  )
  const [selected, setSelected] = useState<string[]>([])
  const filteredProjects = moreProjects.filter(({ technologies }) =>
    selected.every(filter => technologies.has(filter))
  )

  return (
    <div className='animate-fade-in mt-16 [--fade-in-delay:500ms] sm:mt-20'>
      <section id='more-projects' className='scroll-mt-20' aria-labelledby='more-projects-heading'>
        <div className='mb-6 max-w-2xl'>
          <Heading2 id='more-projects-heading' className='pb-0'>
            More projects
          </Heading2>
          <p className='text-muted mt-2 pb-0 leading-7'>
            Additional builds, experiments, and earlier work from across the archive.
          </p>
        </div>
        <ul
          className='mb-8 flex flex-wrap items-center gap-2'
          aria-label='Filter more projects by technology'
        >
          <li className='text-muted mr-2 font-mono text-xs font-semibold tracking-[0.18em] uppercase'>
            Filter
          </li>
          {availableFilters.map(filter => (
            <li key={filter}>
              <Badge
                active={selected.includes(filter)}
                onClick={() => {
                  setSelected(previous =>
                    previous.includes(filter)
                      ? previous.filter(selectedFilter => selectedFilter !== filter)
                      : [...previous, filter]
                  )
                }}
              >
                {filter}
              </Badge>
            </li>
          ))}
        </ul>
        {!filteredProjects.length ? (
          <p className='text-muted'>
            No projects match these filters.{' '}
            <button
              type='button'
              className='text-signal font-semibold underline-offset-4 hover:underline'
              onClick={() => setSelected([])}
            >
              Clear all filters
            </button>
            .
          </p>
        ) : (
          <div className='grid grid-cols-1'>
            {filteredProjects.map(({ project }) => (
              <ProjectCard key={project.slug} {...project} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
