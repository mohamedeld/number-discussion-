import { useState } from "react";
import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import { OperationType, TreeNodeProps } from "../types";

export const TreeNode = ({
  node,
  allNodes,
  onAddOperation,
  currentUser,
}: TreeNodeProps) => {
  const [expanded, setExpanded] = useState(true);
  const [showOperationForm, setShowOperationForm] = useState(false);
  const [operation, setOperation] = useState<OperationType>("+");
  const [rightValue, setRightValue] = useState("");

  const children = allNodes?.filter((n) => n.parentId === node.id);

  const handleAddOperation = () => {
    const value = parseFloat(rightValue);
    if (isNaN(value)) return;

    onAddOperation(node.id, operation, value);
    setRightValue("");
    setShowOperationForm(false);
  };

  return (
    <div className="ml-6 my-2">
      <div className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
        {children.length > 0 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-gray-500 hover:text-gray-700"
          >
            {expanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          </button>
        )}

        <div className="flex-1">
          <div className="font-mono text-lg font-semibold text-blue-600">
            {node.value.toFixed(2)}
          </div>
          {node.operation && (
            <div className="text-sm text-gray-500">= prev {node.operation}</div>
          )}
        </div>

        {currentUser && (
          <button
            onClick={() => setShowOperationForm(!showOperationForm)}
            className="p-2 text-blue-500 hover:bg-blue-50 rounded"
            title="Add operation"
          >
            <Plus size={16} />
          </button>
        )}
      </div>

      {showOperationForm && (
        <div className="ml-6 mt-2 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex gap-2">
            <select
              value={operation}
              onChange={(e) => setOperation(e.target.value as OperationType)}
              className="px-3 py-2 border border-gray-300 rounded"
            >
              <option value="+">+</option>
              <option value="-">-</option>
              <option value="*">×</option>
              <option value="/">÷</option>
            </select>
            <input
              type="number"
              step="any"
              value={rightValue}
              onChange={(e) => setRightValue(e.target.value)}
              placeholder="Number"
              className="flex-1 px-3 py-2 border border-gray-300 rounded"
            />
            <button
              onClick={handleAddOperation}
              className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Add
            </button>
            <button
              onClick={() => setShowOperationForm(false)}
              className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {expanded && children.length > 0 && (
        <div className="border-l-2 border-gray-200 ml-3">
          {children?.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              allNodes={allNodes}
              onAddOperation={onAddOperation}
              currentUser={currentUser}
            />
          ))}
        </div>
      )}
    </div>
  );
};
