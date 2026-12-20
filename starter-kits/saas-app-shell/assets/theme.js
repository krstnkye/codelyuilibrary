/* Applies the saved or OS theme before first paint. Loaded in <head> without defer. */
(function () { var t = null; try { t = localStorage.getItem('kit-theme'); } catch (e) {} document.documentElement.setAttribute('data-theme', t || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')); })();
