import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'deliveryTax',
  standalone: true
})
export class DeliveryTaxPipe implements PipeTransform {

  transform(value: number, deliveryCost?: number, taxPercent?: number): string {
    if (value == null || isNaN(value)) {
      return '0₽';
    }

    const orderAmount = Number(value);
    const delivery = deliveryCost != null ? Number(deliveryCost) : 0;
    const tax = taxPercent != null ? Number(taxPercent) : 0;
    
    let subtotal = orderAmount;
    let taxAmount = 0;
    
    if (tax > 0) {
      taxAmount = subtotal * (tax / 100);
    }
    
    const total = subtotal + delivery + taxAmount;
    
    let result = `Итого: ${Math.round(total).toLocaleString('ru-RU')}₽`;
    
    if (delivery > 0 || tax > 0) {
      result += ' (';
      const parts: string[] = [];
      
      if (delivery > 0) {
        parts.push(`доставка: ${Math.round(delivery).toLocaleString('ru-RU')}₽`);
      }
      
      if (tax > 0) {
        parts.push(`налог ${tax}%: ${Math.round(taxAmount).toLocaleString('ru-RU')}₽`);
      }
      
      result += parts.join(', ') + ')';
    }
    
    return result;
  }

}
