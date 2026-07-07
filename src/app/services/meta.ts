import { Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({
    providedIn: 'root'
})
export class MetaService {

    constructor(private meta: Meta, private title: Title) { }

    setTitle(title: string): void {
        this.title.setTitle(title);
    }

    setOgDescription(content: string): void {
        this.meta.updateTag({ property: 'og:description', content: content });
    }

    setOgTitle(content: string): void {
        this.meta.updateTag({ property: 'og:title', content: content });
    }

    setOgType(content: string): void {
        this.meta.updateTag({ property: 'og:type', content: content });
    }

    setOgUrl(content: string): void {
        this.meta.updateTag({ property: 'og:url', content: content });
    }
}