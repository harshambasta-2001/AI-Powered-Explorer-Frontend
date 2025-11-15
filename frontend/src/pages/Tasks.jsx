import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedNotes, setEditedNotes] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axiosInstance.get("/dashboard/tasks/");
      setTasks(res.data);
    } catch (err) {
      setError(err.response?.data?.detail || "Failed to fetch tasks.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axiosInstance.delete(`/dashboard/tasks/${id}`);
      fetchTasks(); // Refetch tasks after deletion
    } catch (err) {
      alert("Failed to delete task."); // Or use a more sophisticated notification
    }
  };

  const handleUpdate = async (id) => {
    try {
      await axiosInstance.put(`/dashboard/tasks/${id}`, { notes: editedNotes });
      setEditingTaskId(null);
      fetchTasks(); // Refetch to show updated notes
    } catch (err) {
      alert("Failed to update task.");
    }
  };

  const startEditing = (task) => {
    setEditingTaskId(task.id);
    setEditedNotes(task.notes || "");
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Your Tasks</h1>
      {loading && <p>Loading tasks...</p>}
      {error && <p className="text-red-600">{error}</p>}
      {!loading && !error && (
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="p-4 bg-white shadow rounded flex justify-between"
          >
            <div>
              {editingTaskId === task.id ? (
                <div>
                  <p className="font-semibold">{task.prompt_or_query}</p>
                  <textarea
                    className="w-full border p-2 mt-2 rounded"
                    value={editedNotes}
                    onChange={(e) => setEditedNotes(e.target.value)}
                    placeholder="Add notes..."
                  />
                </div>
              ) : (
                <>
                  <p className="font-semibold">{task.prompt_or_query}</p>
                  {task.type === 'image' && task.content ? (
                    (() => {
                      try {
                        const imageInfo = JSON.parse(task.content);
                        return <img src={imageInfo.imageUrl} alt={task.prompt_or_query} className="mt-2 w-32 h-32 object-cover rounded" />;
                      } catch (e) {
                        return <p className="text-red-500 text-sm mt-2">Error displaying image</p>;
                      }
                    })()
                  ) : task.type === 'search' && task.content ? (
                    <div className="mt-4 space-y-4">
                      {(() => {
                        const items = task.content.split('\n\n').slice(1);
                        const parsedResults = items.map(item => {
                          const lines = item.split('\n   ');
                          const title = lines[0] || '';
                          const url = (lines[1] || '').replace('URL: ', '');
                          const summary = (lines[2] || '').replace('Summary: ', '');
                          return { title, url, summary };
                        }).filter(r => r.title && r.url);

                        return parsedResults.map((result, index) => (
                          <div key={index} className="p-3 bg-gray-50 rounded">
                            <h3 className="font-semibold text-blue-700 text-sm">
                              <a href={result.url} target="_blank" rel="noopener noreferrer">{result.title}</a>
                            </h3>
                            <p className="text-xs text-green-600 break-words">{result.url}</p>
                            <p className="text-xs mt-1">{result.summary}</p>
                          </div>
                        ));
                      })()}
                    </div>
                  ) : (
                    <p className="text-gray-600 text-sm mt-2 break-words">{task.content}</p>
                  )}
                  {task.notes && <p className="text-sm mt-2 italic text-gray-500">Notes: {task.notes}</p>}
                </>
              )}
            </div>
            <div className="flex flex-col space-y-2">
              {editingTaskId === task.id ? (
                <>
                  <button onClick={() => handleUpdate(task.id)} className="bg-green-600 text-white px-3 py-1 rounded">Save</button>
                  <button onClick={() => setEditingTaskId(null)} className="bg-gray-500 text-white px-3 py-1 rounded">Cancel</button>
                </>
              ) : (
                <>
                  <button onClick={() => startEditing(task)} className="bg-blue-600 text-white px-3 py-1 rounded">Edit</button>
                  <button onClick={() => handleDelete(task.id)} className="bg-red-600 text-white px-3 py-1 rounded">Delete</button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
