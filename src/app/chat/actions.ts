'use server';

import { subjectChat, type SubjectChatInput } from '@/ai/flows/subject-chat-flow';

export async function getChatbotResponse(input: SubjectChatInput) {
  const result = await subjectChat(input);
  return result;
}
