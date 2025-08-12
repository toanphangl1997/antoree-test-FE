import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import "./Bookmarks.scss";

interface Lesson {
  _id: string;
  title: string;
  tags?: string[];
  likes?: number;
}

interface Bookmark {
  _id: string;
  lesson: Lesson;
  createdAt: string;
}

const Bookmarks: React.FC = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const res = await axiosClient.get<Bookmark[]>("/bookmarks");
        setBookmarks(res.data);
      } catch (err) {
        console.error("Fetch bookmarks error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookmarks();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="bookmarks-container">
      {/* <div className="bookmarks-title"> */}
      <h2>Your Bookmarks</h2>
      <button onClick={() => navigate("/")} className="back-btn">
        ⬅ Back to Home
      </button>

      {bookmarks.length === 0 ? (
        <p>No bookmarks found.</p>
      ) : (
        <div className="bookmarks-list">
          {bookmarks.map((bm) => (
            <Link
              to={`/lessons/${bm.lesson._id}`}
              key={bm._id}
              className="bookmark-card"
            >
              <h3>{bm.lesson?.title || "No title"}</h3>
              <p className="tags">{bm.lesson?.tags?.join(", ") || "No tags"}</p>
              <p className="likes">👍 {bm.lesson?.likes ?? 0}</p>
              <small>
                Bookmarked at: {new Date(bm.createdAt).toLocaleString()}
              </small>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Bookmarks;
