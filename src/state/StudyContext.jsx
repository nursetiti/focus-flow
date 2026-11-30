import { createContext, useContext, useReducer } from 'react'
import { initialState, studyReducer } from './studyReducer'

const StudyContext = createContext(null)

export function StudyProvider({ children }) {
  const [state, dispatch] = useReducer(studyReducer, initialState)

  return (
    <StudyContext value={{ state, dispatch }}>
      {children}
    </StudyContext>
  )
}

export function useStudy() {
  const context = useContext(StudyContext)
  if (context === null) {
    throw new Error('useStudy must be used inside <StudyProvider>')
  }
  return context
}