import { z } from "zod";
import { MAX_CHARACTERS } from "../../constants/editor.constants";

/**
 * Schema for validating paragraph text in the story editor
 * - Preserves all spaces and line breaks within the text, including trailing ones
 * - Only trims when saving the final value, not during editing
 * - Enforces 50 character maximum length
 */
export const paragraphSchema = z
  .string()
  .max(MAX_CHARACTERS, `Maximum ${MAX_CHARACTERS} characters allowed`);

/**
 * Use this version when saving the final text to trim trailing whitespace
 */
export const finalParagraphSchema = z
  .string()
  .transform((val) => {
    // Trim only leading and trailing whitespace while preserving internal spaces and line breaks
    return val.replace(/^\s+|\s+$/g, "");
  })
  .pipe(
    z
      .string()
      .max(MAX_CHARACTERS, `Maximum ${MAX_CHARACTERS} characters allowed`)
  );
