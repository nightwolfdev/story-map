import { Component, computed, DOCUMENT, ElementRef, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ActivityCard } from '../activity-card/activity-card';
import { Help } from '../help/help';
import { Icon } from '../icon/icon';
import { Data } from '../shared/data';
import { EditableDirective } from '../shared/editable.directive';
import { ExamplesStore } from '../shared/examples.store';
import { SelectAllDirective } from '../shared/select-all.directive';
import { DataExport, StoryMapStore } from '../shared/story-map.store';
import { StepCard } from '../step-card/step-card';
import { StoryMapOutline } from '../story-map-outline/story-map-outline';
import { TaskCard } from '../task-card/task-card';

@Component({
    imports: [ActivityCard, EditableDirective, FormsModule, Icon, Help, SelectAllDirective, StepCard, StoryMapOutline, TaskCard],
    selector: 'app-story-map',
    styleUrl: './story-map.scss',
    templateUrl: './story-map.html',
})
export class StoryMap {
    private readonly data = inject(Data);
    private readonly document = inject(DOCUMENT);
    private readonly examplesStore = inject(ExamplesStore);
    private readonly storyMapStore = inject(StoryMapStore);

    private readonly examplesDialog = viewChild.required<ElementRef<HTMLDialogElement>>('examplesDialog');

    readonly activities = this.storyMapStore.activities;
    readonly examples = this.examplesStore.examples;
    readonly help = signal((localStorage.getItem('storyMapHelp') ?? 'true') === 'true');
    readonly objective = this.storyMapStore.objective;
    readonly outlineOpen = signal(false);
    readonly search = signal<string>('');
    readonly title = this.storyMapStore.title;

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

    selectedExample: DataExport | null = null;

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

    onExampleSelected(example: DataExport) {
        if (example) {
            this.storyMapStore.load(example);
            this.selectedExample = null;
            this.examplesDialog().nativeElement.close();
        }
    }

    async onFileSelected(event: Event) {
        const input = event.target as HTMLInputElement;
        const file = input.files?.[0];

        if (!file) return;

        try {
            const data = await this.data.import(file);
            this.storyMapStore.load(data as DataExport);
        } catch (e) {
            alert(`Sorry, unable to import file:\n${e}`);
            console.error('Unable to import file.', e);
        } finally {
            input.value = '';
        }
    }

    // ===== Title =====

    updateTitle(title: string) {
        this.storyMapStore.updateTitle(title);
    }

    // ===== Objective =====

    updateObjective(objective: string) {
        this.storyMapStore.updateObjective(objective);
    }

    // ===== Activities =====

    addActivity() {
        const activity = this.storyMapStore.addActivity();
        this.scrollIntoView('activity', activity.id);
    }

    moveActivity(activityId: string, direction: -1 | 1) {
        this.storyMapStore.moveActivity(activityId, direction);
    }

    removeActivity(id: string) {
        this.storyMapStore.removeActivity(id);
    }

    updateActivity(activityId: string, description: string) {
        this.storyMapStore.updateActivity(activityId, description);
    }

    // ===== Steps =====

    addStep(activityId: string) {
        const step = this.storyMapStore.addStep(activityId);
        this.scrollIntoView('step', step.id);
    }

    moveStep(activityId: string, taskId: string, direction: -1 | 1) {
        this.storyMapStore.moveStep(activityId, taskId, direction);
    }

    removeStep(activityId: string, taskId: string) {
        this.storyMapStore.removeStep(activityId, taskId);
    }

    updateStep(activityId: string, taskId: string, description: string) {
        this.storyMapStore.updateStep(activityId, taskId, description);
    }

    // ===== Tasks =====

    addTask(activityId: string, stepId: string) {
        const task = this.storyMapStore.addTask(activityId, stepId);
        this.scrollIntoView('task', task.id);
    }

    moveTask(activityId: string, stepId: string, taskId: string, direction: -1 | 1) {
        this.storyMapStore.moveTask(activityId, stepId, taskId, direction);
    }

    removeTask(activityId: string, stepId: string, taskId: string) {
        this.storyMapStore.removeTask(activityId, stepId, taskId);
    }

    updateTask(activityId: string, stepId: string, taskId: string, description: string) {
        this.storyMapStore.updateTask(activityId, stepId, taskId, description);
    }
}
