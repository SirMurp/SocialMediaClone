import Foundation

struct Post: Identifiable {
    let id = UUID()
    let author: String
    let topic: String
    let body: String
    let time: String
}

struct Course: Identifiable {
    let id = UUID()
    let title: String
    let professor: String
    let details: String
    let badge: String
}

struct Group: Identifiable {
    let id = UUID()
    let title: String
    let meta: String
}

struct Resource: Identifiable {
    let id = UUID()
    let title: String
    let url: String
}

enum SampleData {
    static let posts: [Post] = [
        Post(author: "Anika Patel", topic: "Hackathon team", body: "Looking for 2 frontend devs for the sustainability hackathon this weekend!", time: "10m ago"),
        Post(author: "Carlos Diaz", topic: "Library study session", body: "Group work for CS201 tonight, table 4A. Bring laptop + charger.", time: "24m ago")
    ]

    static let courses: [Course] = [
        Course(title: "Data Structures", professor: "Prof. Lee", details: "Week 3: Trees & graphs. New practice set and office hours update.", badge: "Update"),
        Course(title: "Modern Art History", professor: "Prof. Nguyen", details: "Field trip permission form due Friday. Slides posted in resources.", badge: "Announcement")
    ]

    static let groups: [Group] = [
        Group(title: "AI Ethics Circle", meta: "Wednesdays · Humanities Hall 3F"),
        Group(title: "Intramural Soccer", meta: "Matches Saturday 10am · Rec Field"),
        Group(title: "Women in Tech", meta: "Mentorship kickoff this Thursday")
    ]

    static let resources: [Resource] = [
        Resource(title: "Campus Writing Center", url: "writing.center"),
        Resource(title: "Counseling & Wellness", url: "wellness.college"),
        Resource(title: "Career Services", url: "career.office"),
        Resource(title: "Tutoring Schedule", url: "tutoring.portal")
    ]
}
