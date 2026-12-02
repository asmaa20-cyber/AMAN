
function showPage(id) {
  document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
  document.getElementById('nav').classList.remove('open');
  window.scrollTo({top: 0, behavior: 'smooth'});
}

function toggleMenu() {
  document.getElementById('nav').classList.toggle('open');
}

function checkLink() {
  const value = document.getElementById('urlInput').value.trim();
  const result = document.getElementById('linkResult');

  result.className = 'result show';

  if (!value) {
    result.innerHTML = '⚠️ من فضلك أدخل رابطًا أولًا.';
    return;
  }

  let suspicious = [];
  let url;

  try {
    url = new URL(value);
    if (!['http:', 'https:'].includes(url.protocol)) {
      suspicious.push('بروتوكول غير معتاد');
    }
    if (url.protocol !== 'https:') {
      suspicious.push('الرابط لا يستخدم اتصال HTTPS');
    }
    if (url.username || url.password) {
      suspicious.push('وجود بيانات دخول داخل الرابط');
    }
    if (url.hostname.startsWith('xn--')) {
      suspicious.push('اسم نطاق قد يستخدم أحرفًا متشابهة');
    }
    if (/(\d{1,3}\.){3}\d{1,3}/.test(url.hostname)) {
      suspicious.push('استخدام عنوان IP بدل اسم نطاق');
    }
    if (url.hostname.split('.').length > 4) {
      suspicious.push('وجود نطاق فرعي طويل');
    }
  } catch (error) {
    result.innerHTML = '❌ صيغة الرابط غير صحيحة. تأكد من كتابته بشكل كامل.';
    return;
  }

  if (suspicious.length) {
    result.innerHTML =
      '<h3>⚠️ توجد مؤشرات تستحق الانتباه</h3><ul>' +
      suspicious.map(item => '<li>' + item + '</li>').join('') +
      '</ul><p>راجع الموقع من مصدر رسمي قبل التعامل معه.</p>';
  } else {
    result.innerHTML =
      '<h3>ℹ️ لم تظهر مؤشرات التحذير المبدئية المحددة</h3>' +
      '<p>هذا لا يعني أن الرابط آمن. يلزم فحصه بمصادر موثوقة قبل استخدامه.</p>';
  }
}

function checkMessage() {
  const message = document.getElementById('messageInput').value.trim();
  const result = document.getElementById('messageResult');

  result.className = 'result show';

  if (!message) {
    result.innerHTML = '⚠️ اكتب الرسالة أولًا.';
    return;
  }

  const patterns = [
    {words: ['كلمة المرور', 'password', 'رمز التحقق', 'otp'], reason: 'طلب بيانات سرية أو رمز تحقق'},
    {words: ['اربح', 'جائزة', 'مبروك', 'فزت'], reason: 'وعود بجوائز أو مكاسب غير متوقعة'},
    {words: ['بشكل عاجل', 'فورا', 'خلال دقائق', 'حسابك موقوف'], reason: 'استخدام الضغط والاستعجال'},
    {words: ['حول مبلغ', 'رسوم استلام', 'ادفع الآن'], reason: 'طلب تحويل أموال أو رسوم'}
  ];

  let warnings = [];

  patterns.forEach(group => {
    if (group.words.some(word => message.toLowerCase().includes(word.toLowerCase()))) {
      warnings.push(group.reason);
    }
  });

  if (warnings.length) {
    result.innerHTML =
      '<h3>⚠️ توجد علامات تستحق الحذر</h3><ul>' +
      warnings.map(item => '<li>' + item + '</li>').join('') +
      '</ul><p>تحقق من هوية المرسل عبر قناة رسمية مستقلة.</p>';
  } else {
    result.innerHTML =
      '<h3>ℹ️ لم نجد الكلمات التحذيرية المحددة</h3>' +
      '<p>هذا لا يثبت أن الرسالة سليمة؛ راجع المرسل ومحتوى الرسالة بعناية.</p>';
  }
}

function answerQuiz(choice) {
  const result = document.getElementById('quizResult');
  result.className = 'result show';

  if (choice === 1) {
    result.innerHTML = '✅ إجابة صحيحة! لا تشارك كلمات المرور أو رموز التحقق، وتحقق من المصدر الرسمي.';
  } else {
    result.innerHTML = '❌ إجابة غير صحيحة. لا تشارك بياناتك السرية مع أي جهة عبر رسالة غير موثوقة.';
  }
}

function resetQuiz() {
  document.getElementById('quizResult').className = 'result';
}
