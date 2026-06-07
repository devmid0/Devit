const STORAGE_KEY = 'gym_gear_list';

const gymSchedule = [
  {
    dayAr: 'الأحد', typeAr: 'يوم السحب (Pull)',
    focus: ['Lat Pulldown - سحب عالي للظهر', 'Seated Cable Row - سحب أرضي على الجهاز', 'Seated Dumbbell Bicep Curl - تبادل بايسبس بالدمبل'],
    cardio: '20 دقيقة عجلة ثابتة',
    advice: 'عند السحب الأرضي أو العالي، ركز على سحب الوزن بكوعك للخلف؛ لا تقم بأرجحة الجذع نهائياً لتأمين عضلات البطن والفلانشة.'
  },
  {
    dayAr: 'الإثنين', typeAr: 'يوم الأرجل (Legs)',
    focus: ['Leg Extension - جهاز أماميات الأرجل', 'Leg Curl - جهاز خلفيات الأرجل', 'Seated Calf Raises - جهاز السمانة جالسًا'],
    cardio: '20 دقيقة مشي سريع',
    advice: 'عزل تام للأرجل لحماية جدار البطن. اضغط مؤخرتك وأسفل ظهرك في كرسي الجهاز جيداً، ولا تدع جسمك يرتفع عن المقعد أثناء الأداء.'
  },
  {
    dayAr: 'الثلاثاء', typeAr: 'راحة نشطة',
    focus: ['لا يوجد حديد — استشفاء عضلات وجدار البطن'],
    cardio: '30 دقيقة مشي خفيف جداً',
    advice: 'يوم استشفاء حرج جداً؛ اشرب مياه بكثرة وراقب وضع الستوما المريح.'
  },
  {
    dayAr: 'الأربعاء', typeAr: 'يوم الدفع (Push)',
    focus: ['Chest Press Machine - دفع صدر على الجهاز', 'Incline Dumbbell Press - تجميع بنش عالي بالدمبل', 'Seated Dumbbell Lateral Raise - رفرفة كتف جانبي بالدمبل', 'Cable Pushdown - ترايسبس على الكابل'],
    cardio: '20 دقيقة مشي سريع مستوٍ',
    advice: 'راقب ضغط صدرك بقوة؛ الظهر مفرود ومسنود تماماً على كرسي الجهاز، واخرج الزفير مع كل دفعة وزن للأمام لمنع حزق البطن.'
  },
  {
    dayAr: 'الخميس', typeAr: 'يوم السحب (Pull)',
    focus: ['Lat Pulldown - سحب عالي للظهر', 'Seated Cable Row - سحب أرضي على الجهاز', 'Seated Dumbbell Bicep Curl - تبادل بايسبس بالدمبل'],
    cardio: '20 دقيقة عجلة ثابتة',
    advice: 'عند السحب الأرضي أو العالي، ركز على سحب الوزن بكوعك للخلف؛ لا تقم بأرجحة الجذع نهائياً لتأمين عضلات البطن والفلانشة.'
  },
  {
    dayAr: 'الجمعة', typeAr: 'يوم الأرجل (Legs)',
    focus: ['Leg Extension - جهاز أماميات الأرجل', 'Leg Curl - جهاز خلفيات الأرجل', 'Seated Calf Raises - جهاز السمانة جالسًا'],
    cardio: '20 دقيقة مشي سريع',
    advice: 'عزل تام للأرجل لحماية جدار البطن. اضغط مؤخرتك وأسفل ظهرك في كرسي الجهاز جيداً، ولا تدع جسمك يرتفع عن المقعد أثناء الأداء.'
  },
  {
    dayAr: 'السبت', typeAr: 'يوم الدفع (Push)',
    focus: ['Chest Press Machine - دفع صدر على الجهاز', 'Incline Dumbbell Press - تجميع بنش عالي بالدمبل', 'Seated Dumbbell Lateral Raise - رفرفة كتف جانبي بالدمبل', 'Cable Pushdown - ترايسبس على الكابل'],
    cardio: '20 دقيقة مشي سريع مستوٍ',
    advice: 'راقب ضغط صدرك بقوة؛ الظهر مفرود ومسنود تماماً على كرسي الجهاز، واخرج الزفير مع كل دفعة وزن للأمام لمنع حزق البطن.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  gsap.ticker.lagSmoothing(0);

  const now = new Date();
  const dayIndex = now.getDay();
  const today = gymSchedule[dayIndex];

  // ── SAFETY CARD ──
  const safetyCard = document.getElementById('safety-card');
  safetyCard.innerHTML = `
    <div class="neon-border-red rounded-xl p-4 relative overflow-hidden">
      <div class="absolute top-0 left-0 w-32 h-32 bg-red-500/5 rounded-full -translate-y-1/2 -translate-x-1/2"></div>
      <div class="flex items-start gap-3 relative">
        <span class="text-red-500 text-xl mt-0.5"><i class="fas fa-triangle-exclamation"></i></span>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-2">
            <span class="text-xs font-mono font-bold text-red-400 tracking-widest bg-red-500/10 px-2 py-0.5 rounded">حرج</span>
            <span class="text-xs font-mono text-red-500/60">تنبيه نظام</span>
          </div>
          <h2 class="text-red-400 font-black text-sm uppercase tracking-widest mb-3">قواعد الأمان الجراحية الصارمة</h2>
          <ul class="space-y-2 text-xs text-red-300/90">
            <li class="flex items-start gap-2"><span class="text-red-500 mt-0.5"><i class="fas fa-xmark text-[10px]"></i></span><span><strong class="text-red-300">NO Valsalva maneuver</strong> — تجنب حبس النفس تحت الحمل تماماً</span></li>
            <li class="flex items-start gap-2"><span class="text-red-500 mt-0.5"><i class="fas fa-xmark text-[10px]"></i></span><span><strong class="text-red-300">Machine-only protocol</strong> — ممنوع استخدام الأوزان الحرة نهائياً</span></li>
          </ul>
        </div>
      </div>
    </div>
  `;

  // ── TODAY CARD ──
  const focusList = Array.isArray(today.focus)
    ? today.focus
    : today.focus.split('\n').filter(Boolean);
  const exHtml = focusList.length
    ? focusList.map(ex =>
        `<div class="flex items-center gap-2 text-xs text-gray-300 font-mono"><span class="text-[#00f0ff] text-[8px]"><i class="fas fa-circle"></i></span>${ex}</div>`
      ).join('')
    : '<div class="text-xs text-gray-500 font-mono italic">— لا توجد تمارين محددة —</div>';

  const todayCard = document.getElementById('today-card');
  todayCard.innerHTML = `
    <div class="neon-border-cyan rounded-xl p-5 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-40 h-40 bg-[#00f0ff]/[0.03] rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div class="relative">
        <div class="flex items-center justify-between mb-4">
          <span class="text-[10px] font-mono font-bold text-[#00f0ff]/60 tracking-[0.2em] uppercase">التمرين <span class="text-[#00ff88]">● نشط</span></span>
          <span class="text-[10px] font-mono text-gray-500"><i class="far fa-calendar ml-1"></i>${now.toLocaleDateString('ar-SA', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <div class="mb-3">
          <span class="text-3xl font-black text-white block">${today.dayAr}</span>
          <span class="text-sm font-mono text-[#00f0ff]/70 mt-1 block">${today.typeAr}</span>
        </div>
        <div class="mb-3 space-y-1">${exHtml}</div>
        <div class="text-xs font-mono text-[#00f0ff]/50 mb-3"><i class="fas fa-heart-pulse text-[#00ff88] ml-1"></i>الكارديو: ${today.cardio}</div>
        <div class="rounded-lg p-3" style="background:linear-gradient(135deg,rgba(0,255,136,0.06),rgba(0,255,136,0.01));border:1px solid rgba(0,255,136,0.2);box-shadow:0 0 20px rgba(0,255,136,0.15),0 0 60px rgba(0,255,136,0.05)">
          <div class="flex items-center gap-2 mb-1.5">
            <span class="text-[#00ff88] text-xs"><i class="fas fa-heart-pulse"></i></span>
            <span class="text-[10px] font-mono font-bold text-[#00ff88] tracking-widest">النصيحة الطبية</span>
          </div>
          <p class="text-xs text-[#00ff88]/80 leading-relaxed">${today.advice}</p>
        </div>
      </div>
    </div>
  `;

  // ── WEEK SLIDER ──
  const slider = document.getElementById('week-slider');
  gymSchedule.forEach((day, i) => {
    const active = i === dayIndex;
    const card = document.createElement('div');
    card.className = `day-card snap-start rounded-xl px-3 py-3 min-w-[95px] text-center cursor-pointer${active ? ' active' : ''}`;
    card.style.cssText =
      'background:linear-gradient(135deg,rgba(0,240,255,0.04),rgba(0,240,255,0.01));' +
      'border:1px solid rgba(0,240,255,0.12);flex-shrink:0;will-change:transform';
    if (active) {
      card.style.borderColor = 'rgba(0,240,255,0.6)';
      card.style.background = 'linear-gradient(135deg,rgba(0,240,255,0.12),rgba(0,240,255,0.04))';
    }
    const focusItems = Array.isArray(day.focus)
      ? day.focus
      : day.focus.split('\n').filter(Boolean);
    const previewEx = focusItems.length
      ? focusItems[0].length > 18
        ? focusItems[0].slice(0, 16) + '…'
        : focusItems[0]
      : '—';

    card.innerHTML =
      `<div class="text-[10px] font-mono font-bold ${active ? 'text-[#00f0ff]' : 'text-gray-500'} uppercase tracking-widest">${day.dayAr}</div>` +
      `<div class="text-lg font-black mt-1 ${active ? 'text-white' : 'text-gray-400'}"${active ? ' style="text-shadow:0 0 10px rgba(0,240,255,0.5)"' : ''}>${i + 1}</div>` +
      `<div class="text-[7px] font-mono ${active ? 'text-[#00f0ff]/60' : 'text-gray-600'} mt-0.5 leading-tight px-1 truncate" title="${focusItems[0] || ''}">${previewEx}</div>` +
      `<div class="w-1.5 h-1.5 rounded-full mx-auto mt-1.5 ${active ? 'bg-[#00f0ff]' : 'bg-gray-700'}"></div>`;
    slider.appendChild(card);
  });

  // ── GSAP LOAD CASCADE ──
  const tl = gsap.timeline({ defaults: { duration: 0.5, ease: 'power2.out', force3D: true } });
  tl.from('#app-header', { opacity: 0, y: -30 })
    .from('#safety-card', { opacity: 0, y: 30 }, '-=0.15')
    .from('#today-card', { opacity: 0, y: 30 }, '-=0.15')
    .from('#checklist-section', { opacity: 0, y: 30 }, '-=0.15')
    .from('#week-section', { opacity: 0, y: 20 }, '-=0.15');

  // ── CHECKLIST SYSTEM ──
  const form = document.getElementById('checklist-form');
  const input = document.getElementById('item-input');
  const list = document.getElementById('gear-list');
  const emptyState = document.getElementById('empty-state');
  const itemCount = document.getElementById('item-count');

  function getItems() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function render() {
    const items = getItems();

    if (items.length === 0) {
      emptyState.classList.remove('hidden');
      list.innerHTML = '';
      itemCount.textContent = '0 عناصر';
      return;
    }
    emptyState.classList.add('hidden');

    const done = items.filter(i => i.done).length;
    itemCount.textContent = `${done}/${items.length} تم`;

    list.innerHTML = '';
    items.forEach((item, index) => {
      const li = document.createElement('li');
      li.className = 'flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#0f1422] border border-[#00f0ff]/5 hover:border-[#00f0ff]/20 transition-all duration-200 group';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = item.done;
      checkbox.className =
        'appearance-none w-[22px] h-[22px] border-2 rounded cursor-pointer relative shrink-0 transition-all duration-200 ' +
        (item.done
          ? 'bg-[#a03cff] border-[#a03cff]'
          : 'border-[#00f0ff]/30');

      const label = document.createElement('span');
      label.textContent = item.text;
      label.className = `flex-1 text-sm font-mono transition-all duration-200${item.done ? ' line-through text-gray-600' : ' text-gray-300'}`;

      const delBtn = document.createElement('button');
      delBtn.innerHTML = '<i class="fa-regular fa-trash-can"></i>';
      delBtn.className = 'delete-btn text-gray-600 hover:text-red-400 text-sm transition-all duration-200 cursor-pointer';

      checkbox.addEventListener('change', () => toggleItem(index));
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteItem(index);
      });

      li.appendChild(checkbox);
      li.appendChild(label);
      li.appendChild(delBtn);
      list.appendChild(li);
    });
  }

  function addItem(e) {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const items = getItems();
    items.push({ text, done: false });
    saveItems(items);
    input.value = '';
    render();

    const added = list.lastElementChild;
    if (added) {
      gsap.from(added, { opacity: 0, scale: 0.8, y: -10, duration: 0.35, ease: 'back.out(1.7)', force3D: true });
    }
  }

  function toggleItem(index) {
    const items = getItems();
    items[index].done = !items[index].done;
    saveItems(items);
    render();
  }

  function deleteItem(index) {
    const li = list.querySelectorAll('li')[index];
    if (li) {
      gsap.to(li, {
        opacity: 0, x: -30, scale: 0.9, duration: 0.25, ease: 'power2.in', force3D: true,
        onComplete: () => {
          const items = getItems();
          items.splice(index, 1);
          saveItems(items);
          render();
        }
      });
    } else {
      const items = getItems();
      items.splice(index, 1);
      saveItems(items);
      render();
    }
  }

  form.addEventListener('submit', addItem);
  render();
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}
