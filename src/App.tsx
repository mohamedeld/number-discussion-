import { useEffect, useState } from "react";
import { API } from "./apiConfig";
import { OperationType, TreeNodeData, User } from "./types";
import { TreeNode } from "./components/TreeNode";
import { LogIn, LogOut, Plus } from "lucide-react";
import { AuthForm } from "./components/AuthForm";

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [nodes, setNodes] = useState<TreeNodeData[]>([]);
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [showStartingNumberForm, setShowStartingNumberForm] = useState(false);
  const [startingNumber, setStartingNumber] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const user = API.getCurrentUser();
    setCurrentUser(user);
    loadNodes();
  }, []);

  const loadNodes = async () => {
    const data = await API.getNodes();
    setNodes(data);
  };

  const handleAuth = async (username: string, password: string) => {
    setError("");
    if (authMode === "login") {
      const result = await API.login(username, password);
      if (result.success) {
        setCurrentUser(result?.user);
        setShowAuth(false);
      } else {
        setError(result?.error);
      }
    } else {
      const result = await API.register(username, password);
      if (result.success) {
        setAuthMode("login");
        setError("Registration successful! Please login.");
      } else {
        setError(result?.error);
      }
    }
  };

  const handleLogout = () => {
    API.logout();
    setCurrentUser(null);
  };

  const handleCreateStartingNumber = () => {
    const value = parseFloat(startingNumber);
    if (isNaN(value)) return;

    API.createStartingNumber(value.toString(), currentUser?.id as number);
    loadNodes();
    setStartingNumber("");
    setShowStartingNumberForm(false);
  };

  const handleAddOperation = async (
    parentId: string | number,
    operation: OperationType,
    rightValue: number
  ) => {
    await API.addOperation(
      Number(parentId),
      operation,
      rightValue,
      currentUser?.id as number
    );
    await loadNodes();
  };

  const rootNodes = nodes.filter((n: TreeNodeData) => n.parentId === null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800">
              Number Discussion Tree
            </h1>
            <div className="flex items-center gap-4">
              {currentUser ? (
                <>
                  <span className="text-gray-600">
                    Welcome, {currentUser.username}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setShowAuth(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  <LogIn size={16} />
                  Login / Register
                </button>
              )}
            </div>
          </div>
        </header>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {showAuth && !currentUser && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="relative">
              <button
                onClick={() => setShowAuth(false)}
                className="absolute -top-4 -right-4 bg-white rounded-full p-2 shadow-lg"
              >
                ×
              </button>
              <AuthForm
                mode={authMode}
                onSubmit={handleAuth}
                onToggle={() => {
                  setAuthMode(authMode === "login" ? "register" : "login");
                  setError("");
                }}
              />
            </div>
          </div>
        )}

        <main className="bg-white rounded-lg shadow-lg p-6">
          {currentUser && (
            <div className="mb-6">
              {!showStartingNumberForm ? (
                <button
                  onClick={() => setShowStartingNumberForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  <Plus size={16} />
                  Start New Discussion
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    type="number"
                    step="any"
                    value={startingNumber}
                    onChange={(e) => setStartingNumber(e.target.value)}
                    placeholder="Starting number"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded"
                  />
                  <button
                    onClick={handleCreateStartingNumber}
                    className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Create
                  </button>
                  <button
                    onClick={() => setShowStartingNumberForm(false)}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="space-y-4">
            {rootNodes.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No discussions yet.</p>
                {!currentUser && (
                  <p className="mt-2">Login to start the first discussion!</p>
                )}
              </div>
            ) : (
              rootNodes.map((node) => (
                <TreeNode
                  key={node?.id}
                  node={node}
                  allNodes={nodes}
                  onAddOperation={handleAddOperation}
                  currentUser={currentUser}
                />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
