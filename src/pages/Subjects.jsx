import '../styles/Subjects.css'
import { useSubjects } from '../context/SubjectContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Subjects() {
    const { subjects, addSubject } = useSubjects()

    const [showAddForm, setShowAddForm] = useState(false)

    const [subjectName, setSubjectName] = useState('')
    const [subjectCode, setSubjectCode] = useState('')
    const [subjectDescription, setSubjectDescription] = useState('')

    function handleAddSubject(e) {
        e.preventDefault()

        if (!subjectName.trim() || !subjectCode.trim() || !subjectDescription.trim()) {
            return
        }

        addSubject(
            subjectName.trim(),
            subjectCode.trim(),
            subjectDescription.trim()
        )

        setSubjectName('')
        setSubjectCode('')
        setSubjectDescription('')
        setShowAddForm(false)
    }

    return (
        <main className="subjects-page">
            <section className="subjects-header">
                <div className="subjects-heading">
                    <h1>My Subjects</h1>
                    <p>Manage all your subjects in one place.</p>
                </div>

                <button className="add-subject-btn"
                        onClick={() => setShowAddForm(true)}>
                    + Add Subject
                </button>
            </section>

            {showAddForm && (
                <form className="add-subject-form" onSubmit={handleAddSubject}>
                    <h2>Add New Subject</h2>

                    <input
                        type="text"
                        placeholder="Subject Name"
                        value={subjectName}
                        onChange={(e) => setSubjectName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Course Code"
                        value={subjectCode}
                        onChange={(e) => setSubjectCode(e.target.value)}
                    />

                    <textarea
                        placeholder="Subject Description"
                        value={subjectDescription}
                        onChange={(e) => setSubjectDescription(e.target.value)}
                    />

                    <button type="submit">Save Subject</button>

                    <button
                        type="button"
                        onClick={() => setShowAddForm(false)}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <div className='subjects-grid'>
                {subjects.map((subject) => (
                    <Link
                        key={subject.id}
                        to={`/subjects/${subject.id}`}
                        className='subject-card-link'
                        >

                        
                        <article className='subject-card'>
                            <h2>{subject.name}</h2>
                            <p>{subject.description}</p>
                            <span className='subject-code'>
                                {subject.code}
                            </span>
                            <p>{subject.topics.length}</p>
                        </article>
                    </Link>
                ))}


            </div>
        </main>
    )
}

export default Subjects