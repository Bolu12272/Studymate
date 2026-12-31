import '../styles/Subjects.css'
import { useSubjects } from '../context/SubjectContext'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Trash2 } from 'lucide-react'


function Subjects() {
    const { 
        subjects, 
        addSubject, 
        editSubject, 
        deleteSubject 
    } = useSubjects()

    const [editingSubjectId, setEditingSubjectId] = useState(null)

    const [editName, setEditName] = useState('')
    const [editCode, setEditCode] = useState('')
    const [editDescription, setEditDescription] = useState('')

    const [showAddForm, setShowAddForm] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [subjectFilter, setSubjectFilter] = useState('all')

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

    function handleEditClick(subject) {
        setEditingSubjectId(subject.id)

        setEditName(subject.name)
        setEditCode(subject.code)
        setEditDescription(subject.description)
    }

    function handleSaveEdit(e) {
        e.preventDefault()

        if (!editName.trim() || !editCode.trim() || !editDescription.trim()) {
            return
        }

        editSubject(
            editingSubjectId,
            editName.trim(),
            editCode.trim(),
            editDescription.trim()
        )

        setEditingSubjectId(null)
        setEditName('')
        setEditCode('')
        setEditDescription('')
    }

    const filteredSubjects = subjects.filter((subject) => {
        const matchesSearch =
            subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            subject.code.toLowerCase().includes(searchTerm.toLowerCase())

        const matchesFilter =
            subjectFilter === 'all' ||
            (subjectFilter === 'withTopics' && subject.topics.length > 0) ||
            (subjectFilter === 'withoutTopics' && subject.topics.length === 0)

        return matchesSearch && matchesFilter
    })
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

            <div className='subjects-search'>
                <select
                    value={subjectFilter}
                    onChange={(e) => setSubjectFilter(e.target.value)}
                >
                    <option value="all">All Subjects</option>
                    <option value="withTopics">Subjects With Topics</option>
                    <option value="withoutTopics">Subjects Without Topics</option>
                </select>
                <input
                    type='text'
                    placeholder='Search subjects by name or course code...'
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

            </div>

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

            {editingSubjectId !== null && (
                <form className="add-subject-form" onSubmit={handleSaveEdit}>
                    <h2>Edit Subject</h2>

                    <input
                        type="text"
                        placeholder="Subject Name"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                    />

                    <input
                        type="text"
                        placeholder="Course Code"
                        value={editCode}
                        onChange={(e) => setEditCode(e.target.value)}
                    />

                    <textarea
                        placeholder="Subject Description"
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                    />

                    <button type="submit">Save Changes</button>

                    <button
                        type="button"
                        onClick={() => setEditingSubjectId(null)}
                    >
                        Cancel
                    </button>
                </form>
            )}

            <div className="subjects-grid">
                {filteredSubjects.length === 0 ? (
                    <p className='no-subjects'>
                        No Subjects Found. Try Another Search.

                    </p>
                ) : (
                    filteredSubjects.map((subject) => (
                    <article className="subject-card" key={subject.id}>
                        <Link
                            to={`/subjects/${subject.id}`}
                            className="subject-card-link"
                        >
                            <h2>{subject.name}</h2>

                            <p>{subject.description}</p>

                            <span className="subject-code">
                                {subject.code}
                            </span>

                            <p>
                                {subject.topics.length} {subject.topics.length === 1 ? 'topic' : 'topics'}
                            </p>
                        </Link>

                        <button
                            type="button"
                            className="edit-subject-btn"
                            onClick={() => {
                                
                                handleEditClick(subject)
                            }}
                        >
                            Edit
                        </button>

                        <button
                            type='button'
                            className='delete-subject-btn'
                            onClick={() => {
                                const confirmDelete = window.confirm(
                                    `Are you sure you want to delete ${subject.name}?`
                                )

                                if (confirmDelete) {
                                    deleteSubject(subject.id)
                                }
                            }}
                        >
                            <Trash2 size={16}/>
                            Delete
                        </button>
                    </article>
                ))
            )}
            </div>
        </main>
    )
}

export default Subjects