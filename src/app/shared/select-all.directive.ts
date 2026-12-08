import { Directive, DOCUMENT, ElementRef, inject } from "@angular/core";

@Directive({
    selector: '[appSelectAll]',
    host: {
        '(focus)': 'onFocus()'
    }
})
export class SelectAllDirective {
    private readonly document = inject(DOCUMENT);
    private readonly element = inject(ElementRef<HTMLElement>);

    onFocus() {
        const el = this.element.nativeElement;

        if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
            el.select();
            return;
        }

        const selection = this.document.getSelection();
        const range = this.document.createRange();

        range.selectNodeContents(el);

        selection?.removeAllRanges();
        selection?.addRange(range);
    }
}