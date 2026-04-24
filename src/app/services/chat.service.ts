import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'https://localhost:7207'; // MCP server endpoint
  private apiKey = 'AIzaSyBQ7LVz3pnD_PToBo4YtgOUVgXeQq6uXU4'; // Your Google API key
  private cx = '963b7bc92951c4138'; // Your Custom Search Engine ID
  private baseUrl = 'https://www.googleapis.com/customsearch/v1';

  constructor(private http: HttpClient) { }

  sendMessage(message: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/chat`, { text: message });
  }

  getMessages(): Observable<any[]> {     
    return this.http.get<any[]>(`${this.apiUrl}/messages`);
  }

  search(query: string): Observable<any> {
    const url = `${this.baseUrl}?key=${this.apiKey}&cx=${this.cx}&q=${encodeURIComponent(query)}`;
    return this.http.get(url);
  }

}
