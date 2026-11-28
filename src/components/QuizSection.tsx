import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/safavidData';
import { evaluateQuizMastery } from '../utils/timeline';

interface QuizSectionProps {
  onReturnTimeline: () => void;
}

export function QuizSection({ onReturnTimeline }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [completed, setCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const selectedOption = answers[currentQuestion.id];
  const hasAnswered = selectedOption !== undefined;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const mastery = evaluateQuizMastery(answers, QUIZ_QUESTIONS);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentIndex(0);
    setCompleted(false);
  };

  return (
    <section
      id="kuis"
      className="scroll-mt-16 bg-[#F8F6F1] text-[#171B24] py-24 lg:py-32 border-t border-[#E4DFD4]"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium tracking-wide text-[#8A6623]">
            Evaluasi Singkat
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-tight text-[#131823] sm:text-5xl text-balance">
            Uji Pemahaman Sejarah Syafawi
          </h2>
          <p className="mt-3 text-base text-[#4C5566]">
            Empat pertanyaan ringkas untuk menguji ingatanmu atas perjalanan Dinasti
            Syafawi dari Ardabil hingga Isfahan.
          </p>
        </div>

        <div className="mt-12 rounded-xl border border-[#DFD9CC] bg-[#FFFFFF] p-7 sm:p-10 shadow-[0_14px_38px_-20px_rgba(15,23,42,0.1)]">
          <AnimatePresence mode="wait">
            {!completed ? (
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Unboxed Progress Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE8DE] pb-4 text-xs text-[#525B6B]">
                  <span className="font-mono tabular-nums font-medium text-[#1E3A8A]">
                    Pertanyaan {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
                  </span>
                  <span>{currentQuestion.yearContext}</span>
                </div>

                {/* Question Prompt */}
                <h3 className="mt-6 font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#131823]">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div className="mt-6 space-y-3" role="radiogroup" aria-label={currentQuestion.question}>
                  {currentQuestion.options.map((option, idx) => {
                    const isPicked = selectedOption === idx;
                    const isRightAnswer = idx === currentQuestion.correctIndex;

                    let buttonStyle =
                      'border-[#DFD9CC] bg-[#FCFBF8] text-[#1F2937] hover:border-[#1E3A8A] hover:bg-[#F3F6FC]';

                    if (hasAnswered) {
                      if (isRightAnswer) {
                        buttonStyle =
                          'border-[#0F766E] bg-[#F0FDFA] text-[#115E59] font-medium';
                      } else if (isPicked && !isRightAnswer) {
                        buttonStyle =
                          'border-[#B91C1C] bg-[#FEF2F2] text-[#991B1B]';
                      } else {
                        buttonStyle =
                          'border-[#ECE8DE] bg-[#FAF9F6] text-[#647082] opacity-75';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={hasAnswered}
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full items-start justify-between gap-4 rounded-lg border px-4 py-3.5 text-left text-sm sm:text-base transition-colors duration-200 ${buttonStyle} ${
                          hasAnswered ? 'cursor-default' : 'cursor-pointer'
                        } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]`}
                      >
                        <span className="flex items-start gap-3">
                          <span className="font-mono text-xs pt-0.5 text-[#8A6623] shrink-0">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{option}</span>
                        </span>
                        {hasAnswered && isRightAnswer && (
                          <CheckCircle2
                            className="h-5 w-5 text-[#0F766E] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                        {hasAnswered && isPicked && !isRightAnswer && (
                          <XCircle
                            className="h-5 w-5 text-[#B91C1C] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Immediate Educational Explanation */}
                {hasAnswered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 rounded-lg border border-[#E5E0D5] bg-[#F8F6F1] p-5"
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold">
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                          <span className="text-[#0F766E]">Jawaban Tepat</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4 text-[#B91C1C]" aria-hidden="true" />
                          <span className="text-[#B91C1C]">Belum Tepat</span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#2F3747]">
                      {currentQuestion.explanation}
                    </p>

                    <div className="mt-5 flex justify-end">
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex items-center gap-2 rounded-md bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172E6E] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] focus-visible:ring-offset-2"
                      >
                        <span>
                          {currentIndex + 1 < QUIZ_QUESTIONS.length
                            ? 'Pertanyaan Berikutnya'
                            : 'Lihat Ringkasan Skor'}
                        </span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="quiz-summary"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-4"
              >
                <p className="font-mono text-xs uppercase tracking-widest text-[#8A6623]">
                  Hasil Evaluasi · {mastery.tierLabel}
                </p>
                <div className="mt-4 font-display text-6xl font-semibold tabular-nums text-[#1E3A8A]">
                  {mastery.score} / {mastery.total}
                </div>
                <p className="mt-2 font-mono text-sm tabular-nums text-[#525B6B]">
                  Skor Pemahaman: {mastery.percentage}%
                </p>
                <p className="mt-5 mx-auto max-w-lg text-base leading-relaxed text-[#2F3747]">
                  {mastery.summaryMessage}
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-md bg-[#1E3A8A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#172E6E] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Ulangi Kuis</span>
                  </button>
                  <button
                    type="button"
                    onClick={onReturnTimeline}
                    className="inline-flex items-center gap-2 rounded-md border border-[#DCD6C8] px-5 py-2.5 text-sm font-medium text-[#2F3747] transition-colors hover:bg-[#F2EFE8] cursor-pointer whitespace-nowrap"
                  >
                    Kembali ke Linimasa
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
