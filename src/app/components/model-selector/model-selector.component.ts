import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChatService, AIModel } from '../../services/chat.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-model-selector',
  imports: [CommonModule],
  templateUrl: './model-selector.component.html',
  styleUrl: './model-selector.component.scss'
})
export class ModelSelectorComponent implements OnInit {
  availableModels: AIModel[] = [];
  selectedModels$: Observable<string[]>;
  isCompareMode$: Observable<boolean>;

  constructor(private chatService: ChatService) {
    this.selectedModels$ = this.chatService.selectedModels$;
    this.isCompareMode$ = this.chatService.isCompareMode$;
  }

  ngOnInit(): void {
    this.availableModels = this.chatService.getAvailableModels();
  }

  selectModel(modelId: string): void {
    this.chatService.selectModel(modelId);
  }

  deselectModel(modelId: string): void {
    this.chatService.deselectModel(modelId);
  }

  toggleCompareMode(): void {
    this.chatService.toggleCompareMode();
  }

  toggleModelSelection(modelId: string): void {
    const currentModels = this.chatService.selectedModels;
    if (currentModels.includes(modelId)) {
      this.deselectModel(modelId);
    } else {
      this.selectModel(modelId);
    }
  }
}
