import { calendarCategory } from '../utils/travelFilters';
import type { BookingTour } from '../types/booking';
import type { Tour } from '../types';
export interface CalendarEvent { id: string; day: number; month: number; year: number; tour: Tour; shortTitle: string; departure: string; capacityLeft: number; totalCapacity: number; category: string }
export const CALENDAR_CATEGORIES = [{ id: 'all', label: 'همه سفرها' }, { id: 'rainforest', label: 'جنگل‌نوردی' }, { id: 'trekking', label: 'کوهستان' }, { id: 'weekend', label: 'آخر هفته' }, { id: 'family', label: 'خانوادگی' }, { id: 'vip', label: 'سفر ویژه' }];
export function persianCalendarParts(date: Date) { const values = new Intl.DateTimeFormat('en-US-u-ca-persian', { timeZone: 'Asia/Tehran', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(date); const get = (key: string) => Number(values.find(item => item.type === key)?.value); return { year: get('year'), month: get('month'), day: get('day') }; }
export function calendarMonthOffset(target: {year:number;month:number}, now=new Date()){const current=persianCalendarParts(now);return (target.year-current.year)*12+target.month-current.month;}
export function buildCalendarData(tours: BookingTour[], now=new Date(), startOffset=0) {
  const events: CalendarEvent[] = tours.flatMap(tour => tour.departures.filter(departure => departure.active && !['cancelled','completed'].includes(departure.movementStatus||'') && Date.parse(departure.startsAt) > now.getTime()).map(departure => { const date = new Date(departure.startsAt); return { id: departure.id, ...persianCalendarParts(date), tour: { ...tour, price: `${departure.price.toLocaleString('fa-IR')} تومان` }, shortTitle: tour.title, departure: date.toLocaleTimeString('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' }), capacityLeft: departure.remaining, totalCapacity: departure.capacity, category: calendarCategory(tour) }; })).sort((a,b)=>a.year-b.year||a.month-b.month||a.day-b.day);
  const monthNames = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
  const current=persianCalendarParts(now),start=current.year*12+current.month-1+startOffset;
  const months=Array.from({length:12},(_,index)=>{const absolute=start+index,year=Math.floor(absolute/12),number=absolute-year*12+1;return {number,year,name:monthNames[number-1],season:['بهار','تابستان','پاییز','زمستان'][Math.floor((number-1)/3)]};});
  return { CALENDAR_EVENTS: events, CALENDAR_MONTHS: months, CALENDAR_TOUR_PHOTOS: Object.fromEntries(tours.map(tour => [tour.id, { src: tour.image, source: tour.image, credit: undefined as { author: string; licenseUrl: string; license: string } | undefined }])) };
}
