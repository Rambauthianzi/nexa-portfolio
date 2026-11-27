import { CirclePlay, SkipBack, SkipForward } from 'lucide-react'
import type { Project } from './projects'

const activity = [23, 37, 29, 44, 35, 50, 41, 60, 57, 67, 55, 77, 68, 86, 72, 91]

export function ProjectArtwork({ project }: { project: Project }) {
  if (project.id === 'signal') {
    return (
      <div className="project-art signal-art" aria-hidden="true">
        <div className="signal-window">
          <div className="signal-top"><strong>◈ Signal</strong><span>Last 7 days</span></div>
          <div className="signal-body">
            <span className="signal-caption">Overview</span>
            <div className="signal-metrics">
              <div><small>Active users</small><strong>24.8k</strong></div>
              <div><small>Sessions</small><strong>38.2k</strong></div>
              <div><small>Conversion</small><strong>6.4%</strong></div>
            </div>
            <div className="signal-chart">
              {activity.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (project.id === 'forma') {
    return (
      <div className="project-art forma-art" aria-hidden="true">
        <div className="forma-print forma-print-back"><div className="forma-pattern" /></div>
        <div className="forma-print forma-print-front">
          <div className="forma-pattern" />
          <strong>FORMA</strong>
          <small>Independent design festival</small>
        </div>
      </div>
    )
  }

  return (
    <div className="project-art orbit-art" aria-hidden="true">
      <div className="orbit-vinyl" />
      <div className="orbit-player">
        <div className="orbit-top"><b>ORBIT</b><span>Now playing</span></div>
        <div className="orbit-cover" />
        <b>After Hours</b>
        <small>Night Studies</small>
        <div className="orbit-progress" />
        <div className="orbit-controls"><SkipBack /><CirclePlay /><SkipForward /></div>
      </div>
    </div>
  )
}
