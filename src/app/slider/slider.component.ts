import { Component } from '@angular/core';
import { slides } from './data/slider.data';
import { ISlider } from './models/slider.model';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrl: './slider.component.css',
})
export class Slider {
  currentIdx: number = 0;
  slides: ISlider[] = slides;

  get current(): ISlider {
    return this.slides[this.currentIdx];
  }

  next(): void {
    this.currentIdx = (this.currentIdx + 1) % this.slides.length;
  }

  prev(): void {
    this.currentIdx = (this.currentIdx - 1 + this.slides.length) % this.slides.length;
  }

  goTo(index: number): void {
    this.currentIdx = index;
  }
}
