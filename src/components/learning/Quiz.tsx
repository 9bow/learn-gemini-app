import { useState, useEffect, type ReactNode } from 'react';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface QuizProps {
  section: string;
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(/(`[^`]+`|\n)/g).filter(Boolean).map((part, index) => {
    if (part === '\n') return <br key={`${keyPrefix}-br-${index}`} />;
    if (part.startsWith('`') && part.endsWith('`')) {
      return <code key={`${keyPrefix}-code-${index}`}>{part.slice(1, -1)}</code>;
    }
    return <span key={`${keyPrefix}-text-${index}`}>{part}</span>;
  });
}

function renderText(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const codeBlock = /```(?:\w+)?\n([\s\S]*?)```/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = codeBlock.exec(text)) !== null) {
    nodes.push(...renderInline(text.slice(cursor, match.index), `before-${match.index}`));
    nodes.push(
      <pre key={`block-${match.index}`} style={{ overflowX: 'auto' }}>
        <code>{match[1]}</code>
      </pre>,
    );
    cursor = match.index + match[0].length;
  }
  nodes.push(...renderInline(text.slice(cursor), `after-${cursor}`));
  return nodes;
}

export default function Quiz({ section }: QuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    fetch(`${basePath}/data/quiz/${section}.json`)
      .then(res => res.json())
      .then((data: QuizQuestion[]) => {
        setQuestions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [section]);

  if (loading) return <p>퀴즈를 불러오는 중...</p>;
  if (questions.length === 0) return <p>퀴즈 데이터를 찾을 수 없습니다.</p>;

  const current = questions[currentIndex];

  const handleSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === current.answer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= questions.length) {
      setCompleted(true);
      return;
    }
    setCurrentIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setShowExplanation(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div style={{ padding: '1.5rem', border: '1px solid var(--sl-color-gray-5)', borderRadius: '0.5rem', margin: '1rem 0' }}>
        <h3 style={{ marginTop: 0 }}>퀴즈 결과</h3>
        <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>
          {questions.length}문제 중 {score}문제 정답 ({percentage}%)
        </p>
        <p>{percentage >= 80 ? '훌륭합니다! 다음 섹션으로 진행하세요.' : '틀린 문제의 해설을 다시 확인하고, 관련 챕터를 복습해 보세요.'}</p>
        <button
          onClick={handleReset}
          style={{ padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', background: 'var(--sl-color-accent)', color: 'var(--sl-color-black)', cursor: 'pointer', fontWeight: 600 }}
        >
          다시 풀기
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '1.5rem', border: '1px solid var(--sl-color-gray-5)', borderRadius: '0.5rem', margin: '1rem 0' }}>
      <div style={{ fontSize: '0.85rem', color: 'var(--sl-color-gray-3)', marginBottom: '0.5rem' }}>
        {currentIndex + 1} / {questions.length}
      </div>
      <h4 style={{ marginTop: 0 }}>{renderText(current.question)}</h4>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {current.options.map((option, i) => {
          let bg = 'var(--sl-color-gray-6)';
          if (showExplanation) {
            if (i === current.answer) bg = 'rgba(0, 180, 0, 0.15)';
            else if (i === selectedAnswer) bg = 'rgba(220, 0, 0, 0.15)';
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              style={{
                padding: '0.75rem 1rem',
                borderRadius: '0.25rem',
                border: selectedAnswer === i ? '2px solid var(--sl-color-accent)' : '1px solid var(--sl-color-gray-5)',
                background: bg,
                cursor: showExplanation ? 'default' : 'pointer',
                textAlign: 'left',
                fontSize: '0.95rem',
              }}
            >
              {renderText(option)}
            </button>
          );
        })}
      </div>
      {showExplanation && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'var(--sl-color-gray-7)', borderRadius: '0.25rem', borderLeft: '3px solid var(--sl-color-accent)' }}>
          <strong>{selectedAnswer === current.answer ? '정답입니다!' : '오답입니다.'}</strong>
          <p style={{ margin: '0.5rem 0 0' }}>{renderText(current.explanation)}</p>
        </div>
      )}
      {showExplanation && (
        <button
          onClick={handleNext}
          style={{ marginTop: '1rem', padding: '0.5rem 1rem', borderRadius: '0.25rem', border: 'none', background: 'var(--sl-color-accent)', color: 'var(--sl-color-black)', cursor: 'pointer', fontWeight: 600 }}
        >
          {currentIndex + 1 >= questions.length ? '결과 보기' : '다음 문제'}
        </button>
      )}
    </div>
  );
}
