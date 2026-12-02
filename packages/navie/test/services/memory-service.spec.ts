import assert from 'node:assert';

import { PromptInteractionEvent, ContextItemEvent } from '../../src/interaction-history';
import type Message from '../../src/message';
import { CompletionMemoryService } from '../../src/services/memory-service';
import { PromptType } from '../../src/prompt';
import MockCompletionService from './mock-completion-service';

describe('CompletionMemoryService', () => {
  describe('predictSummary', () => {
    const messages: Message[] = [
      { role: 'user', content: 'What is your name?' },
      { role: 'system', content: 'I am a bot.' },
      { role: 'assistant', content: 'How are you?' },
    ];
    let completionService: MockCompletionService;
    let memoryService: CompletionMemoryService;

    beforeEach(() => {
      completionService = new MockCompletionService();
      completionService.mock('This is', ' a summary.');
      memoryService = new CompletionMemoryService(completionService);
    });

    it('should add the conversation summary to the context', async () => {
      const events = await memoryService.predictSummary(messages);
      expect(events.length).toBe(2);

      const [instruction, context] = events;
      assert(instruction instanceof PromptInteractionEvent);
      assert(context instanceof ContextItemEvent);

      expect(instruction.type).toEqual('prompt');
      expect(instruction.content).toEqual(expect.stringContaining('**Conversation summary**'));

      expect(context.type).toEqual('contextItem');
      expect(context.promptType).toEqual(PromptType.ConversationSummary);
      expect(context.content).toEqual('This is a summary.');
    });

    it('asks for the summary in a single user message', async () => {
      await memoryService.predictSummary(messages);

      expect(completionService.completion).toHaveBeenCalledTimes(1);
      const [sent] = completionService.completion.mock.calls[0];
      expect(sent).toHaveLength(1);
      expect(sent[0].role).toEqual('user');
      expect(sent[0].content).toContain('Progressively summarize the lines of conversation');
      expect(sent[0].content).toContain(
        [
          'New lines of conversation:',
          'Human: What is your name?',
          'System: I am a bot.',
          'AI: How are you?',
          '',
          'New summary:',
        ].join('\n')
      );
    });
  });
});
