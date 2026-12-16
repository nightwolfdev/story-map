import { Injectable, signal } from "@angular/core";

export interface Activity {
    description: string;
    id: string;
    steps: Step[];
}

export interface DataExport {
    activities: Activity[];
    objective: string;
    title: string;
    version: number;
}

export interface Step {
    description: string;
    id: string;
    tasks: Task[];
}

export interface Task {
    description: string;
    id: string;
}

@Injectable({
    providedIn: 'root'
})
export class StoryMapStore {
    private readonly _activities = signal<Activity[]>([this.newActivity()]);
    private readonly _objective = signal<string>('Who is the story map intended for? What are they trying to accomplish? What is the outcome that should be delivered?');
    private readonly _title = signal<string>('Untitled Story Map');

    readonly activities = this._activities.asReadonly();
    readonly objective = this._objective.asReadonly();
    readonly title = this._title.asReadonly();

    // ===== Helpers =====

    private patchActivity(activityId: string, fn: (a: Activity) => Activity) {
        this._activities.update(activities => activities.map(activity => activity.id === activityId ? fn(activity) : activity));
    }

    private patchStep(activityId: string, stepId: string, fn: (t: Step) => Step) {
        this.patchActivity(activityId, activity => ({ ...activity, steps: activity.steps.map(step => step.id === stepId ? fn(step) : step) }));
    }

    load(data: DataExport) {
        this._activities.set(data.activities);
        this._objective.set(data.objective ?? '');
        this._title.set(data.title);
    }

    // ===== Title =====

    updateTitle(title: string) {
        const t = title.trim();

        if (t) {
            this._title.set(t);
        }
    }

    // ===== Objective =====

    updateObjective(objective: string) {
        const o = objective.trim();

        if (o) {
            this._objective.set(o);
        }
    }

    // ===== Activities =====

    private newActivity(): Activity {
        return {
            description: 'Activity',
            id: crypto.randomUUID(),
            steps: [this.newStep()]
        };
    }

    addActivity(): Activity {
        const activity = this.newActivity();
        this._activities.update(activities => [...activities, activity]);
        return activity;
    }

    moveActivity(activityId: string, direction: -1 | 1) {
        this._activities.update(activities => {
            const from = activities.findIndex(activity => activity.id === activityId);
            const to = from + direction;

            if (from === -1 || to < 0 || to >= activities.length) {
                return activities;
            }

            const next = [...activities];
            [next[from], next[to]] = [next[to], next[from]];

            return next;
        });
    }

    updateActivity(activityId: string, description: string) {
        this._activities.update(activities => activities.map(activity => activity.id === activityId ? { ...activity, description } : activity));
    }

    removeActivity(activityId: string) {
        this._activities.update(activities => activities.filter(activity => activity.id !== activityId));
    }

    // ===== Steps =====

    private newStep(): Step {
        return {
            description: 'Step',
            id: crypto.randomUUID(),
            tasks: [this.newTask()]
        };
    }

    addStep(activityId: string): Step {
        const step = this.newStep();
        this.patchActivity(activityId, activity => ({ ...activity, steps: [...activity.steps, step] }));
        return step;
    }

    moveStep(activityId: string, stepId: string, direction: -1 | 1) {
        this.patchActivity(activityId, activity => {
            const from = activity.steps.findIndex(step => step.id === stepId);
            const to = from + direction;

            if (from === -1 || to < 0 || to >= activity.steps.length) {
                return activity;
            }

            const steps = [...activity.steps];
            [steps[from], steps[to]] = [steps[to], steps[from]];
            return { ...activity, steps };
        });
    }

    updateStep(activityId: string, stepId: string, description: string) {
        this.patchStep(activityId, stepId, step => ({ ...step, description }));
    }

    removeStep(activityId: string, stepId: string) {
        this.patchActivity(activityId, activity => ({ ...activity, steps: activity.steps.filter(step => step.id !== stepId) }));
    }

    // ===== Tasks =====

    private newTask(): Task {
        return {
            description: 'Task',
            id: crypto.randomUUID()
        };
    }

    addTask(activityId: string, stepId: string): Task {
        const task = this.newTask();
        this.patchStep(activityId, stepId, step => ({ ...step, tasks: [...step.tasks, task] }));
        return task;
    }

    moveTask(activityId: string, stepId: string, taskId: string, direction: -1 | 1) {
        this.patchStep(activityId, stepId, step => {
            const from = step.tasks.findIndex(task => task.id === taskId);
            const to = from + direction;

            if (from === -1 || to < 0 || to >= step.tasks.length) {
                return step;
            }

            const tasks = [...step.tasks];
            [tasks[from], tasks[to]] = [tasks[to], tasks[from]];
            return { ...step, tasks };
        });
    }

    updateTask(activityId: string, stepId: string, taskId: string, description: string) {
        this.patchStep(activityId, stepId, step => ({ ...step, tasks: step.tasks.map(task => task.id === taskId ? { ...task, description } : task) }));
    }

    removeTask(activityId: string, stepId: string, taskId: string) {
        this.patchStep(activityId, stepId, step => ({ ...step, tasks: step.tasks.filter(task => task.id !== taskId) }));
    }
}