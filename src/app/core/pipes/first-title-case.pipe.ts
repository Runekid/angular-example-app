import type { PipeTransform } from '@angular/core';
import { Pipe } from '@angular/core';

@Pipe({
  name: 'firstTitleCase',
})
export class FirstTitleCasePipe implements PipeTransform {
  transform(value: string | undefined): string {
    // Return value ? value[0].toUperCase() + value.slice(1) : '';
    if (!value) return '';
    return value
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
}
