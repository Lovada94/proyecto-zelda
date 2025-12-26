import {Component, inject, Input, OnChanges, OnInit, signal, SimpleChanges, WritableSignal} from '@angular/core';
import {ZeldaData} from '../../../common/interface';
import {RouterLink} from '@angular/router';
import {DataService} from '../../../services/data-service';

@Component({
  selector: 'app-list',
  imports: [
    RouterLink
  ],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit, OnChanges {
  @Input('category') category!: string;
  private readonly dataService: DataService = inject(DataService);
  dataZeldaList: WritableSignal<ZeldaData[]> = signal<ZeldaData[]>([]);

  ngOnInit() {
    this.loadCategoryData();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['category']) {
      this.loadCategoryData();
    }
  }

  private loadCategoryData() {
    this.dataService.getAllZelda(this.category).subscribe(
      {
        next: data => {
          this.dataZeldaList.set(data.data);
        },
        complete: () => {
          console.log(this.category+'load');
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }
}
