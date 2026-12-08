---
title: خانه
description: با Markdown بنویسید، مستندات خود را منتشر کنید و بقیه کارها را به GitHub بسپارید.
template: splash
sidebar:
  hidden: true
hero:
  title: مستندات شما، ساده‌تر از همیشه.
  tagline: با Markdown بنویسید، روی GitHub پوش کنید و یک سایت مستندات سریع و قابل جست‌وجو منتشر کنید.
  image:
    file: ../../../assets/yourlogo.svg
  actions:
    - text: شروع به نوشتن
      link: ./getting-started/
      icon: right-arrow
    - text: راهنمای نگارش
      link: ./guides/writing-content/
      variant: minimal
---

## چطور کار می‌کند؟

۱. **بنویسید:** فایل‌های `.md` یا `.mdx` را به مسیر `src/content/docs/fa/` اضافه کنید.

۲. **پیش‌نمایش بگیرید:** دستور `pnpm dev` را اجرا کنید تا مستندات را در مرورگر ببینید.

۳. **منتشر کنید:** تغییرات را روی GitHub پوش کنید. GitHub Actions سایت شما را به‌صورت خودکار Build و Deploy می‌کند.

## اولین صفحه خود را بسازید

یک فایل Markdown در هر مسیری داخل `src/content/docs/fa/` ایجاد کنید:

```text
src/content/docs/fa/
├── index.md
├── getting-started.md
├── guides/
│   └── my-guide.md
└── reference/
    └── api.md
```

هر صفحه به یک عنوان نیاز دارد:

```md
---
title: اولین راهنمای من
description: توضیح کوتاهی درباره این صفحه.
---

# اولین راهنمای من

مستندات خود را از اینجا بنویسید.
```

فایل‌های شما به‌صورت خودکار به صفحات سایت تبدیل می‌شوند. برای مرتب نگه داشتن محتوا، آن‌ها را در پوشه‌های مختلف دسته‌بندی کنید.

## شروع کنید

```bash
pnpm install
pnpm dev
```

آدرس محلی نمایش‌داده‌شده توسط Astro را در مرورگر باز کنید و نوشتن را شروع کنید.

وقتی آماده انتشار شدید، تغییرات خود را روی برنچ `main` پوش کنید. مطمئن شوید که در تنظیمات GitHub Pages، گزینه **GitHub Actions** را به‌عنوان روش انتشار انتخاب کرده‌اید.

همین! نه به بک‌اند نیاز دارید، نه دیتابیس و نه انتشار دستی.
