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
 * the option's position (0, 1, 2...) as a number instead. The type is checked
 * first: with options ["1", "0"], the number 1 means "0" and the text "1"
 * means "1".
 */
export const correctOptionIndex = ({ options, correctAnswer }) => {
  const isPosition = (n) => Number.isInteger(n) && n >= 0 && n < options.length;
  if (typeof correctAnswer === "number" && isPosition(correctAnswer)) return correctAnswer;

  const answer = texts(correctAnswer);
  const byText = options.findIndex((option) => texts(option).some((text) => answer.includes(text)));
  if (byText !== -1) return byText;

  return /^\d+$/.test(answer[0] ?? "") && isPosition(Number(answer[0])) ? Number(answer[0]) : -1;
};
