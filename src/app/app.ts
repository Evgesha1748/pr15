import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceDiscountPipe } from './pipes/price-discount-pipe';
import { DeliveryTaxPipe } from './pipes/delivery-tax-pipe';
import { StarRatingPipe } from './pipes/star-rating-pipe';
import { StockPipe } from './pipes/stock-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PriceDiscountPipe, DeliveryTaxPipe, StarRatingPipe, StockPipe],
  template: `
    <div class="container">
      <h1>🛍️ Пайпы для электронной коммерции</h1>
      
      <div class="product">
        <h2>Товар: Игровой ноутбук</h2>
        
        <div class="pipe-demo">
          <h3>1. Форматирование цен со скидками:</h3>
          <p>Цена: {{ 89990 | priceDiscount }}</p>
          <p>Цена со скидкой 15%: {{ 89990 | priceDiscount:15 }}</p>
          <p>Оригинальная цена 99990 со скидкой 10%: {{ 99990 | priceDiscount:10:true }}</p>
        </div>
        
        <div class="pipe-demo">
          <h3>2. Расчет доставки и налогов:</h3>
          <p>Сумма заказа 15000₽: {{ 15000 | deliveryTax }}</p>
          <p>Сумма заказа 5000₽ (доставка 300₽): {{ 5000 | deliveryTax:300 }}</p>
          <p>Сумма 3000₽, доставка 250₽, налог 20%: {{ 3000 | deliveryTax:250:20 }}</p>
        </div>
        
        <div class="pipe-demo">
          <h3>3. Рейтинг товаров звездами:</h3>
          <p>Рейтинг 5: {{ 5 | starRating }}</p>
          <p>Рейтинг 4.3: {{ 4.3 | starRating }}</p>
          <p>Рейтинг 3.7: {{ 3.7 | starRating }}</p>
          <p>Рейтинг 2.1: {{ 2.1 | starRating }}</p>
          <p>Без рейтинга: {{ null | starRating }}</p>
        </div>
        
        <div class="pipe-demo">
          <h3>4. Остаток товара на складе:</h3>
          <p>Остаток 15: {{ 15 | stock }}</p>
          <p>Остаток 5: {{ 5 | stock }}</p>
          <p>Остаток 1: {{ 1 | stock }}</p>
          <p>Остаток 0: {{ 0 | stock }}</p>
          <p>Остаток -3: {{ -3 | stock }}</p>
        </div>
        
        <div class="real-example">
          <h3>Пример товара в магазине:</h3>
          <div class="product-card">
            <h4>Игровой ноутбук</h4>
            <p><strong>Цена:</strong> {{ 89990 | priceDiscount:10 }}</p>
            <p><strong>Рейтинг:</strong> {{ 4.5 | starRating }}</p>
            <p><strong>Остаток:</strong> {{ 7 | stock }}</p>
            <p><strong>Итого с доставкой:</strong> {{ 89990 | deliveryTax:500:20 }}</p>
          </div>
        </div>
      </div>
      
      <footer>
        <p>Вариант 1: Пайпы для электронной коммерции</p>
      </footer>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
      font-family: Arial, sans-serif;
    }
    
    h1 {
      color: #333;
      text-align: center;
      margin-bottom: 30px;
    }
    
    .product {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 20px;
    }
    
    .pipe-demo {
      background: white;
      padding: 15px;
      margin: 15px 0;
      border-radius: 5px;
      border-left: 4px solid #2196F3;
    }
    
    .pipe-demo h3 {
      color: #2196F3;
      margin-top: 0;
    }
    
    .pipe-demo p {
      margin: 8px 0;
      padding: 5px;
      background: #f9f9f9;
      border-radius: 3px;
    }
    
    .real-example {
      background: #e3f2fd;
      padding: 20px;
      border-radius: 5px;
      margin-top: 20px;
    }
    
    .product-card {
      background: white;
      padding: 15px;
      border-radius: 5px;
      border: 1px solid #ddd;
    }
    
    footer {
      text-align: center;
      color: #666;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #eee;
    }
  `]
})
export class AppComponent {}