import test from 'node:test';
import assert from 'node:assert/strict';
import {buildCalendarData,calendarMonthOffset,persianCalendarParts} from '../src/data/liveCalendar';
import type {BookingTour} from '../src/types/booking';
import {POPULAR_TOURS} from './fixtures/tours';

const now=new Date('2026-12-01T10:00:00Z');
test('calendar remains navigable with no departures, across the Persian year boundary and backwards',()=>{
 const current=persianCalendarParts(now),empty=buildCalendarData([],now);
 assert.equal(empty.CALENDAR_EVENTS.length,0);assert.equal(empty.CALENDAR_MONTHS.length,12);
 assert.equal(empty.CALENDAR_MONTHS[0].number,current.month);assert.equal(empty.CALENDAR_MONTHS[0].year,current.year);
 for(let i=1;i<12;i++){const previous=empty.CALENDAR_MONTHS[i-1],next=empty.CALENDAR_MONTHS[i];assert.equal(next.year*12+next.number-(previous.year*12+previous.number),1);}
 const nextYear=buildCalendarData([],now,12),previousYear=buildCalendarData([],now,-12);
 assert.equal(nextYear.CALENDAR_MONTHS[0].year,current.year+1);assert.equal(previousYear.CALENDAR_MONTHS[0].year,current.year-1);
 assert.equal(calendarMonthOffset({year:current.year+1,month:current.month},now),12);
});
test('calendar preserves actual departure IDs, Tehran dates, prices and remaining capacity without reviving cancelled departures',()=>{
 const departure={id:'departure-real',startsAt:'2026-12-02T21:15:00Z',active:true,price:1500000,capacity:8,remaining:3};
 const tour={...POPULAR_TOURS[0],departures:[departure,{...departure,id:'cancelled',movementStatus:'cancelled'},{...departure,id:'past',startsAt:'2026-11-01T12:00:00Z'}]} as unknown as BookingTour;
 const data=buildCalendarData([tour],now),event=data.CALENDAR_EVENTS[0];assert.equal(data.CALENDAR_EVENTS.length,1);
 assert.equal(event.id,'departure-real');assert.deepEqual({year:event.year,month:event.month,day:event.day},persianCalendarParts(new Date(departure.startsAt)));
 assert.equal(event.capacityLeft,3);assert.equal(event.totalCapacity,8);assert.ok(event.tour.price.includes('۱٬۵۰۰٬۰۰۰'));
 assert.equal(buildCalendarData([tour],now,12).CALENDAR_EVENTS[0].id,event.id,'changing the visible month must not discard actual departures');
});
