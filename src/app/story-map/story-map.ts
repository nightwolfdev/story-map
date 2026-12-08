import { Component, inject } from '@angular/core';

import { ActivityCard } from '../activity-card/activity-card';
import { Icon } from '../icon/icon';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { StoryMapStore } from '../shared/story-map.store';
import { StepCard } from '../step-card/step-card';
import { TaskCard } from '../task-card/task-card';

@Component({
    imports: [ActivityCard, EditableDirective, Icon, SelectAllDirective, StepCard, TaskCard],
    selector: 'app-story-map',
    styleUrl: './story-map.scss',
    templateUrl: './story-map.html',
})
export class StoryMap {
    private readonly store = inject(StoryMapStore);

    readonly activities = this.store.activities;
    readonly title = this.store.title;

    // ===== Title =====

    updateTitle(title: string) {
        this.store.updateTitle(title);
    }

    // ===== Activities =====

    addActivity() {
        this.store.addActivity();
    }

    moveActivity(activityId: string, direction: -1 | 1) {
        this.store.moveActivity(activityId, direction);
    }

    removeActivity(id: string) {
        this.store.removeActivity(id);
    }

    updateActivity(activityId: string, description: string) {
        this.store.updateActivity(activityId, description);
    }

    // ===== Steps =====

    addStep(activityId: string) {
        this.store.addStep(activityId);
    }

    moveStep(activityId: string, taskId: string, direction: -1 | 1) {
        this.store.moveStep(activityId, taskId, direction);
    }

    removeStep(activityId: string, taskId: string) {
        this.store.removeStep(activityId, taskId);
    }

    updateStep(activityId: string, taskId: string, description: string) {
        this.store.updateStep(activityId, taskId, description);
    }

    // ===== Tasks =====

    addTask(activityId: string, stepId: string) {
        this.store.addTask(activityId, stepId);
    }

    moveTask(activityId: string, stepId: string, taskId: string, direction: -1 | 1) {
        this.store.moveTask(activityId, stepId, taskId, direction);
    }

    removeTask(activityId: string, stepId: string, taskId: string) {
        this.store.removeTask(activityId, stepId, taskId);
    }

    updateTask(activityId: string, stepId: string, taskId: string, description: string) {
        this.store.updateTask(activityId, stepId, taskId, description);
    }
}
