import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WatchlistService } from '../../core/services/watchlist.service';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-watchlist',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatFormFieldModule, 
    MatInputModule, MatButtonModule, MatIconModule, MatListModule, 
    MatCheckboxModule, MatChipsModule
  ],
  template: `
    <div class="min-h-screen bg-[#141414] text-white flex flex-col items-center py-12 px-4">
      
      <div class="text-center mb-10">
        <h1 class="text-5xl font-extrabold text-red-600 tracking-tighter mb-2">FLIXLIST</h1>
        <p class="text-gray-400 text-lg">Track your next cinematic adventure.</p>
      </div>

      <mat-card class="w-full max-w-xl bg-[#1f1f1f] !rounded-2xl border border-gray-800 shadow-2xl p-4">
        <div class="flex gap-3 items-center">
          <mat-form-field appearance="outline" class="flex-1 custom-field">
            <mat-label>Search or add a movie</mat-label>
            <input matInput [(ngModel)]="newMovieTitle" (keyup.enter)="save()" placeholder="e.g. Inception">
            <mat-icon matPrefix class="text-gray-500 mr-2">movie</mat-icon>
          </mat-form-field>
          
          <button mat-flat-button color="warn" class="!h-[56px] !rounded-xl !px-6 font-bold" (click)="save()">
            ADD
          </button>
        </div>

        <div class="flex gap-2 mt-4">
          <mat-chip class="!bg-red-900/30 !text-red-400 !border !border-red-800">
            Total: {{ watchlist().length }}
          </mat-chip>
        </div>

        <mat-divider class="!my-6 !border-gray-800"></mat-divider>

        <div class="space-y-3">
          @for (movie of watchlist(); track movie.id) {
            <div class="group flex items-center justify-between p-4 bg-[#2a2a2a] hover:bg-[#333] transition-all rounded-xl border border-transparent hover:border-gray-700">
              <div class="flex items-center gap-4">
                <mat-checkbox [checked]="movie.watched" (change)="service.toggleWatched(movie.id)" color="warn">
                  <span class="text-lg transition-all" [class.line-through]="movie.watched" [class.text-gray-500]="movie.watched">
                    {{ movie.title }}
                  </span>
                </mat-checkbox>
              </div>
              
              <button mat-icon-button (click)="service.removeMovie(movie.id)" class="opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-500">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          } @empty {
            <div class="py-10 text-center text-gray-600">
              <mat-icon class="text-5xl h-12 w-12 mb-2">movie_filter</mat-icon>
              <p>Your list is empty. Time to binge something?</p>
            </div>
          }
        </div>
      </mat-card>
    </div>
  `,
  styles: [`
    :host ::ng-deep .custom-field .mat-mdc-text-field-wrapper { background-color: #2a2a2a !important; border-radius: 12px !important; }
    :host ::ng-deep .custom-field .mdc-notched-outline__list, 
    :host ::ng-deep .custom-field .mdc-notched-outline__trailing, 
    :host ::ng-deep .custom-field .mdc-notched-outline__leading { border-color: #444 !important; }
    :host ::ng-deep .mat-mdc-form-field-label { color: #888 !important; }
    :host ::ng-deep .mat-mdc-checkbox-label { color: white !important; }
  `]
})
export class WatchlistComponent {
  service = inject(WatchlistService);
  watchlist = this.service.movies;
  newMovieTitle = '';

  save() {
    if (this.newMovieTitle.trim()) {
      this.service.addMovie(this.newMovieTitle, 8.5, 2026);
      this.newMovieTitle = '';
    }
  }
}