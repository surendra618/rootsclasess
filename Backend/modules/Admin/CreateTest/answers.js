// Use with .select() / .populate() wherever a test is sent to a student.
export const HIDE_ANSWERS = "-questions.correctAnswer";

const texts = (value) =>
  (value !== null && typeof value === "object" ? [value.english, value.hindi] : [value])
    .filter((text) => text !== undefined && text !== null)
    .map((text) => String(text).trim())
    .filter(Boolean);

/**
 * Index of the correct option, or -1 when the saved answer matches none.
 *
 * Answers are normally saved as the option's text. Some imported questions hold
 * the option's position (0, 1, 2...) instead, so that is tried second.
 */
export const correctOptionIndex = ({ options, correctAnswer }) => {
  const answer = texts(correctAnswer);
  const byText = options.findIndex((option) => texts(option).some((text) => answer.includes(text)));
  if (byText !== -1) return byText;

  const isPosition = /^\d+$/.test(answer[0] ?? "") && Number(answer[0]) < options.length;
  return isPosition ? Number(answer[0]) : -1;
};
