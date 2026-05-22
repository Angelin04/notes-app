import { useEffect, useMemo, useState } from "react";

import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

import {
    FiEdit2,
    FiTrash2,
    FiPlus,
    FiX,
    FiSearch,
    FiLogOut
} from "react-icons/fi";

import api from "../services/api";

import "../styles/dashboard.css";

const AdminNotes = () => {

    const navigate = useNavigate();

    const [notes, setNotes] = useState([]);

    const [search, setSearch] = useState("");

    const [showModal, setShowModal] = useState(false);

    const [editingNote, setEditingNote] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        content: ""
    });

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    const fetchNotes = async () => {

        try {

            const res = await api.get("/notes");

            setNotes(res.data);

        } catch (error) {

            console.log(error);

        }
    };

    useEffect(() => {

        fetchNotes();

    }, []);

    const filteredNotes = useMemo(() => {

        return notes.filter((note) =>

            note.title
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            note.content
                .toLowerCase()
                .includes(search.toLowerCase())
        );

    }, [notes, search]);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const openCreateModal = () => {

        setEditingNote(null);

        setFormData({
            title: "",
            content: ""
        });

        setShowModal(true);
    };

    const createNote = async (e) => {

        e.preventDefault();

        try {

            if (editingNote) {

                await api.put(
                    `/notes/${editingNote.id}`,
                    formData
                );

            } else {

                await api.post(
                    "/notes",
                    formData
                );

            }

            setFormData({
                title: "",
                content: ""
            });

            setEditingNote(null);

            setShowModal(false);

            fetchNotes();

        } catch (error) {

            console.log(error);

        }
    };

    const deleteNote = async (id) => {

        try {

            await api.delete(`/notes/${id}`);

            fetchNotes();

        } catch (error) {

            console.log(error);

        }
    };

    const editNote = (note) => {

        setEditingNote(note);

        setFormData({
            title: note.title,
            content: note.content
        });

        setShowModal(true);
    };

    const logout = () => {

        localStorage.clear();

        navigate("/");

    };

    return (

        <div className="admin-layout">

            <Sidebar />

            <div className="admin-main">

                <div className="dashboard-page">

                    <div className="dashboard-topbar">

                        <div>

                            <h1>
                                Admin Notes
                            </h1>

                            <p>
                                Manage your personal notes,
                                reminders and admin ideas
                            </p>

                        </div>

                        <div className="topbar-actions">

                            <div className="search-box">

                                <FiSearch />

                                <input
                                    type="text"
                                    placeholder="Search admin notes..."
                                    value={search}
                                    onChange={(e) =>
                                        setSearch(e.target.value)
                                    }
                                />

                            </div>

                            <button
                                className="new-note-btn"
                                onClick={openCreateModal}
                            >

                                <FiPlus />

                                Create Note

                            </button>

                        </div>

                    </div>

                    {filteredNotes.length === 0 ? (

                        <div className="empty-state">

                            <div className="empty-icon">

                                <FiPlus />

                            </div>

                            <h2>
                                No Admin Notes Yet
                            </h2>

                            <p>
                                Create notes to manage
                                admin reminders, ideas
                                and important updates.
                            </p>

                            <button
                                onClick={openCreateModal}
                            >

                                Create Note

                            </button>

                        </div>

                    ) : (

                        <div className="premium-notes-grid">

                            {filteredNotes.map((note) => (

                                <div
                                    key={note.id}
                                    className="premium-note-card"
                                >

                                    <div className="premium-note-header">

                                        <h3>
                                            {note.title}
                                        </h3>

                                        <div className="premium-actions">

                                            <button
                                                className="premium-edit-btn"
                                                onClick={() =>
                                                    editNote(note)
                                                }
                                            >

                                                <FiEdit2 />

                                            </button>

                                            <button
                                                className="premium-delete-btn"
                                                onClick={() =>
                                                    deleteNote(note.id)
                                                }
                                            >

                                                <FiTrash2 />

                                            </button>

                                        </div>

                                    </div>

                                    <p className="premium-note-content">

                                        {note.content}

                                    </p>

                                    <div className="premium-note-footer">

                                        <span>
                                            Created on
                                        </span>

                                        <p>

                                            {new Date(
                                                note.createdAt
                                            ).toLocaleDateString()}

                                        </p>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                    {showModal && (

                        <div className="premium-modal-overlay">

                            <div className="premium-modal">

                                <div className="premium-modal-top">

                                    <h2>

                                        {editingNote
                                            ? "Edit Admin Note"
                                            : "Create Admin Note"}

                                    </h2>

                                    <button
                                        className="premium-close-btn"
                                        onClick={() => {

                                            setShowModal(false);

                                            setEditingNote(null);

                                            setFormData({
                                                title: "",
                                                content: ""
                                            });

                                        }}
                                    >

                                        <FiX />

                                    </button>

                                </div>

                                <form
                                    onSubmit={createNote}
                                    className="premium-note-form"
                                >

                                    <input
                                        type="text"
                                        name="title"
                                        placeholder="Note title"
                                        value={formData.title}
                                        onChange={handleChange}
                                    />

                                    <textarea
                                        name="content"
                                        placeholder="Write your admin note..."
                                        value={formData.content}
                                        onChange={handleChange}
                                    />

                                    <button type="submit">

                                        {editingNote
                                            ? "Update Note"
                                            : "Save Note"}

                                    </button>

                                </form>

                            </div>

                        </div>

                    )}

                </div>

            </div>

        </div>

    );
};

export default AdminNotes;