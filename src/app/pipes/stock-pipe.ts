import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'stock',
  standalone: true
})
export class StockPipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    if (value == null || isNaN(value)) {
      return 'Нет данных';
    }

    const stock = Number(value);
    
    if (stock <= 0) {
      return '❌ Нет в наличии';
    }
    
    if (stock === 1) {
      return '⚠️ Остался 1 товар';
    }
    
    if (stock <= 5) {
      return `⚠️ Осталось ${stock} товаров (мало на складе)`;
    }
    
    if (stock <= 10) {
      return `✓ Осталось ${stock} товаров`;
    }
    
    return `✓ В наличии (${stock} шт.)`;
  }

}
