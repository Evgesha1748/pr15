import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'priceDiscount',
  standalone: true
})
export class PriceDiscountPipe implements PipeTransform {

  transform(value: number, discountPercent?: number, showOriginal?: boolean): string {
    if (value == null || isNaN(value)) {
      return '0₽';
    }

    const price = Number(value);
    
    if (discountPercent == null || discountPercent === 0) {
      return `${price.toLocaleString('ru-RU')}₽`;
    }

    const discount = Number(discountPercent);
    const discountedPrice = Math.round(price * (1 - discount / 100));
    
    if (showOriginal) {
      return `${discountedPrice.toLocaleString('ru-RU')}₽ (было ${price.toLocaleString('ru-RU')}₽, скидка ${discount}%)`;
    }
    
    return `${discountedPrice.toLocaleString('ru-RU')}₽ (скидка ${discount}%)`;
  }

}
