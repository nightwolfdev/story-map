import { Component, input, output } from '@angular/core';

import { Icon } from '../icon/icon';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { Activity } from '../shared/story-map.store';

@Component({
    imports: [EditableDirective, Icon, SelectAllDirective],
    selector: 'app-activity-card',
    styleUrl: './activity-card.scss',
    templateUrl: './activity-card.html',
})
export class ActivityCard {
    activity = input.required<Activity>();
    canMoveLeft = input(false);
    canMoveRight = input(false);

    activityAdded = output<void>();
    activityMoved = output<-1 | 1>();
    activityRemoved = output<void>();
    activityUpdated = output<string>();
}
