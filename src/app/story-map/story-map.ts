import { Component, computed, DOCUMENT, inject, signal } from '@angular/core';

import { ActivityCard } from '../activity-card/activity-card';
import { Help } from '../help/help';
import { Icon } from '../icon/icon';
import { Data } from '../shared/data';
import { EditableDirective } from '../shared/editable.directive';
import { SelectAllDirective } from '../shared/select-all.directive';
import { DataExport, StoryMapStore } from '../shared/story-map.store';
import { StepCard } from '../step-card/step-card';
import { StoryMapOutline } from '../story-map-outline/story-map-outline';
import { TaskCard } from '../task-card/task-card';

@Component({
    imports: [ActivityCard, EditableDirective, Icon, Help, SelectAllDirective, StepCard, StoryMapOutline, TaskCard],
    selector: 'app-story-map',
    styleUrl: './story-map.scss',
    templateUrl: './story-map.html',
})
export class StoryMap {
    private readonly data = inject(Data);
    private readonly document = inject(DOCUMENT);
    private readonly store = inject(StoryMapStore);

    readonly activities = this.store.activities;
    readonly help = signal((localStorage.getItem('storyMapHelp') ?? 'true') === 'true');
    readonly objective = this.store.objective;
    readonly outlineOpen = signal(false);
    readonly search = signal<string>('');
    readonly title = this.store.title;

    readonly filteredActivities = computed(() => {
        const searchText = this.search().trim().toLowerCase();

        if (!searchText) {
            return this.activities();
        }

        return this.activities().filter(activity => {
            const activityMatches = activity.description.toLowerCase().includes(searchText);

            const stepMatches = activity.steps.some(step => {
                const stepMatches = step.description.toLowerCase().includes(searchText);

                const taskMatches = step.tasks.some(task =>
                    task.description.toLowerCase().includes(searchText)
                );

                return stepMatches || taskMatches;
            });

            return activityMatches || stepMatches;
        });
    });

    // ===== Outline =====

    onOutlineSelected(id: string) {
        this.document.getElementById(id)?.scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'nearest'
        });
    }

    scrollIntoView(type: 'activity' | 'step' | 'task', id: string) {
        requestAnimationFrame(() => {
            this.document.getElementById(`${type}-${id}`)?.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'nearest'
            });
        });
    }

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
        this.data.export({ activities: this.activities(), title: this.title(), objective: this.objective(), version: 1 }, this.title());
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

    // ===== Objective =====

    updateObjective(objective: string) {
        this.store.updateObjective(objective);
    }

    // ===== Activities =====

    addActivity() {
        const activity = this.store.addActivity();
        this.scrollIntoView('activity', activity.id);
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
        const step = this.store.addStep(activityId);
        this.scrollIntoView('step', step.id);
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
        const task = this.store.addTask(activityId, stepId);
        this.scrollIntoView('task', task.id);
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
