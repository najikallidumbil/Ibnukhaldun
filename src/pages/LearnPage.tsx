import React, { useState } from 'react';
import { Bookmark, CheckCircle2, HelpCircle, RotateCw, Sparkles, XCircle } from 'lucide-react';
import { CivilizationCycleDiagram, TaxCurveDiagram } from '../components/InteractiveDiagrams';
import { PageHead } from '../components/PageHead';
import { useLanguage } from '../context/LanguageContext';
import { useStudy } from '../context/StudyContext';
import { biographySections } from '../content/biography/biographyData';
import { faqData, flashcardsData, glossaryTerms, quizQuestions } from '../content/learn/learnData';
import { ui } from '../content/translations/ui';

export const LearnPage: React.FC = () => {
  const { language, t } = useLanguage();
  const { bookmarks } = useStudy();
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);

  const currentCard = flashcardsData[cardIndex];
  const score = quizQuestions.filter((q) => answers[q.id] === q.correctIndex).length;

  const bookmarkedBio = biographySections.filter((b) => bookmarks.includes(`bio-${b.id}`));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageHead title={t(ui.nav.learn)} />

      <div className="mb-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-tint px-3 py-1 text-xs font-bold text-emerald-deep dark:bg-night-card dark:text-gold-antique">
          <Sparkles className="h-4 w-4" />
          <span>Interactive Study Hub</span>
        </div>
        <h1 className="mt-3 text-2xl font-bold text-emerald-deep dark:text-ivory-warm sm:text-3xl">
          {t(ui.nav.learn)}
        </h1>
      </div>

      {/* Interactive Diagrams */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CivilizationCycleDiagram />
        <TaxCurveDiagram />
      </div>

      {/* Educational Flashcards */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-emerald-deep dark:text-gold-antique">
          {language === 'ml' ? 'പഠന ഫ്ലാഷ് കാർഡുകൾ' : language === 'ar' ? 'البطاقات التعليمية' : 'Educational Flashcards'}
        </h2>
        <div className="manuscript-card mx-auto max-w-2xl p-6 text-center">
          <div className="text-xs font-bold text-brown-light dark:text-gold-antique">
            {cardIndex + 1} / {flashcardsData.length}
          </div>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="mt-4 flex min-h-[180px] w-full flex-col items-center justify-center rounded-2xl border border-gold-antique/35 bg-ivory-parchment/70 p-6 transition hover:border-emerald-deep dark:border-night-border dark:bg-night-surface"
          >
            {!flipped ? (
              <>
                {currentCard.arabicTerm && (
                  <span className="font-arabic text-2xl font-bold text-gold-muted dark:text-gold-antique">
                    {currentCard.arabicTerm}
                  </span>
                )}
                <p className="mt-2 text-lg font-bold text-brown-dark dark:text-ivory-warm">
                  {t(currentCard.front)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-deep dark:text-gold-antique">
                  <RotateCw className="h-3.5 w-3.5" />
                  {language === 'ml' ? 'ഉത്തരം കാണാൻ ക്ലിക്ക് ചെയ്യുക' : language === 'ar' ? 'انقر لعرض الإجابة' : 'Tap to flip'}
                </span>
              </>
            ) : (
              <p className="text-base leading-relaxed text-emerald-deep dark:text-gold-soft">{t(currentCard.back)}</p>
            )}
          </button>

          <div className="mt-4 flex justify-between">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i - 1 + flashcardsData.length) % flashcardsData.length);
              }}
              className="rounded-xl border border-gold-antique/35 px-4 py-2 text-xs font-bold text-brown-dark dark:border-night-border dark:text-ivory-warm"
            >
              ← {language === 'ml' ? 'മുമ്പത്തേത്' : language === 'ar' ? 'السابق' : 'Previous'}
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIndex((i) => (i + 1) % flashcardsData.length);
              }}
              className="rounded-xl bg-emerald-deep px-4 py-2 text-xs font-bold text-ivory-warm dark:bg-gold-antique dark:text-night-bg"
            >
              {language === 'ml' ? 'അടുത്തത്' : language === 'ar' ? 'التالي' : 'Next'} →
            </button>
          </div>
        </div>
      </section>

      {/* Multiple-Choice Quiz */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-emerald-deep dark:text-gold-antique">
          {language === 'ml' ? 'ക്വിസ് പരീക്ഷ' : language === 'ar' ? 'اختبار معرفي' : 'Knowledge Quiz'}
        </h2>
        <div className="space-y-4">
          {quizQuestions.map((q, qIdx) => (
            <div key={q.id} className="manuscript-card p-5 sm:p-6">
              <h3 className="text-base font-bold text-brown-dark dark:text-ivory-warm">
                {qIdx + 1}. {t(q.question)}
              </h3>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const chosen = answers[q.id] === optIdx;
                  const isCorrect = optIdx === q.correctIndex;
                  let style =
                    'border-gold-antique/30 bg-ivory-parchment/50 text-brown-dark hover:bg-emerald-tint dark:border-night-border dark:bg-night-surface dark:text-ivory-warm';
                  if (showResults) {
                    if (isCorrect) {
                      style = 'border-emerald-deep bg-emerald-deep/15 text-emerald-deep dark:border-gold-antique dark:text-gold-antique font-bold';
                    } else if (chosen && !isCorrect) {
                      style = 'border-red-500 bg-red-500/10 text-red-700 dark:text-red-400';
                    }
                  } else if (chosen) {
                    style = 'border-emerald-deep bg-emerald-deep text-ivory-warm dark:border-gold-antique dark:bg-gold-antique dark:text-night-bg';
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={showResults}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                      className={`flex items-center justify-between rounded-xl border px-4 py-2.5 text-start text-sm transition ${style}`}
                    >
                      <span>{t(opt)}</span>
                      {showResults && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                      {showResults && chosen && !isCorrect && <XCircle className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {showResults && (
                <p className="mt-3 rounded-lg bg-ivory-parchment/80 p-3 text-xs text-brown-medium dark:bg-night-surface dark:text-ivory-parchment/85">
                  {t(q.explanation)}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-4">
          {!showResults ? (
            <button
              type="button"
              onClick={() => setShowResults(true)}
              className="rounded-xl bg-emerald-deep px-6 py-3 text-sm font-bold text-ivory-warm dark:bg-gold-antique dark:text-night-bg"
            >
              {language === 'ml' ? 'ഉത്തരങ്ങൾ പരിശോധിക്കുക' : language === 'ar' ? 'عرض النتائج' : 'Check Answers'}
            </button>
          ) : (
            <>
              <div className="rounded-xl bg-gold-soft px-4 py-2.5 text-sm font-bold text-brown-dark dark:bg-night-card dark:text-gold-antique">
                {language === 'ml' ? 'സ്കോർ: ' : language === 'ar' ? 'النتيجة: ' : 'Score: '}
                {score} / {quizQuestions.length}
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setShowResults(false);
                }}
                className="rounded-xl border border-gold-antique/40 px-4 py-2.5 text-xs font-bold text-brown-dark dark:border-night-border dark:text-ivory-warm"
              >
                {language === 'ml' ? 'വീണ്ടും ശ്രമിക്കുക' : language === 'ar' ? 'إعادة المحاولة' : 'Retry Quiz'}
              </button>
            </>
          )}
        </div>
      </section>

      {/* Glossary */}
      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold text-emerald-deep dark:text-gold-antique">
          {language === 'ml' ? 'അറബി-അക്കാദമിക പദകോശം (ഗ്ലോസ്സറി)' : language === 'ar' ? 'مسرد المصطلحات الخلدونية' : 'Glossary of Key Terms'}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {glossaryTerms.map((g) => (
            <div key={g.id} className="manuscript-card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-emerald-deep dark:text-gold-antique">{g.term}</span>
                <span className="font-arabic text-lg font-bold text-brown-dark dark:text-gold-soft">{g.arabic}</span>
              </div>
              <div className="mt-1 text-xs font-semibold text-brown-light dark:text-ivory-parchment/70">
                {t(g.title)}
              </div>
              <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(g.definition)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-12">
        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-emerald-deep dark:text-gold-antique">
          <HelpCircle className="h-5 w-5" />
          {language === 'ml' ? 'പതിവ് ചോദ്യങ്ങൾ (FAQ)' : language === 'ar' ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
        </h2>
        <div className="space-y-3">
          {faqData.map((f) => (
            <div key={f.id} className="manuscript-card p-5">
              <h3 className="font-bold text-brown-dark dark:text-ivory-warm">{t(f.question)}</h3>
              <p className="mt-2 text-sm text-brown-medium dark:text-ivory-parchment/85">{t(f.answer)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Bookmarks */}
      {bookmarkedBio.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-emerald-deep dark:text-gold-antique">
            <Bookmark className="h-5 w-5" />
            {language === 'ml' ? 'സേവ് ചെയ്ത ലേഖനങ്ങൾ' : language === 'ar' ? 'المحفوظات' : 'Saved Bookmarks'}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {bookmarkedBio.map((b) => (
              <a
                key={b.id}
                href={`#/biography#${b.id}`}
                className="manuscript-card p-4 text-sm font-semibold text-emerald-deep hover:underline dark:text-gold-antique"
              >
                {t(b.title)}
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
