import React, { useEffect, useState } from "react";
import {
  FaBookmark,
  FaRegBookmark,
  FaThumbsDown,
  FaThumbsUp,
} from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import lessonApi from "../api/lessonApi";
import "./LessonDetail.scss";

interface Author {
  _id: string;
  name: string;
  email: string;
}

interface Lesson {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  likes: number;
  difficulty: string;
  vocabulary: string[];
  examples: string[];
  audioUrl?: string;
  author: string;
  createdAt: string;
}

interface Comment {
  _id: string;
  author: Author | string;
  content: string;
  createdAt: string;
}

const LessonDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [likes, setLikes] = useState<number>(0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    if (!id) return;

    // chi tiết bài học
    lessonApi.getById(id).then((res) => {
      setLesson(res.data);
      setLikes(res.data.likes);
    });

    // kiểm tra bookmark
    axiosClient
      .get("/bookmarks")
      .then((res) => {
        const bookmarkedLessons = res.data;
        setIsBookmarked(
          bookmarkedLessons.some((l: any) => l.lesson._id === id)
        );
      })
      .catch(() => setIsBookmarked(false));

    // danh sách comment
    axiosClient
      .get(`/lessons/${id}/comments`)
      .then((res) => setComments(res.data))
      .catch((err) => console.error("Fetch comments error:", err));
  }, [id]);

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    try {
      const res = await axiosClient.post(`/lessons/${id}/comments`, {
        content: newComment,
      });
      setComments((prev) => [res.data, ...prev]);
      setNewComment("");
    } catch (error) {
      console.error("Add comment error:", error);
    }
  };

  const handleLike = async () => {
    try {
      await axiosClient.post(`/lessons/${id}/like`);
      setLikes((prev) => prev + 1);
    } catch (error) {
      console.error("Like error:", error);
    }
  };

  const handleDislike = async () => {
    try {
      await axiosClient.post(`/lessons/${id}/unlike`);
      setLikes((prev) => Math.max(prev - 1, 0));
    } catch (error) {
      console.error("Dislike error:", error);
    }
  };

  const toggleBookmark = async () => {
    try {
      if (isBookmarked) {
        await axiosClient.delete(`/bookmarks/${id}`);
        setIsBookmarked(false);
      } else {
        await axiosClient.post(`/bookmarks/${id}`);
        setIsBookmarked(true);
      }
    } catch (error) {
      console.error("Bookmark toggle error:", error);
    }
  };

  if (!lesson) return <p>Loading lesson...</p>;

  return (
    <div className="lesson-detail container">
      <button onClick={() => navigate(-1)} className="back-btn">
        ⬅ Back to Lessons
      </button>

      <h2>{lesson.title}</h2>
      <div className="meta">
        <span className="difficulty">{lesson.difficulty}</span>
        <span className="tags">{lesson.tags.join(", ")}</span>
        <button onClick={toggleBookmark} className="bookmark-btn">
          {isBookmarked ? <FaBookmark color="gold" /> : <FaRegBookmark />}
        </button>
      </div>

      {lesson.audioUrl && (
        <audio controls>
          <source src={lesson.audioUrl} type="audio/mpeg" />
        </audio>
      )}

      <div className="content">{lesson.content}</div>

      {lesson.vocabulary?.length > 0 && (
        <div className="vocabulary">
          <h4>Vocabulary</h4>
          <ul>
            {lesson.vocabulary.map((word, i) => (
              <li key={i}>{word}</li>
            ))}
          </ul>
        </div>
      )}

      {lesson.examples?.length > 0 && (
        <div className="examples">
          <h4>Examples</h4>
          <ul>
            {lesson.examples.map((ex, i) => (
              <li key={i}>{ex}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="comments-section">
        <h3>Comments</h3>
        <div className="likes">
          <button onClick={handleLike} className="icon-btn">
            <FaThumbsUp /> {likes}
          </button>
          <button onClick={handleDislike} className="icon-btn">
            <FaThumbsDown />
          </button>
        </div>
        <div className="add-comment">
          <textarea
            placeholder="Write your comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
          />
          <button onClick={handleAddComment}>Post</button>
        </div>
        <div className="comment-list">
          {comments.map((c) => (
            <div key={c._id} className="comment-item">
              <strong>
                {typeof c.author === "string"
                  ? c.author
                  : (c.author as Author).name}
              </strong>
              <p>{c.content}</p>
              <span className="date">
                {new Date(c.createdAt).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LessonDetail;
