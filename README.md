# جوان ستور - Juan Store

تطبيق ويب (PWA) لمحل جوان ستور: فواتير البيع، المشتريات، المنتجات والمخزون، العملاء، نسخة احتياطية، ويعمل بدون إنترنت بعد أول فتح.

Arabic RTL single-page app for a car-doors and upholstery shop: sales invoices, purchases, stock, customers, backup and offline use.

## Live

https://ahyossef111-cloud.github.io/juan-store/

## Files

- `index.html` - the whole app in one file (HTML, CSS, JS, embedded logo).
- `manifest.json` - app name, icons, standalone display.
- `sw.js` - service worker: network-first with cache fallback, so it keeps working offline.

## Notes

- Data is stored on the phone/browser itself (`localStorage`). Every device has its own data and its own PIN. Nothing is sent to a server.
- The app is locked by an owner PIN; only the sale screen stays open.
- To install on Android: open the link in Chrome, then menu (⋮) > Install app. On iPhone: Share > Add to Home Screen.
- Version is shown at the bottom of the "المزيد" screen.

Design & Dev. by Eng. Ahmed Yossef - 01001457888
