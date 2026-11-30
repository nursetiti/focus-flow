import {useStudy} from '../state/StudyContext'
export default function Today(){
    const {state} = useStudy()

    return(
        <h1>You have {state.courses.length} courses and {state.sessions.length} study sessions</h1>
    )
}
