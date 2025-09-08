import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  isUser: boolean;
  model?: string;
}

export interface AIModel {
  id: string;
  name: string;
  description: string;
  isAvailable: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  public messages$ = this.messagesSubject.asObservable();

  private selectedModelsSubject = new BehaviorSubject<string[]>([]);
  public selectedModels$ = this.selectedModelsSubject.asObservable();

  private isCompareModeSubject = new BehaviorSubject<boolean>(false);
  public isCompareMode$ = this.isCompareModeSubject.asObservable();

  private availableModels: AIModel[] = [
    { id: 'openai', name: 'OpenAI', description: 'GPT-4 and ChatGPT models', isAvailable: true },
    { id: 'gemini', name: 'Gemini', description: 'Google\'s AI model', isAvailable: true },
    { id: 'gamma3', name: 'Gamma 3', description: 'Advanced AI model', isAvailable: true }
  ];

  constructor() {}

  getAvailableModels(): AIModel[] {
    return this.availableModels;
  }

  selectModel(modelId: string): void {
    const currentModels = this.selectedModelsSubject.value;
    if (!currentModels.includes(modelId)) {
      if (this.isCompareModeSubject.value) {
        // In compare mode, allow multiple models
        this.selectedModelsSubject.next([...currentModels, modelId]);
      } else {
        // Single model mode
        this.selectedModelsSubject.next([modelId]);
      }
    }
  }

  deselectModel(modelId: string): void {
    const currentModels = this.selectedModelsSubject.value;
    this.selectedModelsSubject.next(currentModels.filter(id => id !== modelId));
  }

  toggleCompareMode(): void {
    const isCompare = !this.isCompareModeSubject.value;
    this.isCompareModeSubject.next(isCompare);
    
    // If switching to single model mode and multiple models selected, keep only the first one
    if (!isCompare) {
      const currentModels = this.selectedModelsSubject.value;
      if (currentModels.length > 1) {
        this.selectedModelsSubject.next([currentModels[0]]);
      }
    }
  }

  sendMessage(content: string): void {
    if (!content.trim()) return;

    const userMessage: ChatMessage = {
      id: this.generateId(),
      content: content.trim(),
      timestamp: new Date(),
      isUser: true
    };

    const currentMessages = this.messagesSubject.value;
    this.messagesSubject.next([...currentMessages, userMessage]);

    // Simulate AI responses
    this.simulateAIResponses(content);
  }

  private simulateAIResponses(userMessage: string): void {
    const selectedModels = this.selectedModelsSubject.value;
    
    selectedModels.forEach((modelId, index) => {
      setTimeout(() => {
        const aiResponse: ChatMessage = {
          id: this.generateId(),
          content: this.generateMockResponse(modelId, userMessage),
          timestamp: new Date(),
          isUser: false,
          model: modelId
        };

        const currentMessages = this.messagesSubject.value;
        this.messagesSubject.next([...currentMessages, aiResponse]);
      }, 1000 + (index * 500)); // Stagger responses
    });
  }

  private generateMockResponse(modelId: string, userMessage: string): string {
    const responses = {
      openai: `OpenAI response to: "${userMessage}". This is a simulated response from GPT-4. The model provides comprehensive and helpful answers.`,
      gemini: `Gemini response to: "${userMessage}". This is a simulated response from Google's Gemini. The model offers creative and detailed insights.`,
      gamma3: `Gamma 3 response to: "${userMessage}". This is a simulated response from Gamma 3. The model delivers advanced AI capabilities.`
    };
    
    return responses[modelId as keyof typeof responses] || 'Unknown model response.';
  }

  clearMessages(): void {
    this.messagesSubject.next([]);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  get selectedModels(): string[] {
    return this.selectedModelsSubject.value;
  }

  get isCompareMode(): boolean {
    return this.isCompareModeSubject.value;
  }
}
