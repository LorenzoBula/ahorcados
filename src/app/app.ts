import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    .game-container { text-align: center; font-family: Arial, sans-serif; margin-top: 30px; }
    .hangman-drawing { font-family: monospace; font-size: 1.5rem; background: #f8f9fa; padding: 20px; display: inline-block; white-space: pre; border-radius: 10px; border: 1px solid #ccc; }
    .hidden-word { font-size: 2.5rem; letter-spacing: 15px; margin: 30px 0; font-weight: bold; }
    .keyboard { display: flex; flex-wrap: wrap; justify-content: center; max-width: 500px; margin: 0 auto; gap: 8px; }
    .key-btn { width: 45px; height: 45px; font-size: 1.2rem; font-weight: bold; cursor: pointer; border-radius: 5px; border: 1px solid #999; background: white; }
    .key-btn:disabled { background: #e9ecef; cursor: not-allowed; color: #a1a1a1; border-color: #ddd; }
    .reset-btn { margin-top: 30px; padding: 10px 25px; font-size: 1.2rem; cursor: pointer; background: #0d6efd; color: white; border: none; border-radius: 5px; }
  `],
  template: `
    <div class="game-container">
      <h1>Juego del Ahorcado</h1>

      <div class="hangman-drawing">{{ hangmanStages[attempts] }}</div>

      <div class="hidden-word">
        {{ displayWord.join('') }}
      </div>

      <h2 *ngIf="gameStatus === 'WIN'" style="color: #198754;">¡Coronaste! Ganaste el juego.</h2>
      <h2 *ngIf="gameStatus === 'LOSE'" style="color: #dc3545;">¡Perdiste! La palabra era: {{ word }}</h2>

      <div class="keyboard">
        <button
          *ngFor="let letter of letters"
          class="key-btn"
          [disabled]="guessedLetters.includes(letter) || gameStatus !== 'PLAYING'"
          (click)="guess(letter)">
          {{ letter }}
        </button>
      </div>

      <button *ngIf="gameStatus !== 'PLAYING'" class="reset-btn" (click)="resetGame()">
        Jugar de Nuevo
      </button>
    </div>
  `
})
export class AppComponent {
  wordsList = ['ANGULAR', 'DESARROLLO', 'SOFTWARE', 'PROYECTO', 'COLOMBIA'];

  word = '';
  displayWord: string[] = [];
  letters: string[] = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  guessedLetters: string[] = [];
  attempts = 0;
  maxAttempts = 6;
  gameStatus: 'PLAYING' | 'WIN' | 'LOSE' = 'PLAYING';

  hangmanStages = [
    `\n\n\n\n\n=========`,
    `      |\n      |\n      |\n      |\n      |\n=========`,
    `  +---+\n      |\n      |\n      |\n      |\n      |\n=========`,
    `  +---+\n  O   |\n      |\n      |\n      |\n      |\n=========`,
    `  +---+\n  O   |\n  |   |\n      |\n      |\n      |\n=========`,
    `  +---+\n  O   |\n /|\\  |\n      |\n      |\n      |\n=========`,
    `  +---+\n  O   |\n /|\\  |\n / \\  |\n      |\n      |\n=========`
  ];

  constructor() {
    this.resetGame();
  }

  resetGame() {
    this.word = this.wordsList[Math.floor(Math.random() * this.wordsList.length)];
    this.displayWord = Array(this.word.length).fill('_');
    this.guessedLetters = [];
    this.attempts = 0;
    this.gameStatus = 'PLAYING';
  }

  guess(letter: string) {
    if (this.gameStatus !== 'PLAYING' || this.guessedLetters.includes(letter)) return;

    this.guessedLetters.push(letter);

    if (this.word.includes(letter)) {
      for (let i = 0; i < this.word.length; i++) {
        if (this.word[i] === letter) {
          this.displayWord[i] = letter;
        }
      }
      if (!this.displayWord.includes('_')) {
        this.gameStatus = 'WIN';
      }
    } else {
      this.attempts++;
      if (this.attempts >= this.maxAttempts) {
        this.gameStatus = 'LOSE';
      }
    }
  }
}
