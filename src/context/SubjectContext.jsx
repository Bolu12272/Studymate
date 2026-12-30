import { createContext, useContext, useState, useEffect } from 'react'
const SubjectContext = createContext()

const initialSubjects = [
    {
        id: 1,
        name: 'Mathematics',
        code: 'MTH 201',
        description: 'Explore algebra, calculus and geometry.',
        topics: []
    },

    {
        id: 2,
        name: 'Physics', 
        code: 'PHY 201',
        description: 'Study motion. forces and energy.',
        topics: []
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
            topics: []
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
            deleteSubject
             }}>
            {children}
        </SubjectContext.Provider>
    )

    
}

export function useSubjects() {
        return useContext(SubjectContext)
    }