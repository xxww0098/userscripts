// ==UserScript==
// @name         跨平台商品主图下载
// @namespace    local.multi-platform.main-image-download
// @version      1.7.9
// @description  批量下载 Temu、Amazon、Wildberries、Ozon、Pinterest、花瓣、小红书，以及 tulai 支持的网页图片
// @license      LicenseRef-MITNC-1.0
// @updateURL    https://cdn.jsdelivr.net/gh/xxww0098/userscripts@main/main-image-downloader.user.js
// @downloadURL  https://cdn.jsdelivr.net/gh/xxww0098/userscripts@main/main-image-downloader.user.js
// @match        https://*/*
// @match        http://*/*
// @noframes
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        unsafeWindow
// @connect      kwcdn.com
// @connect      media-amazon.com
// @connect      ssl-images-amazon.com
// @connect      images-amazon.com
// @connect      wbbasket.ru
// @connect      geobasket.ru
// @connect      wbcontent.net
// @connect      ozone.ru
// @connect      ozonusercontent.com
// @connect      pinimg.com
// @connect      huaban.com
// @connect      huabanimg.com
// @connect      xhscdn.com
// @connect      xiaohongshu.com
// @connect      360buyimg.com
// @connect      alicdn.com
// @connect      yzcdn.cn
// @connect      yiwugo.com
// @connect      hdslb.com
// @connect      sinaimg.cn
// @connect      zhimg.com
// @connect      byteimg.com
// @connect      douyinpic.com
// @connect      pximg.net
// @connect      staticflickr.com
// @connect      imgur.com
// @connect      ebayimg.com
// @connect      slatic.net
// @connect      geilicdn.com
// @connect      qpic.cn
// @connect      bdimg.com
// @connect      googleusercontent.com
// @connect      bing.net
// @connect      baidu.com
// @connect      bcebos.com
// @connect      twimg.com
// @connect      cdninstagram.com
// @connect      fbcdn.net
// @connect      yximgs.com
// @connect      appsimg.com
// @connect      poizon.com
// @connect      suning.cn
// @connect      ltwebstatic.com
// @connect      susercontent.com
// @connect      pddpic.com
// @connect      mi-img.com
// @connect      nipic.com
// @connect      huitu.com
// @connect      temu.com
// @connect      amazon.com
// @connect      wildberries.ru
// @connect      ozon.ru
// @connect      pinterest.com
// @connect      image.baidu.com
// @connect      pic.sogou.com
// @connect      image.so.com
// @connect      bing.com
// @connect      google.com
// @connect      ebay.com
// @connect      1688.com
// @connect      taobao.com
// @connect      tmall.com
// @connect      jd.com
// @connect      dangdang.com
// @connect      you.163.com
// @connect      mobile.yangkeduo.com
// @connect      suning.com
// @connect      weidian.com
// @connect      youzan.com
// @connect      vip.com
// @connect      mogujie.com
// @connect      wsy.com
// @connect      mytx.cn
// @connect      aliexpress.com
// @connect      alibaba.com
// @connect      shopee.sg
// @connect      etsy.com
// @connect      shein.com
// @connect      lazada.sg
// @connect      shopping.yahoo.co.jp
// @connect      dhgate.com
// @connect      made-in-china.com
// @connect      lightinthebox.com
// @connect      jjshouse.com
// @connect      b2b.baidu.com
// @connect      dewu.com
// @connect      goofish.com
// @connect      haohuo.jinritemai.com
// @connect      xiaomiyoupin.com
// @connect      ymatou.com
// @connect      vvic.com
// @connect      zcygov.cn
// @connect      wellco.ca
// @connect      spoonflower.com
// @connect      muji.com
// @connect      qzone.qq.com
// @connect      weibo.com
// @connect      bilibili.com
// @connect      douyin.com
// @connect      kuaishou.com
// @connect      tiktok.com
// @connect      x.com
// @connect      facebook.com
// @connect      instagram.com
// @connect      tumblr.com
// @connect      tieba.baidu.com
// @connect      mp.weixin.qq.com
// @connect      zhihu.com
// @connect      baijiahao.baidu.com
// @connect      toutiao.com
// @connect      blog.sina.com.cn
// @connect      szwego.com
// @connect      onlyfans.com
// @connect      pixiv.net
// @connect      flickr.com
// @connect      douban.com
// @connect      tuchong.com
// @connect      artstation.com
// @connect      behance.net
// @connect      500px.com
// @connect      500px.com.cn
// @connect      duitang.com
// @connect      yupoo.com
// @connect      deviantart.com
// @connect      zcool.com.cn
// @connect      cnu.cc
// @connect      rajce.net
// @connect      35photo.pro
// @connect      furaffinity.net
// @connect      1x.com
// @connect      unsplash.com
// @connect      pexels.com
// @connect      live.photoplus.cn
// @connect      plusx.cn
// @connect      mihuashi.com
// @connect      dp.pconline.com.cn
// @connect      gooood.cn
// @connect      archdaily.com
// @connect      houzz.com
// @connect      wikiart.org
// @connect      imdb.com
// @connect      mtime.com
// @connect      ctrip.com
// @connect      fang.com
// @connect      dianping.com
// @connect      zol.com.cn
// @connect      autohome.com.cn
// @connect      issuu.com
// @connect      gome.com.cn
// @connect      qyer.com
// @connect      blog.163.com
// @connect      moko.cc
// @connect      sizuo.com
// @connect      dribbble.com
// @run-at       document-idle
// ==/UserScript==

(() => {
  'use strict';

  if (typeof window !== 'undefined' && window.top && window.self && window.top !== window.self) return;

  const currentLocationUrl = new URL(location.href);
  if (!/^https?:$/i.test(currentLocationUrl.protocol)) return;
  const host = currentLocationUrl.hostname;
  const isTemu = /(^|\.)temu\.com$/i.test(host);
  const isAmazon = /^(?:www\.|smile\.)?amazon\.(?:com|ca|co\.uk|de|fr|it|es|nl|se|pl|co\.jp|in|sg|ae|sa|eg|ie|co\.za|com\.(?:mx|br|au|be|tr))$/i.test(host);
  const isWildberries = /^(?:www\.)?(?:wildberries\.(?:ru|by|kz|am|uz|kg)|wb\.ru)$/i.test(host);
  const isOzon = /^(?:www\.)?ozon\.(?:ru|by|kz|com|uz|am|kg)$/i.test(host);
  const isPinterest = /(^|\.)pinterest\.com$/i.test(host);
  const isHuaban = /(^|\.)huaban\.com$/i.test(host);
  const isXiaohongshu = /^(?:www\.)?xiaohongshu\.com$/i.test(host);
  const brandIcons = {
    huaban: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDEiIGhlaWdodD0iNDIiIHZpZXdCb3g9IjAgMCA0MSA0MiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzM1ODNfMTcwNzQpIj4KPHBhdGggZD0iTTAuMTUwODc5IDExLjIyOTNDMC4xNTA4NzkgMjcuODkyNCAxMy42NzY2IDQxLjQwMTkgMzAuMzU1NyA0MS40MDE5SDQxLjAwMDFWMzAuNzcwN0M0MS4wMDAxIDE0LjEwNzUgMjcuNDc0MyAwLjU5ODAyMiAxMC43OTUzIDAuNTk4MDIySDAuMTUwODc5VjExLjIyOTNaIiBmaWxsPSJ1cmwoI3BhaW50MF9saW5lYXJfMzU4M18xNzA3NCkiIGZpbGwtb3BhY2l0eT0iMC42OCIvPgo8cGF0aCBkPSJNMTcuNTM5OSAzMi40NzYxQzMwLjQ4MTQgMzIuNDc2MSA0MC45NzY4IDIxLjcyMzMgNDAuOTc2OCA4LjgyNzQxVjAuNTk4MDIySDMyLjcxNzFDMTkuNzczOCAwLjU5ODAyMiA5LjA4NjkxIDExLjA1NDkgOS4wODY5MSAyMy45NDg5VjMyLjQ3NjFIMTcuNTM5OVoiIGZpbGw9InVybCgjcGFpbnQxX2xpbmVhcl8zNTgzXzE3MDc0KSIvPgo8L2c+CjxkZWZzPgo8bGluZWFyR3JhZGllbnQgaWQ9InBhaW50MF9saW5lYXJfMzU4M18xNzA3NCIgeDE9IjMyLjA4MTMiIHkxPSI5LjQyMzMxIiB4Mj0iOC44NzQxNSIgeTI9IjMyLjU5NTYiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0ZGMjg0QiIgc3RvcC1vcGFjaXR5PSIwLjc2Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0ZGMjg0QiIgc3RvcC1vcGFjaXR5PSIwLjI0Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxsaW5lYXJHcmFkaWVudCBpZD0icGFpbnQxX2xpbmVhcl8zNTgzXzE3MDc0IiB4MT0iNDAuOTk5MSIgeTE9IjAuNTk4MDIzIiB4Mj0iOS40NDA5MSIgeTI9IjMxLjk4MDQiIGdyYWRpZW50VW5pdHM9InVzZXJTcGFjZU9uVXNlIj4KPHN0b3Agc3RvcC1jb2xvcj0iI0ZGMjg0QiIgc3RvcC1vcGFjaXR5PSIwLjg0Ii8+CjxzdG9wIG9mZnNldD0iMSIgc3RvcC1jb2xvcj0iI0ZGMjg0QiIgc3RvcC1vcGFjaXR5PSIwLjE2Ii8+CjwvbGluZWFyR3JhZGllbnQ+CjxjbGlwUGF0aCBpZD0iY2xpcDBfMzU4M18xNzA3NCI+CjxyZWN0IHdpZHRoPSI0MC44NDkyIiBoZWlnaHQ9IjQwLjgwMzkiIGZpbGw9IndoaXRlIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgwLjE1MDg3OSAwLjU5ODAyMikiLz4KPC9jbGlwUGF0aD4KPC9kZWZzPgo8L3N2Zz4K',
    xiaohongshu: 'data:image/x-icon;base64,AAABAAEAICAAAAEAIACoEAAAFgAAACgAAAAgAAAAQAAAAAEAIAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQSf/JkEn/61BJ//xQSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf/8UEn/61BJ/8mAAAAAEEn/yZBJ//vQSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En/+9BJ/8mQSf/rUEn//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En/61BJ//xQSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf/8UEn//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///Qyn//0Mp///Jwv//9fT//4V0//9BJ///QSf//0Ip//+hlf///v7///7+//97af//19H///7+///+/v///v7///7+///+/v//dGL//0En///x7///5eL//0En//+Pf///8/L//+jl//9pVP//QSf//0En//9BJ///QSf//0Ur///EvP//VD3//7Cl////////0sz//0En//9VPv//rKH//1E6///v7f//5+T//8G5//95Z///5+T//+/t////////8vH//+fk//9uW///QSf///Hw///m4///QSf//6WZ//++tf///////7mw//9BJ///QSf//0En//9BJ///i3v///////9sV///Qij////////X0v//QSf//5qM///6+f//VD3//2NO//+ekf//n5L//0oy//9BJ///fmz///////+bjv//QSf//0En//9BJ///8fD//+bj//9BJ///QSf//1lC////////wLj//0En//9BJ///QSf//0En//+Vh////////5aH//9CKP///////9fS//9BJ///wrr///////9YQf//l4n/////////////moz//0En//9+bP///////5uO//9BJ///QSf//0En///x8P//5uP//0En//9BJ///Y07////////AuP//QSf//0En//9BJ///QSf//35t////////qp7//0Io////////19L//0En///V0P///v7//0Qq//9QOP//9/b//9rV//9JMP//QSf//35s////////m47//0En///Cuf//8e////7+///9/f//8e////Hv///5+P///////7Sq//9BJ///QSf//0En//9BJ///cFz///////+5sP//Qij////////X0v//QSf//+Tg///z8v//Qyn//35t///V0P///////2xY//9BJ///fmz///////+bjv//QSf//8S8///08////v7///39///29f////////r5///X0f//XUf//0En//9BJ///QSf//0En//9hS////////8jB//9CKP///////9fS//9BJ///8vD//+Xi//9VPf///v7/////////////yMD//0En//9+bP///////5uO//9BJ///QSf//0En///x8P//5uL//2dS////////rKH//0En//9BJ///QSf//0En//9BJ///QSf//0sz//+gk///inr//0Io////////19L//0En//+ekf//jX7//0En///Kw////////6OX//+ekf//eWb//7+2////////zcf//4Fw//9NNf//oJP///j3///y8P//t63///////+xpv//nY///15I//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///Qij////////X0v//QSf//0En//9BJ///QSf//29c////////qZ3//0En//+ilv//////////////////wLj//1lD////////////////////////9/b//3dl///+/v//tav//0En//9BJ///QSf//0En//9BJ///QSf//0En//9CKP///v3//9bR//9BJ///QSf//0En//9BJ///QSf//9HL///08///Tzf//2RP//+Hd///h3f//4d3//9wXP//SjH//4d3///29f//7+3//4Ny//9WP///QSf//3Vi//9VPv//QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//FBJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ//xQSf/rUEn//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En/61BJ/8mQSf/70En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ//vQSf/JgAAAABBJ/8mQSf/rUEn//FBJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ///QSf//0En//9BJ//xQSf/rUEn/yYAAAAAwAAAA4AAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAcAAAAM=',
    pinterest: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA1MDAgNTAwIj48cGF0aCBmaWxsPSIjZTYwMDIzIiBkPSJNMTU3LjIsNDgxLjhjLTMuMS0yOC40LTAuOS01NS42LDUuMy04MS45bDI1LTEwNy43Yy00LjEtMTMuMS03LjItMjguMS03LjItNDMuMWMwLTM1LDE2LjktNjAsNDMuNC02MCAgICBjMTguNCwwLDMxLjksMTIuOCwzMS45LDM3LjVjMCw3LjgtMS42LDE2LjYtNC43LDI2LjZMMjQwLDI4OS4yYy0yLjIsNi45LTMuMSwxMy40LTMuMSwxOS4xYzAsMjUsMTkuMSwzOS4xLDQzLjQsMzkuMSAgICBjNDMuNCwwLDc0LjQtNDUsNzQuNC0xMDMuM2MwLTY1LTQyLjUtMTA2LjUtMTA1LjMtMTA2LjVjLTcwLDAtMTE0LjQsNDUuNi0xMTQuNCwxMDljMCwyNS42LDcuOCw0OS40LDIzLjEsNjUuNiAgICBjLTUsOC40LTEwLjMsMTAtMTguNCwxMGMtMjUsMC00OC44LTM1LjMtNDguOC04My4zYzAtODMuMSw2Ni42LTE0OS4yLDE2MC0xNDkuMmM5OC4xLDAsMTU5LjcsNjguNCwxNTkuNywxNTIuNiAgICBjMCw4NC45LTYwLDE0OC42LTEyNC43LDE0OC42Yy0yNS42LDAtNDguMS0xMC45LTYzLjgtMzAuNmwtMTIuOCw1MS45Yy02LjksMjYuOS0xNy4yLDUyLjItMzMuOCw3Ni42ICAgIGMyMy40LDcuMiw0Ni42LDExLjMsNzQuNCwxMS4zYzEzOC4xLDAsMjUwLjEtMTExLjgsMjUwLjEtMjQ5LjhTMzg4LjEsMC4xLDI1MCwwLjFTLTAuMSwxMTEuOS0wLjEsMjQ5LjkgICAgQy0wLjEsMzU0LjUsNjQuNCw0NDQuNiwxNTcuMiw0ODEuOCIvPjwvc3ZnPg==',
    temu: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAMAAADDpiTIAAAANlBMVEVHcEz/bQD/bQD/bQD/bQD/bQD/gAD/////oEH/smn/xI3/+PD/0qj/3b3/kx//7+D/59D/bQDFFnoDAAAABnRSTlMA6R7GTJG1Qsu6AAAR0ElEQVR4XuzYQQLCMAhE0QwMB+D+l3WtbrS1tWn+uwIEhoxNwq7KlNR/BkmZVXaMU4Qr1RcEZR3dBa7sS0OWj6u+egLQET0QM1Ufqhi/5OzJIE35d6IFKD8tENkTQ8bYpXpyqLGd1dODvPjzR7H9SQJrj3+Y8f8N1kD2zSBZ/x8gCFB/OiDUtwQF9X9DBzD/2QLkf24B6k8H8P/Dj5D79uDFDwAEAeAZMYAAQAwgABAD1IuAWACvWALR6+ES4ALgEiABkgMZAIwAP9izgyQEYRgMo5amoKAOvf9l5QLuXPm/t2b5TZMJMwyV/QDQwx8AKvsBoIffAFiyj4CM7L8AtPAVkDIBzAATwAyoGYrKngCM7CsQPfwKxGIFsASMGYthBbAEtBmLFr4DsmTvgFR2AJQ7YLaRHoAA+gxGzw6Ann0GoCUHgAC4zZ9BAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAAQgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASwbpfjfO2P9esn9/15HtvlPf+NAD7sndma5CgOhedKSGJ//5edqe7p8lfZdgoQBESkzm06cRj/HInFENxvZU43gHC+rii1U4n4Ius4JTQAwP2hgl+qKLpL3RaA/2cnn8kAeNUvA0j4jRLAOwDA7osKXBdAdF8UBsvOdOT7/yUeQAAoFO9klUBwOADZ/Uu/3xXdPOMwW+E4E/hFt4yAEBRlZYaDAQB3o3CZw7+Ew96SDyOALjh9hz9hdN0qeCwA5O4Ur+zwq2i8ZA+nBYBLJdUmYXFDyngoAOxuFb75S5vQuQ0EKJ6cqyyIblgRjgQguHsxPT1HV/s6JwrIsa+IeJJ3GtE7AeCenrXUFkFW4KOQyvp8kupKqQhvBIBTOUAUWsF+5d4MF4pTK8PpOYCsoCwV6hHCXj4huwnycHgvQBaP1q4cQvTSg49CTqMn4DAAkusUtiaAZwcBLziU0P73EvCf9TWhsvAs1cB+QWeYLm6ayk4A9Flg1JfIdb+o7+cFN1HhLADS7AhAehNZL+7yOHRTRUcBUKPrUFaY60mDAaWnhYJ3U+XhKADSXAPITU1gt9x3EgKAXmEvAIrni5PGFVLdK+ihHNx0paMAqHmed+HMEbGEUNcIewwquukqZwEAflYAgDyvM0FZYZYqn2LJAPRKGwDQt1uaOLDMLROvywgIHc/JblxeyAJOAaDynFabpqWTUITrFBLHdVAwgGuVKzxPEHtKf19xb4qgBGBHEABFvXbOvUIWOp5Lhz9BdEcPYs3B9ykWnQVApRmzQDTQG5ZTCXx1J8DL0SKK0GephMMAgBkGkCdNjqNfPH2YOkKdlMXLAES5OvcDUKN+DJDmLI+AIJC3OullmZUi5pNRAgA3AKCy79CaAejyAGB9l0mJKsqXerEsloyRDgMA1X1AcANi+KMIiuq2ou8FtlwKUjhBadg5fBwA5IYU8G8GALkIdfmaeFdaLk1CA89iwygfBwC7UfmcsyL7nDz2zS2XslBzJDYMfxgArM4B2K1RqdPVMULVYBNR+vO94CwAvJO0CwB6cZ+37VL4bgLEg1DCeQCgfiAouSXyL+4FxjYAuD4T4KElNUofNxRc3sQAKrdznpq4hPj8/Y8XAPigySBwCxRfPReYGs2CHr4ZL9jYN8KDAEhzlgPg/gCg7wTcP5JsiEAcAhM0WysdBECZtCKU3uL9Q0efg5TeFNw7AEDTPgtDf8LCGY1RcTvSpKtZPgYA8IrPguRPaBW5Ib5+PRh1XIsq1MI7rgou/dXLoOgALFHp8JygATT5twAAFe9ENIGM46lh2LEkHLoaByriYTwFgKzIyoSdVDyD4KKKeLMk4/Gd6TGPZ1blEAB4RbPEUPI/eyQWXQawcypQBsBFGN1Oyp8BACxPzN2owosiQPbPvux7ljRcAnayzgAguk5lxSBTn/xLIsCfUSqM0Mvp6+v3rkFwAgC4PDfnw3qB+eYeV67HY/6YGeH3zvrXHc4HAPzy5KxsnAeQiccv9UCaAOmF2jwQAF7+XsApBHW6yr2bsQDACqX9AKT11kxOIV5sABfK6R6A5BYK9wNQ1k/RRKdQrpMF/uk5/C0A6BaKtgNA61smaBvJXPFj6fH2hvTRAIBfH77oqOUg+Fw4vx4A3g1AeMFK3eJ0SmsDwCW6BYA/GQBcb1/6JCqs7QFcwlsAgluosBmA/IKlOuy0gjpN8bsEE14PQNwLAL8AX/C7fFLuj6QWAKJbqLIVAHhFL5bOWRUIRQD4FoDiFipvBaC84ufnvd8FSN9uyAB4t1I7AaA1SSwggZBmDoKGlGqTAIlDjAzfPi49fBtHPwQAmIE23GMVBAMYiTXJNx3qlDj6m4MqIQrh9+cBEJZksfjn6Vs0LVeihqgD9PWhPF1YysML+Q6A/KEAJDdF+JBX5DS19hKLiSdQvEU03R/1xlUA4POSwCVge3gyTGroZ/pSSvZOlpcSQgx9W3VmEAD49HEAcpPEj+0lVJi6gubZAYCywrmEHOAz5wLATVN6BKvEb9DHseOY/c2zsFdgKwKAH7keIC4bzAqjxyijHxoTgjAv9PpbODrxOnRJ2BqqBy0zjB7LmUF4/boJxnt3CMelAHoA8sLvt2W6aNSXCsyZzOBv4yJPby1nbRCx/gSslAcHdiF3vTfMinYnADC5uRy2TRwvntSGKFw9MjjhSXB/9QbVcD3OayyAPgSA2NPLzINoFhDcQj+3mJ4ILSfMBZ/vAHIYkMMeNNu/nx938YlnOOSjgPNzAJmyMjRDkZMcK/S2S4KhbR8EOr8XIGcCDAMjlDTvAUi+dxG4nOabGwFIy/oysk8XxnsIADne1hTM+/3UEBl9fQUBce/Jocm7SfIobBRyJx8DEyKmX0Ik4lCeKipNBBibwk99AQGxbgBA24mSm6dioF58/fq8PKe2JXIv2ACRDzg+PhWnVsYqCigP05WEMyW7FKFxt/TrOqljo6+2rYtCUflEnlpvFEdK/z5fxDL9x7oLgOaApniwnQDIb0ZWEWpUZwMBZQvjjjIZ2qfIcdJjPJ83uh2ASyl4hTv3CLi0OktAaCwTOfpZbQ6bugqJ4rAP+MhCtW3ZIqbfBuIgxYAhy8bSixYkJA4x+8eVR52LpFjkDtKAQKBw606h7W6aA4KONw75qX0o7REAUkJEpH+Eqb3E3/+F9UDpAdC7qY+MkyiGRMQhhPg/hcBMCFBNegD074VDLF9A8DkGpgT1Q2QAyIK/lOCX6pEyAEwGgMkAMBkAJgPgR8oAMBkAJgPAZACYDACTAWAyAEwGgMkAMBkAJgPAZACYDACTAWAyAEwGgMkAMBkAJgPAZACYDACTAQAJlUog3iKtLL4CpOtSbT2khvsl+SK5gCMAwOimKOIzYFRWFH+JirRlhSwI3l0q9A0DwNn9UmaBAalCMsNuAKC4acpp5YY6rkDzJoQ84eQcTy2XUh0QeeGnftZWsWHxRpQ8Y/M1at/BM/btOCYXsBEAdJNFwvtfQAALVyo2TA0tZ1lE7SE9ZR8A4Nfve02LT9bBKcdM52aeudtt5AK2ARDcdJW1jMVmhsPIS5GBA+GioVPa0iYAwC0QCrwrBc0GgwMBQG6cYQVrYRMA7BYorD1lh4WtgoeCQG4/y8e7AQuQC9gDQFl//BEsDjEgoyiL2x0nrTEb3AOAdysEa09ZkutTrtbxMkhx5JNQwAYA3DsDcJWvDQJZfRYmawHgqpABoAsC7H4sANmtUF0KgO8BwKEmAHw+AMEtUFkLQBAA6A4C+QcDgG6B6KVjzag9kIvdRwGwPwZ4WAqA72UYpQDwowEgN1281mRIAKA3COTPAmB/FlDWRpnYH8WCEAB+NgA1uqkqsBSAMpLGoBAAPgeA/R4QYWmeGYQ8tjsIZAPgOjRQr4LCC1IXP1Z++C4AGAC1AoV4K3ereKtA0N7TzFGQUHwnYPgUAAyAkcki0A81cJ0lVBxqnncBYACE9QDI92P3uQCYA8hBILkPBsAcQA4C+YMBMAeQkWP3uQCYA8hBILkPBsAcQA4C+YMBMAeQ78nucwEwB5CDQHIfDIA5gBwE8g8EwBzgwo7d5wJgDiAHgeQ+GABzADkI5B8IgDnAdV92nwuAOYAcBJLbDoABkEO7GKHfYeJjEHgMACWsAcAA0CtALwDP20bwIxp8KgAGgPPUCUA/eFT3AWAAyOLeJJM7TaYeDYAB4KgTgJp7O4hH5wAGgINOAKCvd3C6AxgAoROASl0B5nQHMAAcdAJQY8cHR+c7gAFAvQCAb0frfAcwAEIvABXbyTrfAQyA2A1ADc3lnu8ABkDpBwByUw/wAx3AHKB56h/reziAAcADAFRuLPV8BzAAsB8AeTvcXOt7OIAB4Gs/AHJfEOqbOIABwGMAVBJ6gO/hAAZAHl5yFsS88nwHMAA8DAMAWSj0fAcwAHxSLDpNQlp5vAMYABFUq47ZCVdtdwAyAL5RSNpl50XIKrQOEPqO6TEAIrYLJnx3AC0H3IWPAcC+CwgNxkvNr0YGrmg35kT7MmgtADXI7yyMA+Brs8orADAHEM9I9TBmzuCUdaL4f3MATflJ9NygAECwcDVA5gB6wNKFs/M4nJ55HdGkCCHmALryIdx/aiY7gBzDvW57/rgaAHOAa1fsQKDpoAVVDAAn14c5wIby2x2AXPcd5f8mc4CtAMgOIE8sgKJGHRwOgDmA/A7jOGPO19MBMAeQT1mi4QzAhTcCwByAxg8pLe5e+EYAmAOAe1CGwRPafH0jAMwBauwjQP6/8AMBgF4d4ADyEgeP9VFQ3JPSDwBAr8JwiANUP7CdFUmfvBkAsgLsdgB5obm/4xTIu2ehAdAqn/Y7gPytSaH059uPwnp3A0BBwA4HqOQklcjMxByKk4QGQIc8bHSAS3nNN88GgKywwQGWYg0GQJ9gvwNc1+pFtU8GAO9zAH0Q0JNqAMQjHKCCX7HrjSwDwJ/hADU5vTIYAP3a4ACL0PZQ3xKA+qEAcGc3HfXt/3QAin7yMi0OATBvupk6AajJO4UK1OMBCPqRC1icBNZ5nSvsDnhQVL2Z8wHACZVbnEby7eO00RUYyNN51MewvgMA1eszF9owFhwVhteJeyqKec3zASCFda2xAG4pP9UhwdBUHWXXqZhqfRMAary1xH1pYGkpn+fx3uTUlBWv/3AAoOi7Lug0km+P8+bXwmC+g9GJutaLvBMAFaK+64LezVGBhvJDVYhH810gmYHMgvfvBUA2OE+jFIVJhwfKlGasKmF+2ppMVuL4iHq5vkndAIBSyCX7EjRVCxSzV0i6PXDxzuWAVS0Mvxgog60VEnGIJfu/UPA+x8CE8F927K0GoiAEomDPSwD+zW5yPexXV2k4AcL8U6YaAhAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAASAABIAAEAACQAAIAAEgAASAABAAAkAACAABIAAEgAAQAAJAAAgAAZA1xVjFASAAVs4U43QHwMmbYrzuAHi5U4zbHQA3e4qxkzW1WEnO1OIkeVOLl+ROLW6SPbXYaT4COEnzEcBLmo8Abj5rKrESO8AGqN0B3KR8B9gAdoAN0PoLYufT/AvyBeo9A7mJEWAAGAEGQOMI4NeeHdw4EMMwFJUsqYDtv9k9LXzIYYEgCWbi91sQTVJyRbAABsACGMDhtwA3gBPPgZh44LwfAb8AeqAGKAQEgE3ABvDHOqkG2ADUAAVADVAA1AAFgALMf7O+WAGoFZvjVgHknj8FmL8U4P8UYP52Af3fRcj955H+oiqI7NgoAuJfDLB/McD+mYDnrwlI///o20oA1bEhAeMnAeN/ljU32giQs+Ll9D00gJyON9Fz8SxATcdbWT11SSdA1vSKz9A9U5UXUAIyq2b6ydn/AjcPOBg4calcAAAAAElFTkSuQmCC',
    amazon: 'data:image/x-icon;base64,AAABAAMAMDAAAAEAIACoJQAANgAAACAgAAABACAAqBAAAN4lAAAQEAAAAQAgAGgEAACGNgAAKAAAADAAAABgAAAAAQAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABi/y8AY/+EAGL/xgBi//AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/8ABi/8YAY/+EAGL/LwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY/8fAGL/pABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/6QAWv8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABj/00AYv/wAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/wAGH/TAAAAAAAAAAAAAAAAAAAAAAAAAAAAGP/TQBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBh/0wAAAAAAAAAAAAAAAAAY/8fAGL/8ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//AAYP8gAAAAAAAAAAAAYv+kAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv+kAAAAAABi/y8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/LwBj/4QAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGP/hABi/8YAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/xgBi//AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/8ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//0CJ//+Asf//gLH//4Cx//9Aif//QIn//0CJ//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx//+Asf//v9j/////////////////////////////////////////////////////////////v9j//4Cx//9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//////////////////////////////////////////////////////////////////////////////////////////////////v9j//4Cx//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//gLH/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////gLH//wBi//8AYv//AGL//0CJ//+/2P//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx//////////////////////////////////+/2P//gLH//4Cx//9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//0CJ//9Aif//gLH//7/Y//+/2P///////////////////////7/Y//9Aif//AGL//wBi////////gLH//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//9Aif////////////////////////////+Asf//QIn//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//0CJ//+Asf//v9j/////////////gLH//wBi//+Asf///////4Cx//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//0CJ//////////////////+Asf//gLH//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//0CJ//+/2P///////0CJ//8AYv////////////8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn/////////////v9j//4Cx//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//wBi//8AYv//v9j///////+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv////////////+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx//+Asf//QIn//0CJ//+Asf//v9j///////+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//gLH//0CJ//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx//////////////////////////////////9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//4Cx//+/2P//gLH//4Cx//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/8ABi/8YAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/xgBj/4QAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGP/hABi/y8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/LwAAAAAAYv+kAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv+kAAAAAAAAAAAAXf8eAGL/8ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//AAWv8fAAAAAAAAAAAAAAAAAGP/TQBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBh/0wAAAAAAAAAAAAAAAAAAAAAAAAAAABj/00AYv/wAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/wAGH/TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAY/8fAGL/pABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/6QAWv8fAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABi/y8AY/+EAGL/xgBi//AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/8ABi/8YAY/+EAGL/LwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPwAAAAAPwAA8AAAAAAPAADgAAAAAAcAAMAAAAAAAwAAgAAAAAABAACAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAQAAgAAAAAABAADAAAAAAAMAAOAAAAAABwAA8AAAAAAPAAD8AAAAAD8AACgAAAAgAAAAQAAAAAEAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaP8WAGL/gABi/9AAYv/8AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//ABi/9AAYv+AAGj/FgAAAAAAAAAAAAAAAAAAAAAAAAAAAGD/WgBi//MAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/zAGD/WgAAAAAAAAAAAAAAAABg/1oAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGD/WgAAAAAAaP8WAGL/8wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/zAGT/FwBi/4AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv+AAGL/0ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9AAYv/8AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//0CJ//9Aif//gLH//4Cx//+/2P//gLH//0CJ//9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx/////////////////////////////////////////////////////////////7/Y//9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//4Cx//////////////////////////////////+/2P//gLH//7/Y//+/2P//v9j///////////////////////+/2P//QIn//wBi//+Asf//gLH//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx//////////////////+Asf//gLH//0CJ//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//9Aif//v9j/////////////gLH//wBi////////QIn//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf///////4Cx//+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//0CJ//+/2P//QIn//4Cx//+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//gLH///////+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//0CJ//9Aif//v9j///////8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//v9j/////////////gLH//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//wAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/8AGL/0ABi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9AAYv+AAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/gABo/xYAYv/zAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//MAaP8WAAAAAABg/1oAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGD/WgAAAAAAAAAAAAAAAABg/1oAYv/zAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL/8wBg/1oAAAAAAAAAAAAAAAAAAAAAAAAAAABo/xYAYv+AAGL/0ABi//wAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/8AGL/0ABi/4AAaP8WAAAAAAAAAAAAAAAA4AAAB8AAAAOAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAABwAAAA+AAAAcoAAAAEAAAACAAAAABACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABi/2AAYv/WAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9YAYv9gAAAAAABi/2AAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/2AAYv/WAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv/WAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//v9j//7/Y//+/2P//v9j//0CJ//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//4Cx////////gLH//4Cx//+Asf//QIn//4Cx//+/2P//gLH//0CJ//9Aif//AGL//wBi//8AYv//QIn//7/Y//+Asf//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//+Asf//QIn//4Cx//8AYv//AGL//0CJ//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//QIn//4Cx//9Aif//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9YAYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9YAYv9gAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv9gAAAAAABi/2AAYv/WAGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi//8AYv//AGL//wBi/9YAYv9gAAAAAIABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIABAAA=',
    wildberries: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzgwMTBfNzc2KSI+CjxtYXNrIGlkPSJtYXNrMF84MDEwXzc3NiIgc3R5bGU9Im1hc2stdHlwZTphbHBoYSIgbWFza1VuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeD0iMCIgeT0iMCIgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4Ij4KPHBhdGggZD0iTTAgMTMuNjUzM0MwIDguODc0MjIgMCA2LjQ4NDY2IDAuOTMwMDc4IDQuNjU5MjhDMS43NDgyIDMuMDUzNjMgMy4wNTM2MyAxLjc0ODIgNC42NTkyOCAwLjkzMDA3OEM2LjQ4NDY2IDAgOC44NzQyMiAwIDEzLjY1MzMgMEgzNC4zNDY3QzM5LjEyNTggMCA0MS41MTUzIDAgNDMuMzQwNyAwLjkzMDA3OEM0NC45NDY0IDEuNzQ4MiA0Ni4yNTE4IDMuMDUzNjMgNDcuMDY5OSA0LjY1OTI4QzQ4IDYuNDg0NjYgNDggOC44NzQyMiA0OCAxMy42NTMzVjM0LjM0NjdDNDggMzkuMTI1OCA0OCA0MS41MTUzIDQ3LjA2OTkgNDMuMzQwN0M0Ni4yNTE4IDQ0Ljk0NjQgNDQuOTQ2NCA0Ni4yNTE4IDQzLjM0MDcgNDcuMDY5OUM0MS41MTUzIDQ4IDM5LjEyNTggNDggMzQuMzQ2NyA0OEgxMy42NTMzQzguODc0MjIgNDggNi40ODQ2NiA0OCA0LjY1OTI4IDQ3LjA2OTlDMy4wNTM2MyA0Ni4yNTE4IDEuNzQ4MiA0NC45NDY0IDAuOTMwMDc4IDQzLjM0MDdDMCA0MS41MTUzIDAgMzkuMTI1OCAwIDM0LjM0NjdWMTMuNjUzM1oiIGZpbGw9IiNGRjAwMDAiIHN0eWxlPSJmaWxsOiNGRjAwMDA7ZmlsbDpjb2xvcihkaXNwbGF5LXAzIDEuMDAwMCAwLjAwMDAgMC4wMDAwKTtmaWxsLW9wYWNpdHk6MTsiLz4KPC9tYXNrPgo8ZyBtYXNrPSJ1cmwoI21hc2swXzgwMTBfNzc2KSI+CjxyZWN0IHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgZmlsbD0iI0ZGMDBGRiIgc3R5bGU9ImZpbGw6I0ZGMDBGRjtmaWxsOmNvbG9yKGRpc3BsYXktcDMgMS4wMDAwIDAuMDAwMCAxLjAwMDApO2ZpbGwtb3BhY2l0eToxOyIvPgo8cGF0aCBkPSJNMzUuNjU4NyAxNy43NDI2QzM0LjA1ODcgMTcuNzQyNiAzMi42MTM3IDE4LjIyMzcgMzEuMzggMTkuMDQ3MVYxMS41MzIySDI3Ljk2NjlWMjUuMzkxM0MyNy45NjY5IDI5LjYwNzggMzEuNDE3NSAzMy4wMDEgMzUuNjQgMzMuMDAxQzM5Ljg2MjQgMzMuMDAxIDQzLjM1MjIgMjkuNjI4MSA0My4zNTIyIDI1LjM1MjNDNDMuMzUyMiAyMS4wNzY1IDM5LjkzOTEgMTcuNzQyNiAzNS42NTg3IDE3Ljc0MjZaTTIwLjE2OTUgMjYuMzcwNEwxNy4wNDYxIDE4LjI4MTNIMTQuNjU1NEwxMS41MTMzIDI2LjM3MDRMOC4zNzExNSAxOC4yODEzSDQuNjQ3OTVMMTAuMTQzMyAzMi41MDQ2SDEyLjUzNEwxNS44MzEyIDI0LjAzMjdMMTkuMTQ3MSAzMi41MDQ2SDIxLjUzNzhMMjcuMDE0NCAxOC4yODEzSDIzLjMxMTdMMjAuMTY5NSAyNi4zNzA0Wk0zNS42NDE3IDI5LjYwOTVDMzMuMzI3NyAyOS42MDk1IDMxLjM4IDI3Ljc2OTcgMzEuMzggMjUuMzcyN0MzMS4zOCAyMi45NzU2IDMzLjIxMTggMjEuMTU2MSAzNS42NjA0IDIxLjE1NjFDMzguMTA5IDIxLjE1NjEgMzkuOTQwOCAyMy4wNTM1IDM5Ljk0MDggMjUuMzcyN0MzOS45NDA4IDI3LjY5MTggMzcuOTkzMiAyOS42MDk1IDM1LjY0MTcgMjkuNjA5NVoiIGZpbGw9IndoaXRlIiBzdHlsZT0iZmlsbDp3aGl0ZTtmaWxsLW9wYWNpdHk6MTsiLz4KPC9nPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzgwMTBfNzc2Ij4KPHJlY3Qgd2lkdGg9IjQ4IiBoZWlnaHQ9IjQ4IiBmaWxsPSJ3aGl0ZSIgc3R5bGU9ImZpbGw6d2hpdGU7ZmlsbC1vcGFjaXR5OjE7Ii8+CjwvY2xpcFBhdGg+CjwvZGVmcz4KPC9zdmc+Cg==',
    ozon: 'data:image/x-icon;base64,AAABAAEAICAAAAEAIACoEAAAFgAAACgAAAAgAAAAQAAAAAEAIAAAAAAAABAAABMLAAATCwAAAAAAAAAAAAD/WwAA/14AAP9aAB//WwB+/1sA0f9bAPr+WgL/z0Ba/4kX3P99EPP/fhHx/34R8f9+EfH/fhHx/30R8v+IF97/yDxm//pZCf//XAD//1sA//9bAP//WwD//1sA//9bAP/3Vw7/ry6V/34R8Pd+EfLSfhHxgn8R8SE0AJ8AfA/uAP9MAAD/XAAz/1sAvv9bAPr/WwD//1sA//9bAP/8WgX/0UFW/4wZ2P99EPT/fhHx/34R8f9+EfH/fhHx/34R8v+FFeT/tTGK//BTHP//XAD//1sA//9bAP//WwD//1sA//9bAP/xUxr/qiqf/34R8P9+EfL7fhHxv34S8DOBE/MA00FUIPZWEb7/XAH//1wA//9bAP//WwD//1sA//9bAP/+WwH/2UVI/5Qdyf99EPT/fhHx/34R8f9+EfH/fhHx/30R8v9+EfD/nCK5/9pFRv/8Wgb//1wA//9bAP//WwD//1sA//9cAP/yVBn/qiqf/34R8f9+EfH/fhHxvn8R8B+GFeSCoCWx/MQ5bv/pTyj//FoG//9cAP//WwD//1sA//9bAP//WwD/5Esx/54isv9+D+7/fA7x/3wO8f99DvH/fQ/x/30P8f98EPP/iBfe/7szgP/xUxv//1wA//9bAP//WwD//1sA//9cAP/xUxr/piin/34Q8v9+EfH6fhHxfn4R8dF8EPT/fxHw/4wa1v+yL5D/40o1//xZBv//WgD//1oB//9jC///bxz/73VW/7dhz/+kWff/pFj1/51L9P+RNfP/iCTy/4EW8f97DfL/fg/w/50iuP/YREn/+1kI//9cAP//WwD//1sA//9cAP/vUh7/pyik/34R8P9+EfLQfhHx+H4R8f9+EfH/fRDz/30Q8/+JFtr/vjyC//h6RP//qnr//860///o2///9Ov//PX2//n0/v/59P7/9vD+//Lo/v/kzvz/zqX6/7Fw9/+SN/T/fxX0/4UT4v+xLpH/6U4p//5bAf//XAD//1sA//9cAP/xVBn/qiqf/38R8Pp+EfH/fhHx/34R8f9+EPH/fhDx/5hD9f/Rqvj/++/x///+/f///////////////////////////////////////////////////////Pr///Dk/f/No/n/n0/2/4EZ8/+QGs3/xTlt//NUFv//XAD//1sA//9cAP/yVBn/uTOE/30Q9P9+EfL/fhDx/4MZ8v+ycPb/7+H9///////////////////////////////////////////////////////////////////////////////////////27v7/z6f6/5U99v9/Ee3/nSK3/9ZETP/6WQn//1wA//9cAP/7Wgf/oiau/4UV5P+AFfP/u4H3//n0/v//////////////////////////////////////////////////////////////////////////////////////////////////////7Nz9/7Jx9/+BGPT/hRTj/7Eukv/oTiv//1sB//9bAP/3Vg7/1kJM/8Btyv/07P///////////////////////////////v//+fT+//Hk/P/33N3//93I///fzv//6d3///Ps///8+v//////////////////////////////////////+fT+/8GN+P+DHPP/fA/z/5Eczf/JPGT/9VYR//9aAP//axf//trH/////////////////////////v//7N39/8SS+f+kV/X/kDP0/6w5sP/yYCz//2kS//9sGv//fTT//5xl///Gpv//7OL///38////////////////////////////+/j//8KP+f+DG/L/fA/z/4IT6f+gJbH//FgB//+SVf//+fb//////////////////fz//9Ku+/+VPPP/fxLx/3wO8f99D/H/fhDv/6oqnf/yUxj//1sA//9ZAP//WQD//18H//92Kv//rYD//+nd////////////////////////////+vb+/7p/9/+AFPH/fhHy/30Q9P/GO2z/+bSb///////////////////////tx9j/lS7d/3sN8/9+EPH/fhHx/34R8f9+EfL/fhHw/6ornv/yVBj//1wA//9bAP//WwD//1kA//9bAv//ezL//8ut///9/P//////////////////////8ub9/55N9P99DvH/fhHx/4ge6f/dtuz///////////////////v5//yXZv/aQ0L/miG8/30R8v99EfL/fhHx/34R8f9+EfL/fhHw/6gpov/wUh3//1wA//9bAP//WwD//1sA//9ZAP//aBX//7iR///6+P//////////////////////0av6/4IZ8f9+EPH/hB3y/9a1/P//////////////////+fX//5BT//9ZAP/uUSD/sy+P/4QU5v99EPP/fhHx/34R8f9+EfH/fhDy/6Qnqv/pTyj//1wA//9bAP//WwD//1sA//9aAP//Yw7//7+b///+/v/////////////////17f7/nUr0/3wO8f+BF/L/zqb6////////////////////////rH7//1oA//9cAP/6WQn/zT5d/5Abz/99EPT/fhHy/34R8f9+EfH/fRDz/5shvP/iSjf//1sA//9bAP//WwD//1sA//9ZAP//cSL//+HQ//////////////////////+8hPj/fQ/x/4ER6f+6f/n////////////////////////h0P//cSL//1kA//9bAP//WwH/5Esz/6Mmq/9/Eu7/fRDy/34R8f9+EfH/fRHz/5Abz//QQFj/+1kH//9cAP//WwD//1sA//9aAP//q3z//////////////////////9Ks+f+CGfP/vDN6/6BJ6f/06/////////////////////7+//+/m///Yw///1oA//9bAP//XAD/9FUU/7w1ff+IFt//fBDz/34R8f9+EfH/fRDz/4YV4/+6M4L/8lMZ//9cAP//WwD//1kA//+PUv//+fX/////////////////7Mfb/50txv/5Vwr/vzyB/9Kr9/////////////////////////r4//+3j///aBT//1kA//9bAP//XAD//FoG/9dETP+XIMP/fhHx/30R8v9+EfH/fRHy/38R8P+gJbL/4Eo5//1bA///WAD//5dd///7+P//////////////////z7P/51c7//9cAP/zUxT/y2ai//Lm/f////////////////////////z7///Krf//ezH//1sC//9ZAP//WwD//1wA/+tQJP+tLJn/ghPp/30Q8/9+EfH/fhHx/30Q8/+MGdf/wjZw//VjKf//zrH///////////////////////+8l///XgT//1sA//9bAP/xVR7/25K4//n1///////////////////////////////o2///rX///3Up//9eBv//WAD//1oA//hWDP/IO2X/jRnU/30P8v99D/H/fA7x/30Q8/+WOe7/47bc///++f//////////////////+/n//5dd//9YAP//WwD//1sA//9aAP/qVjD/3Z/H//r3///////////////////////////////9/P//6+D//8Kh//+bZP//fTT//2wY//5mE//gU0n/pDS+/40u8v+hUfX/wo75/+nX/f/+/v/////////////////////////axf//axj//1oA//9bAP//WwD//1sA//9aAP/qVzP/3Z/H//n0//////////////////////////////////////////z6///y6///59r//9rF///WvP/22Nr/8OL8//jy/v///v/////////////////////////////99PP//pNZ//9aAP//WwD/0EBX//hXDv//XAD//1sA//9aAP/pVTP/zYHF/+3e////////////////////////////////////////////////////////////////////////////////////////////////////////+fT//8SJ6//HP27/+VgK//9cAP+DFOf/sC6U/+5RIP//WwD//1sA//9bAP/kSzL/s1HD/9Cp/f/48v////////////////////////////////////////////////////////////////////////////////////////Dj/f+0dff/ghnz/4IS6P+4MoX/81QW/30R8v9+EfL/nCK6/+JKN///XAD//1sA//9bAP/kSjD/oi24/6RZ9v/Pp/r/8OT9//37//////////////////////////////////////////////////////////7+//3x7v/WrfL/m0f2/34R8f9+EPH/fRHy/4AS7v+jJqz/fhHx+n4R8f99EfP/kRzO/9VDTv/+WwL//1sA//9cAP/sUCL/pyai/4IX8P+SN/X/s3P3/8+o+v/m0Pz/8+n+//fx/v/59P7/+fT+//n0/v/58fj//uzg///Tuv//roD//n88/89FY/+JFdr/fRDz/34R8f9+EfH/fhHx/34R8vh+EfHQfhHx/34R8f99EPT/ihja/8w+Xv/8Wgb//1sA//9cAP/0VRT/tzKG/4IS5/97DfP/gRfy/4kk8v+TOPT/oFD1/6VZ9f+lWfX/pFj2/6VN4//UV3D//GMT//9bAP//WQD//loC/9VDTv+QG8//fRDz/34R8f9+EfH/fhHx0X4R8X5+EfH6fhHx/34R8f99EPP/hRXk/8Q5bv/6WQn//1sA//9cAP/6WAr/yz1g/44a0/99EPT/fQ/y/30P8f98DvH/fA7x/3wO8f98DvH/fA7y/4cV3/+/Nnb/91cO//9cAP//WwD//1wA/+BJOv+YIMH/fRDz/34R8fx+EfGCgBHyH34R8b5+EfH/fhHx/34R8f99EfP/gxTn/782eP/6WAr//1sA//9bAP/+WwH/4Uo3/6Mnq/+AEu3/fRDz/34R8f9+EfH/fhHx/34R8f9+EfH/fRDz/4AT7P+sLJr/71If//9cAP//WwD//1wA/+RMMv+ZIb7/fhHxvn4R8iB7Ee8AfxDyM34R8b9+EfH7fhHx/34R8f99EfL/ghPo/8E3dP/7WQj//1sA//9bAP//XAD/9VYT/8M5cP+NGtX/fhHy/34R8f9+EfH/fhHx/34R8f9+EfH/fhHy/34R8f+eI7X/5Ewy//9cAP//WwD//1sA+uFKOL6RHM4z5Eo3AIMP9gA4NZ0AgBHxIH4R8YJ+EfHSfhHx934R8f99EfP/hRXk/80+Xv/+WwH//1sA//9bAP//XAD//VsD/91HQP+aIb7/fhHx/34R8f9+EfH/fhHx/34R8f9+EfH/fhHx/30Q9P+aIb3/5k0u+v9bANH/WwB+/2AAH///AAD/cgAAwAAAA4AAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAcAAAAM=',
  };
  let stylesAdded = false;
  const permissionErrors = ['not_enabled', 'not_permitted', 'not_supported', 'not_whitelisted'];

  function safeStorageGet(key) {
    try { return typeof sessionStorage !== 'undefined' ? sessionStorage.getItem(key) : null; }
    catch { return null; }
  }

  function safeStorageSet(key, value) {
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.setItem(key, value); }
    catch {}
  }

  function safeStorageRemove(key) {
    try { if (typeof sessionStorage !== 'undefined') sessionStorage.removeItem(key); }
    catch {}
  }

  function ensureStyles() {
    if (stylesAdded || typeof document === 'undefined' || !document.head) return;
    const style = document.createElement('style');
    style.textContent = `
      .mi-dock, .mi-dock *, .mi-entry, .mi-hint {
        box-sizing: border-box !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;
        letter-spacing: normal !important;
      }
      .mi-dock {
        position: fixed !important; right: 20px !important;
        bottom: calc(90px + env(safe-area-inset-bottom, 0px)) !important;
        z-index: 2147483647 !important; display: flex !important;
        flex-direction: column-reverse !important; align-items: flex-end !important; gap: 10px !important;
      }
      .mi-toggle {
        display: grid !important; place-items: center !important; width: 48px !important; height: 48px !important;
        padding: 0 !important; border: 1px solid #354866 !important; border-radius: 16px !important;
        background: #1c2c49 !important; color: #fff !important; cursor: pointer !important;
        box-shadow: 0 8px 24px #0f172a40, 0 2px 7px #0f172a24 !important;
        transition: background-color 150ms ease, box-shadow 150ms ease !important;
      }
      .mi-toggle::before {
        content: ""; width: 21px; height: 21px;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3v11m-4-4 4 4 4-4M4 16v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2'/%3E%3C/svg%3E") center/contain no-repeat;
      }
      .mi-toggle:hover { background: #2c4368 !important; }
      .mi-toggle:active { background: #101d32 !important; }
      .mi-panel {
        width: min(300px, calc(100vw - 24px)) !important;
        max-height: calc(100vh - 170px) !important; overflow: auto !important;
        padding: 16px !important; border: 1px solid #e1e7f0 !important;
        border-radius: 20px !important; color: #17243c !important; background: #fff !important;
        box-shadow: 0 16px 40px #0f172a33, 0 3px 12px #0f172a1a !important;
      }
      .mi-panel[hidden] { display: none !important; }
      .mi-panel-header { display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 12px !important; margin-bottom: 12px !important; }
      .mi-panel-title { font-size: 15px !important; font-weight: 700 !important; line-height: 1.4 !important; color: #17243c !important; }
      .mi-close {
        display: grid !important; place-items: center !important; flex: 0 0 32px !important;
        width: 32px !important; height: 32px !important; padding: 0 !important; border: 0 !important;
        border-radius: 10px !important; color: #52627b !important; background: #f3f6fa !important;
        font-size: 20px !important; line-height: 1 !important; cursor: pointer !important;
      }
      .mi-close:hover { background: #e8eef6 !important; }
      .mi-panel-action { display: flex !important; flex-direction: column !important; gap: 8px !important; }
      .mi-download {
        display: inline-flex !important; width: 100% !important;
        align-items: center !important; gap: 10px !important;
        min-height: 48px !important; padding: 8px 12px !important; border: 1px solid #354866 !important;
        border-radius: 13px !important; color: #fff !important;
        background: linear-gradient(135deg, #17243c, #223859) !important;
        font-size: 14px !important; font-weight: 650 !important; line-height: 1.4 !important;
        text-align: left !important; white-space: normal !important; cursor: pointer !important;
        transition: filter 150ms ease !important;
      }
      .mi-download::before {
        content: ""; flex: 0 0 18px; width: 18px; height: 18px;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3v11m-4-4 4 4 4-4M4 16v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2'/%3E%3C/svg%3E") center/18px no-repeat;
      }
      .mi-download:hover { filter: brightness(1.13); }
      .mi-download:active { filter: brightness(.92); }
      .mi-download:disabled { opacity: .78; cursor: wait !important; }
      .mi-empty {
        padding: 10px 12px !important; border: 1px dashed #cbd5e1 !important; border-radius: 12px !important;
        color: #52627b !important; background: #f8fafc !important;
        font-size: 12.5px !important; line-height: 1.45 !important;
      }
      .mi-subaction, .mi-subaction:visited {
        display: inline-flex !important; width: 100% !important; align-items: center !important; justify-content: center !important;
        min-height: 38px !important; padding: 6px 12px !important; border: 1px solid #cbd5e1 !important; border-radius: 11px !important;
        color: #17243c !important; background: #f8fafc !important; font-size: 13px !important; font-weight: 600 !important;
        line-height: 1.3 !important; text-decoration: none !important; cursor: pointer !important;
        transition: background-color 150ms ease, border-color 150ms ease !important;
      }
      .mi-subaction:hover { background: #edf4ff !important; border-color: #b9cdee !important; }
      .mi-options {
        display: flex !important; flex-direction: column !important; gap: 6px !important;
        padding: 8px 10px !important; border: 1px solid #e3e9f1 !important; border-radius: 11px !important;
        background: #f8fafc !important;
      }
      .mi-field, .mi-check {
        display: flex !important; align-items: center !important; justify-content: space-between !important; gap: 8px !important;
        margin: 0 !important; color: #334155 !important; font-size: 12.5px !important; font-weight: 500 !important; line-height: 1.3 !important;
      }
      .mi-check { justify-content: flex-start !important; cursor: pointer !important; user-select: none !important; }
      .mi-check input[type="checkbox"] {
        appearance: auto !important; -webkit-appearance: checkbox !important; position: static !important;
        opacity: 1 !important; pointer-events: auto !important; width: 15px !important; height: 15px !important;
        margin: 0 !important; accent-color: #1c2c49 !important; cursor: pointer !important;
      }
      .mi-input {
        appearance: textfield !important; -moz-appearance: textfield !important;
        width: 84px !important; height: 28px !important; padding: 2px 8px !important; margin: 0 !important;
        border: 1px solid #cbd5e1 !important; border-radius: 8px !important; color: #17243c !important; background: #fff !important;
        font-size: 12.5px !important; line-height: 1.2 !important; text-align: right !important;
      }
      .mi-site-filter { appearance: textfield !important; display: block !important; width: 100% !important; height: 32px !important; margin: 12px 0 0 !important; padding: 2px 10px !important; border: 1px solid #cbd5e1 !important; border-radius: 8px !important; color: #17243c !important; background: #fff !important; font-size: 12.5px !important; text-align: left !important; }
      .mi-sites { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 8px !important; max-height: 240px !important; overflow: auto !important; margin-top: 8px !important; }
      .mi-site, .mi-site:visited {
        display: flex !important; align-items: center !important; gap: 7px !important;
        min-height: 44px !important; min-width: 0 !important; padding: 7px !important;
        border: 1px solid #e3e9f1 !important; border-radius: 11px !important;
        color: #17243c !important; background: #f8fafc !important; text-decoration: none !important;
        transition: background-color 150ms ease, border-color 150ms ease !important;
      }
      .mi-site:hover { background: #edf4ff !important; border-color: #b9cdee !important; }
      .mi-site-icon {
        display: block !important; flex: 0 0 26px !important; object-fit: contain !important;
        width: 26px !important; height: 26px !important; border-radius: 8px !important;
      }
      .mi-site-domain { color: #52627b !important; font-size: 11px !important; line-height: 1.25 !important; overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; }
      .mi-entry {
        position: absolute !important; top: 8px !important; right: 8px !important;
        z-index: 100 !important; display: inline-flex !important; align-items: center !important; justify-content: center !important;
        width: 36px !important; height: 36px !important; min-height: 36px !important; padding: 0 !important;
        border: 1px solid #d9e1ec !important; border-radius: 12px !important;
        color: #17243c !important; background: #fff !important;
        box-shadow: 0 3px 12px #0f172a26 !important;
        font-size: 0 !important; line-height: 0 !important;
        text-decoration: none !important; white-space: nowrap !important; cursor: pointer !important;
        transition: background-color 150ms ease, box-shadow 150ms ease !important;
      }
      .mi-entry-left { left: 8px !important; right: auto !important; }
      .mi-entry::before {
        content: ""; flex: 0 0 14px; width: 14px; height: 14px;
        background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%232c5ba7' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M13 5h6v6M19 5l-9 9M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4'/%3E%3C/svg%3E") center/14px no-repeat;
      }
      .mi-huaban-single::before { background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%232c5ba7' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M12 3v11m-4-4 4 4 4-4M4 16v2a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-2'/%3E%3C/svg%3E") center/18px no-repeat; }
      .mi-entry:hover { background: #edf4ff !important; box-shadow: 0 5px 16px #0f172a38 !important; }
      .mi-entry:active { background: #dfeaff !important; }
      .mi-download:focus-visible, .mi-subaction:focus-visible, .mi-input:focus-visible, .mi-site-filter:focus-visible, .mi-check input:focus-visible, .mi-entry:focus-visible, .mi-toggle:focus-visible, .mi-close:focus-visible, .mi-site:focus-visible { outline: 3px solid #60a5fa !important; outline-offset: 3px !important; }
      .mi-hint {
        position: fixed !important; right: 20px !important;
        bottom: calc(90px + env(safe-area-inset-bottom, 0px)) !important;
        z-index: 2147483647 !important; max-width: min(360px, calc(100vw - 32px));
        padding: 14px 16px !important; border: 1px solid #d9e1ec; border-radius: 14px;
        color: #17243c !important; background: #fff !important;
        box-shadow: 0 8px 24px #0f172a2b; font-size: 14px !important; line-height: 1.5 !important;
      }
      @media (max-width: 480px) {
        .mi-dock, .mi-hint { right: 12px !important; bottom: calc(76px + env(safe-area-inset-bottom, 0px)) !important; }
      }
      @media (pointer: coarse) { .mi-entry { width: 44px !important; height: 44px !important; min-height: 44px !important; } }
      @media (prefers-reduced-motion: reduce) { .mi-download, .mi-subaction, .mi-entry, .mi-toggle, .mi-site { transition: none !important; } }
    `;
    document.head.append(style);
    stylesAdded = true;
  }

  function styleControl(element, type) {
    ensureStyles();
    element.className = type === 'entry-left' ? 'mi-entry mi-entry-left' : `mi-${type}`;
    if (type === 'download') {
      element.setAttribute?.('aria-live', 'polite');
      element.setAttribute?.('aria-atomic', 'true');
    }
    if (type === 'entry' || type === 'entry-left') element.setAttribute?.('aria-label', element.title || element.textContent);
    if (type === 'hint') element.setAttribute?.('role', 'status');
  }

  function matchBingImages(url) {
    return /(?:^|\.)bing\.com$/i.test(url.hostname) && url.pathname.startsWith('/images');
  }

  function matchGoogleImages(url) {
    const host = url.hostname.replace(/^(?:www|images)\./i, '');
    const google = host === 'google.com' || /^google\.(?:[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2})$/i.test(host);
    return google && url.pathname === '/search' && (url.searchParams.get('tbm') === 'isch' || url.searchParams.get('udm') === '2');
  }

  // Tulai download sites. Adult galleries are intentionally absent.
  const downloadSites = [
    { name: 'Temu', home: 'https://www.temu.com/', label: 'temu.com', icon: 'temu' },
    { name: 'Amazon', home: 'https://www.amazon.com/', label: 'amazon.com', icon: 'amazon' },
    { name: 'Wildberries', home: 'https://www.wildberries.ru/', label: 'wildberries.ru', icon: 'wildberries' },
    { name: 'Ozon', home: 'https://www.ozon.ru/', label: 'ozon.ru', icon: 'ozon' },
    { name: 'Pinterest', home: 'https://www.pinterest.com/', label: 'pinterest.com', icon: 'pinterest' },
    { name: '花瓣', home: 'https://huaban.com/', label: 'huaban.com', icon: 'huaban' },
    { name: '小红书', home: 'https://www.xiaohongshu.com/explore', label: 'xiaohongshu.com', icon: 'xiaohongshu' },
    { name: '百度图片', home: 'https://image.baidu.com/', label: '百度图片', id: 'baidu', match: url => /(?:^|\.)(?:image\.baidu\.com)$/i.test(url.hostname) },
    { name: '搜狗图片', home: 'https://pic.sogou.com/', label: '搜狗图片', id: 'sogou', match: url => /(?:^|\.)(?:pic\.sogou\.com)$/i.test(url.hostname) },
    { name: '360 图片', home: 'https://image.so.com/', label: '360 图片', id: 'so', match: url => /(?:^|\.)(?:image\.so\.com)$/i.test(url.hostname) },
    { name: 'Bing 图片', home: 'https://www.bing.com/images/trending', label: 'Bing 图片', id: 'bing', match: matchBingImages },
    { name: 'Google 图片', home: 'https://www.google.com/search?tbm=isch&q=', label: 'Google 图片', id: 'google', match: matchGoogleImages },
    { name: '昵图', home: 'https://www.nipic.com/', label: '昵图', id: 'nipic', match: url => /(?:^|\.)(?:nipic\.com)$/i.test(url.hostname) },
    { name: '汇图', home: 'https://www.huitu.com/', label: '汇图', id: 'huitu', match: url => /(?:^|\.)(?:huitu\.com)$/i.test(url.hostname) },
    { name: 'eBay 易贝', home: 'https://www.ebay.com/', label: 'eBay 易贝', id: 'ebay', match: url => /(?:^|\.)(?:ebay\.com)$/i.test(url.hostname) },
    { name: '1688', home: 'https://www.1688.com/', label: '1688', id: 'ali1688', match: url => /(?:^|\.)(?:1688\.com)$/i.test(url.hostname) },
    { name: '淘宝', home: 'https://www.taobao.com/', label: '淘宝', id: 'taobao', match: url => /(?:^|\.)(?:taobao\.com)$/i.test(url.hostname) },
    { name: '天猫', home: 'https://www.tmall.com/', label: '天猫', id: 'tmall', match: url => /(?:^|\.)(?:tmall\.com)$/i.test(url.hostname) },
    { name: '京东', home: 'https://www.jd.com/', label: '京东', id: 'jd', match: url => /(?:^|\.)(?:jd\.com|jd\.hk|yiyaojd\.com|jkcsjd\.com)$/i.test(url.hostname) },
    { name: '当当', home: 'https://www.dangdang.com/', label: '当当', id: 'dangdang', match: url => /(?:^|\.)(?:dangdang\.com)$/i.test(url.hostname) },
    { name: '网易严选', home: 'https://you.163.com/', label: '网易严选', id: 'yanxuan', match: url => /(?:^|\.)(?:you\.163\.com)$/i.test(url.hostname) },
    { name: '拼多多', home: 'https://mobile.yangkeduo.com/', label: '拼多多', id: 'pinduoduo', match: url => /(?:^|\.)(?:pinduoduo\.com|yangkeduo\.com)$/i.test(url.hostname) },
    { name: '苏宁易购', home: 'https://www.suning.com/', label: '苏宁易购', id: 'suning', match: url => /(?:^|\.)(?:suning\.com)$/i.test(url.hostname) },
    { name: '义乌购', home: 'https://www.yiwugo.com/', label: '义乌购', id: 'yiwugo', match: url => /(?:^|\.)(?:yiwugo\.com)$/i.test(url.hostname) },
    { name: '微店', home: 'https://www.weidian.com/', label: '微店', id: 'weidian', match: url => /(?:^|\.)(?:weidian\.com)$/i.test(url.hostname) },
    { name: '有赞', home: 'https://www.youzan.com/', label: '有赞', id: 'youzan', match: url => /(?:^|\.)(?:youzan\.com)$/i.test(url.hostname) },
    { name: '唯品会', home: 'https://www.vip.com/', label: '唯品会', id: 'vip', match: url => /(?:^|\.)(?:vip\.com)$/i.test(url.hostname) },
    { name: '蘑菇街', home: 'https://www.mogujie.com/', label: '蘑菇街', id: 'mogujie', match: url => /(?:^|\.)(?:mogujie\.com)$/i.test(url.hostname) },
    { name: '网商园', home: 'https://www.wsy.com/', label: '网商园', id: 'wsy', match: url => /(?:^|\.)(?:wsy\.com)$/i.test(url.hostname) },
    { name: '母婴天下', home: 'https://www.mytx.cn/', label: '母婴天下', id: 'muying', match: url => /(?:^|\.)(?:mytx\.cn)$/i.test(url.hostname) },
    { name: '速卖通', home: 'https://www.aliexpress.com/', label: '速卖通', id: 'aliexpress', match: url => /(?:^|\.)(?:aliexpress\.com)$/i.test(url.hostname) },
    { name: 'Alibaba 国际站', home: 'https://www.alibaba.com/', label: 'Alibaba 国际站', id: 'alibaba', match: url => /(?:^|\.)(?:alibaba\.com)$/i.test(url.hostname) },
    { name: 'Shopee', home: 'https://shopee.sg/', label: 'Shopee', id: 'shopee', match: url => /(?:^|\.)(?:shopee\.sg|shopee\.com\.my|shopee\.co\.th|shopee\.co\.id|shopee\.vn|shopee\.ph|shopee\.tw|shopee\.com\.br)$/i.test(url.hostname) },
    { name: 'Etsy', home: 'https://www.etsy.com/', label: 'Etsy', id: 'etsy', match: url => /(?:^|\.)(?:etsy\.com)$/i.test(url.hostname) },
    { name: 'SHEIN', home: 'https://www.shein.com/', label: 'SHEIN', id: 'shein', match: url => /(?:^|\.)(?:shein\.com)$/i.test(url.hostname) },
    { name: 'Lazada', home: 'https://www.lazada.sg/', label: 'Lazada', id: 'lazada', match: url => /(?:^|\.)(?:lazada\.sg|lazada\.com\.my|lazada\.co\.th|lazada\.co\.id|lazada\.vn|lazada\.com\.ph)$/i.test(url.hostname) },
    { name: '日本雅虎商城', home: 'https://shopping.yahoo.co.jp/', label: '日本雅虎商城', id: 'yahoojp', match: url => /(?:^|\.)(?:shopping\.yahoo\.co\.jp)$/i.test(url.hostname) },
    { name: '敦煌网', home: 'https://www.dhgate.com/', label: '敦煌网', id: 'dhgate', match: url => /(?:^|\.)(?:dhgate\.com)$/i.test(url.hostname) },
    { name: '中国制造网', home: 'https://www.made-in-china.com/', label: '中国制造网', id: 'mic', match: url => /(?:^|\.)(?:made\-in\-china\.com)$/i.test(url.hostname) },
    { name: '兰亭', home: 'https://www.lightinthebox.com/', label: '兰亭', id: 'litb', match: url => /(?:^|\.)(?:lightinthebox\.com)$/i.test(url.hostname) },
    { name: 'JJs House', home: 'https://www.jjshouse.com/', label: 'JJs House', id: 'jjshouse', match: url => /(?:^|\.)(?:jjshouse\.com)$/i.test(url.hostname) },
    { name: '百度爱采购', home: 'https://b2b.baidu.com/', label: '百度爱采购', id: 'aicaigou', match: url => /(?:^|\.)(?:b2b\.baidu\.com)$/i.test(url.hostname) },
    { name: '得物', home: 'https://www.dewu.com/', label: '得物', id: 'dewu', match: url => /(?:^|\.)(?:dewu\.com)$/i.test(url.hostname) },
    { name: '闲鱼', home: 'https://www.goofish.com/', label: '闲鱼', id: 'xianyu', match: url => /(?:^|\.)(?:goofish\.com)$/i.test(url.hostname) },
    { name: '抖音商品', home: 'https://haohuo.jinritemai.com/', label: '抖音商品', id: 'douyinshop', match: url => /(?:^|\.)(?:jinritemai\.com)$/i.test(url.hostname) },
    { name: '小米有品', home: 'https://www.xiaomiyoupin.com/', label: '小米有品', id: 'youpin', match: url => /(?:^|\.)(?:xiaomiyoupin\.com)$/i.test(url.hostname) },
    { name: '洋码头', home: 'https://www.ymatou.com/', label: '洋码头', id: 'ymatou', match: url => /(?:^|\.)(?:ymatou\.com)$/i.test(url.hostname) },
    { name: '搜款网', home: 'https://www.vvic.com/', label: '搜款网', id: 'vvic', match: url => /(?:^|\.)(?:vvic\.com)$/i.test(url.hostname) },
    { name: '政采云', home: 'https://www.zcygov.cn/', label: '政采云', id: 'zcy', match: url => /(?:^|\.)(?:zcygov\.cn)$/i.test(url.hostname) },
    { name: 'Wellco', home: 'https://www.wellco.ca/', label: 'Wellco', id: 'wellco', match: url => /(?:^|\.)(?:wellco\.ca)$/i.test(url.hostname) },
    { name: 'Spoonflower', home: 'https://www.spoonflower.com/', label: 'Spoonflower', id: 'spoonflower', match: url => /(?:^|\.)(?:spoonflower\.com)$/i.test(url.hostname) },
    { name: '无印良品', home: 'https://www.muji.com/', label: '无印良品', id: 'muji', match: url => /(?:^|\.)(?:muji\.com)$/i.test(url.hostname) },
    { name: 'QQ空间', home: 'https://qzone.qq.com/', label: 'QQ空间', id: 'qzone', match: url => /(?:^|\.)(?:qzone\.qq\.com)$/i.test(url.hostname) },
    { name: '微博', home: 'https://weibo.com/', label: '微博', id: 'weibo', match: url => /(?:^|\.)(?:weibo\.com|weibo\.cn)$/i.test(url.hostname) },
    { name: '哔哩哔哩', home: 'https://www.bilibili.com/', label: '哔哩哔哩', id: 'bilibili', match: url => /(?:^|\.)(?:bilibili\.com)$/i.test(url.hostname) },
    { name: '抖音图文', home: 'https://www.douyin.com/', label: '抖音图文', id: 'douyin', match: url => /(?:^|\.)(?:douyin\.com)$/i.test(url.hostname) },
    { name: '快手', home: 'https://www.kuaishou.com/', label: '快手', id: 'kuaishou', match: url => /(?:^|\.)(?:kuaishou\.com)$/i.test(url.hostname) },
    { name: 'TikTok', home: 'https://www.tiktok.com/', label: 'TikTok', id: 'tiktok', match: url => /(?:^|\.)(?:tiktok\.com)$/i.test(url.hostname) },
    { name: 'X', home: 'https://x.com/', label: 'X', id: 'x', match: url => /(?:^|\.)(?:x\.com|twitter\.com)$/i.test(url.hostname) },
    { name: 'Facebook', home: 'https://www.facebook.com/', label: 'Facebook', id: 'facebook', match: url => /(?:^|\.)(?:facebook\.com)$/i.test(url.hostname) },
    { name: 'Instagram', home: 'https://www.instagram.com/', label: 'Instagram', id: 'instagram', match: url => /(?:^|\.)(?:instagram\.com)$/i.test(url.hostname) },
    { name: 'Tumblr', home: 'https://www.tumblr.com/', label: 'Tumblr', id: 'tumblr', match: url => /(?:^|\.)(?:tumblr\.com)$/i.test(url.hostname) },
    { name: '百度贴吧', home: 'https://tieba.baidu.com/', label: '百度贴吧', id: 'tieba', match: url => /(?:^|\.)(?:tieba\.baidu\.com)$/i.test(url.hostname) },
    { name: '微信公众号', home: 'https://mp.weixin.qq.com/', label: '微信公众号', id: 'wechat', match: url => /(?:^|\.)(?:mp\.weixin\.qq\.com)$/i.test(url.hostname) },
    { name: '知乎', home: 'https://www.zhihu.com/', label: '知乎', id: 'zhihu', match: url => /(?:^|\.)(?:zhihu\.com)$/i.test(url.hostname) },
    { name: '百度百家号', home: 'https://baijiahao.baidu.com/', label: '百度百家号', id: 'baijiahao', match: url => /(?:^|\.)(?:baijiahao\.baidu\.com)$/i.test(url.hostname) },
    { name: '今日头条', home: 'https://www.toutiao.com/', label: '今日头条', id: 'toutiao', match: url => /(?:^|\.)(?:toutiao\.com)$/i.test(url.hostname) },
    { name: '新浪博客', home: 'https://blog.sina.com.cn/', label: '新浪博客', id: 'sinablog', match: url => /(?:^|\.)(?:blog\.sina\.com\.cn)$/i.test(url.hostname) },
    { name: '微商相册', home: 'https://www.szwego.com/', label: '微商相册', id: 'szwego', match: url => /(?:^|\.)(?:szwego\.com)$/i.test(url.hostname) },
    { name: 'OnlyFans', home: 'https://onlyfans.com/', label: 'OnlyFans', id: 'onlyfans', match: url => /(?:^|\.)(?:onlyfans\.com)$/i.test(url.hostname) },
    { name: 'Pixiv', home: 'https://www.pixiv.net/', label: 'Pixiv', id: 'pixiv', match: url => /(?:^|\.)(?:pixiv\.net)$/i.test(url.hostname) },
    { name: 'Flickr', home: 'https://www.flickr.com/', label: 'Flickr', id: 'flickr', match: url => /(?:^|\.)(?:flickr\.com)$/i.test(url.hostname) },
    { name: 'Imgur', home: 'https://imgur.com/', label: 'Imgur', id: 'imgur', match: url => /(?:^|\.)(?:imgur\.com)$/i.test(url.hostname) },
    { name: '豆瓣', home: 'https://www.douban.com/', label: '豆瓣', id: 'douban', match: url => /(?:^|\.)(?:douban\.com)$/i.test(url.hostname) },
    { name: '图虫', home: 'https://tuchong.com/', label: '图虫', id: 'tuchong', match: url => /(?:^|\.)(?:tuchong\.com)$/i.test(url.hostname) },
    { name: 'ArtStation', home: 'https://www.artstation.com/', label: 'ArtStation', id: 'artstation', match: url => /(?:^|\.)(?:artstation\.com)$/i.test(url.hostname) },
    { name: 'Behance', home: 'https://www.behance.net/', label: 'Behance', id: 'behance', match: url => /(?:^|\.)(?:behance\.net)$/i.test(url.hostname) },
    { name: '500px', home: 'https://500px.com/', label: '500px', id: 'px500', match: url => /(?:^|\.)(?:500px\.com)$/i.test(url.hostname) },
    { name: '500px 中国站', home: 'https://500px.com.cn/', label: '500px 中国站', id: 'px500cn', match: url => /(?:^|\.)(?:500px\.com\.cn)$/i.test(url.hostname) },
    { name: '堆糖', home: 'https://www.duitang.com/', label: '堆糖', id: 'duitang', match: url => /(?:^|\.)(?:duitang\.com)$/i.test(url.hostname) },
    { name: '又拍', home: 'https://www.yupoo.com/', label: '又拍', id: 'yupoo', match: url => /(?:^|\.)(?:yupoo\.com)$/i.test(url.hostname) },
    { name: 'DeviantArt', home: 'https://www.deviantart.com/', label: 'DeviantArt', id: 'deviantart', match: url => /(?:^|\.)(?:deviantart\.com)$/i.test(url.hostname) },
    { name: '站酷', home: 'https://www.zcool.com.cn/', label: '站酷', id: 'zcool', match: url => /(?:^|\.)(?:zcool\.com\.cn)$/i.test(url.hostname) },
    { name: 'CNU', home: 'https://www.cnu.cc/', label: 'CNU', id: 'cnu', match: url => /(?:^|\.)(?:cnu\.cc)$/i.test(url.hostname) },
    { name: 'Rajce', home: 'https://www.rajce.net/', label: 'Rajce', id: 'rajce', match: url => /(?:^|\.)(?:rajce\.net|rajce\.idnes\.cz)$/i.test(url.hostname) },
    { name: '35photo', home: 'https://35photo.pro/', label: '35photo', id: 'photo35', match: url => /(?:^|\.)(?:35photo\.pro)$/i.test(url.hostname) },
    { name: 'Fur Affinity', home: 'https://www.furaffinity.net/', label: 'Fur Affinity', id: 'furaffinity', match: url => /(?:^|\.)(?:furaffinity\.net)$/i.test(url.hostname) },
    { name: '1x', home: 'https://1x.com/', label: '1x', id: 'onex', match: url => /(?:^|\.)(?:1x\.com)$/i.test(url.hostname) },
    { name: 'Unsplash', home: 'https://unsplash.com/', label: 'Unsplash', id: 'unsplash', match: url => /(?:^|\.)(?:unsplash\.com)$/i.test(url.hostname) },
    { name: 'Pexels', home: 'https://www.pexels.com/', label: 'Pexels', id: 'pexels', match: url => /(?:^|\.)(?:pexels\.com)$/i.test(url.hostname) },
    { name: 'Photoplus', home: 'https://live.photoplus.cn/', label: 'Photoplus', id: 'photoplus', match: url => /(?:^|\.)(?:photoplus\.cn)$/i.test(url.hostname) },
    { name: '拍立享', home: 'https://www.plusx.cn/', label: '拍立享', id: 'plusx', match: url => /(?:^|\.)(?:plusx\.cn)$/i.test(url.hostname) },
    { name: '米画师', home: 'https://www.mihuashi.com/', label: '米画师', id: 'mihuashi', match: url => /(?:^|\.)(?:mihuashi\.com)$/i.test(url.hostname) },
    { name: '太平洋摄影', home: 'https://dp.pconline.com.cn/', label: '太平洋摄影', id: 'pconline', match: url => /(?:^|\.)(?:pconline\.com\.cn)$/i.test(url.hostname) },
    { name: '谷德', home: 'https://www.gooood.cn/', label: '谷德', id: 'gooood', match: url => /(?:^|\.)(?:gooood\.cn)$/i.test(url.hostname) },
    { name: 'ArchDaily', home: 'https://www.archdaily.com/', label: 'ArchDaily', id: 'archdaily', match: url => /(?:^|\.)(?:archdaily\.com)$/i.test(url.hostname) },
    { name: 'Houzz', home: 'https://www.houzz.com/', label: 'Houzz', id: 'houzz', match: url => /(?:^|\.)(?:houzz\.com)$/i.test(url.hostname) },
    { name: 'WikiArt', home: 'https://www.wikiart.org/', label: 'WikiArt', id: 'wikiart', match: url => /(?:^|\.)(?:wikiart\.org)$/i.test(url.hostname) },
    { name: 'IMDb', home: 'https://www.imdb.com/', label: 'IMDb', id: 'imdb', match: url => /(?:^|\.)(?:imdb\.com)$/i.test(url.hostname) },
    { name: '时光网', home: 'https://www.mtime.com/', label: '时光网', id: 'mtime', match: url => /(?:^|\.)(?:mtime\.com)$/i.test(url.hostname) },
    { name: '携程', home: 'https://www.ctrip.com/', label: '携程', id: 'ctrip', match: url => /(?:^|\.)(?:ctrip\.com)$/i.test(url.hostname) },
    { name: '房天下', home: 'https://www.fang.com/', label: '房天下', id: 'fang', match: url => /(?:^|\.)(?:fang\.com)$/i.test(url.hostname) },
    { name: '大众点评', home: 'https://www.dianping.com/', label: '大众点评', id: 'dianping', match: url => /(?:^|\.)(?:dianping\.com)$/i.test(url.hostname) },
    { name: '中关村在线', home: 'https://www.zol.com.cn/', label: '中关村在线', id: 'zol', match: url => /(?:^|\.)(?:zol\.com\.cn)$/i.test(url.hostname) },
    { name: '汽车之家', home: 'https://www.autohome.com.cn/', label: '汽车之家', id: 'autohome', match: url => /(?:^|\.)(?:autohome\.com\.cn)$/i.test(url.hostname) },
    { name: 'Issuu', home: 'https://issuu.com/', label: 'Issuu', id: 'issuu', match: url => /(?:^|\.)(?:issuu\.com)$/i.test(url.hostname) },
    { name: '国美', home: 'https://www.gome.com.cn/', label: '国美', id: 'gome', match: url => /(?:^|\.)(?:gome\.com\.cn)$/i.test(url.hostname) },
    { name: '穷游', home: 'https://www.qyer.com/', label: '穷游', id: 'qyer', match: url => /(?:^|\.)(?:qyer\.com)$/i.test(url.hostname) },
    { name: '网易博客', home: 'https://blog.163.com/', label: '网易博客', id: 'blog163', match: url => /(?:^|\.)(?:blog\.163\.com)$/i.test(url.hostname) },
    { name: '美空', home: 'https://www.moko.cc/', label: '美空', id: 'moko', match: url => /(?:^|\.)(?:moko\.cc)$/i.test(url.hostname) },
    { name: '四座', home: 'https://www.sizuo.com/', label: '四座', id: 'sizuo', match: url => /(?:^|\.)(?:sizuo\.com)$/i.test(url.hostname) },
    { name: 'Dribbble', home: 'https://dribbble.com/', label: 'Dribbble', id: 'dribbble', match: url => /(?:^|\.)(?:dribbble\.com)$/i.test(url.hostname) },
  ];

  function escHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  }

  function dockSiteLinks() {
    return downloadSites.map(site => {
      const icon = site.icon ? `<img class="mi-site-icon" src="${brandIcons[site.icon]}" alt="" aria-hidden="true">` : '';
      return `<a class="mi-site" href="${escHtml(site.home)}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${escHtml(site.name)}，新标签页" title="${escHtml(site.home)}">${icon}<span class="mi-site-domain">${escHtml(site.label)}</span></a>`;
    }).join('');
  }

  function currentPageSite(url) {
    return downloadSites.find(site => site.match?.(url));
  }
  function mountDownload(button = null, extraNodes = []) {
    if (typeof document === 'undefined' || !document?.body) return null;
    ensureStyles();
    const dock = document.createElement('div');
    dock.className = 'mi-dock';
    if (button) {
      document.body.append(button);
      if (!button.parentNode) return null;
      button.before(dock);
    } else {
      document.body.append(dock);
      if (!dock.parentNode) return dock;
    }
    const toggle = document.createElement('button');
    toggle.className = 'mi-toggle';
    toggle.type = 'button';
    toggle.title = '展开主图助手';
    toggle.setAttribute('aria-label', '展开主图助手');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'mi-download-panel');
    const panel = document.createElement('section');
    panel.id = 'mi-download-panel';
    panel.className = 'mi-panel';
    panel.hidden = true;
    panel.innerHTML = `
      <div class="mi-panel-header"><div class="mi-panel-title">主图助手</div><button class="mi-close" type="button" aria-label="收起主图助手">×</button></div>
      <div class="mi-panel-action"></div>
      <input class="mi-site-filter" type="search" placeholder="筛选平台" aria-label="筛选平台">
      <div class="mi-sites">${dockSiteLinks()}</div>`;
    panel.querySelector('.mi-site-filter')?.addEventListener('input', () => {
      const query = panel.querySelector('.mi-site-filter').value.trim().toLowerCase();
      panel.querySelectorAll('.mi-site').forEach(link => {
        link.hidden = Boolean(query) && !`${link.textContent || ''} ${link.getAttribute('href') || ''}`.toLowerCase().includes(query);
      });
    });
    const actionArea = panel.querySelector('.mi-panel-action');
    if (button) {
      actionArea.append(button, ...extraNodes);
    } else {
      const empty = document.createElement('div');
      empty.className = 'mi-empty';
      empty.textContent = '当前页面暂无可下载列表，可前往下方平台搜索或进入店铺';
      actionArea.append(empty, ...extraNodes);
    }
    dock.append(toggle, panel);
    const setOpen = open => {
      panel.hidden = !open;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '收起主图助手' : '展开主图助手');
      toggle.title = open ? '收起主图助手' : '展开主图助手';
    };
    toggle.addEventListener('click', () => setOpen(panel.hidden));
    panel.querySelector('.mi-close').addEventListener('click', () => { setOpen(false); toggle.focus(); });
    dock.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !panel.hidden) { event.preventDefault(); setOpen(false); toggle.focus(); }
    });
    return dock;
  }

  function appendIf(parent, ...children) {
    if (typeof parent?.append === 'function') parent.append(...children);
  }

  function createPanelOptions({ limitLabel, limitPlaceholder = '全部', limitDataset, skipAdsLabel, skipAdsDataset, skipAdsKey, skipAdsDefault = false }) {
    const box = document.createElement('div');
    box.className = 'mi-options';
    let limitInput = null;
    if (limitLabel) {
      const field = document.createElement('label');
      field.className = 'mi-field';
      const text = document.createElement('span');
      text.textContent = limitLabel;
      limitInput = document.createElement('input');
      limitInput.className = 'mi-input';
      limitInput.type = 'number';
      limitInput.min = '1';
      limitInput.max = '9999';
      limitInput.step = '1';
      limitInput.placeholder = limitPlaceholder;
      if (limitDataset) limitInput.dataset[limitDataset] = 'true';
      appendIf(field, text, limitInput);
      appendIf(box, field);
    }
    let skipAdsInput = null;
    if (skipAdsLabel) {
      const field = document.createElement('label');
      field.className = 'mi-check';
      skipAdsInput = document.createElement('input');
      skipAdsInput.type = 'checkbox';
      if (skipAdsDataset) skipAdsInput.dataset[skipAdsDataset] = 'true';
      const saved = skipAdsKey ? safeStorageGet(skipAdsKey) : null;
      skipAdsInput.checked = saved === null ? skipAdsDefault : saved === '1';
      if (skipAdsKey) skipAdsInput.addEventListener('change', () => safeStorageSet(skipAdsKey, skipAdsInput.checked ? '1' : '0'));
      const text = document.createElement('span');
      text.textContent = skipAdsLabel;
      appendIf(field, skipAdsInput, text);
      appendIf(box, field);
    }
    return { box, limitInput, skipAdsInput };
  }

  async function downloadInParallel(items, downloadItem, stopped = () => false) {
    let index = 0;
    let failure;
    const worker = async () => {
      while (index < items.length && !failure && !stopped()) {
        const item = items[index++];
        try { await downloadItem(item, () => Boolean(failure) || stopped()); } catch (error) { failure = error; }
      }
    };
    await Promise.all(Array.from({ length: Math.min(4, items.length) }, worker));
    if (failure) throw failure;
  }

  function fetchImage(url, headers) {
    return new Promise(resolve => {
      try {
        GM_xmlhttpRequest({
          method: 'GET', url, responseType: 'arraybuffer', timeout: 30000, anonymous: true,
          ...(headers ? { headers } : {}),
          onload: response => {
            if (response.status >= 200 && response.status < 300 && response.response?.byteLength &&
                !/content-type:\s*(?:text\/html|application\/json)/i.test(response.responseHeaders || '')) {
              const contentType = (response.responseHeaders || '').match(/(?:^|\n)content-type:\s*([^;\s]+)/i)?.[1]?.toLowerCase() || '';
              resolve({ data: new Uint8Array(response.response), contentType });
            } else resolve({ error: `HTTP ${response.status || 0}` });
          },
          onerror: error => resolve({ error: error?.error || error?.message || '请求失败' }),
          ontimeout: () => resolve({ error: 'timeout' }),
        });
      } catch (error) { resolve({ error: error.message || '请求失败' }); }
    });
  }

  function makeZip(files) {
    if (files.length > 65535) throw new Error('图片超过 ZIP 支持的数量');
    const encoder = new TextEncoder();
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let crc = i;
      for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
      table[i] = crc >>> 0;
    }
    const parts = [];
    const central = [];
    const names = new Set();
    let offset = 0;
    let centralSize = 0;
    for (const file of files) {
      let unique = file.name;
      let count = 1;
      const dot = file.name.lastIndexOf('.');
      while (names.has(unique)) {
        count++;
        unique = dot < 0 ? `${file.name}_${count}` : `${file.name.slice(0, dot)}_${count}${file.name.slice(dot)}`;
      }
      names.add(unique);
      const name = encoder.encode(unique);
      const data = file.data;
      if (name.length > 65535 || data.length > 0xffffffff || offset + data.length + name.length + 30 > 0xffffffff) {
        throw new Error('图片超过 ZIP 支持的大小');
      }
      let crc = 0xffffffff;
      for (const byte of data) crc = table[(crc ^ byte) & 255] ^ (crc >>> 8);
      crc = (crc ^ 0xffffffff) >>> 0;
      const local = new Uint8Array(30 + name.length);
      const localView = new DataView(local.buffer);
      localView.setUint32(0, 0x04034b50, true);
      localView.setUint16(4, 20, true);
      localView.setUint16(6, 0x0800, true);
      localView.setUint16(12, 33, true);
      localView.setUint32(14, crc, true);
      localView.setUint32(18, data.length, true);
      localView.setUint32(22, data.length, true);
      localView.setUint16(26, name.length, true);
      local.set(name, 30);
      const entry = new Uint8Array(46 + name.length);
      const entryView = new DataView(entry.buffer);
      entryView.setUint32(0, 0x02014b50, true);
      entryView.setUint16(4, 20, true);
      entryView.setUint16(6, 20, true);
      entryView.setUint16(8, 0x0800, true);
      entryView.setUint16(14, 33, true);
      entryView.setUint32(16, crc, true);
      entryView.setUint32(20, data.length, true);
      entryView.setUint32(24, data.length, true);
      entryView.setUint16(28, name.length, true);
      entryView.setUint32(42, offset, true);
      entry.set(name, 46);
      parts.push(local, data);
      central.push(entry);
      offset += local.length + data.length;
      centralSize += entry.length;
    }
    if (offset + centralSize > 0xffffffff) throw new Error('图片超过 ZIP 支持的大小');
    const end = new Uint8Array(22);
    const endView = new DataView(end.buffer);
    endView.setUint32(0, 0x06054b50, true);
    endView.setUint16(8, files.length, true);
    endView.setUint16(10, files.length, true);
    endView.setUint32(12, centralSize, true);
    endView.setUint32(16, offset, true);
    return new Blob([...parts, ...central, end], { type: 'application/zip' });
  }

  function saveFile(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    return filename;
  }

  function saveZip(files, title, includeTimestamp) {
    const name = [...String(title).replace(/[<>:"/\\|?*\x00-\x1f\x7f]/g, '_').trim().replace(/[. ]+$/, '')].slice(0, 150).join('') || '店铺主图';
    const now = new Date();
    const pad = value => String(value).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    const filename = `${name}${includeTimestamp ? `_${stamp}` : ''}.zip`;
    return saveFile(makeZip(files), filename);
  }

  // temu
  if (isTemu) {
    (() => {
      'use strict';

      const imageSelector = 'img[data-js-main-img="true"]';
      const moreSelector = '.js-goods-list > [role="region"] > [role="link"] > [role="button"]';

      function storeRoot() {
        return [...document.querySelectorAll('.mainContent')].find(root =>
          root.children.length > 1 && root.firstElementChild?.querySelector('[role="button"]') &&
          !root.firstElementChild.querySelector(imageSelector) &&
          root.querySelector(`.js-goods-list ${imageSelector}`));
      }

      function parseTemuImage(image, fallbackId = '') {
        let raw;
        try {
          raw = new URL(image.dataset?.src || image.currentSrc || image.src, location.href);
        } catch {
          return null;
        }
        if (raw.protocol !== 'https:' || !(raw.hostname === 'kwcdn.com' || raw.hostname.endsWith('.kwcdn.com'))) {
          return null;
        }
        raw.hash = '';
        const fallback = raw.href;
        const clean = new URL(raw.href);
        clean.search = clean.search.slice(1).split('&').filter(part => !part.startsWith('imageView2/')).join('&');
        const extension = clean.pathname.match(/\.(jpe?g|png|webp|gif|avif)$/i)?.[1].toLowerCase();
        if (!extension) return null;
        const id = fallbackId || image.closest?.('[data-tooltip^="goodsImage-"]')?.dataset?.tooltip?.match(/^goodsImage-(\d+)$/)?.[1];
        const stem = id || clean.pathname.split('/').pop().replace(/\.[^.]+$/, '').replace(/[^\w-]/g, '_').slice(0, 100);
        return {
          id,
          url: clean.href,
          fallback,
          name: `temu_${stem}.${extension === 'jpeg' ? 'jpg' : extension}`,
        };
      }

      function findMore(root, allowTextFallback) {
        return root?.querySelector?.(moreSelector) || (allowTextFallback
          ? [...(root?.querySelectorAll?.('[role="button"]') || [])].find(el => /^(?:查看更多|see more|show more)$/i.test(el.textContent?.trim() || ''))
          : null);
      }

      const resumeKey = 'temu-image-resume';
      const resumeTtl = 30 * 60 * 1000;
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      let runToken = 0;
      let activeRun = 0;

      function listingKey(url) {
        const path = url.pathname || '';
        if (path.endsWith('/mall.html')) return `mall:${url.searchParams.get('mall_id') || ''}`;
        if (path.endsWith('/search_result.html')) return `search:${url.searchParams.get('search_key') || url.searchParams.get('search_id') || path}`;
        if (/(?:-o3-|\bchannel\b)/i.test(path)) return `list:${path}`;
        return '';
      }

      function isVerification(url) {
        return /\/bgn_(?:verification|no_access)(?:\.html)?(?:\/|$)/i.test(url.pathname || '');
      }

      function isShown(node) {
        if (!node || node.hidden) return false;
        const hidden = node.getAttribute?.('hidden');
        if (hidden != null && hidden !== 'false') return false;
        if (node.getAttribute?.('aria-hidden') === 'true') return false;
        const style = node.style;
        if (style && (style.display === 'none' || style.visibility === 'hidden')) return false;
        if (typeof node.getBoundingClientRect === 'function') {
          const rect = node.getBoundingClientRect();
          if (rect && rect.width === 0 && rect.height === 0) return false;
        }
        return true;
      }

      function challengeCopy(node) {
        const text = `${node?.getAttribute?.('aria-label') || ''} ${node?.textContent || ''}`.replace(/\s+/g, ' ').trim();
        if (!text) return false;
        const sample = text.length > 160 ? text.slice(0, 160) : text;
        return /security verification|安全验证|请完成验证|请进行验证|滑动即可完成拼图|拖动滑块|向右滑动/i.test(sample);
      }

      function insideAssistant(node) {
        for (let el = node?.parentElement; el; el = el.parentElement) {
          if (typeof el.className === 'string' && /(^|\s)mi-(?:dock|hint)(?:\s|$)/.test(el.className)) return true;
        }
        return false;
      }

      // Hidden captcha iframes stay in the page after the slider is solved.
      // Only a visible challenge should pause the load.
      function sliderCopyVisible() {
        const root = document.body;
        if (!root || typeof document.createTreeWalker !== 'function' || typeof NodeFilter === 'undefined') return false;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        let steps = 0;
        while ((node = walker.nextNode()) && steps < 20000) {
          steps += 1;
          if (insideAssistant(node)) continue;
          const text = node.textContent?.replace(/\s+/g, ' ').trim() || '';
          if (!text || text.length > 80) continue;
          if (/滑动即可完成拼图|请向右滑动|向右拖动滑块|拖动滑块完成拼图/.test(text)) return true;
        }
        return false;
      }

      function challengeOpen() {
        try {
          if (isVerification(new URL(location.href))) return true;
        } catch { /* location can disappear while the document is unloading */ }
        for (const frame of document.querySelectorAll?.('iframe') || []) {
          const src = `${frame.getAttribute?.('src') || ''} ${frame.src || ''}`;
          if (/bgn_verification|captcha|security-verification/i.test(src) && isShown(frame)) return true;
        }
        const nodes = document.querySelectorAll?.('[role="dialog"], [role="alertdialog"], [role="heading"], h1, h2') || [];
        for (const node of nodes) {
          if (isShown(node) && challengeCopy(node)) return true;
        }
        return sliderCopyVisible();
      }

      function storeBlocked() {
        const scopes = document.querySelectorAll?.('.mainContent') || [];
        const list = scopes.length ? scopes : [document.body];
        for (const scope of list) {
          const text = `${scope?.innerText || scope?.textContent || ''}`;
          if (/该店铺目前无法使用|此店铺目前无法使用|this store is currently unavailable|this shop is currently unavailable/i.test(text)) return true;
        }
        return false;
      }

      function listFinished() {
        const scopes = document.querySelectorAll?.('.mainContent') || [];
        const list = scopes.length ? scopes : [document.body];
        for (const scope of list) {
          const text = `${scope?.innerText || scope?.textContent || ''}`;
          if (/没有更多商品|没有更多产品|no more products|no more items/i.test(text)) return true;
        }
        return false;
      }

      function revealList(root) {
        const list = root?.querySelector?.('.js-goods-list');
        for (let node = list; node && node !== document.body; node = node.parentElement) {
          if (node.scrollHeight > node.clientHeight + 20) node.scrollTop = node.scrollHeight;
        }
        try { list?.lastElementChild?.scrollIntoView?.({ block: 'end' }); } catch { /* the card may already have been removed */ }
        const scrolling = document.scrollingElement || document.documentElement;
        window.scrollTo?.({ top: scrolling?.scrollHeight || 0, behavior: 'instant' });
      }

      function readResumeRaw() {
        const fromPage = safeStorageGet(resumeKey);
        if (fromPage) return fromPage;
        try {
          if (typeof GM_getValue === 'function') {
            const saved = GM_getValue(resumeKey, '');
            if (typeof saved === 'string' && saved) return saved;
          }
        } catch { /* the grant is absent in the test harness */ }
        return null;
      }

      function writeResumeRaw(value) {
        safeStorageSet(resumeKey, value);
        try { if (typeof GM_setValue === 'function') GM_setValue(resumeKey, value); } catch { /* same as above */ }
      }

      function clearResumeRaw() {
        safeStorageRemove(resumeKey);
        try { if (typeof GM_deleteValue === 'function') GM_deleteValue(resumeKey); } catch { /* same as above */ }
      }

      function readResume() {
        const raw = readResumeRaw();
        if (!raw) return null;
        try {
          const data = JSON.parse(raw);
          if (!data || typeof data.key !== 'string' || !Array.isArray(data.items)) return null;
          if (!Number.isFinite(data.savedAt) || Date.now() - data.savedAt > resumeTtl) {
            clearResumeRaw();
            return null;
          }
          const items = [];
          for (const item of data.items) {
            if (!item || typeof item.url !== 'string' || typeof item.name !== 'string' || !item.url.startsWith('https://')) continue;
            items.push({
              id: item.id || '',
              url: item.url,
              fallback: typeof item.fallback === 'string' ? item.fallback : item.url,
              name: item.name,
            });
          }
          return { key: data.key, maxItems: Number.isFinite(data.maxItems) ? data.maxItems : null, items };
        } catch {
          return null;
        }
      }

      function writeResume(key, maxItems, items) {
        writeResumeRaw(JSON.stringify({
          key,
          maxItems: Number.isFinite(maxItems) ? maxItems : null,
          savedAt: Date.now(),
          items: [...items.values()].slice(0, 20000).map(item => ({
            id: item.id || '', url: item.url, fallback: item.fallback, name: item.name,
          })),
        }));
      }

      function mount(currentUrl) {
        const isStore = currentUrl.pathname?.endsWith('/mall.html');
        const isSearch = currentUrl.pathname?.endsWith('/search_result.html');
        const productId = currentUrl.pathname?.match(/-g-(\d+)\.html$/)?.[1];
        const isCategory = !isStore && !isSearch && !productId && /(?:-o3-|\bchannel\b)/i.test(currentUrl.pathname || '');
        const isListing = isSearch || isCategory;
        let observer;
        let timer;
        let hintTimer;
        let dock;
        let button;
        let hint;
        let stop = false;
        let abandoned = false;
        const dispose = () => {
          stop = true;
          abandoned = true;
          observer?.disconnect?.();
          if (timer) clearTimeout(timer);
          if (hintTimer) clearInterval(hintTimer);
          dock?.remove?.();
          button?.closest?.('.mi-dock')?.remove?.();
          button?.remove?.();
          hint?.remove?.();
          if (isListing && typeof document !== 'undefined') {
            document.querySelectorAll?.('[data-temu-store-link]')?.forEach?.(link => link.remove?.());
          }
        };

        if (productId) {
          const key = 'temu-open-store';
          if (currentUrl.searchParams.has('tm_open_store')) safeStorageSet(key, productId);
          if (safeStorageGet(key) === productId) {
            const openStore = () => {
              const link = [...unsafeWindow.document.querySelectorAll('a[href="/mall.html"]')].find(element =>
                element.textContent.trim() && !element.hasAttribute('aria-label') && element.getBoundingClientRect().width);
              // shortcut: this hydration check depends on Temu's React renderer; update it if the renderer changes.
              const reactKey = link && Object.keys(link).find(name => name.startsWith('__reactProps$'));
              if (!reactKey || typeof link[reactKey]?.onClick !== 'function') return false;
              safeStorageRemove(key);
              link.click();
              return true;
            };
            if (openStore()) return dispose;
            if (typeof document !== 'undefined' && document?.body) {
              hint = document.createElement('div');
              hint.textContent = '正在进入店铺；如未跳转，请在商品页点击“全部商品”。';
              styleControl(hint, 'hint');
              document.body.append(hint);
              hintTimer = setInterval(() => {
                if (openStore()) { clearInterval(hintTimer); hintTimer = null; hint.remove?.(); }
              }, 1000);
            }
          }
          if (typeof document === 'undefined' || typeof document.createElement !== 'function') return dispose;

          button = document.createElement('button');
          button.dataset.temuImageDownload = 'true';
          button.type = 'button';
          button.textContent = '下载当前商品主图';
          button.title = '下载当前商品主图及轮播高清图';
          styleControl(button, 'download');

          const storeBtn = document.createElement('button');
          storeBtn.type = 'button';
          storeBtn.className = 'mi-subaction';
          storeBtn.dataset.temuOpenStore = 'true';
          storeBtn.textContent = '进入卖家店铺';
          storeBtn.title = '跳转到该商品所属店铺';
          storeBtn.addEventListener('click', () => {
            const doc = (typeof unsafeWindow !== 'undefined' && unsafeWindow.document) || document;
            const links = [...(doc.querySelectorAll?.('a[href*="/mall.html"]') || [])];
            const hydrated = links.find(el => {
              const reactKey = Object.keys(el).find(name => name.startsWith('__reactProps$'));
              return reactKey && typeof el[reactKey]?.onClick === 'function';
            });
            if (hydrated) {
              hydrated.click();
              return;
            }
            const fallbackLink = links.find(el => el.getAttribute?.('href') || el.href);
            if (fallbackLink?.href || fallbackLink?.getAttribute?.('href')) {
              location.href = new URL(fallbackLink.href || fallbackLink.getAttribute('href'), location.origin).href;
              return;
            }
            storeBtn.textContent = '请点击页面店铺名称进入';
          });

          dock = mountDownload(button, [storeBtn]);

          let running = false;
          button.addEventListener('click', async () => {
            if (running) {
              stop = true;
              button.textContent = '正在停止…';
              return;
            }
            running = true;
            stop = false;
            let completed = 0;
            let failed = 0;
            let fallbackCount = 0;
            let lastError = '';
            const files = [];
            const archiveName = document.querySelector?.('h1')?.textContent?.trim() || `temu_${productId}`;
            const seenUrls = new Set();
            const pending = [];
            for (const image of document.querySelectorAll?.('img[data-js-main-img="true"], [role="region"] img, img') || []) {
              const rect = image.getBoundingClientRect?.();
              if (rect && rect.width > 0 && rect.width < 80) continue;
              const info = parseTemuImage(image, productId);
              if (!info || seenUrls.has(info.url)) continue;
              seenUrls.add(info.url);
              pending.push(info);
            }
            if (!pending.length) {
              running = false;
              button.textContent = '未找到商品主图';
              return;
            }
            button.textContent = `获取主图 0/${pending.length}（点击停止）`;
            try {
              await downloadInParallel(pending, async (item, interrupted) => {
                let result = await fetchImage(item.url);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && item.url !== item.fallback) {
                  result = await fetchImage(item.fallback);
                  if (!result.error) fallbackCount++;
                }
                if (result.error) {
                  failed++;
                  lastError = result.error;
                  console.error('Temu 主图获取失败：', item.url, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name: item.name, data: result.data });
                }
                if (!stop) button.textContent = `获取主图 ${completed + failed}/${pending.length}（点击停止）`;
              }, () => stop);
            } catch (error) { lastError = error.message || '获取失败'; }
            let packed = '';
            if (files.length) {
              try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, false); }
              catch (error) { lastError = error.message || 'ZIP 打包失败'; }
            }
            running = false;
            if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
            else if (lastError || failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${lastError || '部分失败'}`;
            else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
            button.title = [packed && `已生成 ${packed}`, lastError, failed && `${failed} 张未取得`, fallbackCount && `${fallbackCount} 张使用页面图片`, '点击可重试'].filter(Boolean).join('；');
          });
          return dispose;
        }

        if (!isStore && !isListing) {
          dock = mountDownload();
          const resume = readResume();
          if (resume && isVerification(currentUrl)) {
            const empty = dock?.querySelector?.('.mi-empty');
            if (empty) empty.textContent = '请完成安全验证。通过后会回到列表并自动继续加载、下载。';
            dock?.querySelector?.('.mi-toggle')?.click?.();
          }
          return dispose;
        }

        if (isListing) {
          function addStoreLinks() {
            for (const image of document.querySelectorAll(imageSelector)) {
              const cover = image.closest('[data-tooltip^="goodsImage-"]');
              const id = cover?.dataset.tooltip.match(/^goodsImage-(\d+)$/)?.[1];
              if (!id || cover.querySelector('[data-temu-store-link]')) continue;

              const product = image.closest('[data-tooltip^="goodContainer-"]')?.querySelector('a[href*="-g-"]');
              if (!product) continue;

              const link = document.createElement('a');
              link.dataset.temuStoreLink = 'true';
              const url = new URL(product.href);
              url.searchParams.set('tm_open_store', '1');
              link.href = url.href;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              link.textContent = '进入店铺';
              link.title = '打开该商品所属店铺';
              styleControl(link, 'entry');
              link.addEventListener('click', event => event.stopPropagation());
              cover.append(link);
            }
          }

          addStoreLinks();
          if (typeof MutationObserver === 'function' && document?.body) {
            observer = new MutationObserver(() => {
              if (!timer) timer = setTimeout(() => { timer = null; addStoreLinks(); }, 200);
            });
            observer.observe(document.body, { childList: true, subtree: true });
          }
        }

        button = document.createElement('button');
        button.dataset.temuImageDownload = 'true';
        button.type = 'button';
        button.textContent = isStore ? '下载店铺全部主图' : '下载商品主图';
        button.title = isStore ? '自动加载店铺商品后下载主图' : '自动加载并下载搜索/列表商品主图';
        styleControl(button, 'download');
        const { box: optionsBox, limitInput: maxItemsInput } = createPanelOptions({
          limitLabel: '数量上限（张）',
          limitDataset: 'temuMaxItems',
        });
        dock = mountDownload(button, [optionsBox]);

        let running = false;
        let resumeBoot = false;
        let resumeBoots = 0;
        const savedResume = readResume();
        const pageKey = listingKey(currentUrl);
        if (savedResume?.key === pageKey) {
          if (savedResume.maxItems) maxItemsInput.value = String(savedResume.maxItems);
          resumeBoot = true;
          dock?.querySelector?.('.mi-toggle')?.click?.();
          setTimeout(() => {
            if (!running && !abandoned) button.click();
          }, 0);
        }
        button.addEventListener('click', async () => {
          if (running) {
            stop = true;
            button.textContent = '正在停止…';
            return;
          }
          const fromResume = resumeBoot;
          resumeBoot = false;
          running = true;
          stop = false;
          abandoned = false;
          const token = ++runToken;
          activeRun = token;
          let keepResume = false;
          const pending = new Map();
          const remember = info => {
            if (!info?.url) return;
            pending.set(`${info.id || ''}:${info.url}`, info);
          };
          const absorb = scope => {
            for (const image of scope?.querySelectorAll?.(imageSelector) || []) remember(parseTemuImage(image));
          };
          let hideHook = null;
          try {
            const archiveName = isStore ? document.querySelector('h1')?.textContent.trim() : (isListing ? '搜索结果' : '');
            if (!archiveName) {
              button.textContent = '未识别店铺名称，请等待页面加载';
              if (fromResume && resumeBoots < 30) {
                resumeBoots += 1;
                keepResume = true;
                setTimeout(() => {
                  if (!running && !abandoned) { resumeBoot = true; button.click(); }
                }, 500);
              }
              return;
            }
            const rawLimit = Number.parseInt(maxItemsInput?.value || '', 10);
            const maxItems = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : Infinity;
            const resumed = readResume();
            if (resumed?.key === pageKey) for (const item of resumed.items) remember(item);
            let root = isStore ? storeRoot() : document;
            let incomplete = false;
            let blocked = false;
            const checkpoint = () => writeResume(pageKey, maxItems, pending);
            hideHook = () => { if (!abandoned) checkpoint(); };
            window.addEventListener?.('pagehide', hideHook);
            absorb(root);
            checkpoint();
            const pauseForChallenge = async count => {
              button.textContent = `请完成安全验证，通过后自动继续（已加载 ${count}，点击停止）`;
              checkpoint();
              let challenged = false;
              while (!stop && !abandoned) {
                await wait(300);
                if (challengeOpen()) {
                  challenged = true;
                  continue;
                }
                if (challenged) return 'retry';
                return 'clear';
              }
              return 'stop';
            };
            const waitForList = async () => {
              const deadline = Date.now() + 30000;
              while (!stop && !abandoned && Date.now() < deadline) {
                if (storeBlocked()) return 'blocked';
                if (challengeOpen()) {
                  const paused = await pauseForChallenge(pending.size);
                  if (paused === 'stop') return 'stop';
                  continue;
                }
                if (listFinished()) return 'done';
                root = isStore ? storeRoot() : document;
                absorb(root);
                if (root && findMore(root, isListing || isStore)) return 'ready';
                button.textContent = `验证已通过，正在恢复列表（已加载 ${pending.size}，点击停止）`;
                await wait(300);
              }
              return stop || abandoned ? 'stop' : 'stall';
            };
            let recovering = fromResume;
            while (!stop && !abandoned && pending.size < maxItems) {
              if (storeBlocked()) { blocked = true; break; }
              if (listFinished()) break;
              root = isStore ? storeRoot() : document;
              absorb(root);
              if (pending.size >= maxItems || listFinished()) break;
              const more = root ? findMore(root, isListing || isStore) : null;
              if (!root || !more) {
                if (challengeOpen()) recovering = true;
                if (recovering) {
                  const status = await waitForList();
                  if (status === 'blocked') { blocked = true; break; }
                  if (status === 'stop' || status === 'done') break;
                  if (status === 'stall') {
                    if (isStore) incomplete = true;
                    break;
                  }
                  recovering = false;
                  continue;
                }
                break;
              }
              const before = pending.size;
              button.textContent = `${fromResume && pending.size ? '继续加载' : (isStore ? '正在加载店铺商品' : '正在加载更多商品')}（${pending.size}，点击停止）`;
              more.click();
              revealList(root);
              const deadline = Date.now() + 20000;
              let outcome = 'stall';
              let challenged = false;
              while (!stop && !abandoned) {
                await wait(300);
                if (storeBlocked()) {
                  blocked = true;
                  button.textContent = `店铺无法使用，准备保存已加载的 ${pending.size} 张`;
                  outcome = 'blocked';
                  break;
                }
                if (challengeOpen()) {
                  if (!challenged) checkpoint();
                  challenged = true;
                  recovering = true;
                  button.textContent = `请完成安全验证，通过后自动继续（已加载 ${pending.size}，点击停止）`;
                  continue;
                }
                root = isStore ? storeRoot() || root : document;
                absorb(root);
                if (pending.size > before) { outcome = 'grew'; break; }
                if (listFinished()) { outcome = 'done'; break; }
                if (challenged) { outcome = 'retry'; break; }
                if (Date.now() >= deadline) break;
              }
              if (stop || abandoned || outcome === 'blocked') break;
              checkpoint();
              if (outcome === 'grew' || outcome === 'done') recovering = false;
              else if (outcome === 'retry') recovering = true;
              if (outcome === 'stall') {
                if (recovering) {
                  recovering = false;
                  continue;
                }
                if (isStore) incomplete = true;
                break;
              }
            }
            if (abandoned) { keepResume = true; return; }

            root = isStore ? storeRoot() : document;
            const images = root ? root.querySelectorAll(imageSelector) : [];
            let unavailable = 0;
            for (const image of images) {
              const info = parseTemuImage(image);
              if (!info) {
                unavailable++;
                continue;
              }
              remember(info);
            }

            const items = [...pending.values()].slice(0, maxItems);
            if (!items.length) {
              button.textContent = blocked ? '该店铺目前无法使用' : incomplete ? '店铺商品未加载完整，点击重试' : images.length ? '暂无新主图' : '未找到商品主图';
              if (blocked) button.title = 'Temu 已限制继续浏览该店铺';
              return;
            }

            let completed = 0;
            let failed = 0;
            let fallbackCount = 0;
            let lastError;
            const files = [];
            button.textContent = `获取主图 0/${items.length}（点击停止）`;
            try {
              await downloadInParallel(items, async (item, interrupted) => {
                let result = await fetchImage(item.url);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && item.url !== item.fallback) {
                  result = await fetchImage(item.fallback);
                  if (!result.error) fallbackCount++;
                }
                if (result.error) {
                  failed++;
                  lastError = result.error;
                  console.error('Temu 主图获取失败：', item.url, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name: item.name, data: result.data });
                }
                if (!stop) button.textContent = `获取主图 ${completed + failed}/${items.length}（点击停止）`;
              }, () => stop || abandoned);
            } catch (error) { lastError = error.message || '获取失败'; }
            if (abandoned) { keepResume = true; return; }
            let packed = '';
            if (files.length) {
              try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, isStore); }
              catch (error) { lastError = error.message || 'ZIP 打包失败'; }
            }
            if (blocked) {
              button.textContent = `店铺无法使用，已${packed ? '打包' : '取得'} ${completed} 张`;
            } else if (stop) {
              button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
            } else if (lastError || failed) {
              button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${lastError || '部分失败'}`;
            } else if (incomplete || unavailable) {
              button.textContent = `已打包 ${completed} 张，部分商品未取得`;
            } else {
              button.textContent = `已打包 ${completed} 张，点击重新下载`;
            }
            button.title = [
              packed && `已生成 ${packed}`,
              lastError,
              failed && `${failed} 张未取得`,
              fallbackCount && `${fallbackCount} 张使用页面图片`,
              blocked && 'Temu 已限制继续浏览该店铺，已保存限制前加载到的图片',
              (incomplete || unavailable) && !blocked && !lastError && !failed && `店铺列表可能未加载完整，或有 ${unavailable} 张图片地址不可用`,
              '点击可重试',
            ].filter(Boolean).join('；');
          } finally {
            running = false;
            if (hideHook) window.removeEventListener?.('pagehide', hideHook);
            if (activeRun === token) activeRun = 0;
            if (abandoned) keepResume = true;
            if (!keepResume && runToken === token) clearResumeRaw();
          }
        });
        return dispose;
      }

      let lastUrl = '';
      let dispose = () => {};
      const updateRoute = () => {
        if (location.href === lastUrl) return;
        if (activeRun) runToken += 1;
        dispose();
        lastUrl = location.href;
        dispose = mount(new URL(lastUrl));
      };
      if (typeof MutationObserver === 'function' && typeof document !== 'undefined' && document?.body) {
        new MutationObserver(updateRoute).observe(document.body, { childList: true, subtree: true });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', updateRoute);
        window.addEventListener('pageshow', event => {
          if (!event?.persisted) return;
          lastUrl = '';
          updateRoute();
        });
      }
      updateRoute();
    })();
  }

  // amazon
  if (isAmazon) {
    (() => {
      'use strict';

      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const cardSelector = '.s-main-slot [data-component-type="s-search-result"][data-asin]:not([data-asin=""])';
      const nextSelector = 'a.s-pagination-next:not(.s-pagination-disabled):not([aria-disabled="true"]), ul.a-pagination li.a-last:not(.a-disabled) a[href]';
      const bestSellerPathRe = /^\/(?:gp\/(?:bestsellers|new-releases|movers-and-shakers|most-wished-for|gift-ideas)|(?:[^/]+\/)?(?:zgbs|znr|zsms|zmwf|zgi|bestsellers))(?:\/|$)/i;
      const normalizePath = pathname => pathname.replace(/^\/-\/[a-z]{2}(?:[-_][a-z]{2,4})?(?=\/)/i, '');

      function findProductSeller(root = document) {
        const link = root.querySelector?.('#sellerProfileTriggerId[href], #merchant-info a[href*="seller="], #tabular-buybox a[href*="seller="], #fulfillerInfoFeature_feature_div a[href*="seller="], [offer-display-feature-name="desktop-merchant-info"] a[href*="seller="], #exports_desktop_qualifiedBuybox_tabular_feature_div a[href*="seller="], a[href*="/sp?"][href*="seller="], a[href*="/gp/help/seller/"][href*="seller="], #merchant-info a[href*="me="], #tabular-buybox a[href*="me="]');
        if (!link) return null;
        let parsed;
        try { parsed = new URL(link.href, location.href); } catch { return null; }
        const seller = parsed.searchParams.get('seller') || parsed.searchParams.get('me');
        if (!seller || !/^[A-Z0-9]{5,20}$/i.test(seller)) return null;
        const storeUrl = new URL('/s', location.origin);
        storeUrl.searchParams.set('me', seller);
        return { seller, name: link.textContent?.trim() || '', storeUrl: storeUrl.href };
      }

      function isSponsoredCard(card) {
        if (/\bAdHolder\b/.test(card?.className || '')) return true;
        return /(?:\bsponsored\b|\bgesponsert\b|\bsponsorisé\b|\bpatrocinado\b|\bsponsorizzato\b|\bgesponsord\b|\bsponsorowane\b|\bsponsrad\b|\bsponsorlu\b|スポンサー|赞助|贊助)/i.test(card?.textContent || '');
      }

      function originalImage(image) {
        if (!image) return null;
        const sources = [image.getAttribute?.('data-old-hires')];
        const dynamicRaw = image.getAttribute?.('data-a-dynamic-image');
        if (dynamicRaw) {
          try {
            const entries = Object.entries(JSON.parse(dynamicRaw))
              .sort(([, a], [, b]) => ((Number(b?.[0]) || 0) * (Number(b?.[1]) || 0)) - ((Number(a?.[0]) || 0) * (Number(a?.[1]) || 0)));
            for (const [candidate] of entries) sources.push(candidate);
          } catch {}
        }
        sources.push(image.getAttribute?.('data-src'));
        const srcset = image.getAttribute?.('srcset');
        if (srcset) {
          for (const part of srcset.split(',').reverse()) {
            const candidate = part.trim().split(/\s+/)[0];
            if (candidate) sources.push(candidate);
          }
        }
        sources.push(image.getAttribute?.('src'));
        for (const source of sources) {
          if (!source) continue;
          let url;
          try { url = new URL(source, location.origin); } catch { continue; }
          if (url.protocol !== 'https:' || !/(^|\.)(?:media-amazon\.com|ssl-images-amazon\.com|images-amazon\.com)$/i.test(url.hostname)) continue;
          if (/\/images\/[GS]\//i.test(url.pathname) || /(?:play-button|play-icon|transparent-pixel|grey-pixel|360_icon|spin-icon|sprite)/i.test(url.pathname)) continue;
          url.search = '';
          url.hash = '';
          const fallback = new URL(url.href);
          url.pathname = url.pathname.replace(/\._[^/]*_\.(?=jpe?g$|png$|webp$)/i, '.');
          const extension = url.pathname.match(/\.(jpe?g|png|webp)$/i)?.[1].toLowerCase();
          if (extension) return { url: url.href, fallback: fallback.href, extension: extension === 'jpeg' ? 'jpg' : extension };
        }
        return null;
      }

      function createSellerEntryLink(asin) {
        const link = document.createElement('a');
        link.dataset.amazonSellerLink = 'true';
        const url = new URL(`/dp/${asin}`, location.origin);
        url.searchParams.set('amazon_open_seller', '1');
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.textContent = '进入卖家店铺';
        link.title = '打开该商品当前卖家的商品列表';
        styleControl(link, 'entry');
        link.addEventListener('click', event => event.stopPropagation());
        return link;
      }

      function extractBestSellerCards(root) {
        const seenCards = new Set();
        const results = [];
        for (const el of root.querySelectorAll('#gridItemRoot, .zg-item-immersion, [id^="p13n-asin-index-"], .p13n-sc-uncoverable-faceout')) {
          const container = el.closest?.('#gridItemRoot, .zg-item-immersion') || el;
          if (seenCards.has(container)) continue;
          let asin = el.dataset?.asin;
          if (!/^[A-Z0-9]{10}$/i.test(asin || '')) {
            const metaEl = el.getAttribute?.('data-p13n-asin-metadata') ? el : el.querySelector?.('[data-p13n-asin-metadata]');
            const metaRaw = metaEl?.getAttribute?.('data-p13n-asin-metadata');
            if (metaRaw) {
              try { asin = JSON.parse(metaRaw).asin; } catch {}
            }
          }
          if (!/^[A-Z0-9]{10}$/i.test(asin || '')) {
            const faceout = /^[A-Z0-9]{10}$/i.test(el.id || '') ? el : el.querySelector?.('.p13n-sc-uncoverable-faceout[id]');
            if (/^[A-Z0-9]{10}$/i.test(faceout?.id || '')) asin = faceout.id;
          }
          if (!/^[A-Z0-9]{10}$/i.test(asin || '')) {
            const href = el.querySelector?.('a[href*="/dp/"], a[href*="/gp/product/"]')?.getAttribute?.('href');
            asin = href?.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:[/?]|$)/i)?.[1];
          }
          if (!/^[A-Z0-9]{10}$/i.test(asin || '')) continue;
          seenCards.add(container);
          const image = el.querySelector?.('img.p13n-product-image, img.s-image, a[href*="/dp/"] img, img') ||
            container.querySelector?.('img.p13n-product-image, img.s-image, a[href*="/dp/"] img, img');
          results.push({ asin: asin.toUpperCase(), image, card: container });
        }
        return results;
      }

      async function fetchAmazonImage(image, id, interrupted) {
        let result = await fetchImage(image.url);
        let usedFallback = false;
        if (result.error && !interrupted() && !permissionErrors.includes(result.error) && image.url !== image.fallback) {
          result = await fetchImage(image.fallback);
          if (!result.error) usedFallback = true;
        }
        if (result.error) {
          console.error('Amazon 主图获取失败：', id, result.error);
          if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
        }
        return { ...result, usedFallback };
      }

      function mount(currentUrl) {
        const cleanPath = normalizePath(currentUrl.pathname);
        const productId = cleanPath.match(/\/(?:dp|gp\/(?:product|aw\/d))\/([A-Z0-9]{10})(?:\/|$)/i)?.[1].toUpperCase();
        const profileSellerId = /^\/(?:sp\/?|gp\/help\/seller\/[^/]+)$/i.test(cleanPath) ? currentUrl.searchParams.get('seller') : null;
        const storeSellerId = /^\/s\/?$/i.test(cleanPath) ? currentUrl.searchParams.get('me') : null;
        const sellerId = storeSellerId || profileSellerId;
        const isStore = sellerId !== null;
        const isBestSellers = !productId && !isStore && bestSellerPathRe.test(cleanPath);
        const isSearch = !isStore && !productId && !isBestSellers && /^\/[sb]\/?$/i.test(cleanPath);

        let observer;
        let sellerObserver;
        let timer;
        let dock;
        let button;
        let hint;
        let stop = false;
        const dispose = () => {
          stop = true;
          observer?.disconnect?.();
          sellerObserver?.disconnect?.();
          if (timer) clearTimeout(timer);
          dock?.remove?.();
          button?.closest?.('.mi-dock')?.remove?.();
          button?.remove?.();
          hint?.remove?.();
          if (typeof document !== 'undefined') {
            document.querySelectorAll?.('[data-amazon-seller-link]')?.forEach?.(link => link.remove?.());
          }
        };

        if (productId) {
          const key = 'amazon-open-seller';
          if (currentUrl.searchParams.has('amazon_open_seller')) safeStorageSet(key, productId);
          if (safeStorageGet(key) === productId) {
            const openSeller = () => {
              const info = findProductSeller(document);
              if (!info) return false;
              if (info.name) safeStorageSet(`amazon-seller-name:${info.seller}`, info.name);
              safeStorageRemove(key);
              location.replace(info.storeUrl);
              return true;
            };
            if (openSeller()) return dispose;
            if (typeof document !== 'undefined' && document?.body) {
              hint = document.createElement('div');
              hint.textContent = '正在查找卖家；如未跳转，请在商品页查看 Sold by。';
              styleControl(hint, 'hint');
              document.body.append(hint);
              sellerObserver = new MutationObserver(() => {
                if (openSeller()) { sellerObserver.disconnect(); hint.remove?.(); }
              });
              sellerObserver.observe(document.body, { childList: true, subtree: true });
            }
          }
          if (typeof document === 'undefined' || typeof document.createElement !== 'function') return dispose;

          button = document.createElement('button');
          button.dataset.amazonImageDownload = 'true';
          button.type = 'button';
          button.textContent = '下载当前商品主图';
          button.title = '下载当前商品主图及画廊高清图';
          styleControl(button, 'download');

          const sellerBtn = document.createElement('button');
          sellerBtn.type = 'button';
          sellerBtn.className = 'mi-subaction';
          sellerBtn.dataset.amazonOpenStore = 'true';
          sellerBtn.textContent = '进入卖家商品列表';
          sellerBtn.title = '打开当前商品卖家的全部商品列表';
          sellerBtn.addEventListener('click', () => {
            const info = findProductSeller(document);
            if (!info) {
              sellerBtn.textContent = '未识别第三方卖家';
              return;
            }
            if (info.name) safeStorageSet(`amazon-seller-name:${info.seller}`, info.name);
            location.href = info.storeUrl;
          });

          dock = mountDownload(button, [sellerBtn]);

          let running = false;
          button.addEventListener('click', async () => {
            if (running) {
              stop = true;
              button.textContent = '正在停止…';
              return;
            }
            running = true;
            stop = false;
            let completed = 0;
            let failed = 0;
            let fallback = 0;
            let problem = '';
            const files = [];
            const archiveName = document.querySelector('#productTitle')?.textContent?.trim() || productId;

            try {
              const candidates = [
                document.querySelector('#landingImage, #imgBlkFront, #main-image, #ebooksImgBlkFront, #main-image-container img'),
                ...(document.querySelectorAll('#altImages li.imageThumbnail img, #altImages li.item:not(.videoBlockIngress):not(.a-hidden) img') || []),
              ];
              const seenUrls = new Set();
              const pending = [];
              for (const img of candidates) {
                if (!img) continue;
                if (img.closest?.('.videoBlockIngress, .videoThumbnail, [class*="video"]')) continue;
                const info = originalImage(img);
                if (!info || seenUrls.has(info.url)) continue;
                seenUrls.add(info.url);
                pending.push(info);
              }
              if (!pending.length) throw new Error('未找到商品主图');
              button.textContent = `已取得 0/${pending.length}（点击停止）`;
              await downloadInParallel(pending, async (image, interrupted) => {
                const result = await fetchAmazonImage(image, productId, interrupted);
                if (result.usedFallback) fallback++;
                if (result.error) {
                  failed++;
                } else {
                  completed++;
                  files.push({ name: `amazon_${productId}.${image.extension}`, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed}/${pending.length}（点击停止）`;
              }, () => stop);
            } catch (error) {
              problem = error.message || '加载失败';
            }

            let packed = '';
            if (files.length) {
              try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, false); }
              catch (error) { problem = error.message || 'ZIP 打包失败'; }
            }
            running = false;
            if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
            else if (problem) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
            else if (failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
            else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
            button.title = [packed && `已生成 ${packed}`, problem, failed && `${failed} 张下载失败`, fallback && `${fallback} 张使用页面图片`, '再次点击可重试'].filter(Boolean).join('；');
          });
          return dispose;
        }

        if (!isStore && !isSearch && !isBestSellers) {
          dock = mountDownload();
          return dispose;
        }

        if (isSearch || isBestSellers) {
          const addLinks = () => {
            if (isSearch) {
              for (const card of document.querySelectorAll(cardSelector)) {
                const asin = card.dataset?.asin;
                const image = card.querySelector?.('img.s-image');
                const container = image?.closest?.('[data-cy="image-container"], .s-product-image-container');
                if (!/^[A-Z0-9]{10}$/i.test(asin || '') || !container || container.querySelector?.('[data-amazon-seller-link]')) continue;
                container.append(createSellerEntryLink(asin));
              }
            } else {
              for (const { asin, image, card } of extractBestSellerCards(document)) {
                const container = image?.closest?.('.a-section, .zg-item-immersion, #gridItemRoot, .p13n-sc-uncoverable-faceout') || card;
                if (!container || container.querySelector?.('[data-amazon-seller-link]')) continue;
                if (container.style && !container.style.position) container.style.position = 'relative';
                appendIf(container, createSellerEntryLink(asin));
              }
            }
          };
          addLinks();
          if (typeof MutationObserver === 'function' && document?.body) {
            observer = new MutationObserver(() => {
              if (!timer) timer = setTimeout(() => { timer = null; addLinks(); }, 200);
            });
            observer.observe(document.body, { childList: true, subtree: true });
          }
        }

        const sellerPage = url => url.origin === location.origin && /^\/s\/?$/i.test(normalizePath(url.pathname)) && url.searchParams.get('me') === sellerId;
        const searchPage = url => url.origin === location.origin && /^\/[sb]\/?$/i.test(normalizePath(url.pathname)) && !url.searchParams.has('me');
        const bestSellerPage = url => url.origin === location.origin && bestSellerPathRe.test(normalizePath(url.pathname));

        button = document.createElement('button');
        button.dataset.amazonImageDownload = 'true';
        button.type = 'button';
        button.textContent = isStore ? '下载卖家全部主图' : isBestSellers ? '自动翻页下载榜单主图' : '自动翻页下载主图';
        button.title = isStore ? '逐页下载当前卖家商品的主图' : isBestSellers ? '自动加载并翻页下载榜单商品主图' : '自动翻页下载搜索结果商品主图';
        styleControl(button, 'download');

        const extraNodes = [];
        if (profileSellerId) {
          const viewStoreLink = document.createElement('a');
          viewStoreLink.className = 'mi-subaction';
          viewStoreLink.dataset.amazonViewStore = 'true';
          const storeUrl = new URL('/s', location.origin);
          storeUrl.searchParams.set('me', sellerId);
          viewStoreLink.href = storeUrl.href;
          viewStoreLink.textContent = '查看卖家商品列表';
          viewStoreLink.title = '打开该卖家的商品搜索列表';
          extraNodes.push(viewStoreLink);
        }

        const { box: optionsBox, limitInput: maxPagesInput, skipAdsInput } = createPanelOptions({
          limitLabel: '翻页上限（页）',
          limitDataset: 'amazonMaxPages',
          skipAdsLabel: (isSearch || isStore) ? '跳过 Sponsored 广告' : '',
          skipAdsDataset: 'amazonSkipAds',
          skipAdsKey: isStore ? 'mi-amazon-store-skip-ads' : 'mi-amazon-search-skip-ads',
          skipAdsDefault: isStore,
        });
        extraNodes.push(optionsBox);

        dock = mountDownload(button, extraNodes);

        const resolveSellerName = root =>
          [...(root?.querySelectorAll?.('#searchDropdownBox option') || [])].find(option => option.value === `me=${sellerId}`)?.textContent?.trim() ||
          root?.querySelector?.('#seller-name, #sellerName, .s-breadcrumb h1 .a-color-state')?.textContent?.trim() || '';

        let running = false;
        button.addEventListener('click', async () => {
          if (running) {
            stop = true;
            button.textContent = '正在停止…';
            return;
          }
          running = true;
          stop = false;
          let completed = 0;
          let failed = 0;
          let unavailable = 0;
          let fallback = 0;
          let skippedAds = 0;
          let expected;
          let problem = '';
          let archiveName = isBestSellers
            ? (document.querySelector('#zg_banner_text, h1')?.textContent?.trim() || '亚马逊榜单')
            : isStore
              ? (resolveSellerName(document) || safeStorageGet(`amazon-seller-name:${sellerId}`) || '')
              : '搜索结果';
          const rawMax = Number.parseInt(maxPagesInput.value || '', 10);
          const maxPages = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : Infinity;
          const skipAds = Boolean(skipAdsInput?.checked);
          const files = [];
          const seen = new Set();
          const pages = new Set();
          let next = isStore ? (() => {
            const url = new URL('/s', location.origin);
            url.searchParams.set('me', sellerId);
            return url;
          })() : new URL(currentUrl.href);
          let pageNumber = 0;

          try {
            if (isStore && !/^[A-Z0-9]{5,20}$/i.test(sellerId)) throw new Error('卖家编号无效');
            while (next && pageNumber < maxPages && !stop) {
              const validator = isStore ? sellerPage : isBestSellers ? bestSellerPage : searchPage;
              if (!validator(next) || pages.has(next.href)) throw new Error('分页地址异常，已停止');
              pages.add(next.href);
              pageNumber++;

              let doc = document;
              let base = location.href;
              if (isStore || pageNumber > 1) {
                button.textContent = isStore
                  ? `加载店铺第 ${pageNumber} 页（点击停止）`
                  : `翻页加载第 ${pageNumber} 页（已取得 ${completed} 张，点击停止）`;
                if (pageNumber > 1) await wait(200);
                if (stop) break;
                const response = await fetch(next.href, { credentials: 'same-origin' });
                if (!response.ok) throw new Error(`页面请求失败：HTTP ${response.status}`);
                base = response.url || next.href;
                if (/validatecaptcha/i.test(new URL(base).pathname)) throw new Error('亚马逊要求安全验证');
                if (!validator(new URL(base))) throw new Error(isStore ? '页面已跳转，无法确认卖家' : '分页地址异常，已停止');
                doc = new DOMParser().parseFromString(await response.text(), 'text/html');
                if (doc.querySelector('form[action*="validateCaptcha"], #captchacharacters')) throw new Error('亚马逊要求安全验证');
              } else {
                if (document.querySelector?.('form[action*="validateCaptcha"], #captchacharacters')) throw new Error('亚马逊要求安全验证');
                if (isBestSellers && typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
                  for (let step = 0; step < 12 && !stop; step++) {
                    const maxScroll = Math.max(0, (document.documentElement?.scrollHeight || 0) - (window.innerHeight || 800));
                    const prevY = window.scrollY || 0;
                    if (prevY >= maxScroll - 40) break;
                    button.textContent = `加载榜单商品（第 ${pageNumber} 页，点击停止）`;
                    window.scrollTo({ top: Math.min(maxScroll, prevY + Math.max(400, Math.round((window.innerHeight || 800) * 0.8))), behavior: 'instant' });
                    await wait(300);
                    if ((window.scrollY || 0) <= prevY) break;
                  }
                }
              }

              if (isStore && !archiveName) archiveName = resolveSellerName(doc);

              const cards = isBestSellers
                ? extractBestSellerCards(doc)
                : [...doc.querySelectorAll(cardSelector)].map(card => ({
                    asin: card.dataset?.asin,
                    image: card.querySelector?.('img.s-image'),
                    card,
                  }));
              if (!cards.length) {
                if (pageNumber === 1) throw new Error('未找到商品列表');
                break;
              }
              if (isStore && expected === undefined) {
                const heading = doc.querySelector('h1')?.textContent.replace(/\s+/g, ' ').trim() || '';
                const count = heading.match(/\bof\s+(?:over\s+)?([\d,]+)\s+results?\b/i) || heading.match(/^([\d,]+)\s+results?\b/i);
                if (count) expected = Number(count[1].replace(/,/g, ''));
              }

              const pending = [];
              for (const item of cards) {
                if (stop) break;
                const asin = item.asin?.toUpperCase();
                if (!asin || !/^[A-Z0-9]{10}$/.test(asin) || seen.has(asin)) continue;
                if ((isStore || isSearch) && skipAds && isSponsoredCard(item.card)) { skippedAds++; continue; }
                seen.add(asin);
                const image = originalImage(item.image);
                if (!image) { unavailable++; continue; }
                pending.push({ asin, image });
              }
              if (pending.length) button.textContent = `已取得 ${completed} 张（点击停止）`;
              await downloadInParallel(pending, async ({ asin, image }, interrupted) => {
                const result = await fetchAmazonImage(image, asin, interrupted);
                if (result.usedFallback) fallback++;
                if (result.error) {
                  failed++;
                } else {
                  completed++;
                  files.push({ name: `amazon_${asin}.${image.extension}`, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed} 张（点击停止）`;
              }, () => stop);

              if (stop || pageNumber >= maxPages) break;
              const link = doc.querySelector(nextSelector);
              const href = link?.getAttribute?.('href');
              next = href ? new URL(href, base) : null;
            }
          } catch (error) {
            problem = error.message || '加载失败';
          }

          if (isStore && !archiveName) archiveName = `seller_${sellerId}`;
          let packed = '';
          if (files.length) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, isStore); }
            catch (error) { problem = error.message || 'ZIP 打包失败'; }
          }
          running = false;
          if (stop) {
            button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          } else if (problem) {
            button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
          } else if (failed || unavailable || (isStore && expected !== undefined && seen.size < expected)) {
            button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
          } else {
            button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
          }
          button.title = [
            packed && `已生成 ${packed}`,
            pageNumber > 1 && `共扫描 ${pageNumber} 页`,
            problem,
            failed && `${failed} 张下载失败`,
            unavailable && `${unavailable} 张图片地址不可用`,
            fallback && `${fallback} 张使用页面图片`,
            skippedAds && `跳过 ${skippedAds} 个广告`,
            expected !== undefined && `识别 ${seen.size}/${expected} 件商品`,
            '再次点击可重试',
          ].filter(Boolean).join('；');
        });
        return dispose;
      }

      let lastUrl = '';
      let dispose = () => {};
      const updateRoute = () => {
        if (location.href === lastUrl) return;
        dispose();
        lastUrl = location.href;
        dispose = mount(new URL(lastUrl));
      };
      if (typeof MutationObserver === 'function' && typeof document !== 'undefined' && document?.body) {
        new MutationObserver(updateRoute).observe(document.body, { childList: true, subtree: true });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', updateRoute);
      }
      updateRoute();
    })();
  }

  // wildberries
  if (isWildberries) {
    (() => {
      'use strict';

      const cardsSelector = '.catalog-page__main .product-card-list article.product-card[data-nm-id]';
      const loaderSelector = '.catalog-page__main > [class*="lazyBlockLoader"]';
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const isWbAdCard = card => /(?<![А-Яа-яЁёA-Za-z0-9])(?:реклама|промо)(?![А-Яа-яЁёA-Za-z0-9])/i.test(card?.textContent || '') || /\badvert\b/i.test(card?.className || '');

      function wbUrlsFromSources(sources, id, keepSlide = false) {
        for (const source of sources) {
          if (!source) continue;
          let original;
          try { original = new URL(source, location.origin); } catch { continue; }
          if (original.protocol !== 'https:' || !/(^|\.)(?:wbbasket\.ru|geobasket\.ru|wbcontent\.net)$/i.test(original.hostname)) continue;
          const match = original.pathname.match(/^\/vol\d+\/part\d+\/(\d+)\/images\/[^/]+\/((?:ab_)?\d+)\.(webp|jpe?g|png)$/i);
          if (!match || match[1] !== id) continue;
          if (!keepSlide) {
            original.pathname = original.pathname.replace(/\/(ab_)?\d+\.(webp|jpe?g|png)$/i, (_, prefix, ext) => `/${prefix || ''}1.${ext}`);
          }
          original.hash = '';
          const large = new URL(original.href);
          large.pathname = large.pathname.replace(/\/images\/[^/]+\//, '/images/big/');
          return { large: large.href, fallback: original.href, extension: match[3].toLowerCase().replace('jpeg', 'jpg') };
        }
        return null;
      }

      function imageUrls(card, id) {
        const image = card.querySelector('img.j-thumbnail');
        return wbUrlsFromSources([image?.getAttribute('data-src-pb'), image?.getAttribute('data-src'), image?.currentSrc, image?.getAttribute('src')], id, false);
      }

      let activeDownload = false;

      function mount(currentUrl) {
        const productId = currentUrl.pathname.match(/^\/catalog\/(\d+)\/detail\.aspx\/?$/i)?.[1];
        const sellerId = currentUrl.pathname.match(/^\/seller\/(\d+)\/?$/i)?.[1];
        const isBrand = /^\/brands\/[^/]+\/?$/i.test(currentUrl.pathname);
        const isPromo = /^\/promotions\/[^/]+(?:\/[^/]+)*\/?$/i.test(currentUrl.pathname);
        const isSearch = /^\/catalog\/0\/search\.aspx\/?$/i.test(currentUrl.pathname);
        const isCatalog = !productId && /^\/catalog\/[^/]+(?:\/[^/]+)*\/?$/i.test(currentUrl.pathname);
        const isListing = isSearch || isCatalog || isBrand || isPromo;
        let observer;
        let timer;
        let dock;
        let button;
        let hint;
        let stop = false;
        const dispose = () => {
          stop = true;
          observer?.disconnect?.();
          if (timer) clearTimeout(timer);
          dock?.remove?.();
          button?.closest?.('.mi-dock')?.remove?.();
          button?.remove?.();
          hint?.remove?.();
          if (isListing && typeof document !== 'undefined') {
            document.querySelectorAll?.('[data-wb-seller-link]')?.forEach?.(link => link.remove?.());
          }
        };

        if (productId && productId !== '0') {
          const key = 'wb-open-seller';
          if (currentUrl.searchParams.has('wb_open_seller')) safeStorageSet(key, productId);
          if (safeStorageGet(key) === productId) {
            const openSeller = () => {
              const link = document.querySelector('a[data-testid="product-seller-link"][href]');
              if (!link) return false;
              const url = new URL(link.href, location.href);
              if (url.origin !== location.origin || !/^\/seller\/\d+\/?$/.test(url.pathname)) return false;
              safeStorageRemove(key);
              location.replace(url.href);
              return true;
            };
            if (openSeller()) return dispose;
            hint = document.createElement('div');
            hint.textContent = '正在查找卖家；如未跳转，请在商品页点击卖家名称。';
            styleControl(hint, 'hint');
            document.body.append(hint);
            observer = new MutationObserver(() => {
              if (openSeller()) { observer.disconnect(); hint.remove?.(); }
            });
            observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
          }
          if (typeof document === 'undefined' || typeof document.createElement !== 'function') return dispose;

          button = document.createElement('button');
          button.dataset.wbImageDownload = 'true';
          button.type = 'button';
          button.textContent = '下载当前商品主图';
          button.title = '下载当前商品主图及画廊高清图';
          styleControl(button, 'download');

          const storeBtn = document.createElement('button');
          storeBtn.type = 'button';
          storeBtn.className = 'mi-subaction';
          storeBtn.dataset.wbOpenStore = 'true';
          storeBtn.textContent = '进入卖家店铺';
          storeBtn.title = '打开当前商品所属卖家的店铺';
          storeBtn.addEventListener('click', () => {
            const link = document.querySelector?.('a[data-testid="product-seller-link"][href], a[href*="/seller/"]');
            if (!link) {
              storeBtn.textContent = '未识别卖家店铺';
              return;
            }
            let url;
            try { url = new URL(link.href || link.getAttribute?.('href'), location.href); } catch { url = null; }
            if (!url || url.origin !== location.origin || !/^\/seller\/\d+\/?$/.test(url.pathname)) {
              storeBtn.textContent = '未识别卖家店铺';
              return;
            }
            location.href = url.href;
          });

          dock = mountDownload(button, [storeBtn]);

          let running = false;
          button.addEventListener('click', async () => {
            if (running) {
              stop = true;
              button.textContent = '正在停止…';
              return;
            }
            running = true;
            stop = false;
            let completed = 0;
            let failed = 0;
            let fallbackCount = 0;
            let problem = '';
            const files = [];
            const archiveName = document.querySelector?.('h1')?.textContent?.trim() || `wb_${productId}`;
            try {
              const seenUrls = new Set();
              const pending = [];
              for (const img of document.querySelectorAll?.('.product-page img, .photo-zoom__preview, .slide__content img, img') || []) {
                const urls = wbUrlsFromSources([img.getAttribute?.('data-src-pb'), img.getAttribute?.('data-src'), img.currentSrc, img.getAttribute?.('src')], productId, true);
                if (!urls || seenUrls.has(urls.large)) continue;
                seenUrls.add(urls.large);
                pending.push(urls);
              }
              if (!pending.length) throw new Error('未找到商品主图');
              button.textContent = `已取得 0/${pending.length}（点击停止）`;
              await downloadInParallel(pending, async (urls, interrupted) => {
                let result = await fetchImage(urls.large);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && urls.large !== urls.fallback) {
                  result = await fetchImage(urls.fallback);
                  if (!result.error) fallbackCount++;
                }
                if (result.error) {
                  failed++;
                  console.error('WB 主图获取失败：', productId, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限或格式不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name: `wb_${productId}.${urls.extension}`, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed}/${pending.length}（点击停止）`;
              }, () => stop);
            } catch (error) {
              problem = error.message || '加载失败';
            }

            let packed = '';
            if (files.length) {
              try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, false); }
              catch (error) { problem = error.message || 'ZIP 打包失败'; }
            }
            running = false;
            if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
            else if (problem) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
            else if (failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
            else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
            button.title = [packed && `已生成 ${packed}`, problem, failed && `${failed} 张下载失败`, fallbackCount && `${fallbackCount} 张使用页面图片`, '再次点击可重试'].filter(Boolean).join('；');
          });
          return dispose;
        }

        if (!isListing && !sellerId) {
          dock = mountDownload();
          return dispose;
        }

        if (isListing) {
          function addSellerLinks() {
            for (const card of document.querySelectorAll(cardsSelector)) {
              const id = card.dataset.nmId;
              const image = card.querySelector('img.j-thumbnail');
              const container = image?.closest('.j-thumbnail-wrap');
              if (!/^\d+$/.test(id || '') || !container || container.querySelector('[data-wb-seller-link]')) continue;
              const link = document.createElement('a');
              link.dataset.wbSellerLink = 'true';
              const url = new URL(`/catalog/${id}/detail.aspx`, location.origin);
              url.searchParams.set('wb_open_seller', '1');
              link.href = url.href;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              link.textContent = '进入卖家店铺';
              link.title = '打开该商品所属卖家的店铺';
              styleControl(link, 'entry-left');
              link.addEventListener('click', event => event.stopPropagation());
              container.append(link);
            }
          }
          addSellerLinks();
          observer = new MutationObserver(() => {
            if (!timer) timer = setTimeout(() => { timer = null; addSellerLinks(); }, 200);
          });
          observer.observe(document.body, { childList: true, subtree: true });
        }

        button = document.createElement('button');
        button.dataset.wbImageDownload = 'true';
        button.type = 'button';
        button.textContent = sellerId ? '下载卖家全部主图' : isSearch ? '下载当前搜索主图' : '下载当前列表主图';
        button.title = sellerId ? '自动滚动加载卖家商品，再下载主图' : '自动滚动并翻页下载商品主图';
        styleControl(button, 'download');
        const { box: optionsBox, limitInput: maxPagesInput, skipAdsInput } = createPanelOptions({
          limitLabel: '翻页上限（页）',
          limitDataset: 'wbMaxPages',
          skipAdsLabel: isListing ? '跳过推广商品' : '',
          skipAdsDataset: 'wbSkipAds',
          skipAdsKey: 'mi-wb-skip-ads',
          skipAdsDefault: false,
        });
        dock = mountDownload(button, [optionsBox]);

        let running = false;
        button.addEventListener('click', async () => {
          if (running) {
            stop = true;
            button.textContent = '正在停止…';
            return;
          }
          running = true;
          activeDownload = true;
          stop = false;
          let completed = 0;
          let failed = 0;
          let unavailable = 0;
          let fallback = 0;
          let skippedAds = 0;
          let problem = '';
          let pageNumber = 1;
          const rawMax = Number.parseInt(maxPagesInput?.value || '', 10);
          const maxPages = Number.isFinite(rawMax) && rawMax > 0 ? rawMax : Infinity;
          const skipAds = Boolean(skipAdsInput?.checked);
          const filteredStore = Boolean(sellerId) && [...currentUrl.searchParams.keys()].some(key => !['sort', 'cardSize'].includes(key));
          let archiveName = isBrand ? (document.querySelector?.('h1')?.textContent?.trim() || '品牌商品') : isSearch ? '搜索结果' : '商品列表';
          const files = [];
          const seen = new Set();
          const seenAds = new Set();

          try {
            if (sellerId) {
              const link = document.querySelector(`a[href*="/seller/${sellerId}/feedbacks"]`);
              archiveName = link?.parentElement?.parentElement?.querySelector('h2')?.textContent.trim() ||
                document.title?.match(/^(.+?)\s+-\s+каталог продавца/i)?.[1] ||
                document.querySelector?.('h1')?.textContent?.trim();
              if (!archiveName) throw new Error('未识别店铺名称，请等待页面加载后重试');
            }
            for (;;) {
              if (stop) break;
              if (sellerId && !new RegExp(`^/seller/${sellerId}/?$`).test(location.pathname)) throw new Error('页面已离开卖家店铺');
              const cards = [...document.querySelectorAll(cardsSelector)];
              if (!cards.length) {
                if (pageNumber === 1) throw new Error('未找到商品列表，请等待页面加载');
                break;
              }
              const pending = [];
              for (const card of cards) {
                if (stop) break;
                const id = card.dataset.nmId;
                if (!/^\d+$/.test(id || '') || seen.has(id)) continue;
                if (isListing && skipAds && isWbAdCard(card)) {
                  if (!seenAds.has(card)) { seenAds.add(card); skippedAds++; }
                  continue;
                }
                seen.add(id);
                const urls = imageUrls(card, id);
                if (!urls) { unavailable++; continue; }
                pending.push({ id, urls });
              }
              if (pending.length) button.textContent = `已取得 ${completed} 张（点击停止）`;
              await downloadInParallel(pending, async ({ id, urls }, interrupted) => {
                const name = `wb_${id}.${urls.extension}`;
                let result = await fetchImage(urls.large);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && urls.large !== urls.fallback) {
                  result = await fetchImage(urls.fallback);
                  if (!result.error) fallback++;
                }
                if (result.error) {
                  failed++;
                  console.error('WB 主图获取失败：', id, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限或格式不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed} 张（点击停止）`;
              }, () => stop);
              if (stop) break;
              let loader = document.querySelector(loaderSelector);
              if (!loader) {
                if (sellerId) {
                  let changed = false;
                  button.textContent = `确认店铺商品（已取得 ${completed} 张，点击停止）`;
                  for (let settle = 0; settle < 3 && !changed && !stop; settle++) {
                    await wait(500);
                    changed = Boolean(document.querySelector(loaderSelector)) ||
                      [...document.querySelectorAll(cardsSelector)].some(card => /^\d+$/.test(card.dataset.nmId || '') && !seen.has(card.dataset.nmId));
                  }
                  if (!changed) break;
                  continue;
                }
                const nextBtn = pageNumber < maxPages && !stop
                  ? document.querySelector?.('a.pagination-next, a[class*="pagination__next"], .pagination a.j-next-page')
                  : null;
                if (!nextBtn) break;
                const prevFirstId = cards[0]?.dataset?.nmId;
                pageNumber++;
                button.textContent = `翻页加载第 ${pageNumber} 页（已取得 ${completed} 张，点击停止）`;
                nextBtn.click();
                window.scrollTo?.({ top: 0, behavior: 'instant' });
                const deadline = Date.now() + 10000;
                let paged = false;
                do {
                  await wait(250);
                  const current = [...document.querySelectorAll(cardsSelector)];
                  paged = Boolean(current.length) && (
                    current[0]?.dataset?.nmId !== prevFirstId ||
                    current.some(card => /^\d+$/.test(card.dataset?.nmId || '') && !seen.has(card.dataset.nmId))
                  );
                } while (!paged && !stop && Date.now() < deadline);
                if (!paged) break;
                continue;
              }
              const lastId = cards.at(-1)?.dataset.nmId;
              let changed = false;
              for (let attempt = 0; attempt < 2 && !changed && !stop; attempt++) {
                button.textContent = `${sellerId ? '加载店铺商品' : '加载更多商品'}（已取得 ${completed} 张，点击停止）`;
                window.scrollTo({ top: Math.max(0, window.scrollY + loader.getBoundingClientRect().top - window.innerHeight - 300), behavior: 'instant' });
                await wait(300);
                loader.scrollIntoView({ block: 'center', behavior: 'instant' });
                const deadline = Date.now() + 10000;
                do {
                  await wait(300);
                  const current = [...document.querySelectorAll(cardsSelector)];
                  loader = document.querySelector(loaderSelector);
                  changed = !loader || current.length > cards.length || current.at(-1)?.dataset.nmId !== lastId;
                } while (!changed && !stop && Date.now() < deadline);
              }
              if (!changed && !stop) {
                if (sellerId && !filteredStore) throw new Error('店铺未继续加载，无法确认全部商品');
                break;
              }
            }
          } catch (error) {
            problem = error.message || '加载失败';
          }

          let packed = '';
          if (files.length) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, Boolean(sellerId)); }
            catch (error) { problem = error.message || 'ZIP 打包失败'; }
          }
          running = false;
          activeDownload = false;
          lastUrl = location.href;
          if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          else if (problem) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
          else if (failed || unavailable) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
          else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
          button.title = [
            packed && `已生成 ${packed}`,
            pageNumber > 1 && `共扫描 ${pageNumber} 页`,
            filteredStore && '当前为店铺筛选结果',
            problem,
            failed && `${failed} 张下载失败`,
            unavailable && `${unavailable} 张图片地址不可用`,
            fallback && `${fallback} 张使用页面图片`,
            skippedAds && `跳过 ${skippedAds} 个推广商品`,
            '再次点击可重试',
          ].filter(Boolean).join('；');
        });
        return dispose;
      }

      let lastUrl = '';
      let dispose = () => {};
      const updateRoute = () => {
        if (activeDownload || location.href === lastUrl) return;
        dispose();
        lastUrl = location.href;
        dispose = mount(new URL(lastUrl));
      };
      if (typeof MutationObserver === 'function' && typeof document !== 'undefined' && document?.body) {
        new MutationObserver(updateRoute).observe(document.body, { childList: true, subtree: true });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', updateRoute);
      }
      updateRoute();
    })();
  }

  // ozon
  if (isOzon) {
    (() => {
      'use strict';

      const pagerSelector = '[data-widget="infiniteVirtualPaginator"] #contentScrollPaginator';
      const cardsSelector = '.tile-root';
      const sellerLinkQuery = '[data-widget="webStickyProducts"] a[href*="/seller/"], [data-widget="webCurrentSeller"] a[href*="/seller/"], a[href*="/seller/"]';
      const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
      const isOzonAdCard = card => Boolean(card?.querySelector?.('[data-widget*="adv"]')) ||
        /(?<![А-Яа-яЁёA-Za-z0-9])(?:реклама|продвижение|трафареты)(?![А-Яа-яЁёA-Za-z0-9])/i.test(card?.textContent || '');

      function product(card) {
        if (!card) return null;
        const link = card.querySelector('a[href*="/product/"]');
        if (!link) return null;
        let url;
        try { url = new URL(link.href, location.origin); } catch { return null; }
        const id = url.pathname.match(/^\/product\/(?:[^/]*-)?(\d+)\/?$/i)?.[1];
        return id && url.origin === location.origin ? { id, url, image: link.querySelector('img') } : null;
      }

      function imageUrls(image) {
        if (!image) return null;
        const srcset = image.getAttribute('srcset');
        const sources = [srcset?.split(',').at(-1)?.trim().split(/\s+/)[0], image.currentSrc, image.getAttribute('src')];
        for (const source of sources) {
          if (!source) continue;
          let fallback;
          try { fallback = new URL(source, location.origin); } catch { continue; }
          if (fallback.protocol !== 'https:' || !/(^|\.)(?:ozone\.ru|ozonusercontent\.com)$/i.test(fallback.hostname)) continue;
          const extension = fallback.pathname.match(/\.(jpe?g|png|webp|avif)$/i)?.[1].toLowerCase().replace('jpeg', 'jpg');
          if (!extension) continue;
          fallback.hash = '';
          const original = new URL(fallback.href);
          original.pathname = original.pathname.replace(/\/wc\d+\//i, '/');
          return { original: original.href, fallback: fallback.href, extension };
        }
        return null;
      }

      function mount(currentUrl) {
        const productId = currentUrl.pathname.match(/^\/product\/(?:[^/]*-)?(\d+)\/?$/i)?.[1];
        const isSeller = /^\/seller\/[^/]+\/?$/i.test(currentUrl.pathname);
        const isBrand = /^\/brand\/[^/]+\/?$/i.test(currentUrl.pathname);
        const isHighlight = /^\/highlight\/[^/]+\/?$/i.test(currentUrl.pathname);
        const isSearch = /^\/(?:search|category)(?:\/|$)/i.test(currentUrl.pathname);
        const isListing = isSearch || isBrand || isHighlight;
        let observer;
        let timer;
        let dock;
        let button;
        let hint;
        let stop = false;
        const dispose = () => {
          stop = true;
          observer?.disconnect?.();
          if (timer) clearTimeout(timer);
          dock?.remove?.();
          button?.closest?.('.mi-dock')?.remove?.();
          button?.remove?.();
          hint?.remove?.();
          if (isListing && typeof document !== 'undefined') {
            document.querySelectorAll?.('[data-ozon-seller-link]')?.forEach?.(link => link.remove?.());
          }
        };

        if (productId) {
          const key = 'ozon-open-seller';
          if (currentUrl.searchParams.has('ozon_open_seller')) safeStorageSet(key, productId);
          if (safeStorageGet(key) === productId) {
            const openSeller = () => {
              const link = document.querySelector(sellerLinkQuery);
              if (!link) return false;
              const url = new URL(link.href, location.href);
              if (url.origin !== location.origin || !/^\/seller\/[^/]+\/?$/i.test(url.pathname)) return false;
              safeStorageRemove(key);
              location.replace(url.origin + url.pathname);
              return true;
            };
            if (openSeller()) return dispose;
            hint = document.createElement('div');
            hint.textContent = '正在查找卖家；如未跳转，请在商品页点击卖家名称。';
            styleControl(hint, 'hint');
            document.body.append(hint);
            observer = new MutationObserver(() => {
              if (openSeller()) { observer.disconnect(); hint.remove?.(); }
            });
            observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
          }
          if (typeof document === 'undefined' || typeof document.createElement !== 'function') return dispose;

          button = document.createElement('button');
          button.dataset.ozonImageDownload = 'true';
          button.type = 'button';
          button.textContent = '下载当前商品主图';
          button.title = '下载当前商品主图及画廊高清图';
          styleControl(button, 'download');

          const storeBtn = document.createElement('button');
          storeBtn.type = 'button';
          storeBtn.className = 'mi-subaction';
          storeBtn.dataset.ozonOpenStore = 'true';
          storeBtn.textContent = '进入卖家店铺';
          storeBtn.title = '打开当前商品所属卖家的店铺';
          storeBtn.addEventListener('click', () => {
            const link = document.querySelector?.(sellerLinkQuery);
            if (!link) {
              storeBtn.textContent = '未识别卖家店铺';
              return;
            }
            let url;
            try { url = new URL(link.href || link.getAttribute?.('href'), location.href); } catch { url = null; }
            if (!url || url.origin !== location.origin || !/^\/seller\/[^/]+\/?$/i.test(url.pathname)) {
              storeBtn.textContent = '未识别卖家店铺';
              return;
            }
            location.href = url.origin + url.pathname;
          });

          dock = mountDownload(button, [storeBtn]);

          let running = false;
          button.addEventListener('click', async () => {
            if (running) {
              stop = true;
              button.textContent = '正在停止…';
              return;
            }
            running = true;
            stop = false;
            let completed = 0;
            let failed = 0;
            let fallbackCount = 0;
            let problem = '';
            const files = [];
            const archiveName = document.querySelector?.('h1')?.textContent?.trim() || `ozon_${productId}`;
            try {
              const seenUrls = new Set();
              const pending = [];
              for (const img of document.querySelectorAll?.('[data-widget="webGallery"] img, [data-widget="webMobGallery"] img, img') || []) {
                const urls = imageUrls(img);
                if (!urls || seenUrls.has(urls.original)) continue;
                seenUrls.add(urls.original);
                pending.push(urls);
              }
              if (!pending.length) throw new Error('未找到商品主图');
              button.textContent = `已取得 0/${pending.length}（点击停止）`;
              await downloadInParallel(pending, async (urls, interrupted) => {
                let result = await fetchImage(urls.original);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && urls.original !== urls.fallback) {
                  result = await fetchImage(urls.fallback);
                  if (!result.error) fallbackCount++;
                }
                if (result.error) {
                  failed++;
                  console.error('Ozon 主图获取失败：', productId, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限或格式不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name: `ozon_${productId}.${urls.extension}`, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed}/${pending.length}（点击停止）`;
              }, () => stop);
            } catch (error) {
              problem = error.message || '加载失败';
            }

            let packed = '';
            if (files.length) {
              try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, false); }
              catch (error) { problem = error.message || 'ZIP 打包失败'; }
            }
            running = false;
            if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
            else if (problem) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
            else if (failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
            else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
            button.title = [packed && `已生成 ${packed}`, problem, failed && `${failed} 张下载失败`, fallbackCount && `${fallbackCount} 张使用页面图片`, '再次点击可重试'].filter(Boolean).join('；');
          });
          return dispose;
        }

        if (!isListing && !isSeller) {
          dock = mountDownload();
          return dispose;
        }

        if (isListing) {
          function addSellerLinks() {
            const pager = document.querySelector(pagerSelector);
            if (!pager) return;
            for (const card of pager.querySelectorAll(cardsSelector)) {
              const item = product(card);
              if (!item?.image || card.querySelector('[data-ozon-seller-link]')) continue;
              const link = document.createElement('a');
              link.dataset.ozonSellerLink = 'true';
              item.url.searchParams.set('ozon_open_seller', '1');
              link.href = item.url.href;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              link.textContent = '进入卖家店铺';
              link.title = '打开该商品所属卖家的店铺';
              styleControl(link, 'entry-left');
              link.addEventListener('click', event => event.stopPropagation());
              card.append(link);
            }
          }
          addSellerLinks();
          observer = new MutationObserver(() => {
            if (!timer) timer = setTimeout(() => { timer = null; addSellerLinks(); }, 200);
          });
          observer.observe(document.body, { childList: true, subtree: true });
        }

        button = document.createElement('button');
        button.dataset.ozonImageDownload = 'true';
        button.type = 'button';
        button.textContent = isSeller ? '下载卖家全部主图' : isSearch ? '下载当前搜索主图' : '下载当前列表主图';
        button.title = isSeller ? '自动滚动加载卖家商品，再下载主图' : '自动滚动收集列表全部商品主图（防虚拟列表回收漏图）';
        styleControl(button, 'download');
        const { box: optionsBox, limitInput: maxItemsInput, skipAdsInput } = createPanelOptions({
          limitLabel: '数量上限（张）',
          limitDataset: 'ozonMaxItems',
          skipAdsLabel: isListing ? '跳过推广商品' : '',
          skipAdsDataset: 'ozonSkipAds',
          skipAdsKey: 'mi-ozon-skip-ads',
          skipAdsDefault: false,
        });
        dock = mountDownload(button, [optionsBox]);

        let running = false;
        button.addEventListener('click', async () => {
          if (running) {
            stop = true;
            button.textContent = '正在停止…';
            return;
          }
          running = true;
          stop = false;
          let completed = 0;
          let failed = 0;
          let fallback = 0;
          let skippedAds = 0;
          let problem = '';
          const rawLimit = Number.parseInt(maxItemsInput?.value || '', 10);
          const maxItems = Number.isFinite(rawLimit) && rawLimit > 0 ? rawLimit : Infinity;
          const skipAds = Boolean(skipAdsInput?.checked);
          const filteredSeller = isSeller && [...currentUrl.searchParams.keys()].some(key => !['at', 'sh', 'from', 'sort'].includes(key));
          let archiveName = isBrand ? (document.querySelector?.('h1')?.textContent?.trim() || '品牌商品')
            : isHighlight ? (document.querySelector?.('h1')?.textContent?.trim() || '专题商品')
              : '搜索结果';
          const files = [];
          const seen = new Set();
          const seenAds = new Set();
          const unavailable = new Set();

          try {
            if (isSeller) {
              const seller = document.querySelector('[data-widget="sellerTransparency"]');
              archiveName = seller?.querySelector?.('[class*="tsHeadline"]')?.textContent?.trim() ||
                seller?.innerText?.trim().split('\n')[0]?.trim() ||
                document.querySelector?.('h1')?.textContent?.trim();
              if (!archiveName || /^(?:商店|店铺|store|магазин)$/i.test(archiveName)) throw new Error('未识别店铺名称，请等待页面加载后重试');
            }
            let pager = document.querySelector(pagerSelector);
            if (!pager) throw new Error('未找到商品列表，请等待页面加载');
            if (isSeller || (typeof window !== 'undefined' && (window.scrollY || 0) > 0)) {
              window.scrollTo({ top: 0, behavior: 'instant' });
              await wait(400);
              pager.scrollIntoView({ block: 'start', behavior: 'instant' });
              await wait(400);
            }
            for (;;) {
              if (stop) break;
              if (isSeller && location.pathname !== currentUrl.pathname) throw new Error('页面已离开卖家店铺');
              pager = document.querySelector(pagerSelector);
              if (!pager) throw new Error('商品列表已消失，无法确认全部商品');
              let cards = [...pager.querySelectorAll(cardsSelector)];
              if (!cards.length) throw new Error('未找到商品列表，请等待页面加载');
              if (isSeller) {
                const deadline = Date.now() + 10000;
                while (!cards.some(card => {
                  const rect = card.getBoundingClientRect();
                  return rect.bottom > -100 && rect.top < window.innerHeight + 100;
                }) && !stop && Date.now() < deadline) {
                  await wait(300);
                  cards = [...pager.querySelectorAll(cardsSelector)];
                }
                if (!stop && !cards.some(card => {
                  const rect = card.getBoundingClientRect();
                  return rect.bottom > -100 && rect.top < window.innerHeight + 100;
                })) throw new Error('商品加载中断，无法确认全部商品');
              }
              const pending = [];
              for (const card of cards) {
                if (stop) break;
                const item = product(card);
                if (!item || seen.has(item.id)) continue;
                if (isListing && skipAds && isOzonAdCard(card)) {
                  if (!seenAds.has(item.id)) { seenAds.add(item.id); skippedAds++; }
                  continue;
                }
                const urls = imageUrls(item.image);
                if (!urls) { unavailable.add(item.id); continue; }
                unavailable.delete(item.id);
                seen.add(item.id);
                pending.push({ id: item.id, urls });
                if (completed + pending.length >= maxItems) break;
              }
              if (pending.length) button.textContent = `已取得 ${completed} 张（点击停止）`;
              await downloadInParallel(pending, async ({ id, urls }, interrupted) => {
                const name = `ozon_${id}.${urls.extension}`;
                let result = await fetchImage(urls.original);
                if (result.error && !interrupted() && !permissionErrors.includes(result.error) && urls.original !== urls.fallback) {
                  result = await fetchImage(urls.fallback);
                  if (!result.error) fallback++;
                }
                if (result.error) {
                  failed++;
                  console.error('Ozon 主图获取失败：', id, result.error);
                  if (permissionErrors.includes(result.error)) throw new Error(`下载权限或格式不可用：${result.error}`);
                } else {
                  completed++;
                  files.push({ name, data: result.data });
                }
                if (!stop) button.textContent = `已取得 ${completed} 张（点击停止）`;
              }, () => stop);
              if (stop || completed >= maxItems) break;
              const rect = pager.getBoundingClientRect();
              const tail = pager.lastElementChild;
              if (!tail) {
                if (isSeller && !filteredSeller) throw new Error('商品列表状态异常，无法确认全部商品');
                break;
              }
              if (rect.bottom <= window.innerHeight + 5) {
                if (tail.querySelector('.tile-root')) {
                  await wait(500);
                  const current = document.querySelector(pagerSelector);
                  const currentCards = current ? [...current.querySelectorAll(cardsSelector)] : [];
                  if (current === pager && current.lastElementChild?.querySelector('.tile-root') &&
                      currentCards.every(card => { const item = product(card); return !item || seen.has(item.id) || unavailable.has(item.id); })) break;
                  continue;
                }
                const lastId = product(cards.at(-1))?.id;
                const height = document.documentElement.scrollHeight;
                let changed = false;
                for (let attempt = 0; attempt < 2 && !changed && !stop; attempt++) {
                  button.textContent = `${isSeller ? '加载店铺商品' : '加载更多商品'}（已取得 ${completed} 张，点击停止）`;
                  window.scrollTo({ top: Math.max(0, window.scrollY - window.innerHeight), behavior: 'instant' });
                  await wait(300);
                  tail.scrollIntoView({ block: 'center', behavior: 'instant' });
                  const deadline = Date.now() + 10000;
                  do {
                    await wait(300);
                    const current = document.querySelector(pagerSelector);
                    const currentCards = current ? [...current.querySelectorAll(cardsSelector)] : [];
                    changed = !current || Boolean(current.lastElementChild?.querySelector('.tile-root')) ||
                      product(currentCards.at(-1))?.id !== lastId || document.documentElement.scrollHeight > height;
                  } while (!changed && !stop && Date.now() < deadline);
                }
                if (!changed && !stop) {
                  if (isSeller && !filteredSeller) throw new Error('店铺未继续加载，无法确认全部商品');
                  break;
                }
              } else {
                window.scrollTo({ top: window.scrollY + Math.round(window.innerHeight * 0.5), behavior: 'instant' });
                await wait(400);
              }
            }
          } catch (error) {
            problem = error.message || '加载失败';
          }

          let packed = '';
          if (files.length) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, archiveName, isSeller); }
            catch (error) { problem = error.message || 'ZIP 打包失败'; }
          }
          running = false;
          if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          else if (problem) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张；${problem}`;
          else if (failed || unavailable.size) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分未取得`;
          else button.textContent = packed ? `已打包 ${completed} 张，点击重新下载` : '未找到图片';
          button.title = [
            packed && `已生成 ${packed}`,
            filteredSeller && '当前为店铺筛选结果',
            problem,
            failed && `${failed} 张下载失败`,
            unavailable.size && `${unavailable.size} 张图片地址不可用`,
            fallback && `${fallback} 张使用页面图片`,
            skippedAds && `跳过 ${skippedAds} 个推广商品`,
            '再次点击可重试',
          ].filter(Boolean).join('；');
        });
        return dispose;
      }

      let lastUrl = '';
      let dispose = () => {};
      const updateRoute = () => {
        if (location.href === lastUrl) return;
        dispose();
        lastUrl = location.href;
        dispose = mount(new URL(lastUrl));
      };
      if (typeof MutationObserver === 'function' && typeof document !== 'undefined' && document?.body) {
        new MutationObserver(updateRoute).observe(document.body, { childList: true, subtree: true });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', updateRoute);
      }
      updateRoute();
    })();
  }

  // pinterest
  if (isPinterest) {
    (() => {
      const defaultLimit = 100;
      const cardImages = 'a[href*="/pin/"] img, [data-test-id="pinrep-image"] img, [data-test-id="gated-pin-image"] img, img[data-test-id="cover-image"]';
      const mainImages = '[data-test-id="closeup-image-main"] img, img[data-test-id="closeup-image-main"], img[elementtiming^="closeup-image-main"]';

      function pinId(raw) {
        if (!raw) return '';
        try {
          const url = new URL(raw, location.origin);
          if (url.protocol === 'https:' && !url.username && !url.password && /(^|\.)pinterest\.com$/i.test(url.hostname)) {
            return url.pathname.match(/^\/pin\/(?:[^/]+--)?(\d+)\/?$/i)?.[1] ||
              url.pathname.match(/^\/pin\/(A[\w-]+)\/?$/)?.[1] || '';
          }
        } catch {}
        return '';
      }

      function detailImages(id, documentEntry) {
        const belongs = image => {
          const holder = image.closest?.('[id^="closeup-image-container-"]');
          return !holder || holder.id === `closeup-image-container-${id}`;
        };
        const main = [...document.querySelectorAll(mainImages)].filter(belongs);
        if (main.length) return main;
        const cover = document.querySelector('meta[property="og:image"]');
        const sharedId = pinId(document.querySelector('meta[property="og:url"]')?.content);
        // A directly loaded repin can publish the original Pin as its canonical URL.
        const originalPin = documentEntry && sharedId && sharedId === pinId(document.querySelector('link[rel="canonical"]')?.href);
        if ((sharedId === id || originalPin) &&
            /^https:\/\/i\.pinimg\.com\/(?:originals|\d+x\d*)\//i.test(cover?.content)) return [cover];
        return [...document.querySelectorAll('[data-test-id="closeup-image"] img')].filter(image =>
          belongs(image) && !image.closest?.('[data-test-id*="overlay-layer"], [data-test-id="cutouts-container"]'));
      }

      function imageUrls(image) {
        const srcset = (image.getAttribute?.('srcset') || '').split(',').map(item => item.trim().split(/\s+/)[0]);
        const urls = [];
        for (const source of [image.currentSrc, image.src, image.content, ...srcset]) {
          if (!source) continue;
          let url;
          try { url = new URL(source, location.origin); } catch { continue; }
          if (url.protocol !== 'https:' || url.username || url.password || !/(^|\.)pinimg\.com$/i.test(url.hostname) || !/\.(?:jpe?g|png|webp|gif|avif)$/i.test(url.pathname)) continue;
          url.hash = '';
          urls.push(url);
        }
        const fallback = [...urls].reverse().find(url => !/^\/originals\//i.test(url.pathname)) || urls[0];
        if (!fallback) return null;
        const advertised = urls.find(url => /^\/originals\//i.test(url.pathname));
        const original = new URL((advertised || fallback).href);
        if (!advertised) original.pathname = original.pathname.replace(/^\/\d+x\d*\//i, '/originals/');
        return { original: original.href, fallback: fallback.href, advertised: Boolean(advertised), resolution: Number(fallback.pathname.match(/^\/(\d+)x/i)?.[1]) || 0 };
      }

      function mount(currentUrl, previousImages, documentEntry) {
        const detailId = pinId(currentUrl);
        const contentImages = 'main img, [role="main"] img';
        const listSelector = currentUrl.pathname === '/' || /^\/ideas(?:\/|$)/.test(currentUrl.pathname)
          ? `${cardImages}, ${contentImages}` : cardImages;
        const pins = new Map();
        const linkedAssets = new Set();
        let visibleImages = new Map();
        let stop = false;
        let disposed = false;
        let phase = 'idle';
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.pinterestImageDownload = 'true';
        button.textContent = detailId ? '下载当前 Pin 图片' : '自动下滑并下载 Pin 图片';
        button.title = detailId ? '下载当前 Pin 的原图' : '自动下滑收集图片，达到数量上限或没有新图时打包';
        styleControl(button, 'download');
        const options = detailId ? null : createPanelOptions({
          limitLabel: '数量上限（张）',
          limitPlaceholder: String(defaultLimit),
          limitDataset: 'pinterestMaxItems',
        });
        const dock = mountDownload(button, options ? [options.box] : []);

        function collect() {
          if (dock?.isConnected === false && document.body) document.body.append(dock);
          let images = detailId ? detailImages(detailId, documentEntry) : document.querySelectorAll(listSelector);
          if (!detailId && !images.length && listSelector === cardImages) images = document.querySelectorAll(contentImages);
          visibleImages = new Map();
          for (const image of images) {
            const urls = imageUrls(image);
            if (!urls) continue;
            let id = detailId;
            let asset = '';
            if (!id) {
              if (image.closest?.('nav, header, footer, [data-test-id*="avatar" i]')) continue;
              const media = image.closest?.('[data-test-id="pinrep-image"], [data-test-id="gated-pin-image"]');
              const card = media?.closest?.('[data-test-id="pin"], [data-test-id="gated-pin-rep"], [data-grid-item="true"]');
              const anchor = image.closest?.('a[href*="/pin/"]') || card?.querySelector?.('a[href*="/pin/"]');
              id = pinId(anchor?.getAttribute?.('href') || anchor?.href);
              if (anchor && !id) continue;
              const hash = urls.fallback.match(/^https:\/\/i\.pinimg\.com\/(?:originals|\d+x)\/(?:[a-f\d]{2}\/){3}([a-f\d]{32})\./i)?.[1];
              asset = hash ? `image_${hash}` : '';
              if (!id) {
                if (!asset || linkedAssets.has(asset)) continue;
                if (!urls.advertised) urls.original = urls.fallback;
              }
            }
            const owner = detailId ? image.closest?.('[id^="closeup-image-container-"]')?.id || (image.content && detailId) : id;
            const signature = `${owner || ''}:${urls.original}:${urls.fallback}`;
            visibleImages.set(image, signature);
            if (previousImages?.get(image) === signature) continue;
            if (id && asset) {
              linkedAssets.add(asset);
              pins.delete(asset);
            }
            id ||= asset;
            const previous = pins.get(id);
            if (!previous || (urls.advertised && !previous.advertised) || (urls.advertised === previous.advertised && urls.resolution > previous.resolution)) pins.set(id, { id, ...urls });
          }
        }

        function listScroller() {
          const root = document.scrollingElement || document.documentElement;
          const first = visibleImages.keys().next().value?.parentElement || document.querySelector('main, [role="main"]');
          for (let node = first; node && node !== root; node = node.parentElement) {
            if (node.clientHeight && node.scrollHeight > node.clientHeight + 1 &&
                /^(auto|scroll|overlay)$/.test(window.getComputedStyle(node).overflowY)) return node;
          }
          return root;
        }

        async function loadPins(limit) {
          let idleRounds = 0;
          let roundsWithoutNewPins = 0;
          while (!stop && pins.size < limit && idleRounds < 20 && roundsWithoutNewPins < 120) {
            const count = pins.size;
            const status = count ? `已收集 ${count}/${limit} 张，自动下滑中（点击立即下载）` : '等待 Pin 图片加载（点击停止）';
            if (button.textContent !== status) button.textContent = status;
            const waitingForFirstPins = !count && roundsWithoutNewPins < 4;
            const scroller = detailId || waitingForFirstPins ? null : listScroller();
            const top = scroller?.scrollTop;
            const height = scroller?.scrollHeight;
            if (scroller) {
              const next = Math.min(height - scroller.clientHeight, top + Math.ceil(scroller.clientHeight * 0.8));
              if (next > top) scroller.scrollTo({ top: next, behavior: 'instant' });
            }
            await new Promise(resolve => setTimeout(resolve, 500));
            if (stop) break;
            collect();
            const moved = scroller && (scroller.scrollTop > top + 1 || scroller.scrollHeight > height);
            const gained = pins.size > count;
            roundsWithoutNewPins = gained ? 0 : roundsWithoutNewPins + 1;
            idleRounds = gained || moved ? 0 : idleRounds + 1;
          }
        }

        button.addEventListener('click', async () => {
          if (phase !== 'idle') {
            stop = true;
            button.textContent = phase === 'scroll' && pins.size ? '准备下载已收集的图片…' : '正在停止…';
            return;
          }
          phase = detailId ? 'download' : 'scroll';
          stop = false;
          const requested = Math.floor(Number(options?.limitInput.value || defaultLimit));
          const limit = detailId ? 1 : Math.min(Number(options.limitInput.max), Math.max(1, requested));
          collect();
          await loadPins(limit);
          if (disposed) return;
          if (phase === 'scroll' && stop) collect();
          const items = [...pins.values()].slice(0, limit);
          if (phase === 'scroll' && items.length) stop = false;
          if (stop || !items.length) {
            phase = 'idle';
            const login = document.querySelector('[role="dialog"] [data-test-id="login-modal-redesign"]');
            const emptyMessage = login?.getClientRects().length ? '请登录 Pinterest 后重试' : '此页尚无 Pin 图片，点击重试';
            button.textContent = stop ? '已停止，点击重新下载' : emptyMessage;
            return;
          }
          phase = 'download';
          let completed = 0;
          let failed = 0;
          let fallbackCount = 0;
          let lastError = '';
          const files = [];
          button.textContent = `获取图片 0/${items.length}（点击停止）`;
          try {
            await downloadInParallel(items, async (item, interrupted) => {
              let source = item.original;
              let result = await fetchImage(source);
              if (result.error && !interrupted() && !permissionErrors.includes(result.error) && source !== item.fallback) {
                source = item.fallback;
                result = await fetchImage(source);
                if (!result.error) fallbackCount++;
              }
              if (result.error) {
                failed++;
                lastError = result.error;
                if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
              } else {
                completed++;
                const extension = new URL(source).pathname.match(/\.([a-z0-9]+)$/i)[1].toLowerCase().replace('jpeg', 'jpg');
                files.push({ name: `pinterest_${item.id}.${extension}`, data: result.data });
              }
              if (!stop) button.textContent = `获取图片 ${completed + failed}/${items.length}（点击停止）`;
            }, () => stop);
          } catch (error) { lastError = error.message || '获取失败'; }
          let packed = '';
          if (files.length && !disposed) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, detailId ? `Pinterest_${detailId}` : 'Pinterest图片', false); }
            catch (error) { lastError = error.message || 'ZIP 打包失败'; }
          }
          phase = 'idle';
          if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          else if (lastError || failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分图片未取得`;
          else button.textContent = `已打包 ${completed} 张，点击重新下载`;
          button.title = [packed && `已生成 ${packed}`, lastError, failed && `${failed} 张未取得`, fallbackCount && `${fallbackCount} 张使用页面图片`, '点击可重试'].filter(Boolean).join('；');
        });
        return { collect, snapshot: () => visibleImages, dispose() { stop = true; disposed = true; dock?.remove?.(); } };
      }

      let lastRoute = '';
      let active = { collect() {}, dispose() {} };
      const update = () => {
        const url = new URL(location.href);
        const route = pinId(url) || url.pathname + url.search;
        if (route !== lastRoute) {
          const previousImages = active.snapshot?.();
          const documentEntry = !lastRoute && route === pinId(globalThis.performance?.getEntriesByType?.('navigation')?.[0]?.name);
          active.dispose();
          lastRoute = route;
          active = mount(url, previousImages, documentEntry);
        }
        active.collect();
      };
      if (typeof MutationObserver === 'function' && document?.documentElement) {
        new MutationObserver(update).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'src', 'srcset', 'content'] });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', update);
        window.navigation?.addEventListener('navigatesuccess', update);
      }
      update();
    })();
  }

  // huaban
  if (isHuaban) {
    (() => {
      const imageHeaders = { Referer: `${location.origin}/`, Accept: 'image/avif,image/webp,image/*,*/*;q=0.8' };

      function imageInfo(image, id) {
        let url;
        for (const source of [image.currentSrc, image.src, image.getAttribute?.('src')]) {
          if (!source) continue;
          try { url = new URL(source, location.origin); } catch { continue; }
          if (url.protocol === 'https:' && /(^|\.)(?:huaban\.com|huabanimg\.com)$/i.test(url.hostname)) break;
          url = null;
        }
        if (!url) return null;
        url.hash = '';
        const container = image.closest?.('[data-pin-id], #pin_detail');
        const previewOnly = image.closest?.('[data-content-type]')?.getAttribute?.('data-content-type') !== '普通采集' || /版权素材|商用无忧/.test(container?.textContent || '');
        const urls = [url.href];
        if (!previewOnly) {
          const base = url.pathname.replace(/_(?:fw|sq)\d+(?:webp|jpe?g|png)?$/i, '');
          urls.length = 0;
          for (const suffix of ['', '_fw1200webp', '_fw960webp', '_fw480webp', '_fw240webp']) {
            const candidate = new URL(url.href);
            candidate.pathname = base + suffix;
            urls.push(candidate.href);
          }
          urls.push(url.href);
        }
        return { id, urls: [...new Set(urls)], pageUrl: url.href, previewOnly };
      }

      function imageFormat(result) {
        const data = result.data;
        if (data?.[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'jpg';
        if (data?.[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47) return 'png';
        if (data?.[0] === 0x52 && data[1] === 0x49 && data[2] === 0x46 && data[3] === 0x46 && data[8] === 0x57 && data[9] === 0x45 && data[10] === 0x42 && data[11] === 0x50) return 'webp';
        if (data?.[0] === 0x47 && data[1] === 0x49 && data[2] === 0x46) return 'gif';
        return ({ 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' })[result.contentType] || '';
      }

      async function fetchDisplayedImage(url) {
        try {
          const response = await fetch(url, {
            cache: 'force-cache', credentials: 'omit', referrerPolicy: 'origin',
            headers: { Accept: imageHeaders.Accept }, signal: AbortSignal.timeout(15000),
          });
          if (!response.ok) return null;
          const contentType = (response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
          if (contentType === 'text/html' || contentType === 'application/json') return null;
          const data = new Uint8Array(await response.arrayBuffer());
          const extension = data.length && imageFormat({ data, contentType });
          return extension ? { data, extension } : null;
        } catch {
          // The CDN may not allow browser reads. Keep the original request error.
          return null;
        }
      }

      async function fetchBest(item, interrupted = () => false) {
        let error = '';
        for (let index = 0; index < item.urls.length && !interrupted(); index++) {
          const url = item.urls[index];
          // A signature can be bound to the displayed path. Skip other guessed sizes after a denial.
          if (/^HTTP (401|403|405)$/.test(error) && url !== item.pageUrl) continue;
          const result = await fetchImage(url, imageHeaders);
          const extension = result.data && imageFormat(result);
          if (extension) return { data: result.data, extension, fallback: index > 0 };
          error = result.error === 'HTTP 200' ? '返回内容不是图片' : result.error || '图片格式不可用';
          if (permissionErrors.includes(error)) return { error };
        }
        if (!interrupted()) {
          const displayed = await fetchDisplayedImage(item.pageUrl);
          if (displayed) return { ...displayed, fallback: item.pageUrl !== item.urls[0] };
        }
        return { error: error || '获取已停止' };
      }

      function mount(currentUrl, previousImages) {
        const pins = new Map();
        let visibleImages = new Map();
        let detail = null;
        let mode = '';
        let running = false;
        let stop = false;
        let disposed = false;
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.huabanImageDownload = 'true';
        styleControl(button, 'download');
        const dock = mountDownload(button);

        async function downloadOne(item, control) {
          if (!item || control.disabled) return;
          control.disabled = true;
          control.title = '正在下载图片…';
          control.setAttribute?.('aria-label', control.title);
          try {
            const result = await fetchBest(item);
            if (result.data && !disposed) {
              saveFile(new Blob([result.data], { type: `image/${result.extension === 'jpg' ? 'jpeg' : result.extension}` }), `huaban_${item.id}.${result.extension}`);
              control.title = item.previewOnly ? '已下载页面预览' : '已下载图片';
            } else control.title = `下载失败：${result.error || '页面已关闭'}`;
          } catch (error) { control.title = `下载失败：${error.message || '保存失败'}`; }
          finally { control.setAttribute?.('aria-label', control.title); control.disabled = false; }
        }

        function collect() {
          const cards = [...document.querySelectorAll('a[href*="/pins/"] img')];
          const root = document.querySelector('#pin_detail, .BcRurZFt');
          const area = image => {
            const rect = image.getBoundingClientRect?.();
            const width = rect?.width || image.naturalWidth || 0;
            const height = rect?.height || image.naturalHeight || 0;
            return width >= 200 && height >= 200 ? width * height : 0;
          };
          const main = root?.querySelector?.('img[data-preview-pin-id], img[data-pin-detail="true"]') || [...(root?.querySelectorAll?.('img') || [])].sort((a, b) => area(b) - area(a)).find(image => area(image));
          const images = [...cards, ...(main ? [main] : [])];
          const signature = image => `${image.closest?.('a[href*="/pins/"]')?.getAttribute?.('href') || ''}:${image.getAttribute?.('src') || image.src || ''}`;
          if (previousImages?.size && !images.some(image => !previousImages.has(image) || previousImages.get(image) !== signature(image))) return;
          previousImages = null;
          visibleImages = new Map(images.map(image => [image, signature(image)]));
          const detailId = root?.dataset?.pinImageId || main?.dataset?.previewPinId || currentUrl.pathname.match(/^\/pins\/(\d+)/i)?.[1];
          detail = main && /^\d+$/.test(detailId || '') ? imageInfo(main, detailId) : null;
          const newMode = detail || /^\/pins\/\d+/i.test(currentUrl.pathname) ? 'detail' : 'list';
          if (newMode !== mode && !running) {
            mode = newMode;
            button.textContent = mode === 'detail' ? '下载当前采集图片' : '下载已加载的花瓣图片';
            button.title = mode === 'detail' ? '下载当前采集图片' : '滚动浏览后打包已加载的采集图片';
          }
          for (const image of cards) {
            const anchor = image.closest?.('a[href*="/pins/"]');
            let pinUrl;
            try { pinUrl = new URL(anchor?.getAttribute?.('href') || anchor?.href, location.origin); } catch { continue; }
            if (pinUrl.protocol !== 'https:' || !/(^|\.)huaban\.com$/i.test(pinUrl.hostname)) continue;
            const id = pinUrl.pathname.match(/^\/pins\/(\d+)(?:\/|$)/i)?.[1];
            const item = id && imageInfo(image, id);
            if (!item) continue;
            if (mode === 'list') pins.set(id, item);
            const holder = image.closest?.('[data-pin-context-menu-target], [data-pin-id]');
            if (!holder) continue;
            const existing = holder.querySelector?.('[data-huaban-single-download]');
            if (existing) {
              if (!existing.disabled && existing.dataset.huabanPreviewOnly !== String(item.previewOnly)) {
                existing.dataset.huabanPreviewOnly = String(item.previewOnly);
                existing.title = item.previewOnly ? '下载页面预览' : '下载当前采集图片';
                existing.setAttribute?.('aria-label', existing.title);
              }
              continue;
            }
            const single = document.createElement('button');
            single.type = 'button';
            single.dataset.huabanSingleDownload = 'true';
            single.dataset.huabanPreviewOnly = String(item.previewOnly);
            single.title = item.previewOnly ? '下载页面预览' : '下载当前采集图片';
            styleControl(single, 'entry');
            single.className += ' mi-huaban-single';
            single.addEventListener('click', event => {
              event.preventDefault();
              event.stopPropagation();
              return downloadOne(imageInfo(image, id), single);
            });
            holder.append(single);
          }
        }

        button.addEventListener('click', async () => {
          if (running) { stop = true; button.textContent = '正在停止…'; return; }
          collect();
          if (mode === 'detail') {
            if (!detail) { button.textContent = '未找到采集图片，请等待页面加载'; return; }
            await downloadOne(detail, button);
            button.textContent = button.title;
            return;
          }
          const items = [...pins.values()];
          if (!items.length) { button.textContent = '未找到采集图片，请等待页面加载'; return; }
          running = true;
          stop = false;
          let completed = 0;
          let failed = 0;
          let previews = 0;
          let fallbacks = 0;
          let lastError = '';
          const files = [];
          button.textContent = `获取图片 0/${items.length}（点击停止）`;
          try {
            await downloadInParallel(items, async (item, interrupted) => {
              const result = await fetchBest(item, interrupted);
              if (result.error) {
                failed++;
                lastError = result.error;
                if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
              } else {
                completed++;
                if (item.previewOnly) previews++;
                if (result.fallback) fallbacks++;
                files.push({ name: `huaban_${item.id}.${result.extension}`, data: result.data });
              }
              if (!stop) button.textContent = `获取图片 ${completed + failed}/${items.length}（点击停止）`;
            }, () => stop);
          } catch (error) { lastError = error.message || '获取失败'; }
          let packed = '';
          if (files.length && !disposed) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, '花瓣图片', false); }
            catch (error) { lastError = error.message || 'ZIP 打包失败'; }
          }
          running = false;
          if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          else if (!completed && lastError) button.textContent = `下载失败：${lastError}`;
          else if (lastError || failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分图片未取得`;
          else button.textContent = `已打包 ${completed} 张，点击重新下载`;
          button.title = [packed && `已生成 ${packed}`, lastError, failed && `${failed} 张未取得`, previews && `${previews} 张为页面预览`, fallbacks && `${fallbacks} 张使用缩略图`, '点击可重试'].filter(Boolean).join('；');
        });
        return {
          collect, snapshot: () => visibleImages,
          dispose() {
            stop = true;
            disposed = true;
            dock?.remove?.();
            document.querySelectorAll('[data-huaban-single-download]').forEach(element => element.remove?.());
          },
        };
      }

      let lastUrl = '';
      let active = { collect() {}, dispose() {} };
      const update = () => {
        if (location.href !== lastUrl) {
          const previousImages = active.snapshot?.();
          active.dispose();
          lastUrl = location.href;
          active = mount(new URL(lastUrl), previousImages);
        }
        active.collect();
      };
      if (typeof MutationObserver === 'function' && document?.body) {
        new MutationObserver(update).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset', 'data-content-type'] });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') window.addEventListener('popstate', update);
      update();
    })();
  }

  // xiaohongshu
  if (isXiaohongshu) {
    (() => {
      const defaultLimit = 100;
      const noteAnchor = 'a[href*="/explore/"], a[href*="/discovery/item/"], a[href*="/search_result/"]';
      const listImages = 'a[href*="/explore/"] img, a[href*="/discovery/item/"] img, a[href*="/search_result/"] img';

      function noteId(raw) {
        if (!raw) return '';
        try {
          const url = new URL(raw, location.origin);
          if (url.protocol !== 'https:' || url.username || url.password || !/^(?:www\.)?xiaohongshu\.com$/i.test(url.hostname)) return '';
          return url.pathname.match(/\/(?:explore|discovery\/item|search_result)\/([0-9a-f]{16,32})(?:\/|$)/i)?.[1] || '';
        } catch { return ''; }
      }

      function noteImage(source) {
        let url;
        try { url = new URL(source, location.origin); } catch { return null; }
        if (url.protocol !== 'https:' || url.username || url.password) return null;
        const host = url.hostname;
        if (host !== 'ci.xiaohongshu.com' && !/(^|\.)xhscdn\.com$/i.test(host)) return null;
        if (/avatar|^fe-/i.test(host)) return null;
        url.hash = '';
        const path = url.pathname.replace(/!.*$/, '');
        const body = path.replace(/^\/\d{10,14}\/[0-9a-f]{16,}\//i, '/');
        const trace = (body.split('/').filter(Boolean).pop() || '').replace(/\.(?:jpe?g|png|webp|gif|avif|heic|heif)$/i, '');
        if (!/^[0-9a-z_]{8,}$/i.test(trace)) return null;
        const fallbackUrl = new URL(url.href);
        fallbackUrl.pathname = path;
        if (/imageview2|x-oss-process|watermark/i.test(fallbackUrl.search)) fallbackUrl.search = '';
        return { original: `https://ci.xiaohongshu.com${body}`, fallback: fallbackUrl.href, page: url.href, trace };
      }

      function readImage(image) {
        for (const source of [image.currentSrc, image.src, image.getAttribute?.('src'), image.getAttribute?.('data-src')]) {
          const parsed = source && noteImage(source);
          if (parsed) return parsed;
        }
        return null;
      }

      function imageExtension(result, source) {
        const data = result?.data;
        if (data?.[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'jpg';
        if (data?.[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47) return 'png';
        if (data?.[0] === 0x47 && data[1] === 0x49 && data[2] === 0x46) return 'gif';
        if (data?.[0] === 0x52 && data[1] === 0x49 && data[2] === 0x46 && data[3] === 0x46 && data[8] === 0x57 && data[9] === 0x45 && data[10] === 0x42 && data[11] === 0x50) return 'webp';
        const fromType = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' }[result?.contentType];
        if (fromType) return fromType;
        return String(source).match(/\.(jpe?g|png|webp|gif|avif)(?:$|[?#])/i)?.[1].toLowerCase().replace('jpeg', 'jpg') || '';
      }

      async function fetchBest(item, interrupted) {
        const jpeg = `${item.original}${item.original.includes('?') ? '&' : '?'}imageView2/format/jpeg`;
        const sources = [...new Set([item.original, jpeg, item.fallback, item.page])];
        let error = '';
        for (let index = 0; index < sources.length && !interrupted(); index++) {
          const result = await fetchImage(sources[index], { Referer: location.href });
          const extension = imageExtension(result, sources[index]);
          if (result.data && extension) {
            const master = sources[index] === item.original || sources[index].startsWith(`${item.original}?`);
            return { data: result.data, extension, fallback: !master };
          }
          error = result.error || '图片格式不可用';
          if (permissionErrors.includes(error)) break;
        }
        return { error: error || '获取已停止' };
      }

      function mount(currentUrl) {
        const detailId = noteId(currentUrl.href);
        const pins = new Map();
        let stop = false;
        let disposed = false;
        let phase = 'idle';
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.xhsImageDownload = 'true';
        button.textContent = detailId ? '下载当前笔记图片' : '自动下滑并下载笔记图片';
        button.title = detailId ? '下载当前笔记的图片' : '自动下滑收集笔记封面，达到数量上限或没有新图时打包';
        styleControl(button, 'download');
        const options = detailId ? null : createPanelOptions({
          limitLabel: '数量上限（张）',
          limitPlaceholder: String(defaultLimit),
          limitDataset: 'xhsMaxItems',
        });
        const dock = mountDownload(button, options ? [options.box] : []);

        function collect() {
          if (dock?.isConnected === false && document.body) document.body.append(dock);
          const images = detailId ? document.querySelectorAll('img') : document.querySelectorAll(listImages);
          for (const image of images) {
            const link = image.closest?.(noteAnchor);
            const owner = noteId(link?.getAttribute?.('href') || link?.href);
            if (detailId) {
              if (owner && owner !== detailId) continue;
              if (!owner && image.closest?.('a[href*="/user/profile/"]')) continue;
            } else if (!owner) continue;
            const urls = readImage(image);
            if (!urls) continue;
            const key = detailId ? urls.trace : owner;
            if (pins.has(key)) continue;
            const fileId = detailId ? (pins.size ? `${detailId}_${pins.size + 1}` : detailId) : owner;
            pins.set(key, { id: fileId, ...urls });
          }
        }

        function listScroller() {
          const root = document.scrollingElement || document.documentElement;
          const first = document.querySelector('main, [role="main"]');
          for (let node = first; node && node !== root; node = node.parentElement) {
            if (node.clientHeight && node.scrollHeight > node.clientHeight + 1 &&
                /^(auto|scroll|overlay)$/.test(window.getComputedStyle(node).overflowY)) return node;
          }
          return root;
        }

        async function loadMore(limit) {
          let idleRounds = 0;
          let roundsWithoutNew = 0;
          while (!stop && pins.size < limit && idleRounds < 20 && roundsWithoutNew < 120) {
            const count = pins.size;
            const status = count ? `已收集 ${count}/${limit} 张，自动下滑中（点击立即下载）` : '等待笔记图片加载（点击停止）';
            if (button.textContent !== status) button.textContent = status;
            const scroller = !count && roundsWithoutNew < 4 ? null : listScroller();
            const top = scroller?.scrollTop;
            const height = scroller?.scrollHeight;
            if (scroller) {
              const next = Math.min(height - scroller.clientHeight, top + Math.ceil(scroller.clientHeight * 0.8));
              if (next > top) scroller.scrollTo({ top: next, behavior: 'instant' });
            }
            await new Promise(resolve => setTimeout(resolve, 500));
            if (stop) break;
            collect();
            const moved = scroller && (scroller.scrollTop > top + 1 || scroller.scrollHeight > height);
            const gained = pins.size > count;
            roundsWithoutNew = gained ? 0 : roundsWithoutNew + 1;
            idleRounds = gained || moved ? 0 : idleRounds + 1;
          }
        }

        button.addEventListener('click', async () => {
          if (phase !== 'idle') {
            stop = true;
            button.textContent = phase === 'scroll' && pins.size ? '准备下载已收集的图片…' : '正在停止…';
            return;
          }
          phase = detailId ? 'download' : 'scroll';
          stop = false;
          const limit = detailId ? 9999 : Math.min(Number(options.limitInput.max), Math.max(1, Math.floor(Number(options.limitInput.value || defaultLimit))));
          collect();
          if (phase === 'scroll') await loadMore(limit);
          if (disposed) return;
          if (phase === 'scroll' && stop) collect();
          const items = [...pins.values()].slice(0, limit);
          if (phase === 'scroll' && items.length) stop = false;
          if (stop || !items.length) {
            phase = 'idle';
            button.textContent = stop ? '已停止，点击重新下载' : '此页尚无笔记图片，点击重试';
            return;
          }
          phase = 'download';
          let completed = 0;
          let failed = 0;
          let fallbackCount = 0;
          let lastError = '';
          const files = [];
          button.textContent = `获取图片 0/${items.length}（点击停止）`;
          try {
            await downloadInParallel(items, async (item, interrupted) => {
              const result = await fetchBest(item, interrupted);
              if (result.error) {
                failed++;
                lastError = result.error;
                if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
              } else {
                completed++;
                if (result.fallback) fallbackCount++;
                files.push({ name: `xiaohongshu_${item.id}.${result.extension}`, data: result.data });
              }
              if (!stop) button.textContent = `获取图片 ${completed + failed}/${items.length}（点击停止）`;
            }, () => stop);
          } catch (error) { lastError = error.message || '获取失败'; }
          let packed = '';
          if (files.length && !disposed) {
            try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, detailId ? `小红书_${detailId}` : '小红书图片', false); }
            catch (error) { lastError = error.message || 'ZIP 打包失败'; }
          }
          phase = 'idle';
          if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
          else if (lastError || failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分图片未取得`;
          else button.textContent = `已打包 ${completed} 张，点击重新下载`;
          button.title = [packed && `已生成 ${packed}`, lastError, failed && `${failed} 张未取得`, fallbackCount && `${fallbackCount} 张使用页面图片`, '点击可重试'].filter(Boolean).join('；');
        });
        return { collect, dispose() { stop = true; disposed = true; dock?.remove?.(); } };
      }

      let lastRoute = '';
      let active = { collect() {}, dispose() {} };
      const update = () => {
        const url = new URL(location.href);
        const route = noteId(url.href) || `${url.pathname}${url.search}`;
        if (route !== lastRoute) {
          active.dispose();
          lastRoute = route;
          active = mount(url);
        }
        active.collect();
      };
      if (typeof MutationObserver === 'function' && document?.documentElement) {
        new MutationObserver(update).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'src', 'srcset'] });
      }
      if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('popstate', update);
        window.navigation?.addEventListener('navigatesuccess', update);
      }
      update();
    })();
  }


  function mountGenericSite(site) {
    const defaultLimit = 100;
    const pins = new Map();
    let stop = false;
    let disposed = false;
    let phase = 'idle';
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.pageImageDownload = 'true';
    button.dataset.pageSite = site.id;
    button.textContent = '下载当前页图片';
    button.title = `下载${site.name}当前页面已加载的图片`;
    styleControl(button, 'download');
    const options = createPanelOptions({
      limitLabel: '数量上限（张）',
      limitPlaceholder: String(defaultLimit),
      limitDataset: 'pageMaxItems',
    });
    const dock = mountDownload(button, [options.box]);

    function imageExtension(result, source) {
      const data = result?.data;
      if (data?.[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return 'jpg';
      if (data?.[0] === 0x89 && data[1] === 0x50 && data[2] === 0x4e && data[3] === 0x47) return 'png';
      if (data?.[0] === 0x47 && data[1] === 0x49 && data[2] === 0x46) return 'gif';
      if (data?.[0] === 0x52 && data[1] === 0x49 && data[2] === 0x46 && data[3] === 0x46 && data[8] === 0x57 && data[9] === 0x45 && data[10] === 0x42 && data[11] === 0x50) return 'webp';
      const fromType = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' }[result?.contentType];
      if (fromType) return fromType;
      return String(source).match(/\.(jpe?g|png|webp|gif|avif)(?:$|[?#])/i)?.[1].toLowerCase().replace('jpeg', 'jpg') || '';
    }

    function largerUrl(url) {
      if (/(^|\.)360buyimg\.com$/i.test(url.hostname)) {
        const path = url.pathname.replace(/(\.(?:jpe?g|png|webp|gif))\.avif$/i, '$1');
        const jfs = path.match(/jfs\/.+\.(?:jpe?g|png|webp|gif|avif|bmp)/i);
        if (jfs && /\/n\d+\/|s\d+x\d+_jfs/i.test(path)) return `https://img10.360buyimg.com/n5/s1440x1440_${jfs[0]}`;
      }
      if (/(^|\.)yzcdn\.cn$/i.test(url.hostname)) {
        const next = new URL(url.href);
        next.pathname = next.pathname.replace(/!\d+x\d+(?:\.[a-z0-9]+)?$/i, '');
        if (next.href !== url.href) return next.href;
      }
      if (/^imgservice\d*\.suning\.cn$/i.test(url.hostname) && url.pathname.startsWith('/uimg1/b2c/image/')) {
        const next = new URL(url.href);
        next.pathname = next.pathname.replace(/(\.(?:jpe?g|png|webp))_\d+w_\d+h_4e$/i, '$1');
        if (next.href !== url.href) return next.href;
      }
      if (url.hostname === 'images.pexels.com') {
        const keys = [...url.searchParams.keys()];
        if (keys.length && keys.every(key => ['auto', 'dpr', 'h', 'w', 'fit', 'crop', 'cs'].includes(key))) {
          const next = new URL(url.href);
          next.search = '';
          return next.href;
        }
      }
      return '';
    }

    function sourceWidth(source, descriptor) {
      const hinted = Number(String(descriptor || '').match(/(\d+)w/i)?.[1] || 0);
      let query = 0;
      try { query = Number(new URL(source, location.origin).searchParams.get('w') || 0); } catch {}
      return Math.max(hinted, query);
    }

    function readPageImage(image) {
      if (image.closest?.('.mi-dock')) return null;
      const rect = image.getBoundingClientRect?.();
      if (rect?.width && rect?.height && rect.width < 48 && rect.height < 48) return null;
      const options = [];
      const push = (source, descriptor) => { if (source) options.push({ source, width: sourceWidth(source, descriptor) }); };
      push(image.currentSrc);
      push(image.src);
      push(image.getAttribute?.('src'));
      for (const name of ['data-src', 'data-original', 'data-lazy-src', 'data-echo']) push(image.getAttribute?.(name));
      for (const part of String(image.getAttribute?.('srcset') || '').split(',')) {
        const bits = part.trim().split(/\s+/);
        push(bits[0], bits[1]);
      }
      options.sort((a, b) => b.width - a.width);
      let pageUrl = null;
      for (const option of options) {
        let url;
        try { url = new URL(option.source, location.origin); } catch { continue; }
        if (url.protocol !== 'https:' || url.username || url.password) continue;
        if (/\.svg$/i.test(url.pathname) || /avatar|\/profile-|icon|logo|emoji|sprite|favicon|pixel|blank\.gif/i.test(`${url.hostname}${url.pathname}`)) continue;
        if (/(^|\.)360buyimg\.com$/i.test(url.hostname) && !/\/n\d+\/|s\d+x\d+_jfs/i.test(url.pathname)) continue;
        url.hash = '';
        pageUrl = url;
        break;
      }
      if (!pageUrl) return null;
      const linked = [];
      const obj = image.getAttribute?.('data-objurl');
      if (obj) linked.push(obj);
      try {
        const data = JSON.parse(image.closest?.('a')?.getAttribute?.('m') || '');
        if (data.murl) linked.push(data.murl);
      } catch {}
      let original = '';
      for (const raw of linked) {
        try {
          const full = new URL(raw, location.origin);
          if (full.protocol === 'https:' && !full.username && !full.password) { original = full.href; break; }
        } catch {}
      }
      return { original: original || largerUrl(pageUrl) || pageUrl.href, fallback: pageUrl.href };
    }

    function collect() {
      if (dock?.isConnected === false && document.body) document.body.append(dock);
      for (const image of document.querySelectorAll('img')) {
        const urls = readPageImage(image);
        if (!urls || pins.has(urls.fallback)) continue;
        pins.set(urls.fallback, { id: `${site.id}_${pins.size + 1}`, ...urls });
      }
    }

    function listScroller() {
      const root = document.scrollingElement || document.documentElement;
      const first = document.querySelector('main, [role="main"]');
      for (let node = first; node && node !== root; node = node.parentElement) {
        if (node.clientHeight && node.scrollHeight > node.clientHeight + 1 &&
            /^(auto|scroll|overlay)$/.test(window.getComputedStyle(node).overflowY)) return node;
      }
      return root;
    }

    async function loadMore(limit) {
      let idleRounds = 0;
      let roundsWithoutNew = 0;
      while (!stop && pins.size < limit && idleRounds < 20 && roundsWithoutNew < 120) {
        const count = pins.size;
        const status = count ? `已收集 ${count}/${limit} 张，自动下滑中（点击立即下载）` : '等待图片加载（点击停止）';
        if (button.textContent !== status) button.textContent = status;
        const scroller = !count && roundsWithoutNew < 4 ? null : listScroller();
        const top = scroller?.scrollTop;
        const height = scroller?.scrollHeight;
        if (scroller) {
          const next = Math.min(height - scroller.clientHeight, top + Math.ceil(scroller.clientHeight * 0.8));
          if (next > top) scroller.scrollTo({ top: next, behavior: 'instant' });
        }
        await new Promise(resolve => setTimeout(resolve, 500));
        if (stop) break;
        collect();
        const moved = scroller && (scroller.scrollTop > top + 1 || scroller.scrollHeight > height);
        const gained = pins.size > count;
        roundsWithoutNew = gained ? 0 : roundsWithoutNew + 1;
        idleRounds = gained || moved ? 0 : idleRounds + 1;
      }
    }

    async function fetchBest(item, interrupted) {
      const sources = [...new Set([item.original, item.fallback])];
      let error = '';
      for (let index = 0; index < sources.length && !interrupted(); index++) {
        const result = await fetchImage(sources[index], { Referer: location.href });
        const extension = imageExtension(result, sources[index]);
        if (result.data && extension) return { data: result.data, extension, fallback: sources[index] !== item.original };
        error = result.error || '图片格式不可用';
        if (['not_enabled', 'not_permitted', 'not_supported'].includes(error)) break;
      }
      return { error: error || '获取已停止' };
    }

    button.addEventListener('click', async () => {
      if (phase !== 'idle') {
        stop = true;
        button.textContent = phase === 'scroll' && pins.size ? '准备下载已收集的图片…' : '正在停止…';
        return;
      }
      phase = 'scroll';
      stop = false;
      const limit = Math.min(Number(options.limitInput.max), Math.max(1, Math.floor(Number(options.limitInput.value || defaultLimit))));
      collect();
      await loadMore(limit);
      if (disposed) return;
      if (stop) collect();
      const items = [...pins.values()].slice(0, limit);
      if (items.length) stop = false;
      if (stop || !items.length) {
        phase = 'idle';
        button.textContent = stop ? '已停止，点击重新下载' : '此页尚无图片，点击重试';
        return;
      }
      phase = 'download';
      let completed = 0;
      let failed = 0;
      let fallbackCount = 0;
      let lastError = '';
      const files = [];
      button.textContent = `获取图片 0/${items.length}（点击停止）`;
      try {
        await downloadInParallel(items, async (item, interrupted) => {
          const result = await fetchBest(item, interrupted);
          if (result.error) {
            failed++;
            lastError = result.error;
            if (permissionErrors.includes(result.error)) throw new Error(`下载权限不可用：${result.error}`);
          } else {
            completed++;
            if (result.fallback) fallbackCount++;
            files.push({ name: `${item.id}.${result.extension}`, data: result.data });
          }
          if (!stop) button.textContent = `获取图片 ${completed + failed}/${items.length}（点击停止）`;
        }, () => stop);
      } catch (error) { lastError = error.message || '获取失败'; }
      let packed = '';
      if (files.length && !disposed) {
        try { button.textContent = '正在打包 ZIP…'; packed = saveZip(files, `${site.name}图片`, false); }
        catch (error) { lastError = error.message || 'ZIP 打包失败'; }
      }
      phase = 'idle';
      if (stop) button.textContent = `已停止，${packed ? '打包' : '取得'} ${completed} 张`;
      else if (lastError || failed) button.textContent = `已${packed ? '打包' : '取得'} ${completed} 张，部分图片未取得`;
      else button.textContent = `已打包 ${completed} 张，点击重新下载`;
      button.title = [packed && `已生成 ${packed}`, lastError, failed && `${failed} 张未取得`, fallbackCount && `${fallbackCount} 张使用页面图片`, '点击可重试'].filter(Boolean).join('；');
    });
  }

  const genericSite = !(isTemu || isAmazon || isWildberries || isOzon || isPinterest || isHuaban || isXiaohongshu) && currentPageSite(currentLocationUrl);
  if (genericSite) mountGenericSite(genericSite);

  // global floating dock for all other sites
  if (!isTemu && !isAmazon && !isWildberries && !isOzon && !isPinterest && !isHuaban && !isXiaohongshu && !genericSite) {
    mountDownload();
  }

})();
