// Change the sample opening hours and interval here. This is NOT a live booking engine.
export const HOURS = {1:[600,1080],2:[600,1080],3:[600,1080],4:[600,1080],5:[600,1080],6:[600,960]};
export const STEP=30;
export function localDate(now=new Date()){return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;}
export function toTime(minutes){return `${String(Math.floor(minutes/60)).padStart(2,'0')}:${String(minutes%60).padStart(2,'0')}`;}
export function getSlots(date,duration,now=new Date()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date<localDate(now)||!Number.isFinite(duration)||duration<=0)return [];
 const day=new Date(date+'T12:00:00');if(Number.isNaN(day.getTime())||localDate(day)!==date)return [];
 const hours=HOURS[day.getDay()];if(!hours)return [];
 const [start,end]=hours,earliest=date===localDate(now)?now.getHours()*60+now.getMinutes()+1:start;
 const slots=[];for(let t=start;t+duration<=end;t+=STEP){if(t>=earliest)slots.push(toTime(t));}return slots;
}
