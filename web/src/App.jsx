import { useEffect, useMemo, useState } from 'react'
import './styles.css'

const defaultData = {
  posts: [
    {
      id: crypto.randomUUID(),
      author: 'Anika Patel',
      topic: 'Hackathon team',
      body: 'Looking for 2 frontend devs for the sustainability hackathon this weekend!',
      time: '10m ago',
    },
    {
      id: crypto.randomUUID(),
      author: 'Carlos Diaz',
      topic: 'Library study session',
      body: 'Group work for CS201 tonight, table 4A. Bring laptop + charger.',
      time: '24m ago',
    },
  ],
  courses: [
    {
      id: crypto.randomUUID(),
      title: 'Data Structures',
      professor: 'Prof. Lee',
      details: 'Week 3: Trees & graphs. New practice set and office hours update.',
      badge: 'Update',
    },
    {
      id: crypto.randomUUID(),
      title: 'Modern Art History',
      professor: 'Prof. Nguyen',
      details: 'Field trip permission form due Friday. Slides posted in resources.',
      badge: 'Announcement',
    },
  ],
  groups: [
    {
      id: crypto.randomUUID(),
      title: 'AI Ethics Circle',
      meta: 'Wednesdays · Humanities Hall 3F',
    },
    {
      id: crypto.randomUUID(),
      title: 'Intramural Soccer',
      meta: 'Matches Saturday 10am · Rec Field',
    },
    {
      id: crypto.randomUUID(),
      title: 'Women in Tech',
      meta: 'Mentorship kickoff this Thursday',
    },
  ],
  resources: [
    { id: crypto.randomUUID(), title: 'Campus Writing Center', url: 'writing.center' },
    { id: crypto.randomUUID(), title: 'Counseling & Wellness', url: 'wellness.college' },
    { id: crypto.randomUUID(), title: 'Career Services', url: 'career.office' },
    { id: crypto.randomUUID(), title: 'Tutoring Schedule', url: 'tutoring.portal' },
  ],
}

const storageKey = 'campusconnect-state'

function usePersistentState(initial) {
  const startingValue = useMemo(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      if (!saved) return initial
      return JSON.parse(saved)
    } catch (err) {
      console.error('Failed to parse saved state', err)
      return initial
    }
  }, [initial])

  const [state, setState] = useState(startingValue)

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(state))
  }, [state])

  return [state, setState]
}

function App() {
  const [data, setData] = usePersistentState(defaultData)

  const [postDraft, setPostDraft] = useState({ author: '', topic: '', body: '' })
  const [courseDraft, setCourseDraft] = useState({ title: '', professor: '', details: '' })
  const [groupDraft, setGroupDraft] = useState({ title: '', meta: '' })
  const [resourceDraft, setResourceDraft] = useState({ title: '', url: '' })

  const addPost = () => {
    const author = postDraft.author.trim()
    const topic = postDraft.topic.trim()
    const body = postDraft.body.trim()
    if (!author || !topic || !body) return

    const post = {
      id: crypto.randomUUID(),
      author,
      topic,
      body,
      time: 'Just now',
    }
    setData((prev) => ({ ...prev, posts: [post, ...prev.posts] }))
    setPostDraft({ author: '', topic: '', body: '' })
  }

  const addCourse = () => {
    const title = courseDraft.title.trim()
    const professor = courseDraft.professor.trim()
    const details = courseDraft.details.trim()
    if (!title || !professor || !details) return

    const course = {
      id: crypto.randomUUID(),
      title,
      professor,
      details,
      badge: 'New',
    }
    setData((prev) => ({ ...prev, courses: [course, ...prev.courses] }))
    setCourseDraft({ title: '', professor: '', details: '' })
  }

  const addGroup = () => {
    const title = groupDraft.title.trim()
    const meta = groupDraft.meta.trim()
    if (!title) return
    const group = {
      id: crypto.randomUUID(),
      title,
      meta: meta || 'Details coming soon',
    }
    setData((prev) => ({ ...prev, groups: [group, ...prev.groups] }))
    setGroupDraft({ title: '', meta: '' })
  }

  const addResource = () => {
    const title = resourceDraft.title.trim()
    const url = resourceDraft.url.trim()
    if (!title || !url) return
    const resource = { id: crypto.randomUUID(), title, url }
    setData((prev) => ({ ...prev, resources: [resource, ...prev.resources] }))
    setResourceDraft({ title: '', url: '' })
  }

  const clearSection = (section) => {
    setData((prev) => ({ ...prev, [section]: [] }))
  }

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">CampusConnect</p>
          <h1>Meet, collaborate, and stay in sync.</h1>
          <p className="lede">
            Students can share updates and professors can post course info without leaving the app.
          </p>
          <div className="actions">
            <button className="primary" onClick={() => document.getElementById('post-author')?.focus()}>
              Start a conversation
            </button>
            <button className="ghost" onClick={() => document.getElementById('course-title')?.focus()}>
              Publish a course
            </button>
          </div>
        </div>
        <div className="card">
          <h3>Quick post</h3>
          <label className="field">
            <span>Student</span>
            <input
              id="post-author"
              placeholder="Your name"
              value={postDraft.author}
              onChange={(e) => setPostDraft((p) => ({ ...p, author: e.target.value }))}
            />
          </label>
          <label className="field">
            <span>Topic</span>
            <input
              placeholder="Study group, question, or update"
              value={postDraft.topic}
              onChange={(e) => setPostDraft((p) => ({ ...p, topic: e.target.value }))}
            />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea
              placeholder="Share something with your campus"
              value={postDraft.body}
              onChange={(e) => setPostDraft((p) => ({ ...p, body: e.target.value }))}
            />
          </label>
          <button className="primary" onClick={addPost} disabled={!postDraft.author || !postDraft.topic || !postDraft.body}>
            Post update
          </button>
        </div>
      </header>

      <main className="grid">
        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Student feed</p>
              <h2>Campus pulse</h2>
            </div>
            <div className="panel__actions">
              <button className="ghost" onClick={addPost} disabled={!postDraft.author || !postDraft.topic || !postDraft.body}>
                Add post
              </button>
              <button className="ghost" onClick={() => clearSection('posts')} disabled={!data.posts.length}>
                Clear
              </button>
            </div>
          </header>
          {data.posts.length ? (
            <ul className="stack">
              {data.posts.map((post) => (
                <li key={post.id} className="item">
                  <p className="meta">
                    {post.author} · {post.time}
                  </p>
                  <p className="title">{post.topic}</p>
                  <p className="body">{post.body}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">No student posts yet. Be the first to share.</div>
          )}
        </section>

        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Professors</p>
              <h2>Courses &amp; announcements</h2>
            </div>
            <div className="panel__actions">
              <button className="ghost" onClick={addCourse} disabled={!courseDraft.title || !courseDraft.professor || !courseDraft.details}>
                Publish
              </button>
              <button className="ghost" onClick={() => clearSection('courses')} disabled={!data.courses.length}>
                Clear
              </button>
            </div>
          </header>
          <div className="card inline-form">
            <label className="field">
              <span>Course</span>
              <input
                id="course-title"
                placeholder="Course title"
                value={courseDraft.title}
                onChange={(e) => setCourseDraft((c) => ({ ...c, title: e.target.value }))}
              />
            </label>
            <label className="field">
              <span>Professor</span>
              <input
                placeholder="Professor name"
                value={courseDraft.professor}
                onChange={(e) => setCourseDraft((c) => ({ ...c, professor: e.target.value }))}
              />
            </label>
            <label className="field">
              <span>Details</span>
              <textarea
                placeholder="Syllabus, resources, or announcements"
                value={courseDraft.details}
                onChange={(e) => setCourseDraft((c) => ({ ...c, details: e.target.value }))}
              />
            </label>
            <button className="primary" onClick={addCourse} disabled={!courseDraft.title || !courseDraft.professor || !courseDraft.details}>
              Publish course update
            </button>
          </div>
          {data.courses.length ? (
            <ul className="stack">
              {data.courses.map((course) => (
                <li key={course.id} className="item">
                  <div className="course-head">
                    <p className="meta">{course.professor}</p>
                    <span className="badge">{course.badge}</span>
                  </div>
                  <p className="title">{course.title}</p>
                  <p className="body">{course.details}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">No courses yet. Add the first announcement.</div>
          )}
        </section>

        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Study groups</p>
              <h2>Join or start a circle</h2>
            </div>
            <div className="panel__actions">
              <button className="ghost" onClick={() => clearSection('groups')} disabled={!data.groups.length}>
                Clear
              </button>
            </div>
          </header>
          <div className="inline-grid">
            <div className="card">
              <label className="field">
                <span>Group name</span>
                <input
                  placeholder="Create a new group"
                  value={groupDraft.title}
                  onChange={(e) => setGroupDraft((g) => ({ ...g, title: e.target.value }))}
                />
              </label>
              <label className="field">
                <span>When/where</span>
                <input
                  placeholder="Schedule or location"
                  value={groupDraft.meta}
                  onChange={(e) => setGroupDraft((g) => ({ ...g, meta: e.target.value }))}
                />
              </label>
              <button className="primary" onClick={addGroup} disabled={!groupDraft.title}>
                Create group
              </button>
            </div>
            <div className="stack">
              {data.groups.length ? (
                data.groups.map((group) => (
                  <div key={group.id} className="item">
                    <p className="title">{group.title}</p>
                    <p className="body">{group.meta}</p>
                  </div>
                ))
              ) : (
                <div className="empty">No study groups. Add one to help classmates connect.</div>
              )}
            </div>
          </div>
        </section>

        <section className="panel">
          <header className="panel__head">
            <div>
              <p className="eyebrow">Resources</p>
              <h2>Quick access</h2>
            </div>
            <div className="panel__actions">
              <button className="ghost" onClick={() => addResource()} disabled={!resourceDraft.title || !resourceDraft.url}>
                Add
              </button>
              <button className="ghost" onClick={() => clearSection('resources')} disabled={!data.resources.length}>
                Clear
              </button>
            </div>
          </header>
          <div className="resource-grid">
            <div className="card">
              <label className="field">
                <span>Title</span>
                <input
                  placeholder="Resource name"
                  value={resourceDraft.title}
                  onChange={(e) => setResourceDraft((r) => ({ ...r, title: e.target.value }))}
                />
              </label>
              <label className="field">
                <span>Link or location</span>
                <input
                  placeholder="URL or where to find it"
                  value={resourceDraft.url}
                  onChange={(e) => setResourceDraft((r) => ({ ...r, url: e.target.value }))}
                />
              </label>
              <button className="primary" onClick={addResource} disabled={!resourceDraft.title || !resourceDraft.url}>
                Save resource
              </button>
            </div>
            {data.resources.length ? (
              <div className="resource-list">
                {data.resources.map((resource) => (
                  <div key={resource.id} className="resource-item">
                    <p className="title">{resource.title}</p>
                    <p className="body">{resource.url}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty">No resources yet. Add a quick link.</div>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
