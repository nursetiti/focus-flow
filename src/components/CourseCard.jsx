import '../components/styles.css'
import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import courseColors from '../utils/colors'

export default function CourseCard({
  code, name, hoursDone, hoursGoal, topicsDone, topicsTotal, next,
  colorName, onEdit, onDelete,
}) {
  const { color, soft, ink } = courseColors[colorName] ?? courseColors.purple
  const pct = hoursGoal > 0 ? Math.min(100, (hoursDone / hoursGoal) * 100) : 0

  return (
    <div
      className="course-card"
      style={{ '--course': color, '--course-soft': soft, '--course-ink': ink }}
    >
      <div className="card-header">
        <p className="card-code">{code}</p>
        <div className="card-actions">
          <button type="button" className="icon-btn" aria-label={`Edit ${name}`} onClick={onEdit}>
            <FiEdit2 size={18} />
          </button>
          <button type="button" className="icon-btn" aria-label={`Delete ${name}`} onClick={onDelete}>
            <FiTrash2 size={18} />
          </button>
        </div>
      </div>

      <h2 className="card-course">{name}</h2>

      <div>
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="progress-analysis">
          <span>{hoursDone} / {hoursGoal}h this week</span>
          <span>{topicsDone} of {topicsTotal} topics</span>
        </div>
      </div>

      <p className="card-footer">Next up: {next || 'Add your first topic'}</p>
    </div>
  )
}