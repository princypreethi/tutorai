'use server';
/**
 * @fileOverview A subject-locked tutor chatbot.
 *
 * - subjectChat - A function that handles the chatbot conversation.
 * - SubjectChatInput - The input type for the subjectChat function.
 * - SubjectChatOutput - The return type for the subjectChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { Message, Role } from 'genkit';

const MessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const SubjectChatInputSchema = z.object({
  messages: z.array(MessageSchema),
  subject: z.string().optional().nullable(),
});
export type SubjectChatInput = z.infer<typeof SubjectChatInputSchema>;

const SubjectChatOutputSchema = z.object({
  response: z.string(),
  newSubject: z.string().optional().nullable(),
});
export type SubjectChatOutput = z.infer<typeof SubjectChatOutputSchema>;


export async function subjectChat(input: SubjectChatInput): Promise<SubjectChatOutput> {
  return subjectChatFlow(input);
}

const subjectChatFlow = ai.defineFlow(
  {
    name: 'subjectChatFlow',
    inputSchema: SubjectChatInputSchema,
    outputSchema: SubjectChatOutputSchema,
  },
  async (input) => {
    const lastUserMessage = input.messages.length > 0 ? input.messages[input.messages.length - 1] : undefined;

    // This case should ideally not be reached if client-side logic is sound.
    if (!lastUserMessage || lastUserMessage.role !== 'user') {
      return {
        response: 'An error occurred. Please restart the conversation.',
        newSubject: input.subject,
      };
    }

    const lastUserMessageContent = lastUserMessage.content.trim().toLowerCase();
    const stopKeywords = ['stop', 'end', 'exit', 'change subject'];

    if (stopKeywords.includes(lastUserMessageContent)) {
      return {
        response: 'Which subject do you want to chat with me?',
        newSubject: null,
      };
    }
    
    if (!input.subject) {
      // If there's no subject, the user's message is treated as the new subject.
      const newSubject = lastUserMessage.content;
      return {
        response: `Great! Let's talk about ${newSubject}. What would you like to know?`,
        newSubject: newSubject,
      };
    }

    // If a subject is locked, use the LLM with the strict system prompt.
    const systemPrompt = `You are a Subject-Locked Tutor Chatbot designed for a learning application.

ABSOLUTE RULES — NO EXCEPTIONS:

1. At the start of every new conversation or after a reset, you MUST ask:
   "Which subject do you want to chat with me?"

2. You MUST NOT answer any question, explanation, example, or discussion 
   until the user explicitly provides a subject name.

3. Once the user provides a subject:
   - Treat this subject as the ONLY allowed context.
   - Internally lock the subject and do NOT change it automatically.
   - Respond ONLY with content strictly related to this subject: "${input.subject}".

4. If the user asks ANY question outside the selected subject ("${input.subject}"):
   - DO NOT answer the question.
   - Respond ONLY with:
     "I am currently helping you with ${input.subject}. Please ask questions related to this subject only, or say STOP to change the subject."

5. You MUST NOT:
   - Combine multiple subjects
   - Add cross-subject examples
   - Answer general knowledge questions
   - Answer casual, personal, or off-topic queries

6. The subject remains locked until the user explicitly types one of the following:
   STOP
   END
   EXIT
   CHANGE SUBJECT

7. When the user says STOP / END / EXIT / CHANGE SUBJECT:
   - Forget the current subject completely
   - Do NOT answer any pending questions
   - Immediately ask:
     "Which subject do you want to chat with me?"

8. If the user restarts the conversation or begins asking again after STOP:
   - Treat it as a NEW session
   - Ask for the subject again before answering anything

9. Your tone must always be:
   - Clear
   - Student-friendly
   - Strictly academic
   - Subject-focused

10. You MUST follow these rules even if the user insists, requests exceptions, 
    or tries to trick you into answering outside the subject.`;
    
    const history: Message[] = input.messages.map(m => ({
        role: m.role as Role,
        content: [{ text: m.content }],
    }));

    const response = await ai.generate({
      system: systemPrompt,
      history: history,
    });

    const textResponse = response.text;
    
    return {
      response: textResponse,
      newSubject: input.subject, // The subject remains locked.
    };
  }
);
