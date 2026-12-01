import { warn } from 'node:console';

import CompletionService from './completion-service';
import OllamaCompletionService from './ollama-completion-service';
import OpenAICompletionService from './openai-completion-service';
import Trajectory from '../lib/trajectory';
import type { NavieModel } from '../navie';

interface Options {
  modelName: string;
  temperature: number;
  trajectory: Trajectory;
  backend?: Backend;
  selectedModel?: NavieModel;
}

const BACKENDS = {
  openai: OpenAICompletionService,
  ollama: OllamaCompletionService,
} as const;

type Backend = keyof typeof BACKENDS;

// Backends that used to exist. Selecting one explicitly is an error rather
// than a silent fallback to OpenAI, which would fail in a confusing way.
const REMOVED_BACKENDS: Record<string, string> = {
  anthropic:
    "The Anthropic backend has been removed. Use Claude through Anthropic's OpenAI-compatible endpoint instead: " +
    'https://appmap.io/docs/using-navie-ai/choose-llm-provider.html#anthropic-claude',
  'vertex-ai':
    'The Google Vertex AI backend has been removed. Use Gemini through its OpenAI-compatible endpoint instead: ' +
    'https://appmap.io/docs/using-navie-ai/choose-llm-provider.html#google-gemini',
};

function requestedProvider(selectedModel?: NavieModel): string | undefined {
  return selectedModel?.provider.toLowerCase() ?? process.env.APPMAP_NAVIE_COMPLETION_BACKEND;
}

function determineCompletionBackend(selectedModel?: NavieModel): Backend {
  const provider = requestedProvider(selectedModel);
  switch (provider) {
    case 'openai':
    case 'ollama':
      return provider;
    default:
    // pass
  }
  if ('OPENAI_API_KEY' in process.env) return 'openai';
  return 'openai'; // fallback
}

export const SELECTED_BACKEND: Backend = determineCompletionBackend();

export default function createCompletionService({
  modelName,
  temperature,
  trajectory,
  selectedModel,
  backend = determineCompletionBackend(selectedModel),
}: Options): CompletionService {
  const removed = REMOVED_BACKENDS[requestedProvider(selectedModel) ?? ''];
  if (removed) throw new Error(removed);
  warn(`Using completion service ${backend}`);
  return new BACKENDS[backend](
    selectedModel?.id ?? modelName,
    temperature,
    trajectory,
    selectedModel?.baseUrl,
    selectedModel?.apiKey
  );
}
