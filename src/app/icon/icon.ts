import { Component, computed, input } from '@angular/core';

type IconShape = 'hamburger' | 'plus' | 'question' | 'triangle' | 'x';
type TriangleDirection = 'down' | 'left' | 'right' | 'up';

@Component({
    imports: [],
    selector: 'app-icon',
    styleUrl: './icon.scss',
    templateUrl: './icon.html',
})
export class Icon {
    shape = input.required<IconShape>();

    triangleDirection = input<TriangleDirection>();

    triangleClass = computed(() => `triangle-${this.triangleDirection() ?? 'right'}`);
}
