import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import "./Home.scss";

interface Lesson {
  _id: string;
  title: string;
  content: string;
  tags: string[];
}

const Home: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    axiosClient
      .get<Lesson[]>("/lessons")
      .then((res) => setLessons(res.data))
      .catch((err) => console.error("Fetch lessons error:", err));
  }, []);

  return (
    <div className="container home">
      <h1>Lessons</h1>
      <div className="lesson-list">
        {lessons.map((lesson) => (
          <div key={lesson._id} className="lesson-card">
            <h3>{lesson.title}</h3>
            <p>{lesson.content.slice(0, 60)}...</p>
            <span className="tags">{lesson.tags.join(", ")}</span>
            <button
              onClick={() => navigate(`/lessons/${lesson._id}`)}
              className="button"
            >
              View
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
