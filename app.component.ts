import { Component, OnInit, OnDestroy } from '@angular/core';
import { ChatRoomService } from './chat-room.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  sender: string = '';
  message: string = '';
  replyMessage: string = '';
  messages: any = [];
  private subscription!: Subscription;

  constructor(private messageService: ChatRoomService) {}

  ngOnInit() {
    this.subscription = this.messageService.getMessage().subscribe(msg => {
      this.messages.push(msg);
    });
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  sendMessage() {
    if (!this.message.trim()) {
      return;
    }
    this.messageService.sendMessage({
      sender: this.sender,
      text: this.message,
      type: 'sent'
    });
    this.message = '';
  }

  sendReply() {
    if (!this.replyMessage.trim()) {
      return;
    }
    this.messageService.sendMessage({
      sender: 'Reply',
      text: this.replyMessage,
      type: 'received'
    });
    this.replyMessage = '';
  }
}