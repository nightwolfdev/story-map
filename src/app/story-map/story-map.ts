import { Component, inject, signal } from '@angular/core';

import { ActivityCard } from '../activity-card/activity-card';
import { Help } from '../help/help';
import { Icon } from '../icon/icon';
import { Data } from '../shared/data';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { DataExport, StoryMapStore } from '../shared/story-map.store';
import { StepCard } from '../step-card/step-card';
import { TaskCard } from '../task-card/task-card';

@Component({
    imports: [ActivityCard, EditableDirective, Icon, Help, SelectAllDirective, StepCard, TaskCard],
    selector: 'app-story-map',
    styleUrl: './story-map.scss',
    templateUrl: './story-map.html',
})
export class StoryMap {
    private readonly data = inject(Data);
    private readonly store = inject(StoryMapStore);

    readonly activities = this.store.activities;
    readonly help = signal((localStorage.getItem('storyMapHelp') ?? 'true') === 'true');
    readonly title = this.store.title;

    // ===== Help =====

    toggleHelp() {
        this.help.update(value => {
            const newValue = !value;
            localStorage.setItem('storyMapHelp', String(newValue));
            return newValue;
        });
    }

    // ===== Data =====

    export() {
        this.data.export({ activities: this.activities(), title: this.title(), version: 1 }, this.title());
    }

    async onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (!file) return;

        try {
            const data = await this.data.import(file);
            this.store.load(data as DataExport);
        } catch (e) {
            alert(`Sorry, unable to import file:\n${e}`);
            console.error('Unable to import file.', e);
        } finally {
            input.value = '';
        }
    }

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
