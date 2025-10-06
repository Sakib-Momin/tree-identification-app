import React, { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc, updateDoc, arrayUnion } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminDashboard.css";

const ManageQuestions = () => {
  const [questions, setQuestions] = useState([]);
  const [newAnswer, setNewAnswer] = useState("");  // State for new answer input

  const fetchQuestions = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "qaPosts"));
      const qList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setQuestions(qList);
    } catch (error) {
      console.error("Error fetching questions:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "qaPosts", id));
      fetchQuestions(); // Refresh questions after deletion
    } catch (error) {
      console.error("Error deleting question:", error);
    }
  };

  const handleAnswerSubmit = async (id) => {
    if (!newAnswer.trim()) {
      alert("Please enter an answer before submitting.");
      return;
    }

    try {
      // Update the Firestore document by adding the new answer to the answers array
      const questionRef = doc(db, "qaPosts", id);
      await updateDoc(questionRef, {
        answers: arrayUnion(newAnswer),  // Using arrayUnion to avoid duplicates
      });

      setNewAnswer(""); // Clear the answer input
      fetchQuestions(); // Refresh the questions to display the updated answers
    } catch (error) {
      console.error("Error adding answer:", error);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, []);

  return (
    <div className="admin-dashboard-wrapper">
      <AdminSidebar />
      <div className="dashboard-content">
        <h1 className="dashboard-heading">Manage Questions ❓</h1>
        <div className="dashboard-grid">
          {questions.map((q) => (
            <div key={q.id} className="dashboard-card">
              <h3>📧 {q.askedBy}</h3>
              <p><strong>Question:</strong> {q.question}</p>

              {/* Display answers */}
              {q.answers?.length > 0 && (
                <div>
                  <p><strong>Answers:</strong></p>
                  <ul>
                    {q.answers.map((ans, idx) => (
                      <li key={idx}>- {ans}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Answer input and button */}
              <textarea
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                placeholder="Type your answer here..."
                rows="4"
                className="answer-input"
              ></textarea>
              <button
                className="submit-answer-button"
                onClick={() => handleAnswerSubmit(q.id)}
              >
                💬 Submit Answer
              </button>

              {/* Delete button */}
              <button className="delete-button" onClick={() => handleDelete(q.id)}>
                🗑 Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageQuestions;
