import {Component, inject, Input, OnInit, signal, WritableSignal} from '@angular/core';
import {ZeldaService} from '../../../services/data-service';
import {ZeldaData} from '../../../common/interface';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  @Input('category') category!: string;
  private readonly dataService: ZeldaService = inject(ZeldaService);
  dataZeldaList: WritableSignal<ZeldaData[]> = signal<ZeldaData[]>([]);

  ngOnInit() {
    this.loadCategoryData();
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
