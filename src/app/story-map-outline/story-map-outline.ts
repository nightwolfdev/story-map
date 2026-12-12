import { Component, computed, input, model, output, signal } from '@angular/core';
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

    readonly search = signal<string>('');

    readonly selected = output<string>();

    readonly filteredActivities = computed(() => {
        const searchText = this.search().trim().toLowerCase();

        if (!searchText) {
            return this.activities();
        }

        return this.activities().map(activity => ({
            ...activity,
            steps: activity.steps.map(step => ({
                ...step,
                tasks: step.tasks.filter(task => task.description.toLowerCase().includes(searchText))
            })).filter(step => step.description.toLowerCase().includes(searchText) || step.tasks.length > 0)
        })).filter(activity => activity.description.toLowerCase().includes(searchText) || activity.steps.length > 0);
    });

    select(type: 'activity' | 'step' | 'task', id: string) {
        this.selected.emit(`${type}-${id}`);
    }
}
