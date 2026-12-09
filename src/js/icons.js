import menu from 'lucide-static/icons/menu.svg?raw';
import arrow from 'lucide-static/icons/arrow-up-right.svg?raw';
import scissors from 'lucide-static/icons/scissors.svg?raw';
import sparkles from 'lucide-static/icons/sparkles.svg?raw';
import star from 'lucide-static/icons/star.svg?raw';
import droplets from 'lucide-static/icons/droplets.svg?raw';
import info from 'lucide-static/icons/info.svg?raw';
import map from 'lucide-static/icons/map-pin.svg?raw';
import clock from 'lucide-static/icons/clock.svg?raw';
import mail from 'lucide-static/icons/mail.svg?raw';
const icons={menu,'arrow-up-right':arrow,scissors,sparkles,star,droplets,info,'map-pin':map,clock,mail};
for(const el of document.querySelectorAll('[data-icon]')){const svg=icons[el.dataset.icon];if(svg)el.innerHTML=svg;}
