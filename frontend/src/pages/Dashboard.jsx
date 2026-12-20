
import { useEffect, useMemo, useState } from "react";
import {
    CalendarDays,
    CheckCircle2,
    Circle,
    ClipboardList,
    Clock3,
    LayoutDashboard,
    LogOut,
    Pencil,
    Plus,
    Search,
    Sparkles,
    Trash2,
    X
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const fetchTasks = async () => {
        try {
            setError("");
            const response = await api.get("/tasks");
            setTasks(response.data.tasks || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not load your tasks. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const completedCount = tasks.filter(
        (task) => task.isCompleted
    ).length;

    const pendingCount = tasks.length - completedCount;

    const filteredTasks = useMemo(() => {
        return tasks.filter((task) => {
            const matchesFilter =
                filter === "all" ||
                (filter === "pending" && !task.isCompleted) ||
                (filter === "completed" && task.isCompleted);

            const searchText = search.toLowerCase();

            const matchesSearch =
                task.title.toLowerCase().includes(searchText) ||
                (task.description || "").toLowerCase().includes(searchText);

            return matchesFilter && matchesSearch;
        });
    }, [tasks, filter, search]);

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setDueDate("");
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!title.trim()) {
            setError("Please enter a task title.");
            return;
        }

        setSaving(true);
        setError("");
        setNotice("");

        const taskData = {
            title: title.trim(),
            description: description.trim(),
            dueDate: dueDate || null
        };

        try {
            if (editingId) {
                await api.put(`/tasks/${editingId}`, taskData);
                setNotice("Your task has been updated successfully.");
            } else {
                await api.post("/tasks", taskData);
                setNotice("Your new task has been added.");
            }

            resetForm();
            await fetchTasks();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const startEditing = (task) => {
        setEditingId(task._id);
        setTitle(task.title);
        setDescription(task.description || "");
        setDueDate(
            task.dueDate
                ? new Date(task.dueDate).toISOString().slice(0, 10)
                : ""
        );

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const toggleTask = async (task) => {
        try {
            setError("");
            setNotice("");

            await api.patch(`/tasks/${task._id}`, {
                isCompleted: !task.isCompleted
            });

            await fetchTasks();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not update task status."
            );
        }
    };

    const deleteTask = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            setError("");
            setNotice("");

            await api.delete(`/tasks/${id}`);

            if (editingId === id) {
                resetForm();
            }

            setNotice("Task deleted successfully.");
            await fetchTasks();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Could not delete task."
            );
        }
    };

    const formatDate = (date) => {
        if (!date) return "No due date";

        return new Date(date).toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric"
        });
    };

    const firstName = user?.name?.split(" ")[0] || "there";

    return (
        <div className="dashboard-layout">
            <aside className="sidebar">
                <div className="brand">
                    <span className="brand-symbol">N</span>
                    NEXORA
                </div>

                <div className="sidebar-section-label">
                    WORKSPACE
                </div>

                <div className="sidebar-link active">
                    <LayoutDashboard size={19} />
                    Overview
                </div>

                <div className="sidebar-link">
                    <ClipboardList size={19} />
                    My tasks
                </div>

                <div className="sidebar-bottom">
                    <div className="profile-card">
                        <div className="avatar">
                            {firstName.charAt(0).toUpperCase()}
                        </div>

                        <div className="profile-info">
                            <strong>{user?.name}</strong>
                            <span>{user?.email}</span>
                        </div>
                    </div>

                    <button
                        className="logout-button"
                        onClick={logout}
                    >
                        <LogOut size={18} />
                        Sign out
                    </button>
                </div>
            </aside>

            <main className="dashboard-main">
                <header className="dashboard-topbar">
                    <div>
                        <span className="eyebrow">
                            YOUR WORKSPACE
                        </span>
                        <p>Personal dashboard</p>
                    </div>

                    <div className="topbar-date">
                        <CalendarDays size={17} />
                        {new Date().toLocaleDateString(undefined, {
                            weekday: "short",
                            month: "short",
                            day: "numeric"
                        })}
                    </div>
                </header>

                <section className="welcome-section">
                    <div>
                        <span className="eyebrow">
                            <Sparkles size={14} />
                            A NEW DAY, A FRESH START
                        </span>

                        <h1>Good to see you, {firstName}.</h1>

                        <p>
                            Make today count. One task at a time.
                        </p>
                    </div>

                    <div className="welcome-decoration">
                        <Sparkles size={42} />
                    </div>
                </section>

                {error && (
                    <div className="alert-error" role="alert">
                        {error}
                        <button onClick={() => setError("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                {notice && (
                    <div className="alert-success" role="status">
                        {notice}
                        <button onClick={() => setNotice("")}>
                            <X size={16} />
                        </button>
                    </div>
                )}

                <section className="stats-grid">
                    <article className="stat-card">
                        <div className="stat-icon purple">
                            <ClipboardList size={21} />
                        </div>
                        <span>Total tasks</span>
                        <strong>{tasks.length}</strong>
                        <small>All your tasks in one place</small>
                    </article>

                    <article className="stat-card">
                        <div className="stat-icon orange">
                            <Clock3 size={21} />
                        </div>
                        <span>In progress</span>
                        <strong>{pendingCount}</strong>
                        <small>Tasks still to complete</small>
                    </article>

                    <article className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle2 size={21} />
                        </div>
                        <span>Completed</span>
                        <strong>{completedCount}</strong>
                        <small>Look at you making progress!</small>
                    </article>
                </section>

                <section className="workspace-grid">
                    <div className="task-editor card">
                        <div className="section-heading">
                            <div>
                                <span className="eyebrow">
                                    {editingId ? "UPDATE TASK" : "PLAN YOUR DAY"}
                                </span>

                                <h2>
                                    {editingId ? "Edit your task" : "Create a task"}
                                </h2>
                            </div>

                            <div className="heading-icon">
                                {editingId
                                    ? <Pencil size={20} />
                                    : <Plus size={22} />}
                            </div>
                        </div>

                        <form onSubmit={handleSubmit}>
                            <label htmlFor="task-title">
                                Task title
                            </label>

                            <input
                                id="task-title"
                                type="text"
                                placeholder="What needs to get done?"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                maxLength={100}
                                required
                            />

                            <label htmlFor="task-description">
                                Description
                            </label>

                            <textarea
                                id="task-description"
                                placeholder="Add a few details (optional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                            />

                            <label htmlFor="due-date">
                                Due date
                            </label>

                            <input
                                id="due-date"
                                type="date"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />

                            <button
                                type="submit"
                                className="primary-button"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : editingId
                                        ? "Save changes"
                                        : "Add task"}

                                {!saving && <Plus size={18} />}
                            </button>

                            {editingId && (
                                <button
                                    type="button"
                                    className="cancel-button"
                                    onClick={resetForm}
                                >
                                    Cancel editing
                                </button>
                            )}
                        </form>
                    </div>

                    <div className="task-list-section card">
                        <div className="section-heading">
                            <div>
                                <span className="eyebrow">
                                    YOUR PRODUCTIVITY
                                </span>
                                <h2>Your tasks</h2>
                            </div>

                            <span className="task-count">
                                {tasks.length} total
                            </span>
                        </div>

                        <div className="search-box">
                            <Search size={18} />

                            <input
                                type="search"
                                placeholder="Search your tasks..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>

                        <div className="filter-tabs">
                            {["all", "pending", "completed"].map((item) => (
                                <button
                                    type="button"
                                    key={item}
                                    className={
                                        filter === item ? "filter-active" : ""
                                    }
                                    onClick={() => setFilter(item)}
                                >
                                    {item.charAt(0).toUpperCase() + item.slice(1)}
                                </button>
                            ))}
                        </div>

                        <div className="task-list">
                            {loading ? (
                                Array.from({ length: 3 }).map((_, index) => (
                                    <div className="task-skeleton" key={index}>
                                        <div />
                                        <div />
                                    </div>
                                ))
                            ) : filteredTasks.length === 0 ? (
                                <div className="empty-state">
                                    <div className="empty-icon">
                                        <ClipboardList size={30} />
                                    </div>

                                    <h3>
                                        {search
                                            ? "No matching tasks"
                                            : "Nothing here yet"}
                                    </h3>

                                    <p>
                                        {search
                                            ? "Try another search term."
                                            : "Add your first task and start making progress."}
                                    </p>
                                </div>
                            ) : (
                                filteredTasks.map((task) => (
                                    <article
                                        className={`task-item ${
                                            task.isCompleted ? "task-done" : ""
                                        }`}
                                        key={task._id}
                                    >
                                        <button
                                            type="button"
                                            className="complete-button"
                                            onClick={() => toggleTask(task)}
                                            aria-label="Toggle task completion"
                                        >
                                            {task.isCompleted
                                                ? <CheckCircle2 size={22} />
                                                : <Circle size={22} />}
                                        </button>

                                        <div className="task-content">
                                            <h3>{task.title}</h3>

                                            {task.description && (
                                                <p>{task.description}</p>
                                            )}

                                            <span className="task-date">
                                                <CalendarDays size={14} />
                                                {formatDate(task.dueDate)}
                                            </span>
                                        </div>

                                        <div className="task-actions">
                                            <button
                                                type="button"
                                                onClick={() => startEditing(task)}
                                                aria-label="Edit task"
                                                title="Edit"
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => deleteTask(task._id)}
                                                aria-label="Delete task"
                                                title="Delete"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </article>
                                ))
                            )}
                        </div>
                    </div>
                </section>

                <footer className="dashboard-footer">
                    <span>NEXORA</span>
                    <span>Stay focused. Keep moving forward.</span>
                </footer>
            </main>
        </div>
    );
};

export default Dashboard;
