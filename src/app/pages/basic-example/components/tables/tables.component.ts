import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {TranslatePipe, TranslateService} from '@ngx-translate/core';
import {PaginationComponent, TableColumn, TableComponent, TableRowUpdateEvent} from 'springest';

@Component({
  selector: 'app-tables',
  imports: [TranslatePipe, TableComponent, PaginationComponent],
  templateUrl: './tables.component.html',
  styleUrl: './tables.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TablesComponent {
  private readonly copy = toSignal(inject(TranslateService).stream('CATALOG'), {initialValue: {}});
  readonly first = signal(0);
  readonly rows = signal(5);
  readonly records = signal(Array.from({length: 12}, (_, id) => ({id: id + 1, value: String(42 + id * 3)})));
  readonly mockData = computed(() => this.records().map(row => ({...row, name: this.copy().project + ' ' + row.id, status: this.copy().active})));
  readonly pageData = computed(() => this.mockData().slice(this.first(), this.first() + this.rows()));
  readonly updated = signal(false);
  readonly columns: TableColumn[] = [
    {field: 'id', header: 'CATALOG.id', type: 'number', width: '5rem'},
    {field: 'name', header: 'CATALOG.project', type: 'text'},
    {field: 'status', header: 'CATALOG.status', type: 'text'},
    {field: 'value', header: 'CATALOG.value', type: 'clickable', modificable: true},
  ];
  updateSelectedRow(event: TableRowUpdateEvent): void {
    if (event.field !== 'value' || !String(event.newValue ?? '').trim()) return;
    if (!this.records().some(row => row.id === event.data['id'])) return;
    this.records.update(rows => rows.map(row => row.id === event.data['id'] ? {...row, value: String(event.newValue)} : row));
    this.updated.set(true);
  }
}
