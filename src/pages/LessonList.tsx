import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import lessonApi from "../api/lessonApi";

interface Lesson {
  id: string;
  title: string;
  description: string;
}

const LessonList: React.FC = () => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        const res = await lessonApi.getAll();
        setLessons(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchLessons();
  }, []);

  if (loading) return <p>Loading lessons...</p>;

  return (
    <div className="lesson-list">
      <h2>Lessons</h2>
      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.id}>
            <Link to={`/lessons/${lesson.id}`}>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default LessonList;
