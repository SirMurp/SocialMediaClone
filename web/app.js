const posts = [
  {
    author: 'Anika Patel',
    topic: 'Hackathon team',
    body: 'Looking for 2 frontend devs for the sustainability hackathon this weekend!',
    time: '10m ago'
  },
  {
    author: 'Carlos Diaz',
    topic: 'Library study session',
    body: 'Group work for CS201 tonight, table 4A. Bring laptop + charger.',
    time: '24m ago'
  }
];

const chatPreview = [
  { author: 'Maya', message: 'Slides for tomorrow are uploaded in #ai-ethics' },
  { author: 'Jordan', message: 'Anyone wants to practice interview questions later?' },
  { author: 'Sam', message: 'Prof. Lee just extended the deadline by 24h 🎉' }
];

const courses = [
  {
    title: 'Data Structures',
    professor: 'Prof. Lee',
    details: 'Week 3: Trees & graphs. New practice set and office hours update.',
    badge: 'Update'
  },
  {
    title: 'Modern Art History',
    professor: 'Prof. Nguyen',
    details: 'Field trip permission form due Friday. Slides posted in resources.',
    badge: 'Announcement'
  }
];

const groups = [
  { title: 'AI Ethics Circle', meta: 'Wednesdays · Humanities Hall 3F' },
  { title: 'Intramural Soccer', meta: 'Matches Saturday 10am · Rec Field' },
  { title: 'Women in Tech', meta: 'Mentorship kickoff this Thursday' }
];

const resources = [
  { title: 'Campus Writing Center', url: '#' },
  { title: 'Counseling & Wellness', url: '#' },
  { title: 'Career Services', url: '#' },
  { title: 'Tutoring Schedule', url: '#' }
];

const postsList = document.querySelector('#posts');
const chatList = document.querySelector('#chatPreview');
const courseList = document.querySelector('#courses');
const groupList = document.querySelector('#groups');
const resourcesList = document.querySelector('#resourcesList');
const newPostButton = document.querySelector('#newPostButton');
const postSheet = document.querySelector('#postSheet');
const closeSheet = document.querySelector('#closeSheet');
const postForm = document.querySelector('#postForm');
const courseForm = document.querySelector('#courseForm');
const clearPosts = document.querySelector('#clearPosts');
const clearCourses = document.querySelector('#clearCourses');
const newGroup = document.querySelector('#newGroup');
const refreshResources = document.querySelector('#refreshResources');

function renderPosts() {
  postsList.innerHTML = posts
    .map(
      (post) => `
      <li>
        <div class="meta">${post.author} · ${post.time}</div>
        <p class="title">${post.topic}</p>
        <p class="body">${post.body}</p>
      </li>
    `
    )
    .join('');
}

function renderChat() {
  chatList.innerHTML = chatPreview
    .map(
      (msg) => `
      <li>
        <p class="author">${msg.author}</p>
        <p class="message">${msg.message}</p>
      </li>
    `
    )
    .join('');
}

function renderCourses() {
  courseList.innerHTML = courses
    .map(
      (course) => `
      <li>
        <div class="meta">${course.professor} <span class="badge">${course.badge}</span></div>
        <p class="title">${course.title}</p>
        <p class="body">${course.details}</p>
      </li>
    `
    )
    .join('');
}

function renderGroups() {
  groupList.innerHTML = groups
    .map(
      (group) => `
      <li>
        <p class="title">${group.title}</p>
        <p class="body">${group.meta}</p>
      </li>
    `
    )
    .join('');
}

function renderResources() {
  resourcesList.innerHTML = resources
    .map(
      (resource) => `
      <li>
        <p class="title">${resource.title}</p>
        <p class="body">${resource.url === '#' ? 'Coming soon' : resource.url}</p>
      </li>
    `
    )
    .join('');
}

function toggleSheet(show) {
  postSheet.hidden = !show;
}

newPostButton.addEventListener('click', () => toggleSheet(true));
closeSheet.addEventListener('click', () => toggleSheet(false));

postForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(postForm);
  const author = formData.get('author');
  const topic = formData.get('topic');
  const body = formData.get('body');

  posts.unshift({ author, topic, body, time: 'Just now' });
  renderPosts();
  toggleSheet(false);
  postForm.reset();
});

courseForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(courseForm);
  courses.unshift({
    title: formData.get('title'),
    professor: formData.get('professor'),
    details: formData.get('details'),
    badge: 'New'
  });
  renderCourses();
  courseForm.reset();
});

clearPosts.addEventListener('click', () => {
  posts.splice(0, posts.length);
  renderPosts();
});

clearCourses.addEventListener('click', () => {
  courses.splice(0, courses.length);
  renderCourses();
});

newGroup.addEventListener('click', () => {
  groups.unshift({ title: 'New study hall', meta: 'Let’s meet tonight @ Library Atrium' });
  renderGroups();
});

refreshResources.addEventListener('click', () => {
  resources.push({ title: 'Financial Aid Desk', url: 'in-person · Student Center' });
  renderResources();
});

renderPosts();
renderChat();
renderCourses();
renderGroups();
renderResources();
