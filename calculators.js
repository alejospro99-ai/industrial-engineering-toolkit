(function(root){
  'use strict';
  function nonnegative(...values) { if (values.some(x=>!Number.isFinite(x)||x<0)) throw new Error('Ingresa valores numéricos mayores o iguales a cero.'); }
  function positive(x) { if (!Number.isFinite(x)||x<=0) throw new Error('El divisor debe ser mayor que cero.'); }
  function production(hours, downtime, cycle) { nonnegative(hours,downtime,cycle); positive(cycle); if(downtime>hours) throw new Error('El tiempo improductivo no puede superar la jornada.'); positive(hours); const available=hours-downtime; return {available, units:Math.floor(available*60/cycle), utilization:available/hours*100}; }
  function printing(grams, priceKg, minutes, watts, energyRate, machineRate, extra, markup) { nonnegative(grams,priceKg,minutes,watts,energyRate,machineRate,extra,markup); const material=grams/1000*priceKg, energy=watts/1000*minutes/60*energyRate, machine=minutes/60*machineRate, total=material+energy+machine+extra; return {material,energy,machine,total,price:total*(1+markup/100)}; }
  function costing(material,labor,overhead,units,markup) {nonnegative(material,labor,overhead,units,markup); positive(units); if(!Number.isInteger(units)) throw new Error('La cantidad debe ser un número entero.'); const total=material+labor+overhead, unit=total/units; return {total,unit,price:unit*(1+markup/100)};}
  function inventory(system,physical,cost) {nonnegative(system,physical,cost); const difference=physical-system; return {difference, impact:difference*cost, status:difference===0?'Sin diferencia':difference>0?'Sobrante':'Faltante'};}
  const api={production,printing,costing,inventory}; if(typeof module==='object'&&module.exports) module.exports=api; else root.Toolkit=api;
})(typeof globalThis!=='undefined'?globalThis:this);
