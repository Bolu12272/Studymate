import { createContext, useContext, useState, useEffect } from 'react'
const SubjectContext = createContext()

const initialSubjects = [
    {
        id: 1,
        name: 'Mathematics',
        code: 'MTH 201',
        description: 'Explore algebra, calculus and geometry.',
        topics: [],
        sessions: []
    },

    {
        id: 2,
        name: 'Physics', 
        code: 'PHY 201',
        description: 'Study motion. forces and energy.',
        topics: [],
        sessions: []
    }
]

export function SubjectProvider({children}) {

    const [subjects, setSubjects] = useState(() => {
        const savedSubjects = localStorage.getItem('studymate-subjects')

        return savedSubjects ? JSON.parse(savedSubjects) : initialSubjects
    })

    useEffect(() => {
        localStorage.setItem('studymate-subjects', JSON.stringify(subjects))
    }, [subjects])

    function addSubject(name, code, description) {
        const newSubject = {
            id: Date.now(),
            name,
            code,
            description,
            topics: [],
            sessions: []
        }

        setSubjects((prevSubjects) => [
            ...prevSubjects,
            newSubject
        ]

        )
    }

    function addTopic(subjectId, topicName) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                        ...subject,
                        topics: [
                            ...subject.topics,
                            {
                                id: Date.now(),
                                name: topicName,
                                completed: false
                            }
                        ]
                    }
                    :subject
    
            )

        )
    }

    function addSession(subjectId, sessionData) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                         ...subject,
                         sessions: [
                              ...(subject.sessions || []),
                              {
                                 id: Date.now(),
                                 ...sessionData
                              }
                         ]
                    }
                    : subject
            )
        )
    }

    function editSession(subjectId, sessionId, updatedData) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                         ...subject,
                         sessions: (subject.sessions || []).map((session) =>
                            session.id === sessionId
                                ? { ...session, ...updatedData}
                                : session
                        )
                    }
                    : subject

            )
        )
    }

    function deleteSession(subjectId, sessionId) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                         ...subject,
                         sessions: (subject.sessions || []).filter(
                            (session) => session.id !== sessionId 
                         )
                    }
                    : subject
            )
        )
    }

    function toggleSessionCompleted(subjectId, sessionId) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                        ...subject,
                        sessions: (subject.sessions || []).map((session) =>
                            session.id === sessionId
                                ? {
                                    ...session,
                                    completed: !session.completed
                                }
                                : session
                        )
                    }
                    : subject
            )
        )
    }

    function editSubject(subjectId, updatedName, updatedCode, updatedDescription) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                         ...subject,
                         name: updatedName,
                         code: updatedCode,
                         description: updatedDescription
                    }

                    : subject
            )
        )
    }

    function deleteSubject(subjectId) {
        setSubjects((prevSubjects) =>
            prevSubjects.filter(
                (subject) => subject.id !== subjectId
            )
        )
    }

    function toggleTopic(subjectId, topicId) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                        ...subject,
                        topics: subject.topics.map((topic) =>
                            topic.id === topicId
                                ? {
                                    ...topic,
                                    completed: !topic.completed
                                }
                                : topic
                        )
                    }
                    : subject
            )
        )
    }

    function editTopic(subjectId, topicId, newName) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                        ...subject,
                        topics: subject.topics.map((topic) =>
                            topic.id === topicId
                                ? { ...topic, name: newName }
                                : topic
                        )
                    }
                    : subject
            )
        )
    }

    function deleteTopic(subjectId, topicId) {
        setSubjects((prevSubjects) =>
            prevSubjects.map((subject) =>
                subject.id === subjectId
                    ? {
                        ...subject,
                        topics: subject.topics.filter(
                            (topic) => topic.id !== topicId
                        )
                    }
                    : subject
            )
        )
    }



    return (
        <SubjectContext.Provider value={{ 
            subjects, 
            setSubjects, 
            addTopic, 
            toggleTopic,
            editTopic,
            deleteTopic,
            addSubject,
            editSubject,
            deleteSubject,
            addSession,
            editSession,
            deleteSession,
            toggleSessionCompleted
             }}>
            {children}
        </SubjectContext.Provider>
    )

    
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSubjects() {
    return useContext(SubjectContext)
}