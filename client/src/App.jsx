import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const APIURL = import.meta.env.VITE_API_URL || "/users";

function App() {
  const [input, setInput] = useState("");
  const [allData, setAllData] = useState([]);
  const [edit, setEdit] = useState("");
  const [update, setUpdate] = useState(null);
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");

  const fetchData = async (activeFilter = filter) => {
    try {
      const endpoint =
        activeFilter === "all"
          ? APIURL
          : `${APIURL}/updatedfilter/${activeFilter}`;
      const res = await axios.get(endpoint);
      setAllData(Array.isArray(res.data) ? res.data : []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to connect to the Todo server.");
    }
  };

  useEffect(() => {
    fetchData("all");
  }, []);

  const handlesubmit = async (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    try {
      await axios.post(APIURL, { input: trimmed });
      setInput("");
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Failed to add todo.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${APIURL}/${id}`);
      if (update === id) {
        setUpdate(null);
        setEdit("");
      }
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Failed to delete todo.");
    }
  };

  const handleEdit = (id) => {
    const item = allData.find((data) => data._id === id);
    if (!item) return;
    setEdit(item.input);
    setUpdate(id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const trimmed = edit.trim();
    if (!trimmed || !update) return;
    try {
      await axios.put(`${APIURL}/${update}`, { edit: trimmed });
      setEdit("");
      setUpdate(null);
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Failed to update todo.");
    }
  };

  const handleRecheck = async (id, isCom) => {
    try {
      await axios.put(`${APIURL}/updatedstatus/${id}`, { isCom });
      await fetchData();
    } catch (err) {
      console.error(err);
      setError("Failed to update status.");
    }
  };

  const handleTemp = async (nextFilter) => {
    setFilter(nextFilter);
    await fetchData(nextFilter);
  };

  return (
    <div className="todo-container">
      <h1>Todo Application</h1>
      <h2>TODO</h2>
      {error && <p className="error-banner">{error}</p>}

      <form className="input-area" onSubmit={handlesubmit}>
        <input
          type="text"
          placeholder="Add a new todo..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {update !== null && (
        <form className="update-area" onSubmit={handleUpdate}>
          <input
            type="text"
            placeholder="Update todo..."
            value={edit}
            onChange={(e) => setEdit(e.target.value)}
          />
          <button type="submit">Update</button>
          <button
            type="button"
            className="secondary"
            onClick={() => {
              setUpdate(null);
              setEdit("");
            }}
          >
            Cancel
          </button>
        </form>
      )}

      <div className="filter-buttons">
        {["all", "pending", "complete"].map((tab) => (
          <button
            key={tab}
            type="button"
            className={filter === tab ? "active" : ""}
            onClick={() => handleTemp(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div className="todo-list">
        {allData.length === 0 ? (
          <p className="empty-state">No todos found.</p>
        ) : (
          allData.map((data) => (
            <div key={data._id} className="todo-item">
              <span className={data.isCom ? "completed" : ""}>
                {data.input}
              </span>
              <div className="todo-actions">
                <button
                  type="button"
                  className={data.isCom ? "status-complete" : "status-pending"}
                  onClick={() => handleRecheck(data._id, data.isCom)}
                >
                  {data.isCom ? "Complete" : "Pending"}
                </button>
                <button type="button" onClick={() => handleEdit(data._id)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => handleDelete(data._id)}
                >
                  remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
