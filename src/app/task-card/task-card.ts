import { Component, input, output } from '@angular/core';

import { Icon } from '../icon/icon';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { Task } from '../shared/story-map.store';

@Component({
    imports: [EditableDirective, Icon, SelectAllDirective],
    selector: 'app-task-card',
    styleUrl: './task-card.scss',
    templateUrl: './task-card.html',
})
export class TaskCard {
    canMoveDown = input(false);
    canMoveUp = input(false);
    task = input.required<Task>();

    taskAdded = output<void>();
    taskMoved = output<-1 | 1>();
    taskRemoved = output<void>();
    taskUpdated = output<string>();
}
