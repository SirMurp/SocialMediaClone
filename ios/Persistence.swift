import Foundation

enum StorageKeys {
    static let posts = "campusconnect.posts"
    static let courses = "campusconnect.courses"
    static let groups = "campusconnect.groups"
    static let resources = "campusconnect.resources"
}

enum Persistence {
    static func load<T: Decodable>(key: String, fallback: T) -> T {
        guard let data = UserDefaults.standard.data(forKey: key) else { return fallback }
        do {
            return try JSONDecoder().decode(T.self, from: data)
        } catch {
            print("Failed to decode stored data for key \(key): \(error)")
            return fallback
        }
    }

    static func save<T: Encodable>(_ value: T, key: String) {
        do {
            let data = try JSONEncoder().encode(value)
            UserDefaults.standard.set(data, forKey: key)
        } catch {
            print("Failed to encode data for key \(key): \(error)")
        }
    }
}
