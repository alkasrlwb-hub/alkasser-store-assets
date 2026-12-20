import urllib.parse as u
t=open('/home/claude/work_v3/build/tpl.html',encoding='utf8').read()
enc=lambda s:u.quote(s,safe='')
wa='https://wa.me/966598060796?text='
rep={'{{PRODUCT}}':'https://alkasserloob.com/4-in-1-game-table-black/p1821944654',
'{{WA_MAIN}}':wa+enc('أبغى أطلب طاولة 4 في 1'),
'{{WA_CITY}}':wa+enc('أبغى طاولة 4 في 1، المدينة:'),
'{{WA_BULK}}':wa+enc('أبغى عرض سعر لكمية من طاولة 4 في 1 مع فاتورة ضريبية، المدينة:'),
'{{WA_SCHOOL}}':wa+enc('أبغى عرض سعر لكمية من طاولة 4 في 1 لمدرسة مع فاتورة ضريبية، المدينة:'),
'{{WA_CAFE}}':wa+enc('أبغى عرض سعر لكمية من طاولة 4 في 1 لكوفي مع فاتورة ضريبية، المدينة:'),
'{{WA_REST}}':wa+enc('أبغى عرض سعر لكمية من طاولة 4 في 1 لاستراحة مع فاتورة ضريبية، المدينة:')}
for k,v in rep.items(): t=t.replace(k,v)
open('/home/claude/preview_v3/index.html','w',encoding='utf8').write(t)
print(len(t))
