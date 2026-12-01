# المساهمة في المشروع | Contributing Guide

شكراً لاهتمامك بالمساهمة في Takwed Image Compress! 🎉

---

## 📋 جدول المحتويات

1. [كيف تساهم](#كيف-تساهم)
2. [الإبلاغ عن الأخطاء](#الإبلاغ-عن-الأخطاء)
3. [اقتراح ميزات](#اقتراح-ميزات)
4. [إرسال Pull Request](#إرسال-pull-request)
5. [معايير الكود](#معايير-الكود)
6. [البيئة التطويرية](#البيئة-التطويرية)

---

## 🤝 كيف تساهم

هناك عدة طرق للمساهمة:

### 1. الإبلاغ عن الأخطاء 🐛
إذا وجدت خطأ، يرجى فتح Issue جديد مع:
- وصف واضح للمشكلة
- خطوات إعادة إنتاج المشكلة
- النتيجة المتوقعة vs الفعلية
- لقطات شاشة إن أمكن
- معلومات النظام (Windows version, etc.)

### 2. اقتراح ميزات جديدة 💡
لديك فكرة رائعة؟ شاركها معنا!
- افتح Issue مع وصف تفصيلي
- اشرح لماذا هذه الميزة مفيدة
- أضف أمثلة أو mockups إن أمكن

### 3. تحسين التوثيق 📚
التوثيق الجيد مهم جداً:
- تصحيح أخطاء إملائية
- إضافة أمثلة
- توضيح نقاط غامضة
- ترجمة

### 4. كتابة كود 💻
تريد المساهمة بالكود؟ رائع!
اقرأ القسم التالي للتفاصيل.

---

## 🐛 الإبلاغ عن الأخطاء

### قبل الإبلاغ
- تأكد من أنك تستخدم أحدث إصدار
- ابحث في Issues الموجودة
- جرب إعادة تثبيت البرنامج

### عند الإبلاغ
استخدم هذا القالب:

```markdown
**وصف المشكلة**
وصف واضح وموجز للمشكلة.

**خطوات إعادة الإنتاج**
1. افتح '...'
2. اضغط على '...'
3. انتقل إلى '...'
4. المشكلة تظهر

**النتيجة المتوقعة**
ما كنت تتوقع أن يحدث.

**النتيجة الفعلية**
ما حدث فعلياً.

**لقطات الشاشة**
إن أمكن، أضف لقطات شاشة.

**معلومات النظام:**
- OS: [e.g. Windows 11]
- Version: [e.g. 1.0.0]
- RAM: [e.g. 8GB]
```

---

## 💡 اقتراح ميزات

### ميزات نرحب بها
- تحسينات الأداء
- دعم صيغ جديدة
- واجهات مستخدم أفضل
- ميزات جديدة مفيدة

### ميزات خارج النطاق
- معالجة فيديو متقدمة (قد تأتي لاحقاً)
- ميزات غير متعلقة بالصور

### قالب الاقتراح

```markdown
**المشكلة التي يحلها**
وصف المشكلة أو الحاجة.

**الحل المقترح**
كيف يمكن حل المشكلة؟

**البدائل المدروسة**
حلول أخرى فكرت فيها.

**معلومات إضافية**
أي معلومات أو سياق.
```

---

## 🔀 إرسال Pull Request

### قبل البدء
1. افتح Issue أولاً لمناقشة التغيير
2. انتظر الموافقة من الفريق
3. اقرأ معايير الكود أدناه

### خطوات إرسال PR

#### 1. Fork المشروع
```bash
# اضغط "Fork" في GitHub
# ثم استنسخ fork الخاص بك
git clone https://github.com/YOUR_USERNAME/takwed-image-compress.git
cd takwed-image-compress
```

#### 2. أنشئ Branch جديد
```bash
git checkout -b feature/amazing-feature
# أو
git checkout -b fix/bug-description
```

#### 3. اعمل على التغييرات
```bash
# اكتب الكود
# اختبر جيداً
# تأكد من المعايير
```

#### 4. Commit التغييرات
```bash
git add .
git commit -m "feat: add amazing feature"
```

**قواعد Commit Messages:**
```
feat: ميزة جديدة
fix: إصلاح خطأ
docs: تحديث التوثيق
style: تنسيق الكود
refactor: إعادة هيكلة
test: إضافة اختبارات
chore: مهام صيانة
```

#### 5. Push إلى GitHub
```bash
git push origin feature/amazing-feature
```

#### 6. افتح Pull Request
- اذهب إلى GitHub
- اضغط "New Pull Request"
- املأ القالب
- انتظر المراجعة

### قالب Pull Request

```markdown
**نوع التغيير**
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

**الوصف**
وصف واضح للتغييرات.

**كيف تم الاختبار؟**
صف الاختبارات التي أجريتها.

**Checklist:**
- [ ] الكود يتبع معايير المشروع
- [ ] الكود تم اختباره
- [ ] التوثيق محدّث
- [ ] لا توجد تحذيرات
```

---

## 📐 معايير الكود

### TypeScript
```typescript
// استخدم أسماء واضحة
const imageProcessor = new ImageProcessor();

// استخدم async/await
async function processImage(path: string) {
  const result = await sharp(path).toBuffer();
  return result;
}

// استخدم Types
interface ProcessOptions {
  quality: number;
  format: string;
}
```

### React Components
```typescript
// Functional Components
const MyComponent = ({ prop1, prop2 }: Props) => {
  // استخدم hooks
  const [state, setState] = useState();
  
  return (
    <div>...</div>
  );
};

export default MyComponent;
```

### CSS/Tailwind
```tsx
// استخدم Tailwind classes
<div className="flex items-center gap-4 p-6 rounded-xl">
  <span className="font-bold gradient-text">النص</span>
</div>
```

### معايير عامة
- استخدم 2 مسافات للتنسيق
- أضف تعليقات للكود المعقد
- استخدم أسماء متغيرات واضحة
- تجنب التكرار (DRY)
- اكتب كود قابل للصيانة

---

## 🛠️ البيئة التطويرية

### المتطلبات
- Node.js 22.12 أو أحدث
- npm أو yarn
- Git
- محرر نصوص (VS Code مُنصح به)

### التثبيت

```bash
# 1. استنسخ المشروع
git clone https://github.com/takwed/takwed-image-compress.git
cd takwed-image-compress

# 2. ثبّت المكتبات
npm install

# 3. شغّل في وضع التطوير
npm run dev

# 4. بناء المشروع
npm run build

# 5. إنشاء installer
npm run package:win
```

### بنية المشروع
```
src/
├── main/           # Electron Main Process
│   ├── index.ts
│   ├── imageProcessor.ts
│   └── fileManager.ts
├── renderer/       # React UI
│   ├── App.tsx
│   ├── components/
│   └── styles/
└── shared/         # Types مشتركة
    └── types.ts
```

### أدوات مفيدة
- **VS Code Extensions:**
  - ESLint
  - Prettier
  - TypeScript
  - Tailwind CSS IntelliSense

---

## 🧪 الاختبار

### قبل إرسال PR
```bash
# 1. اختبر البناء
npm run build

# 2. شغّل في وضع التطوير
npm run dev

# 3. اختبر الميزات الأساسية:
- اختيار مجلد
- معالجة صور
- جميع الخيارات
- عرض النتائج
```

### سيناريوهات الاختبار
- مجلد فارغ
- مجلد بصور كثيرة (1000+)
- صور بصيغ مختلفة
- صور تالفة
- مساحة قرص ممتلئة
- صلاحيات محدودة

---

## 📝 مراجعة الكود

### ما نبحث عنه
- ✅ الكود نظيف وقابل للقراءة
- ✅ يتبع معايير المشروع
- ✅ لا يكسر الوظائف الموجودة
- ✅ تم اختباره جيداً
- ✅ التوثيق محدّث

### قد نطلب
- توضيح الكود
- إضافة تعليقات
- تحسين الأداء
- إعادة كتابة أجزاء
- إضافة اختبارات

---

## 🎯 الأولويات الحالية

### عالية الأولوية
- [ ] إضافة Resize
- [ ] تحسين الأداء
- [ ] دعم الوضع الداكن

### متوسطة الأولوية
- [ ] Watermark
- [ ] Batch presets
- [ ] CLI version

### منخفضة الأولوية
- [ ] تكامل سحابي
- [ ] معالجة فيديو

---

## 📞 التواصل

**لديك أسئلة؟**

- 📧 Email: info@takwed.net
- 🌐 Website: www.takwed.net
- 📱 Phone: +201111933193

---

## 🙏 شكراً

شكراً لمساهمتك في جعل Takwed Image Compress أفضل! 🎉

كل سطر كود، كل اقتراح، كل bug report يساهم في تحسين المشروع.

---

<div align="center">

**صُنع بـ ❤️ من المجتمع**

[www.takwed.net](https://www.takwed.net)

</div>
