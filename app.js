'use strict';
const $=q=>document.querySelector(q);
const $$=q=>[...document.querySelectorAll(q)];
const icon=k=>'<svg class="ico" aria-hidden="true"><use href="#i-'+k+'"></use></svg>';
const host='https://avanpost-tm.ru/';
const objNames=['Квартира','Частный дом','Бизнес'];
const slugs=['ohrana-kvartiry/','ohrana-kottedzha/','ohrana-ofisov-yuridicheskih-lits/'];
const services=[
 ['Охрана квартиры',slugs[0]],['Охрана коттеджа',slugs[1]],['Охрана бизнеса',slugs[2]],
 ['Охранная сигнализация','montazh-ohrannoj-signalizatsii/'],['Пожарная сигнализация','montazh-pozharnoj-signalizacii/'],
 ['Видеонаблюдение','videonablyudenie/'],['Контроль доступа','sistemy-kontrolya-dostupa/'],['Физическая охрана','fizicheskaya-ohrana-v-tyumeni/']
];
const zones=[
 ['Видеонаблюдение','Камера у въезда помогает видеть, кто подходит к дому. Количество камер и места установки инженер подбирает для вашего участка. Видеонаблюдение рассчитывается отдельно.',5],
 ['Охранная сигнализация','Датчик сообщает об открытии двери, пока дом под охраной. При подключении к пульту с реагированием оператор получает сигнал и направляет экипаж.',3],
 ['Датчики дыма','Датчики помогают заметить задымление. Если в доме есть охранная и пожарная сигнализации, их можно подключить к пульту вместе.',4]
];
const options=[
 {id:'control',title:'Самостоятельный контроль',hint:'Через приложение MyAlarm, без выезда экипажа',prices:[300,300,600],note:'Уведомления и управление через приложение. Этот вариант не включает выезд группы.'},
 {id:'patrol',title:'Охрана с выездом группы',hint:'Охранная сигнализация, пульт и MyAlarm',prices:[500,500,1500],note:'Оператор получает сигнал тревоги и направляет экипаж. Управление в MyAlarm включено.'},
 {id:'both',title:'Охрана и пожарный контроль',hint:'Две сигнализации, пульт, экипаж и MyAlarm',prices:[600,600,1500],note:'Вариант для объектов с охранной и пожарной сигнализацией. Включает выезд группы.'},
 {id:'fire',title:'Только пожарный контроль',hint:'Пожарная сигнализация с выездом группы',prices:[null,null,500],note:'Для объектов бизнеса, оборудованных только пожарной сигнализацией. Включает выезд группы.'}
];
let type=1,selected=1;
const sheet=$('#dialog');
const fmt=n=>n.toLocaleString('ru-RU');
function update(){
 const option=options[selected];
 $('#price').textContent=fmt(option.prices[type]);
 $('#objectName').textContent=objNames[type];
 $('#fee').textContent='Пример, не тариф';
 $('#note').textContent=option.note;
 $('#calcLink').href=host+slugs[type];
}
function choose(next,scroll=false){
 type=next;if(options[selected].prices[type]===null)selected=1;
 $$('[data-action="type"]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===type)));
 $('#options').innerHTML=options.map((op,i)=>op.prices[type]===null?'':'<label class="priceopt"><input type="radio" name="plan" value="'+i+'" '+(i===selected?'checked':'')+'><span><b>'+op.title+'</b><small>'+op.hint+'</small></span><strong>'+fmt(op.prices[type])+' ₽</strong></label>').join('');
 update();
 if(scroll)go('cost')
}
function go(id){if(sheet.open)sheet.close();$('#'+id).scrollIntoView({block:'start'});$('#'+id).setAttribute('tabindex','-1');$('#'+id).focus({preventScroll:true})}
function openBox(title,body){
 $('#boxTitle').textContent=title;$('#box').innerHTML=body;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('#boxTitle').focus({preventScroll:true})
}
const link=(text,url,classes='modalrow')=>'<a class="'+classes+'" href="'+url+'" '+(url.startsWith('http')?'target="_blank" rel="noopener"':'')+'>'+text+icon('arrow-up-right')+'</a>';
const item=(text,action,id='')=>'<button class="modalrow" data-action="'+action+'" data-id="'+id+'">'+text+icon('arrow-right')+'</button>';
const call=()=>'<a class="cta panel-call" href="tel:+73452464448">Позвонить в приёмную '+icon('phone')+'</a>';
function contact(){
 const phones=[['Приёмная · Подключение','46-44-48'],['Пульт охраны','45-18-07'],['Дежурная часть','55-14-36']];
 openBox('Связаться с нами','<p class="modaltext">Тюмень, ул. Володарского, 22</p>'+phones.map(([label,number])=>link('<span><small>'+label+'</small>+7 (3452) '+number+'</span>','tel:+73452'+number.replaceAll('-',''))).join('')+link('onis.tyumen@yandex.ru','mailto:onis.tyumen@yandex.ru')+link('ВКонтакте','https://vk.com/avanpostm'))
}
function proposal(){
 const op=options[selected];
 openBox('Вариант охраны','<p class="modaltext">'+objNames[type]+' · '+op.title+'<br>Пример расчёта: '+fmt(op.prices[type])+' ₽</p><p class="modaltext">Демо ничего не отправляет. На официальном сайте можно уточнить действующие цены, оборудование и условия подключения.</p>'+link('Перейти на официальный сайт',host+slugs[type]));
}
document.addEventListener('change',e=>{if(e.target.name==='plan'){selected=Number(e.target.value);update()}});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-action]');if(!el)return;
 const key=el.dataset.action,n=Number(el.dataset.id);
 switch(key){
 case 'menu':openBox('Меню',item('Услуги','services')+item('Стоимость','go','cost')+item('О компании','go','about')+item('Контакты','contact')+call());break;
 case 'services':openBox('Услуги',services.map(([name,url],j)=>j<3?item(name,'object',j):link(name,host+url)).join(''));break;
 case 'contact':contact();break;
 case 'close':sheet.close();break;
 case 'go':go(el.dataset.id);break;
 case 'object':choose(n,true);break;
 case 'type':choose(n);break;
 case 'pin':{
 const [name,desc,j]=zones[n];
 openBox(name,'<p class="modaltext">'+desc+'</p>'+link('Подробнее об услуге',host+services[j][1])+'<button data-action="'+(n?'system':'contact')+'" data-id="'+n+'" class="cta panel-call">'+(n?'Подобрать охрану дома':'Уточнить стоимость')+icon('arrow-right')+'</button>');break}
 case 'system':selected=n===2?2:1;choose(1,true);break;
 case 'offer':proposal();break;
 }
});
sheet.addEventListener('click',e=>{if(e.target===sheet)sheet.close()});
choose(1)
