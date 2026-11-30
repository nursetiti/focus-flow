import { FiPlus } from 'react-icons/fi'
import { useState } from 'react'
import CourseCard from './CourseCard'
import AddCourse from './AddCourse.jsx'
import coursesData from './coursesData.js'
import './styles.css'

export default function Courses() {
  const [currentCourses, setCurrentCourses] = useState(coursesData)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Derived from state, so they update when a course is added
  const hoursDone = currentCourses.reduce((sum, c) => sum + c.hoursDone, 0)
  const weeklyGoal = currentCourses.reduce((sum, c) => sum + c.hoursGoal, 0)
  const count = currentCourses.length

  function openModal() {
    setIsModalOpen(true)
  }

  function closeModal() {
    setIsModalOpen(false)
  }

  function addCourseHandler(formData) {
    const values = Object.fromEntries(formData)

    const course = {
      id: crypto.randomUUID(),
      name: values.courseName.trim(),
      code: values.courseCode.trim().toUpperCase(),
      hoursGoal: Number(values.studyGoals),
      hoursDone: 0,
      topicsTotal: Number(values.topicsNo),
      topicsDone: 0,
      next: '',
      notes: values.notes.trim(),
      colorName: values.colorName,
    }

    setCurrentCourses((prev) => [...prev, course])
    closeModal()
  }

  return (
    <section className="course-section">
      <div className="course-header">
        <div>
          <h1 className="course-title">Courses</h1>
          <p className="course-subtitle">
            {count} {count === 1 ? 'course' : 'courses'} this semester · {hoursDone} of {weeklyGoal} hours studied this week
          </p>
        </div>
        <button type="button" className="add-btn" onClick={openModal}>
          <FiPlus size={16} /> Add course
        </button>
      </div>

      <div className="course-grid">
        {currentCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}

        <button type="button" className="empty-course" onClick={openModal}>
          <span className="add-course-empty" aria-hidden="true">+</span>
          <span>Add course</span>
        </button>
      </div>

      {isModalOpen && (
        <AddCourse addCourseHandler={addCourseHandler} onClose={closeModal} />
      )}
    </section>
  )
}