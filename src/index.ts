/**
 * TypeScript Beginner's Toolkit - Minimal Working Example
 * 
 * This is a simple demonstration of TypeScript features:
 * - Type annotations
 * - Interfaces
 * - Functions with TypeScript
 * - Arrays and object manipulation
 */

// Define an interface to structure user data
interface User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
}

// Function to create a new user (with type safety)
function createUser(id: number, name: string, email: string): User {
  return {
    id,
    name,
    email,
    isActive: true
  };
}

// Function to greet a user
function greetUser(user: User): string {
  return `Hello, ${user.name}! Your email is ${user.email}`;
}

// Function to filter active users
function getActiveUsers(users: User[]): User[] {
  return users.filter((user) => user.isActive);
}

// Main execution
const users: User[] = [
  createUser(1, "Alice Johnson", "alice@example.com"),
  createUser(2, "Bob Smith", "bob@example.com"),
  createUser(3, "Charlie Brown", "charlie@example.com")
];

// Print all users
console.log("=== All Users ===");
users.forEach((user) => {
  console.log(`[${user.id}] ${user.name} (${user.email}) - Active: ${user.isActive}`);
});

// Print greeting for first user
console.log("\n=== Greeting ===");
console.log(greetUser(users[0]));

// Print active users
console.log("\n=== Active Users ===");
const activeUsers = getActiveUsers(users);
console.log(`Found ${activeUsers.length} active user(s)`);
activeUsers.forEach((user) => {
  console.log(`- ${user.name}`);
});

console.log("\n✅ TypeScript Hello World Complete!");
