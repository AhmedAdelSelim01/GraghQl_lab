export const users = [
  { id: "1", name: "Alice", email: "alice@example.com" },
  { id: "2", name: "Bob", email: "bob@example.com" },
];

export const posts = [
  { id: "1", title: "First Post", content: "Hello world!", userId: "1" },
  { id: "2", title: "Second Post", content: "GraphQL is cool", userId: "1" },
  { id: "3", title: "Bob's Post", content: "Learning GraphQL", userId: "2" },
];

export const comments = [
  { id: "1", text: "Great post!", userId: "2", postId: "1" },
  { id: "2", text: "Thanks!", userId: "1", postId: "1" },
  { id: "3", text: "I agree", userId: "1", postId: "2" },
];
