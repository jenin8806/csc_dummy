import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Bot, CheckCircle2, RotateCw, Send, X, XCircle } from 'lucide-react';
import { CYBER_QUESTIONS } from '../data/cyberQuestions';

export default function CyberQuizWidget({ onOpenAdmission }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [totalQuestionsCount] = useState(5);

  const chatEndRef = useRef(null);

  // Auto-scroll to latest chat message
  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, isAnswered]);

  // Start / Reset Quiz Drill
  const initQuiz = () => {
    const shuffled = [...CYBER_QUESTIONS].sort(() => 0.5 - Math.random());
    const selected = shuffled.slice(0, totalQuestionsCount);
    setActiveQuestions(selected);
    setCurrentIndex(0);
    setScore(0);
    setIsAnswered(false);

    setChatMessages([
      {
        sender: 'bot',
        type: 'question',
        question: selected[0],
        qIndex: 0,
        total: selected.length
      }
    ]);
  };

  // Open widget handler
  useEffect(() => {
    if (isOpen && chatMessages.length === 0) {
      initQuiz();
    }
  }, [isOpen]);

  const handleSelectOption = (optIndex) => {
    if (isAnswered) return;
    setIsAnswered(true);

    const currentQ = activeQuestions[currentIndex];
    const isCorrect = optIndex === currentQ.correct;
    const selectedText = currentQ.options[optIndex];
    const letter = String.fromCharCode(65 + optIndex);

    let nextScore = score;
    if (isCorrect) {
      nextScore = score + 1;
      setScore(nextScore);
    }

    // 1. Add User response bubble
    // 2. Add Bot explanation bubble
    setChatMessages((prev) => [
      ...prev,
      {
        sender: 'user',
        text: `${letter}: ${selectedText}`
      },
      {
        sender: 'bot',
        type: 'feedback',
        isCorrect,
        correctOption: currentQ.options[currentQ.correct],
        correctLetter: String.fromCharCode(65 + currentQ.correct),
        expl: currentQ.expl,
        isLast: currentIndex + 1 >= activeQuestions.length,
        finalScore: nextScore
      }
    ]);
  };

  const handleNextQuestion = () => {
    const nextIdx = currentIndex + 1;
    if (nextIdx < activeQuestions.length) {
      setCurrentIndex(nextIdx);
      setIsAnswered(false);

      const nextQ = activeQuestions[nextIdx];
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          type: 'question',
          question: nextQ,
          qIndex: nextIdx,
          total: activeQuestions.length
        }
      ]);
    } else {
      // Show Final Score Results Bubble
      setChatMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          type: 'results',
          finalScore: score,
          total: activeQuestions.length
        }
      ]);
    }
  };

  return (
    <>
      <button
        type="button"
        className={`circular-assistant-widget quiz-launcher ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Close quiz' : 'Open security quiz'}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'club-quiz' : undefined}
      >
        <span className="circular-widget-core">
          {isOpen ? <X size={20} aria-hidden="true" /> : <Bot size={23} aria-hidden="true" />}
        </span>
      </button>

      {/* ── Chatbot Window ── */}
      {isOpen && (
        <section className="chatbot-window" id="club-quiz" aria-labelledby="club-quiz-title">
          {/* Chatbot Header */}
          <div className="chatbot-header">
            <div>
              <h2 className="chatbot-name" id="club-quiz-title">Security quiz</h2>
              <p className="chatbot-subtitle">Five questions</p>
            </div>

            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={initQuiz}
                title="Restart quiz"
              >
                <RotateCw aria-hidden="true" />
              </button>
              <button
                type="button"
                className="chatbot-icon-btn close"
                onClick={() => setIsOpen(false)}
                title="Close quiz"
              >
                <X aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Chat Messages Feed */}
          <div className="chatbot-feed">
            {chatMessages.map((msg, idx) => {
              if (msg.sender === 'user') {
                return (
                  <div key={idx} className="chat-bubble-row user-row">
                    <div className="chat-bubble user-bubble">
                      <p>{msg.text}</p>
                    </div>
                  </div>
                );
              }

              // Bot Messages
              return (
                <div key={idx} className="chat-bubble-row bot-row">
                  <div className="chat-bubble bot-bubble">
                    {/* Question Type */}
                    {msg.type === 'question' && (
                      <div className="bot-question-card">
                        <div className="bot-q-meta">
                          <span className="bot-cat-pill">{msg.question.category}</span>
                          <span className="bot-q-count">
                            Q {msg.qIndex + 1} of {msg.total}
                          </span>
                        </div>

                        <p className="bot-q-title">{msg.question.q}</p>

                        <div className="bot-options-list">
                          {msg.question.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              type="button"
                              className="bot-option-btn"
                              onClick={() => handleSelectOption(oIdx)}
                              disabled={isAnswered || idx !== chatMessages.length - 1}
                            >
                              <span className="opt-letter-tag">
                                {String.fromCharCode(65 + oIdx)}
                              </span>
                              <span className="opt-label-text">{opt}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Feedback Type */}
                    {msg.type === 'feedback' && (
                      <div className={`bot-feedback-content ${msg.isCorrect ? 'correct' : 'wrong'}`}>
                        <div className="feedback-status-badge">
                          {msg.isCorrect ? <CheckCircle2 aria-hidden="true" /> : <XCircle aria-hidden="true" />}
                          <span>{msg.isCorrect ? 'Correct' : 'Incorrect'}</span>
                        </div>

                        {!msg.isCorrect && (
                          <p className="correct-answer-hint">
                            <strong>Correct:</strong> {msg.correctLetter}: {msg.correctOption}
                          </p>
                        )}

                        <p className="feedback-expl">{msg.expl}</p>

                        {idx === chatMessages.length - 1 && (
                          <button
                            type="button"
                            className="chat-next-btn"
                            onClick={handleNextQuestion}
                          >
                            {msg.isLast ? 'See results' : 'Next question'} <ArrowRight size={15} aria-hidden="true" />
                          </button>
                        )}
                      </div>
                    )}

                    {/* Results Type */}
                    {msg.type === 'results' && (
                      <div className="bot-results-content">
                        <div className="results-badge-circle">
                          <span className="results-score-num">{score}</span>
                          <span className="results-score-total">/{msg.total}</span>
                        </div>

                        <h4 className="results-headline">
                          Quiz results
                        </h4>

<div className="results-chat-actions">
                          <button
                            type="button"
                            className="chat-action-btn primary"
                            onClick={() => {
                              setIsOpen(false);
                              if (onOpenAdmission) onOpenAdmission();
                            }}
                          >
                            <Send aria-hidden="true" />
                            <span>Join the team</span>
                          </button>
                          <button
                            type="button"
                            className="chat-action-btn secondary"
                            onClick={initQuiz}
                          >
                            <RotateCw aria-hidden="true" />
                            <span>Try again</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={chatEndRef} />
          </div>
        </section>
      )}
    </>
  );
}


