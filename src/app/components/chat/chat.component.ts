import { Component, OnInit, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService, ChatMessage } from '../../services/chat.service';
import { ThemeService } from '../../services/theme.service';
import { MessageComponent } from '../message/message.component';
import { ModelSelectorComponent } from '../model-selector/model-selector.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-chat',
  imports: [CommonModule, FormsModule, MessageComponent, ModelSelectorComponent],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss'
})
export class ChatComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;
  @ViewChild('messageInput') messageInput!: ElementRef;

  messages$: Observable<ChatMessage[]>;
  selectedModels$: Observable<string[]>;
  isDarkMode$: Observable<boolean>;
  
  currentMessage = '';
  private shouldScrollToBottom = false;

  constructor(
    private chatService: ChatService,
    private themeService: ThemeService
  ) {
    this.messages$ = this.chatService.messages$;
    this.selectedModels$ = this.chatService.selectedModels$;
    this.isDarkMode$ = this.themeService.isDarkMode$;
  }

  ngOnInit(): void {
    // Auto-select first model on init
    const models = this.chatService.getAvailableModels();
    if (models.length > 0) {
      this.chatService.selectModel(models[0].id);
    }
  }

  ngAfterViewChecked(): void {
    if (this.shouldScrollToBottom) {
      this.scrollToBottom();
      this.shouldScrollToBottom = false;
    }
  }

  sendMessage(): void {
    if (!this.currentMessage.trim()) return;
    
    const selectedModels = this.chatService.selectedModels;
    if (selectedModels.length === 0) {
      alert('Please select at least one model before sending a message.');
      return;
    }

    this.chatService.sendMessage(this.currentMessage);
    this.currentMessage = '';
    this.shouldScrollToBottom = true;
    
    // Focus back to input after sending
    setTimeout(() => {
      if (this.messageInput) {
        this.messageInput.nativeElement.focus();
      }
    }, 100);
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  clearChat(): void {
    if (confirm('Are you sure you want to clear all messages?')) {
      this.chatService.clearMessages();
    }
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        const element = this.messagesContainer.nativeElement;
        element.scrollTop = element.scrollHeight;
      }
    } catch (err) {
      console.error('Error scrolling to bottom:', err);
    }
  }
}
