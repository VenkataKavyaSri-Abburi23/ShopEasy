import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'categoryUpper', standalone: true })
export class CategoryPipe implements PipeTransform {
  transform(value: string | undefined): string {
    return value ? value.toUpperCase() : '';
  }
}
