const LAT=46.252, LON=14.342;
const $=id=>document.getElementById(id);
const map=L.map('map').setView([LAT,LON],10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap'}).addTo(map);
L.marker([LAT,LON]).addTo(map).bindPopup('Drulovka, Kranj');
let radarLayer=null;
async function loadWeather(){
  $('status').textContent='Osvežujem podatke …';
  try{
    const url=`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=temperature_2m,precipitation,weather_code,wind_speed_10m&hourly=precipitation_probability,precipitation&forecast_days=1&timezone=Europe%2FLjubljana`;
    const r=await fetch(url); if(!r.ok) throw new Error('Vremenski vir ni dosegljiv');
    const d=await r.json(), c=d.current;
    $('temp').textContent=`${Math.round(c.temperature_2m)} °C`;
    $('rain').textContent=`${c.precipitation} mm`;
    $('wind').textContent=`Veter: ${Math.round(c.wind_speed_10m)} km/h`;
    $('condition').textContent=weatherName(c.weather_code);
    const i=d.hourly.time.findIndex(t=>t>=c.time);
    const probs=d.hourly.precipitation_probability.slice(Math.max(0,i),Math.max(0,i)+3);
    const max=probs.length?Math.max(...probs):0;
    $('alertText').textContent=max>=60?`Možnost padavin v naslednjih urah je povišana (do ${max} %).`:'Trenutno ni zaznanega visokega tveganja za padavine v naslednjih urah.';
    $('status').textContent=`Nazadnje osveženo: ${new Date().toLocaleTimeString('sl-SI')}`;
  }catch(e){$('status').textContent=e.message;$('alertText').textContent='Vremenskih podatkov trenutno ni mogoče pridobiti.'}
}
function weatherName(code){if(code===0)return 'Jasno';if([1,2,3].includes(code))return 'Delno oblačno / oblačno';if([45,48].includes(code))return 'Megla';if([51,53,55,61,63,65,80,81,82].includes(code))return 'Dež ali rošenje';if([71,73,75,77,85,86].includes(code))return 'Sneg';if([95,96,99].includes(code))return 'Nevihte';return 'Spremenljivo vreme'}
async function loadRadar(){
  try{
    const r=await fetch('https://api.rainviewer.com/public/weather-maps.json');const d=await r.json();
    const frames=d.radar?.past||[];if(!frames.length)return;
    const frame=frames[frames.length-1];
    if(radarLayer)map.removeLayer(radarLayer);
    radarLayer=L.tileLayer(`${d.host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`,{opacity:.65,attribution:'Radar © RainViewer'}).addTo(map);
  }catch(e){$('status').textContent='Radar trenutno ni na voljo.'}
}
$('refresh').addEventListener('click',()=>{loadWeather();loadRadar()});
$('notify').addEventListener('click',async()=>{
  if(!('Notification'in window)){alert('Ta brskalnik ne podpira obvestil.');return}
  const p=await Notification.requestPermission();
  $('alertText').textContent=p==='granted'?'Obvestila brskalnika so dovoljena. Delujejo le, ko aplikacija oziroma stran lahko teče.':'Dovoljenje za obvestila ni bilo odobreno.';
});
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
loadWeather();loadRadar();setInterval(loadWeather,10*60*1000);