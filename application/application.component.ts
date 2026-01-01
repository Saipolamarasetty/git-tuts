import { Component, afterNextRender, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-application',
  imports: [CommonModule,FormsModule],
  templateUrl: './application.component.html',
  styleUrl: './application.component.css'
})
export class ApplicationComponent implements OnDestroy {






  // 1. Core State
  isHost: boolean = true;
  activeTheme: string = 'blue';//or 'green'; 
  leaderboardMode: 'on' | 'off' | 'end-only' = 'on';

  // 2. Timer State (Requirement: 100s)
  timeLeft: number = 50;
  isLocked: boolean = false;
  timerInterval: any;

  // 3. Leaderboard Data
  leaderboard = [
    { name: 'Sai', score: 1250, change: '+1 ↑', color: '#00ff88' },
    { name: 'samanth', score: 1100, change: '-1 ↓', color: '#ff4757' },
    { name: 'praveen', score: 980, change: '0 ↔', color: '#aaa' }
  ];

  // 4. Q&A Data
  newQuestion: string = '';
  isAnonymous: boolean = false;
  qaList = [
    { text: 'Can we use React with this?', votes: 45, anon: true },
    { text: 'How does scoring work?', votes: 12, anon: false }
  ];

  constructor(private cdr: ChangeDetectorRef) {
    // Only starts in the browser to ensure accuracy
    afterNextRender(() => {
      this.startTimer();
    });
  }

  startTimer() {
    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      if (this.timeLeft > 0 && !this.isLocked) {
        this.timeLeft--;
        this.cdr.detectChanges(); // Ensures UI updates every single second
      } 
      
      if (this.timeLeft === 0) {
        this.isLocked = true;
        this.stopInterval();
      }
    }, 1000);
  }

  // Helper Logic for Requirement 1.0 (Leaderboard Visibility)
  shouldShowLeaderboard(): boolean {
    if (this.leaderboardMode === 'on') return true;
    if (this.leaderboardMode === 'end-only' && this.timeLeft === 0) return true;
    return false;
  }

  // Host Controls
  extendTime() { 
    this.timeLeft += 10; 
    if (this.timeLeft > 0) this.isLocked = false;
  }

  addQA() {
    if (this.newQuestion.trim()) {
      this.qaList.unshift({ text: this.newQuestion, votes: 0, anon: this.isAnonymous });
      this.newQuestion = '';
    }
  }

  upvote(item: any) { item.votes++; }

  private stopInterval() {
    if (this.timerInterval) clearInterval(this.timerInterval);
  }

  ngOnDestroy() { this.stopInterval(); }
}

