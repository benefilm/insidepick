/* Attribution links only. No tracking cookies, no analytics SDK, no personal data. */
(function() {
  'use strict';
  const sources = new Set(['threads','instagram','youtube','naver_blog','direct']);
  const mediums = new Set(['organic_social','organic_search','referral','direct']);
  const campaigns = new Set(['artlist_launch','artlist_evergreen','artlist_202612']);
  const contents = new Set(['profile','annual_offer','monthly_annual','credit_calculator','license','plan_fit','after_subscription','checklist','default']);
  const valid = (value, list, fallback) => list.has(value) ? value : fallback;
  function attribution(input) {
    const q = new URL(input).searchParams;
    return {source:valid(q.get('utm_source'),sources,'direct'),medium:valid(q.get('utm_medium'),mediums,'direct'),
      campaign:valid(q.get('utm_campaign'),campaigns,'artlist_evergreen'),content:valid(q.get('utm_content'),contents,'default')};
  }
  function applyAffiliate(raw, context, placement) {
    const u = new URL(raw);
    if(u.protocol !== 'https:' || u.searchParams.get('artlist_aid') !== 'DBBeneFilm_1079') return raw;
    if(u.hostname==='pafpro.artlist.io' && u.pathname==='/scripts/wm44czz') {
      let dest; try{ dest = new URL(u.searchParams.get('desturl')); }catch{return raw;}
      if(dest.origin!=='https://motionarray.com'||!['/','/business/'].includes(dest.pathname)) return raw;
      const chan = {youtube:'youtube',instagram:'instagram',threads:'threads'}[context.source]||'creatorguide';
      u.searchParams.set('chan',chan);return u.href;
    }
    if(u.hostname!=='artlist.io')return raw;
    if(!/^[a-z0-9-]{1,60}$/.test(placement)) placement = 'unknown';
    // Preserve the Artlist-issued partner source, medium, campaign and aid. Use only auxiliary UTM fields.
    u.searchParams.set('utm_content',['ccg',context.source,context.campaign,context.content,placement].join('_'));
    u.searchParams.set('utm_term',context.medium);
    // Channel codes verified in the affiliate dashboard; preserve partner ID and landing page.
    const channelBySource = {youtube:'youtube',instagram:'instagram',threads:'threads'};
    u.searchParams.set('chan', channelBySource[context.source] || 'creatorguide');
    return u.href;
  }
  function carryInternal(raw, context, base) {
    const u=new URL(raw,base);
    const from = new URL(base);
    const knownCalculator = u.origin==='https://creator-cost-guide-kr.russetbrioche10.chatgpt.site' && u.pathname==='/' && from.origin==='https://benefilm.github.io' && from.pathname.startsWith('/insidepick/');
    if((u.origin!==from.origin && !knownCalculator) || !['http:','https:'].includes(u.protocol)) return raw;
    if(context.source==='direct') return raw;
    for(const [name,value] of Object.entries(context)) u.searchParams.set('utm_'+name,value);
    return u.href;
  }
  if(typeof module!=='undefined') module.exports={attribution, applyAffiliate, carryInternal};
  if(typeof document==='undefined') return;
  const context=attribution(window.location.href);
  document.querySelectorAll('a[href]').forEach(a=>{
    const raw=a.getAttribute('href');
    if(a.hasAttribute('data-cg-cta')) a.href=applyAffiliate(a.href,context,a.dataset.cgCta);
    else if(raw&&!raw.startsWith('#')) a.href=carryInternal(raw,context,window.location.href);
  });
})();
