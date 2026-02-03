import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-html-render',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './html-render.component.html',
  styleUrl: './html-render.component.scss'
})
export class HtmlRenderComponent {

  userHtml = '<b>Hello World</b>';
  safeHtml!: SafeHtml;

  constructor(private sanitizer: DomSanitizer) {}

  renderUnsafe() {
    // Angular default behavior (unsafe if bypassed)
  }

  renderSafe() {
    this.safeHtml = this.sanitizer.bypassSecurityTrustHtml(this.userHtml);
  }
}
