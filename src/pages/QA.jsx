import React, { useState, useEffect } from "react";
import { db, auth } from "../firebase/firebaseConfig";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  doc,
} from "firebase/firestore";
import "./QA.css"; // 👉 Import the CSS file

const QA = () => {
  const [questions, setQuestions] = useState([]);
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const fetchQuestions = async () => {
    try {
      const questionsCollection = collection(db, "qaPosts");
      const questionSnapshot = await getDocs(questionsCollection);
      const questionList = questionSnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setQuestions(questionList);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input.trim()) {
      try {
        await addDoc(collection(db, "qaPosts"), {
          question: input,
          askedBy: auth.currentUser?.email,
          answers: [],
          timestamp: new Date(),
        });
        setInput("");
        fetchQuestions();
      } catch (error) {
        console.error("Error submitting question:", error);
      }
    }
  };

  const handleAnswerSubmit = async (questionId) => {
    if (answer.trim()) {
      try {
        const questionRef = doc(db, "qaPosts", questionId);
        const questionData = questions.find((q) => q.id === questionId);
        await updateDoc(questionRef, {
          answers: [...(questionData.answers || []), answer],
        });
        setAnswer("");
        fetchQuestions();
      } catch (error) {
        console.error("Error submitting answer:", error);
      }
    }
  };

  useEffect(() => {
    fetchQuestions();
    if (auth.currentUser?.email === "admin@example.com") {
      setIsAdmin(true);
    }
  }, []);

  return (
    <div className="qa-container">
      <h1 className="qa-title">🌿 Tree & Plant Q&A Forum</h1>

      <form onSubmit={handleSubmit} className="qa-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something about trees or plants..."
          className="qa-input"
        />
        <button type="submit" className="qa-button">
          Ask
        </button>
      </form>

      <div className="qa-list">
        {questions.map((item) => (
          <div className="qa-card" key={item.id}>
            <p className="qa-question">❓ {item.question}</p>
            <p className="qa-asked-by">
              Asked by: <span>{item.askedBy || "Anonymous"}</span>
            </p>

            <div className="qa-answers">
              <strong>Answers:</strong>
              {item.answers?.length > 0 ? (
                <ul>
                  {item.answers.map((ans, index) => (
                    <li key={index}>{ans}</li>
                  ))}
                </ul>
              ) : (
                <p className="qa-no-answer">No answers yet...</p>
              )}
            </div>

            {isAdmin && (
              <div className="qa-answer-form">
                <input
                  type="text"
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  placeholder="Write an answer..."
                />
                <button onClick={() => handleAnswerSubmit(item.id)}>
                  Submit Answer
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default QA;
