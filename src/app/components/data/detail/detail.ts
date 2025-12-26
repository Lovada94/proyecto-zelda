import {Component, inject, Input, OnInit, WritableSignal} from '@angular/core';
import {ZeldaData} from '../../../common/interface';
import {DataService} from '../../../services/data-service';

@Component({
  selector: 'app-detail',
  imports: [],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail implements OnInit {
  @Input('id') id!: number;
  private readonly dataService: DataService = inject(DataService);
  detailData!: ZeldaData;

  ngOnInit() {
    this.loadDetailData();
  }

  private loadDetailData() {
    this.dataService.getOneZelda(this.id).subscribe(
      {
        next: data => {
          this.detailData = data.data;
        },
        complete: () => {
          console.log('data load');
        },
        error: error => {
          console.error(error);
        }
      }
    )
  }
}
