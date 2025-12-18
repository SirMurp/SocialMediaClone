import SwiftUI

struct ContentView: View {
    var body: some View {
        NavigationView {
            ScrollView {
                VStack(spacing: 20) {
                    HeroCard()
                    StudentFeed()
                    ProfessorCourses()
                    StudyGroups()
                    ResourceGrid()
                }
                .padding()
            }
            .navigationTitle("CampusConnect")
        }
    }
}

struct HeroCard: View {
    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Meet, collaborate, and stay in sync.")
                .font(.title.bold())
            Text("Students can share updates and professors can post course info without leaving the app.")
                .foregroundColor(.secondary)
            HStack {
                Button(action: {}) {
                    Label("Start a conversation", systemImage: "bubble.left.and.bubble.right.fill")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.borderedProminent)

                Button(action: {}) {
                    Label("Browse courses", systemImage: "book.fill")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(.bordered)
            }
        }
        .padding()
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(.thinMaterial)
        .cornerRadius(18)
    }
}

struct StudentFeed: View {
    let posts = SampleData.posts

    var body: some View {
        SectionCard(title: "Student feed", subtitle: "Campus pulse") {
            VStack(alignment: .leading, spacing: 14) {
                ForEach(posts) { post in
                    VStack(alignment: .leading, spacing: 6) {
                        Text("\(post.author) · \(post.time)")
                            .font(.caption)
                            .foregroundColor(.secondary)
                        Text(post.topic)
                            .font(.headline)
                        Text(post.body)
                            .foregroundColor(.secondary)
                    }
                    Divider()
                        .opacity(post.id == posts.last?.id ? 0 : 1)
                }
            }
        }
    }
}

struct ProfessorCourses: View {
    let courses = SampleData.courses

    var body: some View {
        SectionCard(title: "Professors", subtitle: "Courses & announcements") {
            VStack(alignment: .leading, spacing: 14) {
                ForEach(courses) { course in
                    VStack(alignment: .leading, spacing: 6) {
                        HStack {
                            Text(course.professor)
                                .font(.caption)
                                .foregroundColor(.secondary)
                            Spacer()
                            Badge(text: course.badge)
                        }
                        Text(course.title)
                            .font(.headline)
                        Text(course.details)
                            .foregroundColor(.secondary)
                    }
                    Divider()
                        .opacity(course.id == courses.last?.id ? 0 : 1)
                }
            }
        }
    }
}

struct StudyGroups: View {
    let groups = SampleData.groups

    var body: some View {
        SectionCard(title: "Study Groups", subtitle: "Join or start a circle") {
            VStack(alignment: .leading, spacing: 14) {
                ForEach(groups) { group in
                    VStack(alignment: .leading, spacing: 4) {
                        Text(group.title)
                            .font(.headline)
                        Text(group.meta)
                            .foregroundColor(.secondary)
                    }
                    Divider()
                        .opacity(group.id == groups.last?.id ? 0 : 1)
                }
            }
        }
    }
}

struct ResourceGrid: View {
    let resources = SampleData.resources

    var body: some View {
        SectionCard(title: "Resources", subtitle: "Quick access") {
            LazyVGrid(columns: [GridItem(.flexible()), GridItem(.flexible())], spacing: 12) {
                ForEach(resources) { resource in
                    VStack(alignment: .leading, spacing: 6) {
                        Text(resource.title)
                            .font(.headline)
                        Text(resource.url)
                            .foregroundColor(.secondary)
                    }
                    .padding()
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(.thinMaterial)
                    .cornerRadius(12)
                }
            }
        }
    }
}

struct SectionCard<Content: View>: View {
    let title: String
    let subtitle: String
    @ViewBuilder var content: Content

    var body: some View {
        VStack(alignment: .leading, spacing: 12) {
            VStack(alignment: .leading, spacing: 4) {
                Text(title.uppercased())
                    .font(.caption.weight(.semibold))
                    .foregroundColor(.secondary)
                Text(subtitle)
                    .font(.title3.bold())
            }
            content
        }
        .padding()
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(.ultraThinMaterial)
        .cornerRadius(18)
    }
}

struct Badge: View {
    let text: String

    var body: some View {
        Text(text)
            .font(.caption.bold())
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(Color.accentColor.opacity(0.15))
            .foregroundColor(.accentColor)
            .clipShape(Capsule())
    }
}

struct ContentView_Previews: PreviewProvider {
    static var previews: some View {
        ContentView()
            .preferredColorScheme(.dark)
    }
}
