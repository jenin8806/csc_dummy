import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, ListChecks, Send, X } from 'lucide-react';

export default function CyberBotWidget({ onOpenAdmission }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: "Hello cadet! I'm **CSC Sentinel**, your interactive club assistant. How can I assist your cybersecurity journey at ITNU today?",
      quickReplies: ['How to Join CSC?', 'Upcoming Events', 'Play Security Quiz', 'Decode a Cipher']
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [quizScore, setQuizScore] = useState(0);
  const [inQuiz, setInQuiz] = useState(false);
  const [currentQuizQ, setCurrentQuizQ] = useState(0);
  const chatEndRef = useRef(null);

  const QUIZ_QUESTIONS = [
    {
      q: 'Which HTTP response header helps prevent Cross-Site Scripting (XSS)?',
      options: ['Content-Security-Policy', 'X-Powered-By', 'Access-Control-Allow-Origin', 'Set-Cookie'],
      correct: 0,
      expl: 'Content-Security-Policy (CSP) restricts unauthorized script sources, mitigating XSS attacks.'
    },
    {
      q: 'What is the default port used by SSH protocol?',
      options: ['80', '443', '22', '21'],
      correct: 2,
      expl: 'SSH runs on port 22 by default for secure cryptographic network service.'
    },
    {
      q: 'What type of cipher is Caesar / ROT-13?',
      options: ['Asymmetric Public-Key', 'Substitution Cipher', 'Stream Cipher', 'Block Hash'],
      correct: 1,
      expl: 'ROT-13 is a simple monoalphabetic substitution cipher shifting letters by 13 positions.'
    }
  ];

  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollTop = chatEndRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (textToSend) => {
    const text = (textToSend || inputValue).trim();
    if (!text) return;

    // User Message
    const userMsg = { sender: 'user', text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInputValue('');

    // Generate smart contextual reply
    setTimeout(() => {
      const reply = generateBotReply(text);
      setMessages((prev) => [...prev, reply]);
    }, 400);
  };

  const startQuiz = () => {
    setInQuiz(true);
    setCurrentQuizQ(0);
    setQuizScore(0);
    setMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text: `**Security Trivia Mode Activated!**\n\n**Q1:** ${QUIZ_QUESTIONS[0].q}`,
        options: QUIZ_QUESTIONS[0].options
      }
    ]);
  };

  const handleQuizAnswer = (optionIdx) => {
    const q = QUIZ_QUESTIONS[currentQuizQ];
    const isCorrect = optionIdx === q.correct;
    const newScore = isCorrect ? quizScore + 1 : quizScore;
    setQuizScore(newScore);

    const feedback = isCorrect
      ? `**Correct!** ${q.expl}`
      : `**Incorrect.** Correct answer was: *${q.options[q.correct]}*. ${q.expl}`;

    const nextQ = currentQuizQ + 1;
    if (nextQ < QUIZ_QUESTIONS.length) {
      setCurrentQuizQ(nextQ);
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: q.options[optionIdx] },
        {
          sender: 'bot',
          text: `${feedback}\n\n**Q${nextQ + 1}:** ${QUIZ_QUESTIONS[nextQ].q}`,
          options: QUIZ_QUESTIONS[nextQ].options
        }
      ]);
    } else {
      setInQuiz(false);
      setMessages((prev) => [
        ...prev,
        { sender: 'user', text: q.options[optionIdx] },
        {
          sender: 'bot',
          text: `${feedback}\n\n**Quiz Completed!**\nFinal Score: **${newScore} / ${QUIZ_QUESTIONS.length}**\n${
            newScore === QUIZ_QUESTIONS.length
              ? 'Outstanding! You have great cybersecurity fundamentals.'
              : 'Keep learning! Check our workshops and CTFs to sharpen your skills.'
          }`,
          quickReplies: ['How to Join CSC?', 'Upcoming Events', 'Play Again']
        }
      ]);
    }
  };

  const generateBotReply = (query) => {
    const q = query.toLowerCase();

    if (q.includes('join') || q.includes('admission') || q.includes('member') || q.includes('team')) {
      return {
        sender: 'bot',
        text: "We are currently accepting applications for executive members & researchers! Click below to apply via the Google Form.",
        action: { label: 'Open Admission Form', onClick: onOpenAdmission },
        quickReplies: ['Upcoming Events', 'What does CSC do?', 'Play Security Quiz']
      };
    }

    if (q.includes('event') || q.includes('workshop') || q.includes('ctf') || q.includes('schedule')) {
      return {
        sender: 'bot',
        text: "**Upcoming Operations at ITNU:**\n1. **NirmaCTF 2026** (Oct 24) — 24-Hr WarGame\n2. **Zero-Day Security Workshop** (Nov 08)\n3. **Active Directory Defense Drill** (Nov 28)",
        quickReplies: ['How to Join CSC?', 'Play Security Quiz']
      };
    }

    if (q.includes('quiz') || q.includes('game') || q.includes('trivia') || q.includes('test') || q.includes('play again')) {
      startQuiz();
      return {
        sender: 'bot',
        text: "Initializing security challenges..."
      };
    }

    if (q.includes('cipher') || q.includes('decode') || q.includes('flag')) {
      return {
        sender: 'bot',
        text: "Check out our **Cryptographic Lab** section on this page! Decrypt the intercepted `Hex -> ROT-13` payload to verify your token.",
        quickReplies: ['How to Join CSC?', 'Play Security Quiz']
      };
    }

    if (q.includes('who are you') || q.includes('about') || q.includes('csc')) {
      return {
        sender: 'bot',
        text: "I'm **CSC Sentinel**, the digital companion for Cyber Security Club at Institute of Technology, Nirma University.",
        quickReplies: ['How to Join CSC?', 'Upcoming Events', 'Play Security Quiz']
      };
    }

    return {
      sender: 'bot',
      text: `I'm tuned for all things CSC ITNU. Feel free to explore our activities or test your knowledge!`,
      quickReplies: ['How to Join CSC?', 'Upcoming Events', 'Play Security Quiz']
    };
  };

  return (
    <>
      {/* Floating Side Window */}
      {isOpen && (
        <div className="bot-chat-window">
          {/* Header */}
          <div className="bot-header">
            <div className="bot-profile">
              <div className="bot-avatar-badge">
                <ListChecks aria-hidden="true" />
                <span className="bot-live-dot" />
              </div>
              <div className="bot-meta">
                <span className="bot-name">CSC Sentinel</span>
                <span className="bot-status">AI Assistant &bull; ITNU</span>
              </div>
            </div>
            <button className="bot-close-btn" onClick={() => setIsOpen(false)} title="Close window">
              <X aria-hidden="true" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="bot-messages-area" ref={chatEndRef}>
            {messages.map((m, idx) => (
              <div key={idx} className={`bot-msg-row ${m.sender}`}>
                <div className="bot-bubble">
                  <div style={{ whiteSpace: 'pre-line' }}>{m.text}</div>

                  {/* Option Buttons (Quiz) */}
                  {m.options && (
                    <div className="bot-options-list">
                      {m.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          className="bot-option-btn"
                          onClick={() => handleQuizAnswer(oIdx)}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Action Link */}
                  {m.action && (
                    <button
                      className="cyber-btn cyber-btn-primary"
                      style={{ marginTop: '10px', fontSize: '11px', padding: '6px 14px' }}
                      onClick={m.action.onClick}
                    >
                      {m.action.label} &rarr;
                    </button>
                  )}
                </div>

                {/* Quick Reply Pills */}
                {m.quickReplies && (
                  <div className="bot-quick-pills">
                    {m.quickReplies.map((qr, qIdx) => (
                      <button
                        key={qIdx}
                        className="bot-quick-pill"
                        onClick={() => handleSend(qr)}
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Input Area */}
          <form
            className="bot-input-form"
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
          >
            <input
              type="text"
              placeholder="Ask anything or type 'quiz'..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bot-text-input"
            />
            <button type="submit" className="bot-send-btn" title="Send message">
              <Send aria-hidden="true" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Bottom-Right Launcher Bot */}
      <button
        className={`bot-launcher-btn ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Chat with CSC Sentinel"
        aria-label="Open CSC Assistant"
      >
        <div className="launcher-icon-wrap">
          {isOpen ? <ChevronDown aria-hidden="true" /> : <ListChecks aria-hidden="true" />}
          {!isOpen && <span className="launcher-pulse" />}
        </div>
        <span className="launcher-label">{isOpen ? 'CLOSE' : 'CSC BOT'}</span>
      </button>
    </>
  );
}
