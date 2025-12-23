import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'starRating',
  standalone: true
})
export class StarRatingPipe implements PipeTransform {

  transform(value: number | null | undefined): string {
    if (value == null || isNaN(value)) {
      return 'Нет рейтинга';
    }

    const rating = Number(value);
    
    if (rating < 0 || rating > 5) {
      return 'Некорректный рейтинг';
    }

    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    let result = '';
    
    // Полные звезды
    for (let i = 0; i < fullStars; i++) {
      result += '★';
    }
    
    // Половина звезды (показываем как пустую с указанием точного рейтинга)
    if (hasHalfStar) {
      result += '☆';
    }
    
    // Пустые звезды
    for (let i = 0; i < emptyStars; i++) {
      result += '☆';
    }
    
    return `${result} (${rating.toFixed(1)})`;
  }

}
