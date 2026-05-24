import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="py-4 border-top mt-5">
      <div class="container d-flex flex-column flex-md-row justify-content-between gap-2">
        <div>
          <strong>NovaMart</strong>
          <div class="text-muted small">Modern e-commerce experience.</div>
        </div>
        <div class="text-muted small">Built with Angular + Spring Boot + MongoDB</div>
      </div>
    </footer>
  `
})
export class FooterComponent {}

