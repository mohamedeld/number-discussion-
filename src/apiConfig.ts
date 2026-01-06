import { AuthResponse, OperationType, TreeNodeData, User } from "./types";

export const API = {
  async login(username: string, password: string): Promise<AuthResponse> {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(
      (u: User) => u.username === username && u.password === password
    );
    if (user) {
      const token = btoa(JSON.stringify({ username, id: user.id }));
      localStorage.setItem("token", token);
      return { success: true, token, user: { username, id: user.id } };
    }
    return { success: false, error: "Invalid credentials" };
  },

  async register(username: string, password: string): Promise<AuthResponse> {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u: User) => u.username === username)) {
      return { success: false, error: "Username already exists" };
    }
    const newUser = { id: Date.now(), username, password };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    return { success: true, token: "", user: { username, id: newUser.id } };
  },

  async getNodes() {
    return JSON.parse(localStorage.getItem("nodes") || "[]");
  },

  async createStartingNumber(value: string, userId: number) {
    const nodes = JSON.parse(localStorage.getItem("nodes") || "[]");
    const newNode = {
      id: Date.now(),
      value: parseFloat(value),
      userId,
      parentId: null,
      operation: null,
      children: [],
      createdAt: new Date().toISOString(),
    };
    nodes.push(newNode);
    localStorage.setItem("nodes", JSON.stringify(nodes));
    return newNode;
  },

  async addOperation(
    parentId: number,
    operation: OperationType,
    rightValue: number,
    userId: number
  ) {
    const nodes = JSON.parse(localStorage.getItem("nodes") || "[]");
    const parent = nodes.find((n: TreeNodeData) => n.id === parentId);
    if (!parent) return null;

    let result;
    switch (operation) {
      case "+":
        result = parent.value + rightValue;
        break;
      case "-":
        result = parent.value - rightValue;
        break;
      case "*":
        result = parent.value * rightValue;
        break;
      case "/":
        result = parent.value / rightValue;
        break;
      default:
        return null;
    }

    const newNode = {
      id: Date.now(),
      value: result,
      userId,
      parentId,
      operation: `${operation} ${rightValue}`,
      children: [],
      createdAt: new Date().toISOString(),
    };
    nodes.push(newNode);
    localStorage.setItem("nodes", JSON.stringify(nodes));
    return newNode;
  },

  getCurrentUser() {
    const token = localStorage.getItem("token");
    if (!token) return null;
    try {
      return JSON.parse(atob(token));
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem("token");
  },
};
