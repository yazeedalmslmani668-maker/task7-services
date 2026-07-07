import { Component, OnInit } from '@angular/core';
import { MetaService } from './services/meta';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  standalone: false
})
export class AppComponent implements OnInit {
  title = 'Desk Page';

  constructor(private metaService: MetaService) { }

  ngOnInit(): void {
    this.metaService.setOgDescription('root_desc');
    this.metaService.setTitle('Desk Page');
  }
}