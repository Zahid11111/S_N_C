import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { SiteContent } from '../../content/site-content';

type Recommendation = {
  option: 'Small' | 'Large' | 'Custom';
  message: string;
};

@Component({
  selector: 'app-solutions',
  standalone    : false,
  templateUrl: './solutions.component.html',
  styleUrls: ['./solutions.component.scss'],
})
export class SolutionsComponent {
  content = SiteContent;

  // ✅ inject() initializes fb before form is created
  private fb = inject(FormBuilder);

  form = this.fb.group({
    spaceType: ['Reception', Validators.required],
    volume: ['', [Validators.required]],
    vibe: ['Fresh & clean', Validators.required],
  });

  recommendation?: Recommendation;

  getRecommendation(): void {
    const rawVolume = String(this.form.value.volume ?? '').trim();
    const volume = Number(rawVolume);

    if (!Number.isFinite(volume) || volume <= 0) {
      this.recommendation = {
        option: 'Custom',
        message: 'Please enter a valid volume in m³ (e.g., 220 or 1200).',
      };
      return;
    }

    if (volume <= 300) {
      this.recommendation = {
        option: 'Small',
        message: `Recommended: Option 1 (Small Area Diffusers). Ideal for ${this.form.value.spaceType}. We’ll tune intensity for a "${this.form.value.vibe}" vibe.`,
      };
      return;
    }

    if (volume <= 5000) {
      this.recommendation = {
        option: 'Large',
        message: `Recommended: Option 2 (Large Area Diffusers). Even distribution + customizable schedules for ${this.form.value.spaceType}.`,
      };
      return;
    }

    this.recommendation = {
      option: 'Custom',
      message: 'Your space is above 5000m³. Contact us for a multi-unit or custom configuration.',
    };
  }
}
