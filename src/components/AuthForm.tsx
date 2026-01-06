import { useState } from "react";

interface IProps {
  mode: string;
  onSubmit: (username: string, password: string) => Promise<void>;
  onToggle: () => void;
}
export const AuthForm = ({ mode, onSubmit, onToggle }: IProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    onSubmit(username, password);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-xl w-full">
      <h2 className="text-2xl font-bold mb-4">
        {mode === "login" ? "Login" : "Register"}
      </h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded"
          />
        </div>
        <button
          onClick={handleSubmit}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          {mode === "login" ? "Login" : "Register"}
        </button>
      </div>
      <button
        onClick={onToggle}
        className="w-full mt-4 text-sm text-blue-500 hover:underline"
      >
        {mode === "login"
          ? "Need an account? Register"
          : "Have an account? Login"}
      </button>
    </div>
  );
};
