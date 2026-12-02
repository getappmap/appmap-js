import {
  ContextItemEvent,
  ContextItemRequestor,
  InteractionEvent,
  PromptInteractionEvent,
} from '../interaction-history';
import Message from '../message';
import { PromptType, buildPromptDescriptor } from '../prompt';
import type CompletionService from './completion-service';

export default interface MemoryService {
  predictSummary(messages: Message[]): Promise<InteractionEvent[]>;
}

// The prompt of LangChain's ConversationSummaryMemory (langchain 0.2,
// memory/prompt.ts), which this service replaces. Kept verbatim so that
// summaries come out the same.
function summarizerPrompt(summary: string, newLines: string): string {
  return `Progressively summarize the lines of conversation provided, adding onto the previous summary returning a new summary.

EXAMPLE
Current summary:
The human asks what the AI thinks of artificial intelligence. The AI thinks artificial intelligence is a force for good.

New lines of conversation:
Human: Why do you think artificial intelligence is a force for good?
AI: Because artificial intelligence will help humans reach their full potential.

New summary:
The human asks what the AI thinks of artificial intelligence. The AI thinks artificial intelligence is a force for good because it will help humans reach their full potential.
END OF EXAMPLE

Current summary:
${summary}

New lines of conversation:
${newLines}

New summary:`;
}

// The speaker labels LangChain's getBufferString uses.
const SPEAKERS: Record<Message['role'], string> = {
  user: 'Human',
  assistant: 'AI',
  system: 'System',
};

export class CompletionMemoryService implements MemoryService {
  constructor(public readonly completionService: CompletionService) {}

  async predictSummary(messages: Message[]) {
    const newLines = messages.map(({ role, content }) => `${SPEAKERS[role]}: ${content}`).join('\n');
    const chunks: string[] = [];
    for await (const chunk of this.completionService.complete([
      { role: 'user', content: summarizerPrompt('', newLines) },
    ]))
      chunks.push(chunk);
    const summary = chunks.join('');

    return [
      new PromptInteractionEvent(
        PromptType.AppMapStats,
        'system',
        buildPromptDescriptor(PromptType.ConversationSummary)
      ),
      new ContextItemEvent(PromptType.ConversationSummary, ContextItemRequestor.Memory, summary),
    ];
  }
}
