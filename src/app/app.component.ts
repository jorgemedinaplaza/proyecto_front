import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'cf-root',
  standalone: true,
  imports: [RouterOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a class="cf-skip-link" href="#contenido">Saltar al contenido principal</a>
    <router-outlet />
  `,
})
export class AppComponent {}
