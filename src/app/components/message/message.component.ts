import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatMessage } from '../../services/chat.service';

@Component({
  selector: 'app-message',
  imports: [CommonModule],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss'
})
export class MessageComponent {
  @Input() message!: ChatMessage;

  getModelDisplayName(modelId: string): string {
    const modelNames: { [key: string]: string } = {
      'openai': 'OpenAI',
      'gemini': 'Gemini',
      'gamma3': 'Gamma 3'
    };
    return modelNames[modelId] || modelId;
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false
    });
  }
}
