import { Component, OnInit } from '@angular/core';
import { MetaService } from '../../services/meta';

@Component({
  selector: 'app-inline',
  templateUrl: './inline.html',
  styleUrls: ['./inline.css'],
  standalone: false  // <- أضف هذا السطر
})
export class InlineComponent implements OnInit {

  constructor(private metaService: MetaService) { }

  ngOnInit(): void {
    this.metaService.setOgTitle('The Rock');
    this.metaService.setOgType('video.movie');
    this.metaService.setOgUrl('https://www.imdb.com/title/tt0117500/');
    this.metaService.setTitle('Open Graph Page');
  }
}