import './styles.css'
import Modal from './UI/Modal'
import { useState } from 'react'
import courseColors from '../utils/colors'

export default function AddCourse({ onClose, addCourseHandler }) {
  const [selectedColor, setSelectedColor] = useState('purple')

  return (
    <Modal onClose={onClose}>
      <form className="add-course-form" action={addCourseHandler}>
        <input type="hidden" name="colorName" value={selectedColor} />
        <h1>Add Course</h1>
        <p>Set up your course. You can edit anytime.</p>

        <div className="add-form-input">
          <div className="form-group">
            <label htmlFor="course-name">Course Name</label>
            <input id="course-name" name="courseName" placeholder="Machine Learning" required />
          </div>

          <div className="form-group course-code">
            <label htmlFor="course-code">Course Code</label>
            <input id="course-code" name="courseCode" placeholder="CSC 415" required />
          </div>

          <div className="form-group">
            <label htmlFor="studyGoals">Weekly study goal (hours)</label>
            <input id="studyGoals" name="studyGoals" type="number" min="1" max="40" step="0.5" placeholder="6" required />
          </div>

          <div className="form-group">
            <label htmlFor="topicsNo">No. of topics</label>
            <input id="topicsNo" name="topicsNo" type="number" min="1" max="100" placeholder="10" required />
          </div>
        </div>

        <div className="course-color">
          <p id="colour-label">Colour</p>
          <div className="color-options" role="group" aria-labelledby="colour-label">
            {Object.entries(courseColors).map(([colorName, shades]) => (
              <button
                key={colorName}
                type="button"
                className={`${colorName} ${selectedColor === colorName ? 'selected' : ''}`}
                style={{ backgroundColor: shades.color }}
                onClick={() => setSelectedColor(colorName)}
                aria-label={colorName}
                aria-pressed={selectedColor === colorName}
              />
            ))}
          </div>
        </div>

        <div className="extra">
          <label htmlFor="notes">Notes (optional)</label>
          <input id="notes" name="notes" placeholder="Exam date, lecturer, textbook" />
        </div>

        <div className="form-actions">
          <button type="button" onClick={onClose} className="cancel-btn">Cancel</button>
          <button type="submit" className="save-btn">Save course</button>
        </div>
      </form>
    </Modal>
  )
}