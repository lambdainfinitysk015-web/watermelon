import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('watermelon');
  sum  = 0
  sub  = 0
  mul  = 0
  sumOfNumbers(x:number, y:number){
    return x+y
  }

  subOfNumbers(x:number, y:number){
    return x-y
  }

  mulOfNumbers(x:number, y:number){
    return x*y
  }

  getMessage() : string{
    return "Hello Message"
  }

  calculate(a:string, b:string){
    const x =Number(a)
    const y = Number(b);
    this.sum = this.sumOfNumbers(x, y)
    this.sub = this.subOfNumbers(x, y)
    this.mul = this.mulOfNumbers(x, y)
  }
}
