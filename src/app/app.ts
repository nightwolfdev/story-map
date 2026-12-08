import { Component } from '@angular/core';

import { StoryMap } from './story-map/story-map';

@Component({
    imports: [StoryMap],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App { }