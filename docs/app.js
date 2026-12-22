const rows = [
 ['Анна','Кухня с островом',318000,12,'сравнить два варианта столешницы'],
 ['Марат','Угловая кухня',244000,9,'подобрать время для замера'],
 ['Вера','Кухня в студию',162000,7,'посчитать вариант без верхних шкафов'],
 ['Олег','Кухня с пеналом',270000,4,'уточнить размер ниши'],
 ['Инна','Кухня с барной стойкой',296000,18,'сравнить фасады из эмали и плёнки'],
 ['Максим','Кухня с островом',307000,15,'','Нет согласия'],
 ['Ирина','Прямая кухня',209000,14,'','Уже ответила'],
 ['Роман','Кухня в нише',158000,17,'','Отказ от сообщений'],
 ['Елена','Кухня с островом',408000,23,'','Договор подписан'],
 ['Павел','Прямая кухня',195000,8,'','Есть задача']
].map(([name,item,price,age,offer,block],i)=>({id:2401+i,name,item,price,age,offer,block,owner:i%2?'Денис':'Ольга'}))
const el=id=>document.getElementById(id)
const money=n=>n.toLocaleString('ru-RU')+' ₽'
let tab='q', selected, tasks=new Map(), drafts=new Map()
function render(){
  const groups={q:[],x:[],y:[]}
  for(const r of rows){
    r.skip=reason(r, Number(el('days').value))
    groups[tasks.has(r.id)?'y':r.skip?'x':'q'].push(r)
  }
  el('count').textContent=groups.q.length+' из '+rows.length
  el('sum').textContent=money(groups.q.reduce((a,r)=>a+r.price,0))
  el('ready').textContent=tasks.size
  el('save').disabled=!tasks.size
  for(const key in groups){
    el(key).setAttribute('aria-pressed',tab===key)
    el(key).onclick=()=>{tab=key;selected=null;render()}
  }
  const arr=groups[tab], r=arr.find(t=>t.id===selected)||arr[0]
  const detail=el('detail'), list=el('list')
  list.replaceChildren()
  if(!r){
    list.innerHTML='<div class="empty">Список пуст</div>'
    detail.textContent=tab==='y'?'Добавьте задачу из очереди.':'Можно проверить пропущенные сметы или скачать готовые задачи.'
    return
  }
  selected=r.id
  for(const t of arr){
    const b=document.createElement('button')
    b.className='row'
    b.setAttribute('aria-pressed',t===r)
    b.innerHTML=`<span>${t.name}<span class="sub">${t.item}</span></span><span>${money(t.price)}<em>${tab==='x'?t.skip:tab==='y'?t.owner:t.age+' дн. без ответа'}</em></span>`
    b.onclick=()=>{selected=t.id;render();if(innerWidth<=760)detail.scrollIntoView({block:'nearest'})}
    list.append(b)
  }
  detail.innerHTML=`<small>СМЕТА № ${r.id}　 /　 ${r.owner.toUpperCase()}</small><h2>${r.name} · ${money(r.price)}</h2><p>${r.item} · ${r.age} дн. с отправки</p>`
  if(tab==='x'){detail.append('Пропущено. '+r.skip+'. Черновик недоступен.');return}
  detail.insertAdjacentHTML('beforeend','<label for="msg">Черновик сообщения</label><textarea id="msg" maxlength="500"></textarea><button class="primary" id="action"></button>')
  const field=el('msg'), button=el('action'), done=tasks.has(r.id)
  field.value=drafts.get(r.id)??`${r.name}, здравствуйте! Вы смотрели нашу смету на ${money(r.price)}. Подскажите, проект ещё актуален? Могу ${r.offer}.`
  field.readOnly=done
  button.textContent=done?'Убрать из задач':'Добавить задачу →'
  field.oninput=()=>{drafts.set(r.id,field.value);button.disabled=!field.value.trim()}
  field.oninput()
  button.onclick=()=>{
    if(done)tasks.delete(r.id)
    else tasks.set(r.id,{...r,text:field.value.trim()})
    el('note').textContent='№ '+r.id+(done?' · Задача снята.':' · Задача добавлена. Сообщение не отправлено.')
    selected=null
    if(!done&&arr.length===1)tab='y'
    render()
  }
}
el('days').onchange=()=>{tab='q';selected=null;render();el('note').textContent='Новый срок применяется к очереди. Уже созданные задачи сохранены.'}
el('reset').onclick=()=>location.reload()
el('save').onclick=()=>{
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob([csv([...tasks.values()])],{type:'text/csv;charset=utf-8'}))
 a.download='demo-tasks.csv'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
render()
