import { AfterViewChecked, Component, ElementRef, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { inject } from '@angular/core';
import { ChatService } from '../../services/chat.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ParserService } from '../../services/parse.service';
@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './chat-box.component.html',
  styleUrls: ['./chat-box.component.css']
})
export class ChatComponent implements OnInit, AfterViewChecked, OnDestroy {

  messages: { sender: string, text: string }[] = [];
  newMessage = '';
  isThinking = false;

  chatService = inject(ChatService);
  parserService = inject(ParserService);
  private renderer = inject(Renderer2);

  @ViewChild('chatWindow', { static: false }) chatWindow!: ElementRef;
  @ViewChild('aiResult', { static: false }) aiResult!: ElementRef<HTMLDivElement>;


  ngOnInit(): void {
    this.messages.push({ sender: 'Bot', text: 'Hello! How can I assist you today?' });
  
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      if (this.chatWindow) {
        this.chatWindow.nativeElement.scrollTop = this.chatWindow.nativeElement.scrollHeight;
      }
    } catch (err) {
      console.error('Scroll error:', err);
    }
  }

  clearChat(): void {
    this.messages = [];
    this.messages.push({ sender: 'Bot', text: 'Chat cleared. How can I assist you today?' });
  }

  sendMessage(): void {
    if (this.newMessage.trim()) {
      this.messages.push({ sender: 'Me', text: this.newMessage });
      this.isThinking = true;

      this.chatService.sendMessage(this.newMessage).subscribe(response => {
        if (response && response.candidates && response.candidates.length > 0) {
          const answer = response.candidates[0].content.parts[0].text;
          const formattedAnswer = this.parserService.parseToHtml(answer);
          this.messages.push({ sender: 'Bot', text: formattedAnswer });

          this.isThinking = false;
        } else if (response && response.error) {
          this.messages.push({ sender: 'Bot', text: 'Sorry, there was an error processing your request.' });
          this.isThinking = false;
        }
      }), (_: any) => {
        this.messages.push({ sender: 'Bot', text: 'Sorry, there was an error processing your request.' });
        this.isThinking = false;
      }

      // this.chatService.search(this.newMessage).subscribe((res: any) => {
      //   const results = res.items.slice(0, 3); // top 3
      //   results.forEach((item: any) => {
      //     console.log(item.title, item.link, item.snippet, item.pagemap?.cse_image?.[0]?.src);
      //   });
      // });


      this.newMessage = '';
    }
  }

  ngOnDestroy(): void {
    // Cleanup if necessary
  }
}