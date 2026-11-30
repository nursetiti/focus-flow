export const initialState = {
  courses: [
    {
      id: 'ml',
      code: 'CSC 415',
      name: 'Machine Learning',
      colorName: 'aqua',
      weeklyGoalHours: 6,
      notes: '',
      topics: [
        { id: 'ml-1', name: 'Linear regression', doneAt: '2026-11-16' },
        { id: 'ml-2', name: 'Gradient descent', doneAt: '2026-11-24' },
        { id: 'ml-3', name: 'Neural networks', doneAt: null },
      ],
    },
      {
      id: 'os',
      code: 'CSC 410',
      name: 'Operating System',
      colorName: 'purple',
      weeklyGoalHours: 7,
      notes: '',
      topics: [
        { id: 'os-1', name: 'Distributed Systems', doneAt: '2026-11-14' },
        { id: 'os-2', name: 'Batch processing', doneAt: '2026-11-26' },
        { id: 'os-3', name: 'Databases', doneAt: null },
      ],
    },
  ],

  sessions: [
    { id: 's1', courseId: 'ml', startedAt: '2026-11-27T09:00', minutes: 90, note: 'Gradient descent exercises' },
    { id: 's2', courseId: 'ml', startedAt: '2026-11-25T18:00', minutes: 80, note: 'Decision trees' },
    { id: 's3', courseId: 'os', startedAt: '2026-11-26T16:00', minutes: 80, note: 'Distributed Systems' },
  ],
}

export function studyReducer(state, action) {
  switch (action.type) {
    case 'ADD_COURSE':
      return {
        ...state,
        courses: [...state.courses, action.course],
      }

    case 'UPDATE_COURSE':
      return {
        ...state,
        courses: state.courses.map((c) =>
          c.id === action.course.id ? { ...c, ...action.course } : c
        ),
      }

    case 'DELETE_COURSE':
      return {
        ...state,
        courses: state.courses.filter((c) => c.id !== action.id),
        sessions: state.sessions.filter((s) => s.courseId !== action.id),
      }

    case 'ADD_SESSION':
        return{
            ...state,
            sessions: [...state.sessions, action.session]
        }

    default:
      throw new Error(`Unknown action: ${action.type}`)
  }
}