import createCompletionService from '../../src/services/completion-service-factory';
import OllamaCompletionService from '../../src/services/ollama-completion-service';
import OpenAICompletionService from '../../src/services/openai-completion-service';
import Trajectory from '../../src/lib/trajectory';

describe('CompletionServiceFactory', () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it('creates an OpenAICompletionService by default', () => {
    process.env.OPENAI_API_KEY = 'openai-key';
    const trajectory = new Trajectory();
    const service = createCompletionService({ modelName: 'test', temperature: 1, trajectory });
    expect(service).toBeInstanceOf(OpenAICompletionService);
  });

  it('no longer picks a backend from ANTHROPIC_API_KEY', () => {
    process.env.ANTHROPIC_API_KEY = 'anthropic-key';
    const trajectory = new Trajectory();
    const service = createCompletionService({ modelName: 'test', temperature: 1, trajectory });
    expect(service).toBeInstanceOf(OpenAICompletionService);
  });

  it("abides by the selected model's provider", () => {
    const trajectory = new Trajectory();
    const examples = [
      { id: 'gpt-4o', provider: 'openai', expected: OpenAICompletionService },
      { id: 'deepseek-r1:8b', provider: 'ollama', expected: OllamaCompletionService },
    ] as const;
    examples.forEach(({ id, provider, expected }) => {
      const service = createCompletionService({
        modelName: 'overridden',
        temperature: 1,
        trajectory,
        selectedModel: { id, provider },
      });
      expect(service).toBeInstanceOf(expected);
    });
  });

  it('rejects the removed Anthropic backend', () => {
    const trajectory = new Trajectory();
    expect(() =>
      createCompletionService({
        modelName: 'overridden',
        temperature: 1,
        trajectory,
        selectedModel: { id: 'claude-sonnet-4-5', provider: 'Anthropic' },
      })
    ).toThrow(/Anthropic backend has been removed/);
  });

  it('rejects the removed Vertex AI backend', () => {
    const trajectory = new Trajectory();
    expect(() =>
      createCompletionService({
        modelName: 'overridden',
        temperature: 1,
        trajectory,
        selectedModel: { id: 'gemini-1.5-pro-002', provider: 'vertex-ai' },
      })
    ).toThrow(/Vertex AI backend has been removed/);

    process.env.APPMAP_NAVIE_COMPLETION_BACKEND = 'vertex-ai';
    expect(() => createCompletionService({ modelName: 'test', temperature: 1, trajectory })).toThrow(
      /Vertex AI backend has been removed/
    );
  });

  it('no longer picks a backend from GOOGLE_WEB_CREDENTIALS', () => {
    process.env.GOOGLE_WEB_CREDENTIALS = '{}';
    const trajectory = new Trajectory();
    const service = createCompletionService({ modelName: 'test', temperature: 1, trajectory });
    expect(service).toBeInstanceOf(OpenAICompletionService);
  });
});
