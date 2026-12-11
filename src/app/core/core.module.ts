import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { ProgressBarModule } from './components/progress-bar/progress-bar.module';

@NgModule({
    imports: [
        HttpClientModule,
        ProgressBarModule,
    ],
    exports: [
        ProgressBarModule
    ]
})
export class CoreModule {
}
