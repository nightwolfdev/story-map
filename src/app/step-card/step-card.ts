import { Component, input, output } from '@angular/core';

import { Icon } from '../icon/icon';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { Step } from '../shared/story-map.store';

@Component({
    imports: [EditableDirective, Icon, SelectAllDirective],
    selector: 'app-step-card',
    styleUrl: './step-card.scss',
    templateUrl: './step-card.html',
})
export class StepCard {
    canMoveLeft = input(false);
    canMoveRight = input(false);
    step = input.required<Step>();

    stepAdded = output<void>();
    stepMoved = output<-1 | 1>();
    stepRemoved = output<void>();
    stepUpdated = output<string>();
}
