import {Component, inject, Input, OnInit, WritableSignal} from '@angular/core';
import {ZeldaData} from '../../../common/interface';
import {DataService} from '../../../services/data-service';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faHeart} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-detail',
  imports: [
    FaIconComponent
  ],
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

  protected readonly Array = Array;
  protected readonly Math = Math;
  protected readonly faHeart = faHeart;
}
