export type OperationType = "+" | "-" | "*" | "/";

export interface TreeNodeData {
  id: string | number;
  parentId?: string | number | null;
  value: number;
  operation?: OperationType;
}

export interface TreeNodeProps {
  node: TreeNodeData;
  allNodes: TreeNodeData[];
  onAddOperation: (
    nodeId: TreeNodeData["id"],
    operation: OperationType,
    value: number
  ) => void;
  currentUser?: User | null;
}

export interface User {
  id: number;
  username: string;
  password?: string;
}

export interface AuthSuccess {
  success: true;
  token: string;
  user: User;
}

export interface AuthError {
  success: false;
  error: string;
}

export type AuthResponse = AuthSuccess | AuthError;
