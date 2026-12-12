import { Component, input, model, output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Icon } from '../icon/icon';
import { Activity } from '../shared/story-map.store';

@Component({
    imports: [Icon, RouterLink],
    selector: 'app-story-map-outline',
    styleUrl: './story-map-outline.scss',
    templateUrl: './story-map-outline.html',
})
export class StoryMapOutline {
    readonly title = input.required<string>();
    readonly activities = input.required<Activity[]>();
    readonly open = model(false);

    readonly selected = output<string>();

    select(type: 'activity' | 'step' | 'task', id: string) {
        this.selected.emit(`${type}-${id}`);
    }
}
