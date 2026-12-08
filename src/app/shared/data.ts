import { DOCUMENT, inject, Injectable } from "@angular/core";

import { Activity, DataExport, Step, Task } from "./story-map.store";

@Injectable({
    providedIn: 'root'
})
export class Data {
    private readonly currentVersion = 1;
    private readonly document = inject(DOCUMENT);

    private isRecord(value: unknown): value is Record<string, unknown> {
        return typeof value === 'object'
            && value !== null
            && !Array.isArray(value);
    }

    private isTask(value: unknown): value is Task {
        return this.isRecord(value)
            && typeof value['id'] === 'string'
            && typeof value['description'] === 'string';
    }

    private isStep(value: unknown): value is Step {
        return this.isRecord(value)
            && typeof value['id'] === 'string'
            && typeof value['description'] === 'string'
            && Array.isArray(value['tasks'])
            && value['tasks'].every(task => this.isTask(task));
    }

    private isActivity(value: unknown): value is Activity {
        return this.isRecord(value)
            && typeof value['id'] === 'string'
            && typeof value['description'] === 'string'
            && Array.isArray(value['steps'])
            && value['steps'].every(step => this.isStep(step));
    }

    private isStoryMap(value: unknown): value is DataExport {
        return this.isRecord(value)
            && typeof value['title'] === 'string'
            && typeof value['version'] === 'number'
            && Number.isInteger(value['version'])
            && Array.isArray(value['activities'])
            && value['activities'].every(activity => this.isActivity(activity));
    }

    export(data: DataExport, filename: string) {
        const blob = new Blob(
            [JSON.stringify(data, null, 2)],
            { type: 'application/json' }
        );

        const url = URL.createObjectURL(blob);
        const link = this.document.createElement('a');

        link.href = url;
        link.download = filename.toLowerCase().split(' ').join('-') + '.json';
        link.click();

        URL.revokeObjectURL(url);
    }

    async import(file: File): Promise<DataExport> {
        const content = await file.text();
        const data: unknown = JSON.parse(content);

        if (!this.isStoryMap(data)) {
            throw new Error('Invalid story map file.');
        }

        switch (data.version) {
            case 1:
                return data;

            default:
                throw new Error(`Unsupported file version: ${data.version}`);
        }
    }
}