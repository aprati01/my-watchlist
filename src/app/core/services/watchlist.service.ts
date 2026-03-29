import { Injectable, signal } from "@angular/core";
import {Movie} from '../models/movie.model';


@Injectable({providedIn:"root"})
export class WatchlistService{
     //This signal will contain an array of Movie objects and the default value passed to the signal here is ([])
     private movieSignal=signal<Movie[]>([]);

     //Expose the signal hee is read only
     movies=this.movieSignal.asReadonly();

     //Add a movie
     addMovie(title:string, rating:number, year: number){
          const newMovie: Movie={id:Date.now(), title , year, rating, watched:false};
          this.movieSignal.update(movies=> [...movies, newMovie]);

     }

     //Remove a movie
     removeMovie(id:number){
          this.movieSignal.update(movies => movies.filter(m => m.id !== id));

     }

     //Toggle "watched" status
     toggleWatched(id:number){
         this.movieSignal.update(movies=> 
          movies.map(m=> m.id===id ? {...m, watched: !m.watched}: m)) 
     }


}