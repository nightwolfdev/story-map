import { Directive, ElementRef, inject, input, output } from "@angular/core";

@Directive({
    selector: '[appEditable]',
    host: {
        '[attr.contenteditable]': '"plaintext-only"',
        '(blur)': 'commit()',
        '(keydown.enter)': 'onEnter($event)',
        '(keydown.escape)': 'cancel()'
    }
})
export class EditableDirective {
    private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

    appEditable = input.required<string>();

    saved = output<string>();

    cancel() {
        this.element.textContent = this.appEditable();
    }

    commit() {
        const next = (this.element.textContent ?? '').trim();

        if (!next) {
            this.element.textContent = this.appEditable();
            return;
        }

        if (next !== this.appEditable()) {
            this.saved.emit(next);
        }
    }

    onEnter(event: Event) {
        event.preventDefault();
        this.element.blur();
    }
}