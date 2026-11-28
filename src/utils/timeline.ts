export interface EraBounds {
  id: string;
  top: number;
  height: number;
}

export interface QuizMasteryResult {
  score: number;
  total: number;
  percentage: number;
  tierLabel: string;
  summaryMessage: string;
}

/**
 * Clamp a numeric value cleanly between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
}

/**
 * Compute normalized reading progress [0, 1] for a scrollable timeline section.
 */
export function computeTimelineProgress(
  scrollY: number,
  sectionTop: number,
  sectionHeight: number,
  viewportHeight: number
): number {
  const scrollableDistance = Math.max(sectionHeight - viewportHeight * 0.6, 1);
  const relativeOffset = scrollY - sectionTop + viewportHeight * 0.25;
  return clamp(relativeOffset / scrollableDistance, 0, 1);
}

/**
 * Given measured section offsets relative to the viewport top (getBoundingClientRect().top),
 * pick the active timeline era whose anchor crosses the reading focal line.
 */
export function resolveActiveEraId(
  bounds: EraBounds[],
  focalLineOffset: number
): string {
  if (bounds.length === 0) return '';

  let activeId = bounds[0].id;
  for (const item of bounds) {
    if (item.top <= focalLineOffset) {
      activeId = item.id;
    } else {
      break;
    }
  }
  return activeId;
}

/**
 * Resolve adjacent era ID safely for next/previous timeline navigation.
 */
export function getAdjacentEraId(
  eraIds: string[],
  currentId: string,
  direction: 'prev' | 'next'
): string | null {
  const index = eraIds.indexOf(currentId);
  if (index === -1) return null;

  const targetIndex = direction === 'next' ? index + 1 : index - 1;
  if (targetIndex < 0 || targetIndex >= eraIds.length) {
    return null;
  }
  return eraIds[targetIndex];
}

/**
 * Compute quiz mastery score and Indonesian educational feedback tier.
 */
export function evaluateQuizMastery(
  answers: Record<string, number>,
  questions: Array<{ id: string; correctIndex: number }>
): QuizMasteryResult {
  const total = questions.length;
  if (total === 0) {
    return {
      score: 0,
      total: 0,
      percentage: 0,
      tierLabel: 'Belum Tersedia',
      summaryMessage: 'Belum ada pertanyaan yang dimuat.',
    };
  }

  let score = 0;
  for (const q of questions) {
    if (answers[q.id] === q.correctIndex) {
      score += 1;
    }
  }

  const percentage = Math.round((score / total) * 100);

  if (percentage === 100) {
    return {
      score,
      total,
      percentage,
      tierLabel: 'Sejarawan Isfahan',
      summaryMessage:
        'Luar biasa! Kamu menguasai seluruh tonggak penting Dinasti Syafawi dari Tabriz hingga kejayaan Isfahan.',
    };
  }

  if (percentage >= 75) {
    return {
      score,
      total,
      percentage,
      tierLabel: 'Penjelajah Arsip',
      summaryMessage:
        'Pemahamanmu sangat kuat. Tinggal sedikit lagi untuk menguasai keseluruhan sejarah peradaban Syafawi.',
    };
  }

  if (percentage >= 50) {
    return {
      score,
      total,
      percentage,
      tierLabel: 'Pengamat Sejarah',
      summaryMessage:
        'Dasar kronologi sudah kamu pahami. Coba telusuri kembali linimasa Isfahan dan catatan tokoh untuk memperdalam wawasan.',
    };
  }

  return {
    score,
    total,
    percentage,
    tierLabel: 'Awal Eksplorasi',
    summaryMessage:
      'Perjalanan belajar baru dimulai. Gulir kembali linimasa interaktif di atas untuk menyimak kisah tiap era Syafawi.',
  };
}
