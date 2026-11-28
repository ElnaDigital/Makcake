const HERO_SLIDES=[{top:"Make Every Moment",script:"Sweeter",sub:"Premium cakes for every occasion",cta:"Explore Cakes",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=420&q=75"},{top:"Handcrafted in Bole",script:"Weddings",sub:"Luxury tiered cakes for Addis galas",cta:"View Special",img:"https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=700&q=85"},{top:"Personalize With",script:"Calligraphy",sub:"Custom hand-piped celebration notes",cta:"Customize Now",img:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=700&q=85"},{top:"Fresh Daily Addis",script:"Mini Bento",sub:"Same-day chilled delivery in Bole",cta:"Order Bento",img:"https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=700&q=85"}];function setHeroSlide(e){heroIndex=e,renderHero()}let heroSlidesInitialized=!1;function ensureHeroSlideImages(){if(heroSlidesInitialized)return;const e=document.getElementById("hero-slides-images");e&&(HERO_SLIDES.forEach((t,s)=>{if(s===0)return;const r=document.createElement("img");r.setAttribute("data-slide-idx",String(s)),r.width=420,r.height=162,r.loading="lazy",r.decoding="async",r.alt=t.script||"MAK CAKE",r.src=t.img,r.className="hero-slide-layer absolute right-0 top-0 h-full w-[58%] object-cover object-center hero-cake-mask transition-opacity duration-500 ease-in-out opacity-0 pointer-events-none",r.onerror=function(){this.onerror=null,this.src=SVG_CAKE_FALLBACK},e.appendChild(r)}),heroSlidesInitialized=!0)}function renderHero(){ensureHeroSlideImages();const e=HERO_SLIDES[heroIndex]||HERO_SLIDES[0];document.querySelectorAll("#hero-slides-images .hero-slide-layer").forEach(i=>{const l=Number(i.getAttribute("data-slide-idx"))===heroIndex;i.classList.toggle("opacity-100",l),i.classList.toggle("opacity-0",!l)});const s=document.getElementById("hero-slide-top");s&&(s.textContent=e.top);const r=document.getElementById("hero-slide-script");r&&(r.textContent=e.script);const n=document.getElementById("hero-slide-sub");n&&(n.textContent=e.sub);const a=document.getElementById("hero-slide-cta");a&&(a.textContent=e.cta);const o=document.getElementById("hero-dots");o&&(o.innerHTML=HERO_SLIDES.map((i,l)=>`
          <button onclick="setHeroSlide(${l})" aria-label="Slide ${l+1}" class="h-1.5 rounded-full transition-all ${l===heroIndex?"w-4 bg-berry":"w-1.5 bg-white/85"}"></button>
        `).join(""))}function getCategoryCount(e){return!e||e==="All Cakes"||e==="all"?state.cakes.length:e==="Extra Decorations"?state.decorations.filter(t=>t.inStock).length:e==="Bento"?state.cakes.filter(t=>t.category==="Bento"||t.category==="Mini Cakes"||(t.name||"").toLowerCase().includes("bento")).length:e==="Birthday"?state.cakes.filter(t=>t.category==="Birthday Cakes"||t.category==="Birthday"||(t.name||"").toLowerCase().includes("birthday")||t.popular).length:e==="Wedding"?state.cakes.filter(t=>t.category==="Wedding Cakes"||t.category==="Wedding"||(t.name||"").toLowerCase().includes("wedding")||(t.name||"").toLowerCase().includes("tier")).length:e==="Couples"||e==="Cupples"?state.cakes.filter(t=>t.category==="Couples"||t.category==="Cupples"||(t.name||"").toLowerCase().includes("couple")).length:e==="Anniversary"?state.cakes.filter(t=>t.category==="Anniversary"||(t.name||"").toLowerCase().includes("anniversary")).length:e==="Cupcakes"?state.cakes.filter(t=>t.category==="Cupcakes"||t.category==="Cupples"||(t.name||"").toLowerCase().includes("cupcake")).length:e==="Graduation"?state.cakes.filter(t=>t.category==="Graduation"||(t.name||"").toLowerCase().includes("grad")||(t.name||"").toLowerCase().includes("gold")).length:e==="New Year & Holiday"||e==="Holiday"?state.cakes.filter(t=>t.category==="Holiday"||t.category==="New Year & Holiday"||(t.name||"").toLowerCase().includes("holiday")||t.category==="Fasting Cake"||(t.name||"").toLowerCase().includes("celebration")).length:state.cakes.filter(t=>t.category===e).length}function filterCakesByCategory(e,t){return!e||e==="All Cakes"||e==="all"?t:e==="Bento"?t.filter(s=>s.category==="Bento"||s.category==="Mini Cakes"||(s.name||"").toLowerCase().includes("bento")):e==="Birthday"?t.filter(s=>s.category==="Birthday Cakes"||s.category==="Birthday"||(s.name||"").toLowerCase().includes("birthday")||s.popular):e==="Wedding"?t.filter(s=>s.category==="Wedding Cakes"||s.category==="Wedding"||(s.name||"").toLowerCase().includes("wedding")||(s.name||"").toLowerCase().includes("tier")):e==="Couples"||e==="Cupples"?t.filter(s=>s.category==="Couples"||s.category==="Cupples"||(s.name||"").toLowerCase().includes("couple")):e==="Anniversary"?t.filter(s=>s.category==="Anniversary"||(s.name||"").toLowerCase().includes("anniversary")):e==="Cupcakes"?t.filter(s=>s.category==="Cupcakes"||s.category==="Cupples"||(s.name||"").toLowerCase().includes("cupcake")):e==="Graduation"?t.filter(s=>s.category==="Graduation"||(s.name||"").toLowerCase().includes("grad")||(s.name||"").toLowerCase().includes("gold")):e==="New Year & Holiday"||e==="Holiday"?t.filter(s=>s.category==="Holiday"||s.category==="New Year & Holiday"||(s.name||"").toLowerCase().includes("holiday")||s.category==="Fasting Cake"||(s.name||"").toLowerCase().includes("celebration")):t.filter(s=>s.category===e)}function selectHomeCategory(e){activeHomeCat=e,renderHomeCategories(),renderHomePopular()}function renderHomeCategories(){const e=document.getElementById("home-category-strip");if(!e)return;const t=typeof getProductCategories=="function"?getProductCategories(!0):CATEGORY_META;e.innerHTML=t.map(s=>{const r=activeHomeCat===s.id,n=getCategoryCount(s.id);return`
          <button onclick="selectHomeCategory('${s.id}')" class="shrink-0 w-[78px] h-[78px] rounded-[18px] p-1.5 flex flex-col items-center justify-center transition-all active:scale-95 cursor-pointer ${r?"bg-blush-50/90 border-[1.5px] border-berry shadow-rose-sm":"bg-white border border-blush-200/70 shadow-rose-sm"}">
            <!-- Proportional Rounded-Square Icon -->
            <div class="w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 transition-all ${r?"bg-berry text-white shadow-rose-sm":"bg-blush-100/90 text-berry border border-blush-200/50"}">
              ${getLuxurySvg(s.svgKey,"w-4 h-4")}
            </div>
            <div class="mt-1 text-center leading-tight w-full px-0.5">
              <div class="text-[9.5px] font-bold text-ink truncate">${s.name||s.id}</div>
              <div class="text-[8.5px] font-semibold text-ink-muted leading-none mt-0.5">(${n})</div>
            </div>
          </button>
        `}).join("")}function triggerFavoriteArcAnimation(e){if(!e)return;const t=document.querySelector('[data-ctab="favorites"]'),s=document.getElementById("nav-fav-badge")||t;if(!s)return;const r=e.getBoundingClientRect(),n=s.getBoundingClientRect(),a=r.left+r.width/2,o=r.top+r.height/2,i=n.left+n.width/2,l=n.top+n.height/2,u=i-a,h=l-o,b=Math.hypot(u,h),c=Math.max(90,Math.min(240,b*.38+35)),m=Math.min(o,l)-c,d=a+u*.45+(u>=0?35:-35),p=document.createElement("div");p.className="flying-fav-heart-dual",p.innerHTML=`
        <svg class="w-4 h-4 fill-white text-white" viewBox="0 0 24 24">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      `,p.style.left="0px",p.style.top="0px",document.body.appendChild(p);const k=740,w=performance.now();let f=0;function y(x){const g=x-w,v=Math.min(g/k,1),$=v<.5?4*v*v*v:1-Math.pow(-2*v+2,3)/2,C=1-$,B=C*C*a+2*C*$*d+$*$*i,L=C*C*o+2*C*$*m+$*$*l,I=.9+Math.sin(v*Math.PI)*.55,P=Math.sin(v*Math.PI*2)*18;if(p.style.transform=`translate3d(${B-15}px, ${L-15}px, 0) scale(${I}) rotate(${P}deg)`,x-f>55&&v<.92){f=x;const S=document.createElement("div");S.className="fav-sparkle-dual",S.style.left=`${B-3.5}px`,S.style.top=`${L-3.5}px`,S.style.setProperty("--tx",`${(Math.random()-.5)*26}px`),S.style.setProperty("--ty",`${(Math.random()-.5)*26}px`),document.body.appendChild(S),setTimeout(()=>S.remove(),650)}if(v<1)requestAnimationFrame(y);else{p.remove(),t&&(t.classList.remove("fav-tab-burst"),t.offsetWidth,t.classList.add("fav-tab-burst"),setTimeout(()=>t.classList.remove("fav-tab-burst"),480));for(let S=0;S<6;S++){const T=S/6*Math.PI*2,A=24+Math.random()*14,E=document.createElement("div");E.className="fav-sparkle-dual",E.style.left=`${i-3.5}px`,E.style.top=`${l-3.5}px`,E.style.setProperty("--tx",`${Math.cos(T)*A}px`),E.style.setProperty("--ty",`${Math.sin(T)*A}px`),document.body.appendChild(E),setTimeout(()=>E.remove(),650)}}}requestAnimationFrame(y)}function toggleFavorite(e,t){t&&(t.stopPropagation(),t.preventDefault());const s=state.favorites.indexOf(e),r=s===-1;r?(state.favorites.push(e),showCustomerToast("Saved to Favorites")):(state.favorites.splice(s,1),showCustomerToast("Removed from Favorites")),saveState(),updateCustomerBadges(),invalidateCustomerTabCache("favorites");const n=t?t.currentTarget||t.target&&t.target.closest("button"):null;document.querySelectorAll(`button[data-fav-btn="${e}"]`).forEach(i=>{const l=i.querySelector("svg");l&&(r?(l.setAttribute("fill","currentColor"),l.classList.remove("text-ink"),l.classList.add("text-berry","fill-berry")):(l.setAttribute("fill","none"),l.classList.remove("text-berry","fill-berry"),l.classList.add("text-ink"))),i.classList.remove("animate-fav-pop"),i.offsetWidth,i.classList.add("animate-fav-pop"),setTimeout(()=>i.classList.remove("animate-fav-pop"),400)}),r&&n&&triggerFavoriteArcAnimation(n);const o=document.getElementById("c-tab-favorites");if(o&&!o.classList.contains("hidden")&&!r){const i=n?n.closest("article"):document.getElementById(`cake-card-fav-${e}`);i&&(i.style.transition="transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease",i.style.transform="scale(0.85)",i.style.opacity="0",setTimeout(()=>{i.remove();const l=document.getElementById("favorites-grid");l&&!l.querySelectorAll("article").length&&renderFavoritesTab()},260))}}function renderCakeCard(e,t=0){const s=state.favorites.includes(e.id),r=e.price>=1e4,n=Math.min(t*35,380);return`
        <article id="cake-card-${e.id}" data-cake-id="${e.id}" onclick="openCakeDetailModal(${e.id})" class="cake-card-animate bg-white rounded-[20px] shadow-rose border border-white overflow-hidden flex flex-col h-full cursor-pointer" style="animation-delay: ${n}ms">
          <div class="relative h-[112px] w-full bg-blush-100 overflow-hidden shrink-0">
            <img loading="lazy" decoding="async" width="200" height="112" src="${e.img}" alt="${e.name}" class="w-full h-full object-cover ${e.inStock?"":"grayscale opacity-60"}" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
            <button onclick="event.stopPropagation(); toggleFavorite(${e.id}, event)" data-fav-btn="${e.id}" aria-label="Favorite ${e.name}" class="fav-action-btn absolute top-2 right-2 w-[26px] h-[26px] rounded-full bg-white/95 shadow-sm flex items-center justify-center active:scale-90 transition-transform cursor-pointer">
              <svg class="fav-heart-icon w-3.5 h-3.5 ${s?"text-berry fill-berry":"text-ink"}" viewBox="0 0 24 24" fill="${s?"currentColor":"none"}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </button>
            ${e.inStock?"":'<span class="absolute bottom-1.5 left-1.5 px-2 py-0.5 rounded-full bg-ink/80 text-white text-[9px] font-bold">Sold Out</span>'}
          </div>
          <div class="cake-card-body">
            <h3 class="cake-title-txt">${e.name}</h3>
            <p class="cake-desc-clamp">${e.desc}</p>
            <div class="cake-rating-row">
              <svg class="w-3 h-3 text-stargold fill-current inline-block" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              <span>${e.rating.toFixed(1)} (${e.reviews})</span>
            </div>
            <div class="cake-card-footer">
              <span class="cake-price-txt ${r?"cake-price-lg":""}">${fmtETB(e.price)}</span>
              ${e.inStock?`
                <button onclick="event.stopPropagation(); openOrderSheet(${e.id})" class="cake-order-btn">
                  <svg class="w-[8.5px] h-[8.5px] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 7V6a5 5 0 0 1 10 0v1h3a1 1 0 0 1 1 1.1l-1.2 12A2 2 0 0 1 17.8 22H6.2a2 2 0 0 1-2-1.9L3 8.1A1 1 0 0 1 4 7h3zm2 0h6V6a3 3 0 0 0-6 0v1z"/>
                  </svg>
                  <span>Order Now &rarr;</span>
                </button>
              `:`
                <span class="text-[9px] font-bold text-ink-light">Unavailable</span>
              `}
            </div>
          </div>
        </article>
      `}function closeCakeDetailModal(){const e=document.getElementById("cake-detail-modal");e&&e.classList.add("hidden")}function openCakeDetailModal(e){const t=(state.cakes||[]).find(i=>i.id===e||String(i.id)===String(e));if(!t)return;let s=document.getElementById("cake-detail-modal");if(!s){const i=document.querySelector("#panel-customer > .phone-frame")||document.body;s=document.createElement("div"),s.id="cake-detail-modal",s.style.zIndex="80",s.className="hidden absolute inset-0 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 animate-fadeIn",s.onclick=l=>{l.target===s&&closeCakeDetailModal()},i.appendChild(s)}const r=(state.favorites||[]).includes(t.id),n=t.inStock!==!1,a=typeof SIZES<"u"&&Array.isArray(SIZES)?SIZES.map(i=>i.label).slice(0,4):[],o=typeof FLAVORS<"u"&&Array.isArray(FLAVORS)?FLAVORS.slice(0,5):[];s.innerHTML=`
        <div class="w-full max-w-[360px] bg-white rounded-[26px] shadow-2xl border border-blush-200 overflow-hidden animate-scaleIn max-h-[90vh] overflow-y-auto no-scrollbar" onclick="event.stopPropagation()">
          <div class="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2">
            <span class="px-2.5 py-1 rounded-full bg-berry-soft text-berry text-[10px] font-extrabold">${t.cat||"Artisanal Cake"}</span>
            <button type="button" onclick="closeCakeDetailModal()" aria-label="Close Cake Detail" class="w-8 h-8 rounded-full bg-blush-50 border border-blush-200 text-ink hover:text-berry flex items-center justify-center shadow-2xs active:scale-90 cursor-pointer shrink-0">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
          <div class="px-4">
            <div class="relative mx-auto bg-blush-50 border border-blush-200/70 shadow-2xs" style="width: 100%; max-width: 240px; aspect-ratio: 1 / 1; border-radius: 20px; overflow: hidden;">
              <img src="${t.img||SVG_CAKE_FALLBACK}" alt="${t.name}" class="w-full h-full object-cover ${n?"":"grayscale opacity-70"}" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
              ${n?"":'<span class="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-ink/85 text-white text-[10px] font-black uppercase">Sold Out</span>'}
            </div>
          </div>
          <div class="p-4 space-y-3">
            <div class="flex items-start justify-between gap-2">
              <div class="min-w-0">
                <h3 class="text-base font-extrabold text-ink leading-tight">${t.name}</h3>
                <div class="flex items-center gap-1.5 text-[11px] text-ink-muted mt-1">
                  <svg class="w-3.5 h-3.5 text-stargold fill-current" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                  <span class="font-bold text-ink">${Number(t.rating||4.9).toFixed(1)}</span>
                  <span>(${t.reviews||"50+"} reviews)</span>
                </div>
              </div>
              <div class="text-right shrink-0">
                <div class="text-sm font-black text-berry">${fmtETB(t.price)}</div>
                <div class="text-[9.5px] text-ink-muted font-semibold">Base Price</div>
              </div>
            </div>
            <p class="text-xs text-ink-muted leading-relaxed">${t.desc||"Handcrafted luxury cake freshly baked in Addis Ababa."}</p>
            ${a.length?`
              <div class="flex flex-wrap gap-1.5 pt-0.5">
                ${a.map(i=>`<span class="px-2 py-0.5 rounded-full bg-blush-50 border border-blush-200 text-[9.5px] font-bold text-ink">${i}</span>`).join("")}
              </div>`:""}
            ${o.length?`
              <div class="text-[10px] text-ink-muted">
                <span class="font-bold text-ink">Flavors:</span> ${o.join(", ")}
              </div>`:""}
            <div class="pt-2 flex items-center gap-2">
              <button type="button" onclick="toggleFavorite(${t.id}, event); openCakeDetailModal(${t.id});" aria-label="Toggle Favorite" class="w-10 h-10 rounded-full bg-blush-50 border border-blush-200 flex items-center justify-center shrink-0 active:scale-90 cursor-pointer">
                <svg class="w-4 h-4 ${r?"text-berry fill-berry":"text-ink"}" viewBox="0 0 24 24" fill="${r?"currentColor":"none"}" stroke="currentColor" stroke-width="2.1"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
              ${n?`
                <button type="button" onclick="closeCakeDetailModal(); openOrderSheet(${t.id});" class="flex-1 py-2.5 rounded-full btn-berry text-white text-xs font-extrabold shadow-rose-sm active:scale-[0.98] transition-transform cursor-pointer">
                  Order Now &rarr;
                </button>
              `:`
                <button type="button" disabled class="flex-1 py-2.5 rounded-full bg-blush-100 text-ink-muted text-xs font-bold cursor-not-allowed">
                  Currently Sold Out
                </button>
              `}
            </div>
          </div>
        </div>
      `,s.classList.remove("hidden")}function renderHomePopular(){const e=document.getElementById("home-grid-heading"),t=document.getElementById("home-popular-grid");if(!t)return;activeHomeCat==="Extra Decorations"&&typeof hasPackageFeature=="function"&&!hasPackageFeature("decorations")&&(activeHomeCat="All Cakes");let s=state.cakes;if(homeSearch){const r=homeSearch.toLowerCase();s=state.cakes.filter(n=>(n.name||"").toLowerCase().includes(r)||(n.desc||"").toLowerCase().includes(r)||(n.category||"").toLowerCase().includes(r)),e&&(e.textContent=`Search Results (${s.length})`)}else if(activeHomeCat==="Extra Decorations"){const r=state.decorations.filter(i=>!homeSearch||i.name.toLowerCase().includes(homeSearch.toLowerCase())||i.category.toLowerCase().includes(homeSearch.toLowerCase()));e&&(e.textContent=`Extra Decorations (${r.length})`);const n=getDecorationTotals();if(!r.length){t.innerHTML='<div class="col-span-full bg-white rounded-[22px] p-6 text-center text-xs text-ink-muted shadow-rose">No decorations found.</div>';return}const a=renderCustomerDecorationsByColor(r),o=n.count>0?`
          <div style="grid-column: 1 / -1;" class="col-span-2 sticky bottom-2 z-20 bg-white rounded-2xl p-3 shadow-rose-lg border border-blush-200 flex items-center justify-between gap-2 mt-2 animate-scaleIn">
            <div class="min-w-0 flex items-center gap-2">
              <button onclick="clearDecSelections()" title="Cancel &amp; Clear Selection" class="w-7 h-7 rounded-full bg-blush-100 hover:bg-rose-100 text-ink-muted hover:text-berry flex items-center justify-center font-bold text-xs active:scale-90 transition-all shrink-0">
                <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
              <div class="min-w-0">
                <div class="text-[11px] font-black text-ink flex items-center gap-1.5">
                  <span class="w-5 h-5 rounded-full btn-berry text-white flex items-center justify-center text-[10px] font-black">${n.count}</span>
                  <span class="truncate">Decorations Selected</span>
                </div>
                <div class="text-[10.5px] font-black text-berry mt-0.5">${fmtETB(n.total)} combined total</div>
              </div>
            </div>
            <button onclick="orderDecorationsWithCake()" class="px-4 py-2 rounded-full btn-berry text-white text-xs font-black shadow-rose-sm active:scale-95 transition-transform flex items-center gap-1 shrink-0">
              <span>Order Now &rarr;</span>
            </button>
          </div>
        `:"";t.innerHTML=a+o;return}else if(activeHomeCat!=="All Cakes"&&activeHomeCat!=="all")s=filterCakesByCategory(activeHomeCat,state.cakes),e&&(e.textContent=`${activeHomeCat} (${s.length})`);else{const n=state.shop&&Array.isArray(state.shop.popularCakeIds)?state.shop.popularCakeIds.map(String):state.cakes.filter(o=>o.popular).slice(0,4).map(o=>String(o.id));s=Array.from(new Set(n)).slice(0,4).map(o=>state.cakes.find(i=>String(i.id)===o)).filter(Boolean),e&&(e.textContent="Popular Cakes")}if(!s.length){t.innerHTML=(activeHomeCat==="All Cakes"||activeHomeCat==="all")&&!homeSearch?'<div class="col-span-2 bg-white rounded-[20px] p-6 text-center text-xs text-ink-muted shadow-rose">No featured popular cakes selected yet.</div>':`<div class="col-span-2 bg-white rounded-[20px] p-6 text-center text-xs text-ink-muted shadow-rose">No cakes match "${homeSearch||activeHomeCat}".</div>`;return}t.innerHTML=s.map((r,n)=>renderCakeCard(r,n).replace(`id="cake-card-${r.id}"`,`id="cake-card-fav-${r.id}"`)).join("")}function openMenuCategory(e){menuCat=e,switchCustomerTab("menu"),renderMenuTab()}function renderCategoriesTab(){const e=document.getElementById("categories-full-grid");if(!e)return;const t=typeof getProductCategories=="function"?getProductCategories(!0):CATEGORY_META;e.innerHTML=t.filter(s=>s.id!=="All Cakes").map((s,r)=>{const n=getCategoryCount(s.id),a=r*35;return`
          <button onclick="openMenuCategory('${s.id}')" class="cake-card-animate bg-white rounded-[22px] p-3.5 shadow-rose border border-white flex flex-col items-center text-center gap-2 active:scale-[0.98] transition-transform" style="animation-delay: ${a}ms">
            ${s.customImg&&s.img?`
              <div class="w-16 h-16 rounded-2xl overflow-hidden bg-blush-100 shadow-rose-sm">
                <img src="${s.img}" alt="${s.name||s.id}" class="w-full h-full object-cover" />
              </div>
            `:`
              <div class="w-16 h-16 rounded-2xl bg-blush-100 text-berry flex items-center justify-center shadow-rose-sm">
                ${getLuxurySvg(s.svgKey,"w-8 h-8")}
              </div>
            `}
            <div>
              <div class="text-xs font-extrabold text-ink">${s.name||s.id}</div>
              <div class="text-[10.5px] font-semibold text-berry">${n} Cakes &rarr;</div>
            </div>
          </button>
        `}).join("")}function selectMenuCategory(e){menuCat=e,renderMenuTab()}function renderCustomerDecorationsByColor(e){const t=[{bg:"#fff1f5",border:"#fecdd3",badgeBg:"#be185d",text:"#9d174d",soft:"#ffe4e6"},{bg:"#f5f3ff",border:"#ddd6fe",badgeBg:"#6d28d9",text:"#5b21b6",soft:"#ede9fe"},{bg:"#f0f9ff",border:"#bae6fd",badgeBg:"#0369a1",text:"#075985",soft:"#e0f2fe"},{bg:"#fffbeb",border:"#fde68a",badgeBg:"#b45309",text:"#92400e",soft:"#fef3c7"},{bg:"#ecfdf5",border:"#a7f3d0",badgeBg:"#047857",text:"#065f46",soft:"#d1fae5"},{bg:"#fdf2f8",border:"#fbcfe8",badgeBg:"#a21caf",text:"#86198f",soft:"#fae8ff"}],s=typeof getDecorationCategories=="function"?getDecorationCategories():DECORATION_CATEGORIES,r=new Map;s.forEach(o=>r.set(o.id,{meta:o,items:[]})),e.forEach(o=>{const i=o.category||"Other Decorations";r.has(i)||r.set(i,{meta:{id:i,svgKey:"sparkles"},items:[]}),r.get(i).items.push(o)});let n=0;const a=[];return r.forEach(({meta:o,items:i},l)=>{if(!i.length)return;const u=t[n%t.length];n+=1;const h=i.map((b,c)=>{const m=state.decSelections&&state.decSelections[b.id]||0,d=b.inStock!==!1,p=String(b.id).replace(/'/g,"\\'");return`
            <div onclick="handleDecCardClick('${p}', event)" class="cake-card-animate transition-all rounded-[20px] p-2.5 flex flex-col justify-between min-h-[210px] h-full ${d?m>0?"bg-white border-2 border-berry ring-2 ring-berry/30 shadow-rose-sm cursor-pointer":"bg-white border border-white shadow-rose-sm cursor-pointer":"bg-blush-50/70 border border-blush-200 opacity-75 grayscale-[0.25] cursor-not-allowed"}" style="animation-delay: ${c*20}ms">
              <div class="relative h-28 rounded-[14px] overflow-hidden bg-blush-100 shrink-0 group">
                <img loading="lazy" decoding="async" width="180" height="120" src="${b.img||SVG_CAKE_FALLBACK}" alt="${b.name}" class="w-full h-full object-cover transition-transform group-hover:scale-105" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
                <span class="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[8.5px] font-black shadow-2xs truncate max-w-[70%]" style="background:${u.soft}; color:${u.text};">${b.category}</span>
                ${d?m>0?`
                  <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full btn-berry text-white text-[9px] font-black shadow-xs flex items-center gap-1">
                    <svg class="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    <span>${m}&times;</span>
                  </span>
                `:`
                  <button onclick="openDecorationDetailModal('${p}'); event.stopPropagation();" title="View decoration detail" class="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 text-berry hover:bg-berry hover:text-white flex items-center justify-center text-[10px] shadow-2xs transition-all">
                    <svg class="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
                  </button>
                `:`
                  <span class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-ink/80 text-white text-[8.5px] font-black shadow-2xs uppercase tracking-wider">Sold Out</span>
                `}
              </div>
              <div class="p-1 flex flex-col justify-between flex-1 mt-1">
                <div class="font-extrabold text-[11.5px] text-ink line-clamp-1 leading-snug" title="${b.name}">${b.name}</div>
                <div class="flex flex-wrap items-center justify-between pt-1.5 border-t border-blush-100 gap-1">
                  <div class="shrink-0">
                    <span class="font-black text-xs text-berry whitespace-nowrap">${fmtETB(b.price)}</span>
                    ${d?"":'<div class="text-[9px] font-bold text-ink-muted">Unavailable</div>'}
                  </div>
                  ${d?`
                    <div class="flex items-center gap-1 shrink-0 bg-blush-50 rounded-full p-0.5 border border-blush-200" onclick="event.stopPropagation()">
                      <button onclick="changeDecQty('${p}', -1, event)" aria-label="Decrease quantity" class="w-6 h-6 rounded-full bg-white text-berry hover:bg-berry hover:text-white flex items-center justify-center font-black text-xs shadow-2xs active:scale-90 transition-all ${m===0?"opacity-35 cursor-not-allowed":"cursor-pointer"}">&minus;</button>
                      <span class="w-5 text-center font-extrabold text-xs text-ink select-none">${m}</span>
                      <button onclick="changeDecQty('${p}', 1, event)" aria-label="Increase quantity" class="w-6 h-6 rounded-full btn-berry text-white flex items-center justify-center font-black text-xs shadow-2xs active:scale-90 transition-all cursor-pointer">+</button>
                    </div>
                  `:`
                    <span class="px-2.5 py-1 rounded-full bg-blush-100 text-ink-muted text-[10px] font-bold select-none">Sold Out</span>
                  `}
                </div>
              </div>
            </div>
          `}).join("");a.push(`
          <div class="col-span-full rounded-[22px] p-2.5 sm:p-3.5 space-y-2.5" style="grid-column: 1 / -1; background:${u.bg}; border:1.5px solid ${u.border};">
            <div class="flex items-center justify-between gap-2 px-1">
              <div class="flex items-center gap-2 min-w-0">
                <div class="w-7 h-7 rounded-full flex items-center justify-center shadow-2xs shrink-0 text-white" style="background:${u.badgeBg};">
                  ${getLuxurySvg(o.svgKey||"sparkles","w-3.5 h-3.5")}
                </div>
                <div class="min-w-0">
                  <h3 class="text-xs font-black tracking-tight truncate" style="color:${u.text};">${l}</h3>
                  <p class="text-[9.5px] text-ink-muted truncate">Handcrafted party accents &amp; celebration extras</p>
                </div>
              </div>
              <span class="text-[10px] font-black text-white px-2.5 py-0.5 rounded-full shrink-0" style="background:${u.badgeBg};">${i.length} ${i.length===1?"Product":"Products"}</span>
            </div>
            <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3 items-stretch">
              ${h}
            </div>
          </div>
        `)}),a.join("")}function renderMenuTab(){const e=typeof hasPackageFeature!="function"||hasPackageFeature("decorations");menuCat==="Extra Decorations"&&!e&&(menuCat="All Cakes");const t=document.getElementById("menu-filter-pills");if(t){const a=typeof getProductCategories=="function"?getProductCategories(!0):CATEGORY_META;t.innerHTML=a.map(o=>{const i=menuCat===o.id;return`
            <button onclick="selectMenuCategory('${o.id}')" class="shrink-0 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all ${i?"btn-berry text-white shadow-rose-sm":"bg-white text-ink-muted border border-blush-200"}">
              ${getLuxurySvg(o.svgKey,"w-3.5 h-3.5 shrink-0 inline-block mr-1 "+(i?"text-white":"text-berry"))} <span>${o.name||o.id}</span> <span class="text-[10px] opacity-75">(${getCategoryCount(o.id)})</span>
            </button>
          `}).join("")}if(menuCat==="Extra Decorations"){const a=document.getElementById("menu-cakes-grid"),o=menuSearch.trim().toLowerCase(),i=state.decorations.filter(h=>!o||h.name.toLowerCase().includes(o)||h.category.toLowerCase().includes(o)||h.desc&&h.desc.toLowerCase().includes(o)),l=getDecorationTotals(),u=document.getElementById("menu-count-label");if(u&&(u.textContent=`Showing ${i.length} celebration decorations across ${DECORATION_CATEGORIES.length} categories`),a){if(!i.length){a.innerHTML=`<div class="col-span-full bg-white rounded-[20px] p-6 text-center text-xs text-ink-muted shadow-rose">No decorations match "${menuSearch}".</div>`;return}const h=renderCustomerDecorationsByColor(i),b=l.count>0?`
            <div style="grid-column: 1 / -1;" class="col-span-2 sticky bottom-2 z-20 bg-white rounded-2xl p-3 shadow-rose-lg border border-blush-200 flex items-center justify-between gap-2 mt-2 animate-scaleIn">
              <div class="min-w-0 flex items-center gap-2">
                <button onclick="clearDecSelections()" title="Cancel &amp; Clear Selection" class="w-7 h-7 rounded-full bg-blush-100 hover:bg-rose-100 text-ink-muted hover:text-berry flex items-center justify-center font-bold text-xs active:scale-90 transition-all shrink-0">
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </button>
                <div class="min-w-0">
                  <div class="text-[11px] font-black text-ink flex items-center gap-1.5">
                    <span class="w-5 h-5 rounded-full btn-berry text-white flex items-center justify-center text-[10px] font-black">${l.count}</span>
                    <span class="truncate">Decorations Selected</span>
                  </div>
                  <div class="text-[10.5px] font-black text-berry mt-0.5">${fmtETB(l.total)} combined total</div>
                </div>
              </div>
              <button onclick="orderDecorationsWithCake()" class="px-4 py-2 rounded-full btn-berry text-white text-xs font-black shadow-rose-sm active:scale-95 transition-transform flex items-center gap-1 shrink-0">
                <span>Order Now &rarr;</span>
              </button>
            </div>
          `:"";a.innerHTML=h+b}return}let s=[...state.cakes];if(menuCat!=="All Cakes"&&menuCat!=="all"&&(s=filterCakesByCategory(menuCat,s)),menuSearch.trim()){const a=menuSearch.trim().toLowerCase();s=s.filter(o=>(o.name||"").toLowerCase().includes(a)||(o.desc||"").toLowerCase().includes(a))}menuSort==="price-asc"?s.sort((a,o)=>a.price-o.price):menuSort==="price-desc"?s.sort((a,o)=>o.price-a.price):menuSort==="rating"&&s.sort((a,o)=>o.rating-a.rating);const r=document.getElementById("menu-count-label");r&&(r.textContent=`Showing ${s.length} handcrafted cakes`);const n=document.getElementById("menu-cakes-grid");if(n){if(!s.length){n.innerHTML='<div class="col-span-2 bg-white rounded-[20px] p-6 text-center text-xs text-ink-muted shadow-rose">No cakes found.</div>';return}n.innerHTML=s.map((a,o)=>renderCakeCard(a,o)).join("")}}function renderFavoritesTab(){const e=document.getElementById("favorites-grid");if(!e)return;const t=state.cakes.filter(s=>state.favorites.includes(s.id));if(!t.length){e.innerHTML=`
          <div class="col-span-2 bg-white rounded-[22px] p-7 text-center shadow-rose space-y-2">
            <div class="w-16 h-16 rounded-full bg-blush-100 text-berry/70 flex items-center justify-center mx-auto mb-2"><svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg></div>
            <div class="text-xs font-extrabold text-ink">No Favorites Saved Yet</div>
            <p class="text-[11px] text-ink-muted">Tap the heart on any cake to save it here.</p>
            <button onclick="switchCustomerTab('menu')" class="mt-1 px-4 py-2 rounded-full btn-berry text-white text-xs font-bold">Explore Menu</button>
          </div>
        `;return}e.innerHTML=t.map((s,r)=>renderCakeCard(s,r)).join("")}function updateCartQty(e,t){const s=state.cart.findIndex(r=>r.id===e);s!==-1&&(state.cart[s].qty+=t,state.cart[s].qty<=0&&state.cart.splice(s,1),saveState(),updateCustomerBadges(),customerTab==="cart"?renderCartTab():invalidateCustomerTabCache("cart"))}function clearCart(){state.cart=[],saveState(),updateCustomerBadges(),customerTab==="cart"?renderCartTab():invalidateCustomerTabCache("cart"),showCustomerToast("Cart cleared")}function renderCartTab(){const e=document.getElementById("cart-items-list"),t=document.getElementById("cart-summary-box"),s=document.getElementById("cart-clear-btn");if(!e)return;if(!state.cart.length){e.innerHTML=`
          <div class="bg-white rounded-[22px] p-7 text-center shadow-rose space-y-2">
            <div class="w-16 h-16 rounded-full bg-blush-100 text-berry/70 flex items-center justify-center mx-auto mb-2"><svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg></div>
            <div class="text-xs font-extrabold text-ink">Your Cake Cart is Empty</div>
            <p class="text-[11px] text-ink-muted">Choose a handcrafted cake from Bole Kitchen.</p>
            <button onclick="switchCustomerTab('home')" class="mt-1 px-4 py-2 rounded-full btn-berry text-white text-xs font-bold">Browse Cakes</button>
          </div>
        `,t.classList.add("hidden"),s.classList.add("hidden");return}s.classList.remove("hidden"),t.classList.remove("hidden");const r=state.cart.reduce((a,o)=>a+o.unitPrice*o.qty,0),n=state.shop.deliveryFee;document.getElementById("cart-subtotal-txt").textContent=fmtETB(r),document.getElementById("cart-delivery-txt").textContent=fmtETB(n),document.getElementById("cart-total-txt").textContent=fmtETB(r+n),e.innerHTML=state.cart.map(a=>`
        <div class="bg-white rounded-[18px] p-3 shadow-rose-sm border border-white flex items-center gap-3">
          <img loading="lazy" decoding="async" width="56" height="56" src="${a.img}" alt="${a.name}" class="w-14 h-14 rounded-xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
          <div class="min-w-0 flex-1">
            <div class="text-xs font-extrabold text-ink truncate">${a.name}</div>
            <div class="text-[10.5px] text-ink-muted truncate">${a.size} \u2022 ${a.flavor}${a.dietary?` \u2022 ${a.dietary}`:""}</div>
            <div class="text-xs font-extrabold text-berry mt-1">${fmtETB(a.unitPrice*a.qty)}</div>
          </div>
          <div class="flex items-center gap-1.5 bg-blush-100 rounded-full p-1 shrink-0">
            <button onclick="updateCartQty('${a.id}', -1)" class="w-6 h-6 rounded-full bg-white text-ink font-extrabold text-xs shadow-xs">\u2212</button>
            <span class="text-xs font-extrabold w-4 text-center">${a.qty}</span>
            <button onclick="updateCartQty('${a.id}', 1)" class="w-6 h-6 rounded-full btn-berry text-white font-extrabold text-xs shadow-xs">+</button>
          </div>
        </div>
      `).join("")}const WIZARD_META={1:{title:"Cake Size & Flavor"},2:{title:"Make It Extra Special"},3:{title:"Chef Calligraphy Note"},4:{title:"Delivery & Contact"},5:{title:"Payment Plan & Receipt"},6:{title:"Review & Submit Order"}};function getDecorationTotals(e=null){const t=e!==null?e:state.decSelections||{};let s=0,r=0;const n=[];for(const[a,o]of Object.entries(t)){const i=Number(o)||0;if(i>0){const l=state.decorations.find(u=>u.id===a);if(l){const u=l.price*i;s+=i,r+=u,n.push({id:l.id,name:l.name,category:l.category,price:l.price,qty:i,subtotal:u,img:l.img,requiresNumber:l.requiresNumber||l.name.toLowerCase().includes("number")||l.name.toLowerCase().includes("balloon")})}}}return{count:s,total:r,items:n}}let currentDetailDecId=null,detailDecQty=1;function openDecorationDetailModal(e){const t=state.decorations.find(u=>u.id===e);if(!t)return;currentDetailDecId=e;const s=state.decSelections&&state.decSelections[e]||0;detailDecQty=s>0?s:1;const r=document.getElementById("dec-modal-cat"),n=document.getElementById("dec-modal-img"),a=document.getElementById("dec-modal-title"),o=document.getElementById("dec-modal-price"),i=document.getElementById("dec-modal-desc");r&&(r.textContent=t.category),n&&(n.src=t.img||SVG_CAKE_FALLBACK),a&&(a.textContent=t.name),o&&(o.textContent=`${fmtETB(t.price)} each`),i&&(i.textContent=t.desc||"Handpicked celebration extra from MAK CAKE bakery collection. Perfect complement for handcrafted birthday and celebration cakes."),updateDecModalQtyUI();const l=document.getElementById("decoration-detail-modal");l&&l.classList.remove("hidden")}function updateDecModalQtyUI(){const e=state.decorations.find(n=>n.id===currentDetailDecId),t=document.getElementById("dec-modal-qty"),s=document.getElementById("dec-modal-subtotal"),r=document.getElementById("dec-modal-confirm-btn");t&&(t.textContent=detailDecQty),e&&s&&(s.textContent=`Subtotal: ${fmtETB(e.price*detailDecQty)}`),r&&(r.innerHTML=`<span>Save &amp; Select ${detailDecQty}&times; (${e?fmtETB(e.price*detailDecQty):""})</span>`)}function adjustDecModalQty(e){detailDecQty=Math.max(1,detailDecQty+e),updateDecModalQtyUI()}function confirmDecModalSelection(){if(!currentDetailDecId)return;state.decSelections=state.decSelections||{},state.decSelections[currentDetailDecId]=detailDecQty,typeof sheet<"u"&&sheet&&(sheet.decQuantities={...state.decSelections},sheet.addons=Object.keys(state.decSelections).filter(r=>state.decSelections[r]>0)),saveState(),closeDecorationDetailModal();const e=document.getElementById("customer-scroll-area"),t=e?e.scrollTop:0;menuCat==="Extra Decorations"&&renderMenuTab(),activeHomeCat==="Extra Decorations"&&renderHomePopular(),e&&t>0&&(e.scrollTop=t);const s=document.getElementById("order-wizard-page");if(s&&!s.classList.contains("hidden")&&typeof sheet<"u"&&sheet&&sheet.step){const r=document.getElementById("order-sheet-body"),n=r?r.scrollTop:0;renderOrderSheet(),r&&n>0&&(r.scrollTop=n)}showCustomerToast(`\u2728 Saved ${detailDecQty}\xD7 decoration selection`)}function closeDecorationDetailModal(){const e=document.getElementById("decoration-detail-modal");e&&e.classList.add("hidden"),currentDetailDecId=null}function handleDecCardClick(e,t){t&&t.target&&(t.target.tagName==="BUTTON"||t.target.closest("button"))||!state.decorations.find(r=>String(r.id)===String(e))||openDecorationDetailModal(e)}function changeDecQty(e,t,s){s&&(s.stopPropagation(),s.preventDefault&&s.target&&s.target.tagName==="BUTTON"&&s.preventDefault());const r=state.decorations.find(u=>u.id===e);if(r&&r.inStock===!1&&t>0){showCustomerToast(`"${r.name}" is currently Sold Out`);return}state.decSelections=state.decSelections||{};const n=Number(state.decSelections[e])||0,a=Math.max(0,n+t);a===0?delete state.decSelections[e]:state.decSelections[e]=a,typeof sheet<"u"&&sheet&&(sheet.decQuantities={...state.decSelections},sheet.addons=Object.keys(state.decSelections).filter(u=>state.decSelections[u]>0)),saveState();const o=document.getElementById("customer-scroll-area"),i=o?o.scrollTop:0;menuCat==="Extra Decorations"&&renderMenuTab(),activeHomeCat==="Extra Decorations"&&renderHomePopular(),o&&i>0&&(o.scrollTop=i);const l=document.getElementById("order-wizard-page");if(l&&!l.classList.contains("hidden")&&typeof sheet<"u"&&sheet&&sheet.step){const u=document.getElementById("order-sheet-body"),h=u?u.scrollTop:0;renderOrderSheet(),u&&h>0&&(u.scrollTop=h)}}function openCakePickerModal(){const e=getDecorationTotals(state.decSelections),t=document.getElementById("cake-picker-sub");t&&(t.textContent=`\u2728 ${e.count} decoration${e.count!==1?"s":""} (${fmtETB(e.total)}) will be added`);const s=document.getElementById("cake-picker-list");s&&(s.innerHTML=state.cakes.map(n=>`
          <div onclick="selectCakeForDecorations('${n.id}')" class="bg-blush-50 hover:bg-rose-50 border border-blush-200 hover:border-berry p-2.5 rounded-2xl flex items-center justify-between gap-3 cursor-pointer transition-all active:scale-[0.98]">
            <div class="flex items-center gap-2.5 min-w-0">
              <img src="${n.img||SVG_CAKE_FALLBACK}" alt="${n.name}" class="w-12 h-12 rounded-xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
              <div class="min-w-0">
                <div class="text-xs font-bold text-ink truncate">${n.name}</div>
                <div class="text-[10px] text-ink-muted line-clamp-1">${n.desc}</div>
                <div class="text-[10px] font-black text-berry mt-0.5">Base: ${fmtETB(n.price)}</div>
              </div>
            </div>
            <button class="px-3 py-1.5 rounded-full btn-berry text-white text-[10.5px] font-bold shrink-0 shadow-2xs">
              Select &rarr;
            </button>
          </div>
        `).join(""));const r=document.getElementById("cake-picker-modal");r&&r.classList.remove("hidden")}function closeCakePickerModal(){const e=document.getElementById("cake-picker-modal");e&&e.classList.add("hidden")}function selectCakeForDecorations(e){closeCakePickerModal();const t=state.cakes.find(r=>r.id===e||String(r.id)===String(e));if(!t)return;openOrderSheet(t),sheet.step=2,sheet.decChoice="add",renderOrderSheet();const s=getDecorationTotals(sheet.decQuantities);showCustomerToast(`\u2728 ${s.count} decorations paired with ${t.name}!`)}function clearDecSelections(){state.decSelections={},typeof sheet<"u"&&sheet&&(sheet.decQuantities={},sheet.addons=[]),saveState(),activeHomeCat==="Extra Decorations"&&renderHomePopular(),menuCat==="Extra Decorations"&&renderMenuTab();const e=document.getElementById("order-wizard-page");e&&!e.classList.contains("hidden")&&typeof sheet<"u"&&sheet&&sheet.step&&renderOrderSheet(),showCustomerToast("Decoration selection cleared")}function openDecorationOrderChoice(){const e=getDecorationTotals(state.decSelections);if(e.count===0){showCustomerToast("Please select at least 1 decoration");return}const t=document.getElementById("dec-choice-sub");t&&(t.textContent=`${e.count} decoration${e.count!==1?"s":""} selected (${fmtETB(e.total)})`);const s=document.getElementById("dec-choice-modal");s&&s.classList.remove("hidden")}function closeDecorationOrderChoice(){const e=document.getElementById("dec-choice-modal");e&&e.classList.add("hidden")}function openCakePickerModalFromChoice(){closeDecorationOrderChoice(),openCakePickerModal()}function orderDecorationsWithCake(){openDecorationOrderChoice()}function openDecorationQuickOrder(e){changeDecQty(e,1),openDecorationOrderChoice()}function orderDecorationsOnly(){closeDecorationOrderChoice(),closeCakePickerModal();const e=getDecorationTotals(state.decSelections);if(e.count===0){showCustomerToast("Please select at least 1 decoration");return}sheet={step:4,mode:"decorations_only",cake:null,size:"Party Pack",flavor:"Decorations Only",decChoice:"add",decQuantities:{...state.decSelections||{}},addons:Object.keys(state.decSelections||{}).filter(t=>state.decSelections[t]>0),candleNumber:"",inscription:"",fulfillment:"delivery",name:typeof sheet<"u"&&sheet&&sheet.name?sheet.name:"",phone:typeof sheet<"u"&&sheet&&sheet.phone?sheet.phone:"",address:typeof sheet<"u"&&sheet&&sheet.address?sheet.address:"",dateOption:"tomorrow",datePickerOpen:!1,date:tomorrowStr(),dateLabel:"Tomorrow",timeSlot:TIME_SLOTS[1],paymentPlan:"full",paymentMethod:"Telebirr",receiptImg:"",receiptName:"",errors:{}},document.getElementById("order-wizard-page").classList.remove("hidden"),renderOrderSheet(),showCustomerToast(`\u2728 Proceeding to checkout with ${e.count} decorations!`)}function openOrderSheet(e){closeContactSheet(),closeNotificationsSheet(),closeTrackerSheet();let t=null;typeof e=="object"&&e!==null?t=e:t=state.cakes.find(s=>s.id===e||String(s.id)===String(e)),t&&(sheet={step:1,mode:"single",cake:t,size:SIZES[0].id,flavor:FLAVORS[0],dietary:"Non-Fasting",decChoice:Object.keys(state.decSelections||{}).length?"add":null,decQuantities:{...state.decSelections||{}},addons:Object.keys(state.decSelections||{}).filter(s=>state.decSelections[s]>0),candleNumber:"",inscription:sheet.inscription||"",fulfillment:"delivery",name:sheet.name||"",phone:sheet.phone||"",address:sheet.address||"",dateOption:"tomorrow",datePickerOpen:!1,date:tomorrowStr(),dateLabel:"Tomorrow",timeSlot:TIME_SLOTS[1],paymentPlan:"full",paymentMethod:"Telebirr",receiptImg:"",receiptName:"",errors:{}},sheetAddonCat="all",document.getElementById("order-wizard-page").classList.remove("hidden"),renderOrderSheet())}function openCheckoutFromCart(){closeContactSheet(),closeNotificationsSheet(),closeTrackerSheet(),state.cart.length&&(sheet={step:4,mode:"cart",cake:null,size:"",flavor:"",decChoice:null,addons:[],candleNumber:"",inscription:"",fulfillment:"delivery",name:sheet.name||"",phone:sheet.phone||"",address:sheet.address||"",dateOption:"tomorrow",datePickerOpen:!1,date:tomorrowStr(),dateLabel:"Tomorrow",timeSlot:TIME_SLOTS[1],paymentPlan:"full",paymentMethod:"Telebirr",receiptImg:"",receiptName:"",errors:{}},document.getElementById("order-wizard-page").classList.remove("hidden"),renderOrderSheet())}function closeOrderSheet(){document.getElementById("order-wizard-page").classList.add("hidden")}function goToWizardStep(e){const t=sheet.mode==="cart"||sheet.mode==="decorations_only"?4:1;sheet.step=Math.max(t,Math.min(6,e)),sheet.errors={};try{history.pushState({makStep:sheet.step},"")}catch{}renderOrderSheet();const s=document.getElementById("order-sheet-body");s&&(s.scrollTop=0)}function wizardBackOrClose(){const e=sheet.mode==="cart"||sheet.mode==="decorations_only"?4:1;sheet.step<=e?closeOrderSheet():wizardBack()}function wizardBack(){const e=sheet.mode==="cart"||sheet.mode==="decorations_only"?4:1;if(sheet.step===2&&sheet.decChoice==="add"){sheet.decChoice=null,renderOrderSheet();return}if(sheet.step>e){let t=sheet.step-1;t===2&&sheet.mode==="single"&&typeof hasPackageFeature=="function"&&!hasPackageFeature("decorations")&&(t=1),goToWizardStep(t)}}function getPhoneDigits(e){return(e||"").replace(/\D/g,"")}function wizardNext(){if(sheet.step===2&&hasNumberDecorationSelected()&&!sheet.candleNumber){sheet.errors=sheet.errors||{},sheet.errors.candleNumber=!0,renderOrderSheet(),showCustomerToast("Please enter the candle or balloon milestone number");return}if(sheet.errors={},sheet.step===4){const e=getPhoneDigits(sheet.phone);if(sheet.name.trim()||(sheet.errors.name="\u26A0\uFE0F Required: Please enter your full name"),e.length?!e.startsWith("09")&&!e.startsWith("07")?sheet.errors.phone="\u26A0\uFE0F Required: Must start with 09 or 07 (e.g. 0911232323)":e.length!==10&&(sheet.errors.phone=`\u26A0\uFE0F Required: Must be exactly 10 digits (${e.length}/10 entered)`):sheet.errors.phone="\u26A0\uFE0F Required: Please enter your phone number",sheet.address.trim()||(sheet.errors.address="\u26A0\uFE0F Required: Please enter your Addis Ababa delivery address"),Object.keys(sheet.errors).length>0){renderOrderSheet();const t=sheet.errors.name?"step4-name-input":sheet.errors.phone?"step4-phone-input":"step4-address-input",s=sheet.errors.name||sheet.errors.phone||sheet.errors.address;highlightMissingRequirement(t,s),showCustomerToast("Please fill in the highlighted required fields");return}}if(sheet.step===5&&sheet.paymentPlan!=="cod"&&!sheet.receiptImg){sheet.errors.receipt=`\u26A0\uFE0F Required: Please upload your ${sheet.paymentMethod} transfer receipt screenshot`,renderOrderSheet(),highlightMissingRequirement("step5-receipt-dropzone",sheet.errors.receipt),showCustomerToast(`Upload ${sheet.paymentMethod} receipt first`);return}if(sheet.step<6){let e=sheet.step+1;e===2&&sheet.mode==="single"&&typeof hasPackageFeature=="function"&&!hasPackageFeature("decorations")&&(e=3),goToWizardStep(e)}}function chooseDecStep(e){e==="add"?(sheet.decChoice="add",renderOrderSheet()):(sheet.decChoice=null,goToWizardStep(3))}function selectDateOption(e){sheet.dateOption=e,e==="today"?(sheet.date=todayStr(),sheet.dateLabel="Today",sheet.datePickerOpen=!1):e==="tomorrow"?(sheet.date=tomorrowStr(),sheet.dateLabel="Tomorrow",sheet.datePickerOpen=!1):sheet.datePickerOpen=!sheet.datePickerOpen,renderOrderSheet()}function pickWeekDate(e,t,s){sheet.dateOption="select",sheet.date=e,sheet.dateLabel=`${t} (${s})`,sheet.datePickerOpen=!1,renderOrderSheet()}function handlePhoneInput(e){sheet.phone=e,sheet.errors.phone&&delete sheet.errors.phone;let t=getPhoneDigits(e);if(t.startsWith("251")&&t.length>=5&&(t.startsWith("2519")||t.startsWith("2517"))){t="0"+t.slice(3),e=t,sheet.phone=e;const a=document.getElementById("step4-phone-input");a&&(a.value=e)}const s=document.getElementById("step4-phone-input"),r=document.getElementById("step4-phone-hint");if(!s||!r)return;s.classList.remove("border-blush-200","bg-blush-50","text-ink","border-emerald-500","bg-emerald-50/70","text-emerald-800","ring-emerald-200","border-berry","bg-berry-soft/60","text-berry","ring-berry/25");const n=t.startsWith("09")||t.startsWith("07");t.length===0?(s.classList.add("border-blush-200","bg-blush-50","text-ink"),r.className="text-[10px] font-semibold text-ink-muted mt-1",r.textContent="Must start with 09 or 07 (10 digits)"):n?t.length===10?(s.classList.add("border-emerald-500","bg-emerald-50/70","text-emerald-800"),r.className="text-[10px] font-bold text-emerald-600 mt-1",r.textContent="\u2713 Valid phone number ("+(t.startsWith("09")?"Ethio Telecom 09":"Safaricom 07")+")"):t.length<10?(s.classList.add("border-berry","bg-berry-soft/60","text-berry"),r.className="text-[10px] font-bold text-berry mt-1",r.textContent=`${t.length}/10 digits \u2014 enter ${10-t.length} more digit${10-t.length>1?"s":""}`):(s.classList.add("border-berry","bg-berry-soft/60","text-berry","ring-1","ring-berry/25"),r.className="text-[10px] font-bold text-berry mt-1",r.textContent=`\u274C ${t.length}/10 digits \u2014 too many digits (maximum 10 digits)`):(s.classList.add("border-berry","bg-berry-soft/60","text-berry","ring-1","ring-berry/25"),r.className="text-[10px] font-bold text-berry mt-1",r.textContent="\u274C Must start with 09 or 07 \u2014 other prefixes not accepted")}function setPaymentPlan(e){sheet.paymentPlan=e,sheet.errors.receipt&&delete sheet.errors.receipt,e==="cod"?sheet.paymentMethod="Pay on Delivery":sheet.paymentMethod==="Pay on Delivery"&&(sheet.paymentMethod="Telebirr"),renderOrderSheet()}function handleReceiptUpload(e){const t=e.files&&e.files[0];if(!t)return;if(t.type&&!t.type.startsWith("image/")){showCustomerToast("Please select a photo or screenshot only (PNG, JPG, WEBP)"),e.value="";return}const s=new FileReader;s.onload=function(r){const n=new Image;n.onload=function(){try{const o=Math.min(1,720/n.width),i=document.createElement("canvas");i.width=Math.round(n.width*o),i.height=Math.round(n.height*o);const l=i.getContext("2d");l.drawImage(n,0,0,i.width,i.height);let u=i.toDataURL("image/jpeg",.72);if(u.length>5e5){const h=Math.min(1,480/n.width);i.width=Math.round(n.width*h),i.height=Math.round(n.height*h),l.drawImage(n,0,0,i.width,i.height),u=i.toDataURL("image/jpeg",.55)}sheet.receiptImg=u}catch{if(typeof r.target.result=="string"&&r.target.result.length<=7e5)sheet.receiptImg=r.target.result;else{showCustomerToast("Receipt image is too large to process. Please choose a smaller photo."),e.value="";return}}sheet.receiptName=t.name,sheet.errors.receipt&&delete sheet.errors.receipt,renderOrderSheet(),showCustomerToast("Transfer screenshot received & attached")},n.src=r.target.result},s.readAsDataURL(t)}function clearReceiptUpload(){sheet.receiptImg="",sheet.receiptName="",renderOrderSheet()}function computeSheetTotal(){let e=0,t=0;if(sheet.mode==="single"&&sheet.cake){const i=SIZES.find(c=>c.id===sheet.size)||SIZES[0],l=typeof productConfigState<"u"&&sheet.weightId?(productConfigState.weights||[]).find(c=>c.id===sheet.weightId&&c.enabled!==!1):null,u=typeof productConfigState<"u"&&l?(productConfigState.pricingRules||[]).find(c=>c.enabled!==!1&&c.sizeId===i.id&&c.weightId===l.id):null,h=typeof productConfigState<"u"&&Array.isArray(sheet.customOptions)?sheet.customOptions.reduce((c,m)=>{const d=(productConfigState.customizations||[]).find(p=>p.id===m&&p.enabled!==!1);return c+(d&&Number(d.charge)||0)},0):0;e=sheet.cake.price+i.add+(l&&Number(l.add)||0)+(u&&Number(u.extraCharge)||0)+h,t=getDecorationTotals(sheet.decQuantities).total}else sheet.mode==="decorations_only"?(e=0,t=getDecorationTotals(sheet.decQuantities).total):e=state.cart.reduce((i,l)=>i+l.unitPrice*l.qty,0);const s=sheet.fulfillment==="pickup"||state.shop.deliveryEnabled===!1?0:state.shop.deliveryFee||0,r=(sheet.promoDiscount||0)+(sheet.mysteryRewardDiscount||0),n=Math.max(0,e+t+s-r),a=sheet.paymentPlan==="full"?n:sheet.paymentPlan==="half"?Math.round(n*.5):0,o=Math.max(0,n-a);return{base:e,addSum:t,deliv:s,total:n,dueNow:a,balanceDue:o}}function renderOrderSheet(){const e=document.getElementById("order-sheet-body"),t=computeSheetTotal(),s=sheet.mode==="single"&&sheet.cake,r=sheet.mode==="cart"||sheet.mode==="decorations_only",n=r?4:1,a=r?sheet.step-3:sheet.step,o=r?3:6;document.getElementById("wizard-step-kicker").textContent=r?`Step ${a} of ${o}`:`Step ${sheet.step} of 6`,document.getElementById("wizard-step-title").textContent=WIZARD_META[sheet.step].title,document.getElementById("wizard-progress-bars").innerHTML=(r?[4,5,6]:[1,2,3,4,5,6]).map(d=>`
        <div class="h-1.5 rounded-full transition-all ${d===sheet.step?"bg-berry":d<sheet.step?"bg-blush-400":"bg-blush-200"}"></div>
      `).join(""),document.getElementById("order-sheet-total-label").textContent=sheet.step>=5&&sheet.paymentPlan==="half"?"50% Deposit Now":"Order Total",document.getElementById("order-sheet-total").textContent=fmtETB(sheet.step>=5&&sheet.paymentPlan==="half"?t.dueNow:t.total);const i=document.getElementById("wizard-top-total"),l=document.getElementById("wizard-top-total-label");i&&(i.textContent=fmtETB(sheet.step>=5&&sheet.paymentPlan==="half"?t.dueNow:t.total)),l&&(l.textContent=sheet.step>=5&&sheet.paymentPlan==="half"?"50% Deposit":"Order Total");const u=document.getElementById("order-back-btn"),h=document.getElementById("order-next-btn"),b=document.getElementById("order-submit-btn");u.classList.toggle("hidden",sheet.step<=n&&!(sheet.step===2&&sheet.decChoice==="add")),h.classList.toggle("hidden",sheet.step===6||sheet.step===2&&sheet.decChoice===null),b.classList.toggle("hidden",sheet.step!==6);const c=sheet.addons.map(d=>state.decorations.find(p=>p.id===d)).filter(Boolean);if(sheet.step===1&&s){e.innerHTML=`
          <div class="bg-white rounded-[20px] p-3 shadow-rose-sm border border-white flex items-center gap-3">
            <img loading="lazy" decoding="async" width="64" height="64" src="${sheet.cake.img}" alt="${sheet.cake.name}" class="w-16 h-16 rounded-2xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
            <div class="min-w-0 flex-1">
              <div class="text-sm font-extrabold text-ink truncate">${sheet.cake.name}</div>
              <div class="text-[11px] text-ink-muted line-clamp-2 mt-0.5">${sheet.cake.desc}</div>
              <div class="text-xs font-extrabold text-berry mt-1">Base: ${fmtETB(sheet.cake.price)}</div>
            </div>
          </div>

          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-2.5">
            <div class="text-xs font-extrabold text-ink">1. Choose Cake Size</div>
            <div class="grid grid-cols-2 gap-2">
              ${SIZES.map((d,p)=>{const k=sheet.size===d.id;return`
                  <button onclick="selectSheetSize(${p})" class="p-2.5 rounded-2xl border text-left transition-all ${k?"bg-berry-soft border-berry border-[1.5px] shadow-rose-sm":"bg-blush-50 border-blush-200"}">
                    <div class="flex items-center justify-between">
                      <span class="text-xs font-extrabold text-ink">${d.label}</span>
                      <span class="text-[10px] font-bold text-berry">${d.add?"+"+d.add:"Base"}</span>
                    </div>
                    <div class="text-[10px] text-ink-muted mt-0.5">${d.serves}</div>
                  </button>
                `}).join("")}
            </div>
          </div>

          
          ${typeof productConfigState<"u"&&productConfigState.enabled!==!1&&productConfigState.sectionsEnabled?.weights!==!1&&(productConfigState.weights||[]).some(d=>d.enabled!==!1)?`
          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-2">
            <div class="text-xs font-extrabold text-ink">1b. Cake Weight (Optional)</div>
            <div class="flex flex-wrap gap-1.5">
              ${productConfigState.weights.filter(d=>d.enabled!==!1).map(d=>{const p=sheet.weightId===d.id;return`<button onclick="selectSheetWeight('${d.id}')" class="px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${p?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200"}">${formatCakeWeight(d)} ${d.add?"(+"+d.add+")":""}</button>`}).join("")}
            </div>
          </div>`:""}

          ${typeof productConfigState<"u"&&productConfigState.enabled!==!1&&productConfigState.sectionsEnabled?.options!==!1&&(productConfigState.customizations||[]).some(d=>d.enabled!==!1)?`
          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-2">
            <div class="text-xs font-extrabold text-ink">1c. Customization Options</div>
            <div class="space-y-1.5">
              ${productConfigState.customizations.filter(d=>d.enabled!==!1).map(d=>{const p=Array.isArray(sheet.customOptions)&&sheet.customOptions.includes(d.id);return`<button onclick="toggleSheetCustomOpt('${d.id}')" class="w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between text-[11px] font-bold transition-all ${p?"bg-berry-soft border-berry text-berry":"bg-blush-50 border-blush-200 text-ink"}"><span>${d.name}</span><span>${d.charge?"+"+d.charge+" ETB":"Included"}</span></button>`}).join("")}
            </div>
          </div>`:""}

          ${typeof productConfigState>"u"||productConfigState.enabled===!1||!productConfigState.sectionsEnabled||productConfigState.sectionsEnabled.flavors!==!1?`
          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-2.5">
            <div class="text-xs font-extrabold text-ink">2. Choose Sponge Flavor</div>
            <div class="flex flex-wrap gap-1.5">
              ${FLAVORS.map((d,p)=>{const k=sheet.flavor===d,w=typeof productConfigState<"u"&&Array.isArray(productConfigState.flavors)?productConfigState.flavors.find(y=>y.label===d&&y.enabled!==!1):null,f=w&&Number(w.add)>0?` (+${w.add} ETB)`:"";return`
                  <button onclick="selectSheetFlavor(${p})" class="px-3 py-1.5 rounded-full text-[11px] font-bold border transition-all ${k?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200"}">
                    ${d}${f}
                  </button>
                `}).join("")}
            </div>
          </div>`:""}

          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-2.5">
            <div class="text-xs font-extrabold text-ink">3. Dietary Preference</div>
            <div class="grid grid-cols-2 gap-2">
              ${[{id:"Non-Fasting",label:"Non-Fasting",sub:"Classic Dairy & Eggs"},{id:"Fasting",label:"Fasting",sub:"100% Vegan / Dairy-Free"}].map(d=>{const p=(sheet.dietary||"Non-Fasting")===d.id;return`
                  <button type="button" onclick="selectSheetDietary('${d.id}')" class="p-2.5 rounded-2xl border text-left transition-all cursor-pointer ${p?"bg-berry-soft border-berry border-[1.5px] shadow-rose-sm":"bg-blush-50 border-blush-200"}">
                    <div class="text-xs font-extrabold text-ink">${d.label}</div>
                    <div class="text-[10px] text-ink-muted mt-0.5">${d.sub}</div>
                  </button>
                `}).join("")}
            </div>
          </div>
        `;return}if(sheet.step===2&&s){if(sheet.decChoice===null){e.innerHTML=`
            <div class="bg-white rounded-[24px] p-5 shadow-rose border border-white text-center space-y-4 mt-2">
              <div class="w-16 h-16 mx-auto rounded-full bg-berry-soft text-berry flex items-center justify-center shadow-rose-sm">${getLuxurySvg("sparkles","w-8 h-8")}</div>
              <div class="space-y-1.5">
                <div class="text-[11px] font-extrabold uppercase tracking-wider text-berry">Step 2 \u2013 Make It Extra Special</div>
                <h4 class="text-base font-extrabold text-ink leading-snug">Would you like to add a little something extra to your special moment?</h4>
                <p class="text-xs text-ink-muted leading-relaxed">Explore our extra decorations and make your celebration even more memorable!</p>
              </div>

              <div class="grid grid-cols-3 gap-2 pt-1">
                ${SEED_DECORATIONS.slice(0,3).map(f=>`
                  <div class="rounded-2xl overflow-hidden border border-blush-200 bg-blush-50">
                    <img src="${f.img}" alt="${f.name}" class="w-full h-16 object-cover" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
                  </div>
                `).join("")}
              </div>

              <div class="space-y-2.5 pt-2">
                <button onclick="chooseDecStep('add')" class="w-full py-3.5 rounded-full btn-berry text-white font-extrabold text-xs shadow-rose-md active:scale-[0.98] transition-transform">
                  ${getLuxurySvg("sparkles","w-4 h-4 text-white inline-block mr-1")} Add Decorations
                </button>
                <button onclick="chooseDecStep('skip')" class="w-full py-3 rounded-full bg-blush-100 border border-blush-300 text-ink font-bold text-xs active:scale-[0.98] transition-transform">
                  Continue Without Extras &rarr;
                </button>
              </div>
            </div>
          `;return}const d=[{bg:"#fff1f5",border:"#fecdd3",badgeBg:"#be185d",text:"#9d174d",soft:"#ffe4e6"},{bg:"#f5f3ff",border:"#ddd6fe",badgeBg:"#6d28d9",text:"#5b21b6",soft:"#ede9fe"},{bg:"#f0f9ff",border:"#bae6fd",badgeBg:"#0369a1",text:"#075985",soft:"#e0f2fe"},{bg:"#fffbeb",border:"#fde68a",badgeBg:"#b45309",text:"#92400e",soft:"#fef3c7"},{bg:"#ecfdf5",border:"#a7f3d0",badgeBg:"#047857",text:"#065f46",soft:"#d1fae5"},{bg:"#fdf2f8",border:"#fbcfe8",badgeBg:"#a21caf",text:"#86198f",soft:"#fae8ff"}],p=typeof getDecorationCategories=="function"?getDecorationCategories():DECORATION_CATEGORIES,k=(f,y)=>{const x=sheet.decQuantities&&sheet.decQuantities[f.id]||state.decSelections&&state.decSelections[f.id]||0,g=f.inStock!==!1,v=String(f.id).replace(/'/g,"\\'");return`
            <div onclick="openDecorationDetailModal('${v}')" class="rounded-2xl border overflow-hidden text-left flex flex-col justify-between transition-all p-2 ${g?x>0?"border-2 border-berry ring-2 ring-berry/20 bg-rose-50/30 shadow-rose-sm cursor-pointer":"border-blush-200 bg-white shadow-2xs cursor-pointer":"bg-blush-50/70 border-blush-200 opacity-70 grayscale-[0.25] cursor-pointer"}">
              <div class="relative h-20 w-full bg-blush-100 rounded-xl overflow-hidden shrink-0">
                <img src="${f.img||SVG_CAKE_FALLBACK}" alt="${f.name}" class="w-full h-full object-cover" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
                ${y?`<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full text-[8px] font-black shadow-2xs truncate max-w-[68%]" style="background:${y.soft}; color:${y.text};">${f.category}</span>`:""}
                ${g?x>0?`
                  <span class="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-full btn-berry text-white text-[9px] font-black shadow">${x}&times;</span>
                `:"":`
                  <span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-ink/80 text-white text-[8px] font-black uppercase">Sold Out</span>
                `}
              </div>
              <div class="p-1 flex-1 flex flex-col justify-between mt-1 gap-1">
                <div class="text-[10.5px] font-bold text-ink leading-tight line-clamp-1" title="${f.name}">${f.name}</div>
                <div class="flex flex-wrap items-center justify-between pt-1 border-t border-blush-100 gap-1">
                  <span class="text-[10.5px] font-extrabold text-berry shrink-0 whitespace-nowrap">+${fmtETB(f.price)}</span>
                  ${g?`
                    <div class="flex items-center gap-1 shrink-0 bg-blush-50 rounded-full p-0.5 border border-blush-200" onclick="event.stopPropagation()">
                      <button type="button" onclick="changeDecQty('${v}', -1, event)" aria-label="Decrease quantity" class="w-5 h-5 rounded-full bg-white text-berry flex items-center justify-center font-black text-[10px] shadow-2xs active:scale-90 ${x===0?"opacity-35 cursor-not-allowed":"cursor-pointer"}">
                        &minus;
                      </button>
                      <span class="w-4 text-center font-extrabold text-[10px] text-ink select-none">${x}</span>
                      <button type="button" onclick="toggleWizardDecPlus('${v}', event)" aria-label="${x>0?"Unselect decoration":"Select decoration"}" class="w-5 h-5 rounded-full btn-berry text-white flex items-center justify-center font-black text-[10px] shadow-2xs active:scale-90 cursor-pointer">
                        +
                      </button>
                    </div>
                  `:`
                    <span class="px-2 py-0.5 rounded-full bg-blush-100 text-ink-muted text-[9px] font-bold select-none">Sold Out</span>
                  `}
                </div>
              </div>
            </div>
          `};let w="";if(sheetAddonCat==="all"){const f=new Map;p.forEach(g=>f.set(g.id,{meta:g,items:[]})),(state.decorations||[]).forEach(g=>{const v=g.category||"Other Decorations";f.has(v)||f.set(v,{meta:{id:v,svgKey:"sparkles"},items:[]}),f.get(v).items.push(g)});let y=0;const x=[];f.forEach(({meta:g,items:v},$)=>{if(!v.length)return;const C=d[y%d.length];y+=1,x.push(`
              <div class="rounded-[18px] p-2.5 space-y-2" style="background:${C.bg}; border:1.5px solid ${C.border};">
                <div class="flex items-center justify-between gap-2 px-0.5">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0 shadow-2xs" style="background:${C.badgeBg};">
                      ${getLuxurySvg(g.svgKey||"sparkles","w-3 h-3")}
                    </span>
                    <span class="text-[11px] font-black truncate" style="color:${C.text};">${$}</span>
                  </div>
                  <span class="text-[9px] font-black text-white px-2 py-0.5 rounded-full shrink-0" style="background:${C.badgeBg};">${v.length}</span>
                </div>
                <div class="grid grid-cols-2 gap-2">
                  ${v.map(B=>k(B,C)).join("")}
                </div>
              </div>
            `)}),w=`<div class="space-y-2.5">${x.join("")}</div>`}else{const f=Math.max(0,p.findIndex(g=>g.id===sheetAddonCat)),y=d[f%d.length];w=`<div class="grid grid-cols-2 gap-2.5">${(state.decorations||[]).filter(g=>g.category===sheetAddonCat).map(g=>k(g,y)).join("")}</div>`}e.innerHTML=`
          <div class="bg-white rounded-[20px] p-3.5 shadow-rose-sm border border-white space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-xs font-extrabold text-ink">Extra Decorations &amp; Add-ons</div>
                <div class="text-[10px] text-ink-muted">Tap card for details &bull; Tap + to select/unselect</div>
              </div>
              <span class="px-2.5 py-0.5 rounded-full bg-berry-soft text-berry text-[10px] font-extrabold">${c.length} Selected</span>
            </div>

            <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button type="button" onclick="sheetAddonCat='all'; renderOrderSheet();" class="shrink-0 px-2.5 py-1.5 rounded-full text-[10.5px] font-bold transition-all cursor-pointer ${sheetAddonCat==="all"?"btn-berry text-white shadow-rose-sm":"bg-blush-50 text-ink-muted border border-blush-200"}">
                All Categories${c.length?" ("+c.length+")":""}
              </button>
              ${p.map(f=>{const y=sheetAddonCat===f.id,x=c.filter(g=>g.category===f.id).length;return`
                  <button type="button" onclick="sheetAddonCat='${f.id.replace(/'/g,"\\'")}'; renderOrderSheet();" class="shrink-0 px-2.5 py-1.5 rounded-full text-[10.5px] font-bold transition-all cursor-pointer ${y?"btn-berry text-white shadow-rose-sm":"bg-blush-50 text-ink-muted border border-blush-200"}">
                    ${getLuxurySvg(f.svgKey,"w-3.5 h-3.5 shrink-0 inline-block mr-1")} ${f.short}${x?" ("+x+")":""}
                  </button>
                `}).join("")}
            </div>

            ${hasNumberDecorationSelected()?`
              <!-- Ask for Candle / Balloon Milestone Number -->
              <div class="bg-blush-50/95 rounded-2xl p-3.5 border-2 ${sheet.errors&&sheet.errors.candleNumber?"border-berry bg-rose-50/50 ring-2 ring-berry/20":"border-blush-300"} shadow-rose-2xs space-y-2.5 animate-scaleIn">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2 min-w-0">
                    <div class="w-8 h-8 rounded-xl btn-berry text-white flex items-center justify-center shrink-0 shadow-2xs">
                      ${getLuxurySvg("candle","w-4 h-4")}
                    </div>
                    <div class="min-w-0">
                      <div class="text-xs font-extrabold text-ink truncate">Choose Candle / Balloon Number</div>
                      <div class="text-[9.5px] text-ink-muted truncate">Enter milestone age or number (e.g., 4, 18, 25)</div>
                    </div>
                  </div>
                  <span class="text-[9.5px] font-black text-berry bg-berry-soft px-2.5 py-0.5 rounded-full border border-berry/20 shrink-0 flex items-center gap-1">
                    <span class="w-1.5 h-1.5 rounded-full bg-berry animate-pulse"></span>
                    <span>Required</span>
                  </span>
                </div>

                <div class="space-y-2">
                  <div class="relative">
                    <input
                      type="text"
                      inputmode="numeric"
                      pattern="[0-9]*"
                      maxlength="3"
                      id="sheet-candle-number"
                      placeholder="Enter milestone number (e.g. 4)"
                      value="${sheet.candleNumber||""}"
                      oninput="updateCandleNumber(this.value.replace(/[^0-9]/g, ''))"
                      class="w-full px-3.5 py-2.5 rounded-xl border ${sheet.errors&&sheet.errors.candleNumber?"border-berry ring-1 ring-berry":"border-blush-300"} bg-white text-ink text-sm font-black focus:outline-none focus:border-berry shadow-inner placeholder:text-ink-light placeholder:font-normal"
                    />
                    ${sheet.candleNumber?`
                      <button type="button" onclick="updateCandleNumber('')" class="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-blush-100 text-ink hover:text-berry flex items-center justify-center text-xs font-bold active:scale-90 transition-transform">
                        &times;
                      </button>
                    `:""}
                  </div>

                  <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
                    <span class="text-[10px] font-bold text-ink-muted shrink-0 mr-0.5">Popular:</span>
                    ${["1","4","18","21","25","30","50"].map(f=>`
                      <button
                        type="button"
                        onclick="updateCandleNumber('${f}')"
                        class="px-2.5 py-1 rounded-lg text-xs font-bold transition-all shrink-0 ${sheet.candleNumber===f?"btn-berry text-white shadow-2xs scale-105":"bg-white text-ink-muted hover:bg-blush-100 border border-blush-200"}"
                      >
                        ${f}
                      </button>
                    `).join("")}
                  </div>
                </div>

                ${sheet.errors&&sheet.errors.candleNumber?`
                  <div class="text-[10.5px] font-bold text-berry flex items-center gap-1 pt-0.5">
                    ${getLuxurySvg("alert","w-3 h-3 text-berry")} Please choose or enter the candle / balloon number to continue.
                  </div>
                `:""}
              </div>
            `:""}

            ${w}

            ${(()=>{const f=getDecorationTotals(sheet.decQuantities);return f.items.length?`
                <div class="pt-2 border-t border-blush-100 flex flex-wrap gap-1.5">
                  ${f.items.map(y=>`
                    <span onclick="changeDecQty('${y.id}', -${y.qty}, event)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-berry-soft text-berry text-[10px] font-bold cursor-pointer hover:bg-rose-100" title="Tap to remove">
                      <span>${y.qty}&times; ${y.name} (${fmtETB(y.subtotal)})</span>
                      <svg class="w-2.5 h-2.5 text-berry" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </span>
                  `).join("")}
                </div>
              `:""})()}
          </div>
        `;return}if(sheet.step===3&&s){const d=["Happy Birthday!","Melkam Lidet!","Congrats Grad!","Happy Anniversary"];e.innerHTML=`
          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-3">
            <div class="flex items-center justify-between">
              <div>
                <div class="text-xs font-extrabold text-ink">Chef Calligraphy Inscription</div>
                <div class="text-[10.5px] text-ink-muted">Hand-piped on top of your cake (Free)</div>
              </div>
              <span id="sheet-insc-count" class="text-[10.5px] font-extrabold text-berry">${sheet.inscription.length}/35</span>
            </div>

            <input
              type="text"
              maxlength="35"
              value="${sheet.inscription}"
              oninput="updateSheetInsc(this.value)"
              placeholder="e.g., Happy Birthday Sarah!"
              class="w-full px-3.5 py-2.5 rounded-2xl bg-blush-50 border border-blush-200 text-xs text-ink focus:outline-none focus:ring-2 focus:ring-berry/30"
            />

            <div class="flex flex-wrap gap-1.5">
              ${d.map(p=>`
                <button onclick="updateSheetInsc('${p.replace(/'/g,"\\'")}'); renderOrderSheet();" class="px-2.5 py-1 rounded-full bg-blush-100 text-[10.5px] font-bold text-ink hover:bg-berry-soft hover:text-berry transition-colors">${p}</button>
              `).join("")}
            </div>

            <div class="rounded-2xl hero-bg border border-blush-200 p-4 text-center space-y-1">
              <div class="text-[9.5px] font-bold uppercase tracking-wider text-ink-muted">Live Piping Preview</div>
              <div id="sheet-insc-preview" class="font-script text-[28px] leading-tight text-berry break-words">
                ${sheet.inscription||"Make Every Moment Sweeter"}
              </div>
            </div>
          </div>
        `;return}if(sheet.step===4){const d=sheet.errors||{},p=getPhoneDigits(sheet.phone),k=p.startsWith("09")||p.startsWith("07"),w=p.length===0?"empty":k&&p.length===10?"valid":"invalid",f=d.phone||w==="invalid"?"border-berry bg-berry-soft/60 text-berry ring-1 ring-berry/25":w==="valid"?"border-emerald-500 bg-emerald-50/70 text-emerald-800 ring-1 ring-emerald-200":"border-blush-200 bg-blush-50 text-ink",y=getMondayToSundayDays();e.innerHTML=`
          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-3.5">
            <div class="text-xs font-extrabold text-ink">Recipient &amp; Addis Delivery Details</div>

            <!-- Full Name with Rounded Error Border -->
            <div id="field-step4-name" class="space-y-1">
              <label class="block text-[10.5px] font-bold ${d.name?"field-error-label":"text-ink-muted"}">Full Name *</label>
              <input
                id="step4-name-input" autocomplete="name" enterkeyhint="next"
                type="text"
                value="${sheet.name}"
                oninput="sheet.name=this.value; if(sheet.errors.name){delete sheet.errors.name; renderOrderSheet();}"
                placeholder="e.g., Selamawit Bekele"
                class="w-full px-3.5 py-2.5 rounded-2xl border text-xs font-bold focus:outline-none focus:ring-2 focus:ring-berry/30 transition-all ${d.name?"field-error-round":"border-blush-200 bg-blush-50 text-ink"}"
              />
              ${d.name?`<div class="field-error-msg"><svg class="w-3.5 h-3.5 shrink-0 text-berry" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>${d.name}</span></div>`:""}
            </div>

            <!-- Phone Number with Live Green (09/07 10 digits) / Berry-Red Validation -->
            <div id="field-step4-phone" class="space-y-1">
              <label class="block text-[10.5px] font-bold ${d.phone||w==="invalid"?"text-berry":w==="valid"?"text-emerald-600":"text-ink-muted"}">Phone Number (10 digits, starts with 09 or 07) *</label>
              <input
                id="step4-phone-input" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next"
                type="tel"
                inputmode="numeric"
                value="${sheet.phone}"
                oninput="handlePhoneInput(this.value)"
                placeholder="0911232323"
                class="w-full px-3.5 py-2.5 rounded-2xl border text-xs font-bold focus:outline-none transition-colors ${f}"
              />
              <div id="step4-phone-hint" class="text-[10px] font-bold mt-1 ${d.phone||w==="invalid"?"text-berry":w==="valid"?"text-emerald-600":"text-ink-muted font-semibold"}">
                ${d.phone?" "+d.phone:w==="valid"?"\u2713 Valid phone number ("+(p.startsWith("09")?"Ethio Telecom 09":"Safaricom 07")+")":w==="invalid"?k?p.length<10?`${p.length}/10 digits \u2014 enter ${10-p.length} more`:`\u274C ${p.length}/10 digits \u2014 too many digits (max 10)`:"\u274C Must start with 09 or 07 \u2014 other prefixes not accepted":"Must start with 09 or 07 (10 digits)"}
              </div>
            </div>

            <!-- Delivery Address with Rounded Error Border -->
            <div id="field-step4-address" class="space-y-1">
              <label class="block text-[10.5px] font-bold ${d.address?"field-error-label":"text-ink-muted"}">Delivery Address (Addis Ababa) *</label>
              <input
                id="step4-address-input" autocomplete="street-address" enterkeyhint="done"
                type="text"
                value="${sheet.address}"
                oninput="sheet.address=this.value; if(sheet.errors.address){delete sheet.errors.address; renderOrderSheet();}"
                placeholder="e.g., Bole Medhanialem, near Edna Mall"
                class="w-full px-3.5 py-2.5 rounded-2xl border text-xs font-bold focus:outline-none focus:ring-2 focus:ring-berry/30 transition-all ${d.address?"field-error-round":"border-blush-200 bg-blush-50 text-ink"}"
              />
              ${d.address?`<div class="field-error-msg"><svg class="w-3.5 h-3.5 shrink-0 text-berry" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>${d.address}</span></div>`:""}
            </div>

            <!-- Compact Delivery Date Selector: Today / Tomorrow / Select Date -->
            <div class="space-y-2">
              <label class="block text-[10.5px] font-bold text-ink-muted">Delivery Date *</label>
              <div class="grid grid-cols-3 gap-2">
                <button onclick="selectDateOption('today')" class="py-2.5 px-2 rounded-2xl text-[11px] font-extrabold border transition-all ${sheet.dateOption==="today"?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200"}">
                  Today
                </button>
                <button onclick="selectDateOption('tomorrow')" class="py-2.5 px-2 rounded-2xl text-[11px] font-extrabold border transition-all ${sheet.dateOption==="tomorrow"?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200"}">
                  Tomorrow
                </button>
                <button onclick="selectDateOption('select')" class="py-2.5 px-2 rounded-2xl text-[11px] font-extrabold border transition-all truncate ${sheet.dateOption==="select"?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200"}">
                  ${sheet.dateOption==="select"&&!sheet.datePickerOpen?sheet.dateLabel.split(" ")[0]+" \u25BE":"Select Date"}
                </button>
              </div>

              ${sheet.datePickerOpen?`
                <div class="bg-blush-50 rounded-2xl p-2.5 border border-blush-200 space-y-1.5 animate-view">
                  <div class="flex items-center justify-between px-1">
                    <span class="text-[10.5px] font-extrabold text-berry">Choose Day (Monday \u2013 Sunday)</span>
                    <button onclick="sheet.datePickerOpen=false; renderOrderSheet();" class="text-[10px] font-bold text-ink-muted">Close</button>
                  </div>
                  ${y.map(x=>{const g=sheet.date===x.iso;return`
                      <button onclick="pickWeekDate('${x.iso}', '${x.dayName}', '${x.shortLabel}')" class="w-full px-3 py-2 rounded-xl border text-xs flex items-center justify-between transition-all ${g?"bg-berry-soft border-berry text-berry font-extrabold":"bg-white border-blush-100 text-ink font-bold hover:border-blush-300"}">
                        <span>${x.dayName}</span>
                        <span class="text-[11px] ${g?"text-berry":"text-ink-muted"}">${x.shortLabel}${g?" \u2022":""}</span>
                      </button>
                    `}).join("")}
                </div>
              `:""}

              <!-- 3-Option Time Window: Morning / Afternoon / Evening -->
              <div class="space-y-1.5">
                <label class="block text-[10.5px] font-bold text-ink-muted">Time Window *</label>
                <div class="grid grid-cols-3 gap-2">
                  ${TIME_SLOTS.map(x=>{const g=sheet.timeSlot===x;return`
                      <button onclick="sheet.timeSlot='${x}'; renderOrderSheet();" class="py-2.5 px-2 rounded-2xl text-[11px] font-extrabold border transition-all flex items-center justify-center gap-1.5 active:scale-95 ${g?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200 hover:bg-white"}">
                        ${x==="Morning"?`<svg class="w-4 h-4 shrink-0 transition-colors ${g?"text-white":"text-amber-500"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 18a5 5 0 0 0-10 0"/><path d="M12 2v7"/><path d="m4.93 10.93 1.41 1.41"/><path d="m19.07 10.93-1.41 1.41"/><path d="M2 18h20"/><path d="M20 22H4"/></svg>`:x==="Afternoon"?`<svg class="w-4 h-4 shrink-0 transition-colors ${g?"text-white":"text-amber-500"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`:`<svg class="w-4 h-4 shrink-0 transition-colors ${g?"text-white":"text-indigo-500"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/><path d="M19 3v4"/><path d="M21 5h-4"/></svg>`}
                        <span>${x}</span>
                      </button>
                    `}).join("")}
                </div>
              </div>
            </div>
          </div>
        `;return}if(sheet.step===5){const d=sheet.errors||{};e.innerHTML=`
          
          <!-- Promo Code & Mystery Reward Box (Step 5 Checkout) -->
          <div class="bg-white rounded-[20px] p-3.5 shadow-rose-sm border border-white space-y-2.5">
            <div class="text-xs font-extrabold text-ink">Promo Code &amp; Rewards</div>
            <div class="flex gap-1.5">
              <input id="checkout-promo-input" type="text" value="${sheet.promoCode||""}" placeholder="Enter promo code (e.g. MAK10)" class="flex-1 px-3 py-1.5 rounded-xl bg-blush-50 border border-blush-200 text-xs font-bold uppercase text-ink" />
              <button type="button" onclick="applyCheckoutPromoCode()" class="px-3 py-1.5 rounded-xl btn-berry text-white text-xs font-bold cursor-pointer">Apply</button>
            </div>
            ${sheet.promoCode?`<div id="checkout-promo-msg" class="text-[10px] font-bold text-emerald-700">\u2713 ${sheet.promoCode} applied (-${sheet.promoDiscount} ETB)</div>`:'<div id="checkout-promo-msg" class="text-[10px] text-ink-muted">Have a promo code? Apply above.</div>'}
            ${typeof mktRewards<"u"&&mktRewards.enabled?`
              <div class="pt-1 border-t border-blush-100 flex items-center justify-between gap-2">
                <div class="text-[10.5px] font-bold text-ink">${sheet.mysteryClaimedPrize?"\u{1F381} Won: "+sheet.mysteryClaimedPrize.name:"\u{1F381} Mystery Reward Box"}</div>
                ${sheet.mysteryClaimedPrize?'<span class="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[9.5px] font-extrabold">Claimed</span>':'<button type="button" onclick="claimCheckoutMysteryReward()" class="px-2.5 py-1 rounded-full bg-blush-100 text-berry text-[10px] font-extrabold cursor-pointer">Open Box</button>'}
              </div>`:""}
          </div>

          <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-3">
            <div class="text-xs font-extrabold text-ink">Choose Payment Plan</div>

            <div class="grid grid-cols-3 gap-2">
              <button onclick="setPaymentPlan('full')" class="p-2.5 rounded-2xl border text-center transition-all ${sheet.paymentPlan==="full"?"bg-berry-soft border-berry border-[1.5px] shadow-rose-sm":"bg-blush-50 border-blush-200"}">
                <div class="text-[11px] font-extrabold text-ink">Full 100%</div>
                <div class="text-[10.5px] font-extrabold text-berry mt-1">${fmtETB(t.total)}</div>
                <div class="text-[9px] text-ink-muted mt-0.5">Pay upfront</div>
              </button>
              <button onclick="setPaymentPlan('half')" class="p-2.5 rounded-2xl border text-center transition-all ${sheet.paymentPlan==="half"?"bg-berry-soft border-berry border-[1.5px] shadow-rose-sm":"bg-blush-50 border-blush-200"}">
                <div class="text-[11px] font-extrabold text-ink">Half 50%</div>
                <div class="text-[10.5px] font-extrabold text-berry mt-1">${fmtETB(Math.round(t.total*.5))}</div>
                <div class="text-[9px] text-ink-muted mt-0.5">Deposit now</div>
              </button>
              <button onclick="setPaymentPlan('cod')" class="p-2.5 rounded-2xl border text-center transition-all ${sheet.paymentPlan==="cod"?"bg-berry-soft border-berry border-[1.5px] shadow-rose-sm":"bg-blush-50 border-blush-200"}">
                <div class="text-[11px] font-extrabold text-ink">On Delivery</div>
                <div class="text-[10.5px] font-extrabold text-emerald-700 mt-1">0 ETB Now</div>
                <div class="text-[9px] text-ink-muted mt-0.5">Pay on arrival</div>
              </button>
            </div>

            <div class="bg-blush-50 rounded-xl px-3 py-2 flex items-center justify-between text-[11px] border border-blush-200/70">
              <span class="text-ink-muted">Due Now: <strong class="text-berry">${fmtETB(t.dueNow)}</strong></span>
              <span class="text-ink-muted">Balance on Delivery: <strong class="text-ink">${fmtETB(t.balanceDue)}</strong></span>
            </div>
          </div>

          ${sheet.paymentPlan!=="cod"?`
            <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-3">
              <div class="text-xs font-extrabold text-ink">Select Payment Account</div>
              <div class="grid grid-cols-2 gap-2.5">
                <!-- Telebirr Account Button with Official Logo -->
                <button onclick="sheet.paymentMethod='Telebirr'; renderOrderSheet();" class="py-2.5 px-3 rounded-2xl text-xs font-extrabold border transition-all flex items-center justify-center gap-2 active:scale-95 ${sheet.paymentMethod==="Telebirr"?"btn-berry text-white border-transparent shadow-rose-sm ring-2 ring-berry/20":"bg-blush-50 text-ink border-blush-200 hover:border-berry/30"}">
                  ${getBrandLogo("telebirr","w-5 h-5")}
                  <span class="tracking-tight">Telebirr</span>
                </button>

                <!-- CBE Bank Button with Official Logo -->
                <button onclick="sheet.paymentMethod='CBE Transfer'; renderOrderSheet();" class="py-2.5 px-3 rounded-2xl text-xs font-extrabold border transition-all flex items-center justify-center gap-2 active:scale-95 ${sheet.paymentMethod==="CBE Transfer"?"btn-berry text-white border-transparent shadow-rose-sm":"bg-blush-50 text-ink border-blush-200 hover:border-berry/30"}">
                  ${getBrandLogo("cbe","w-5 h-5")}
                  <span class="tracking-tight">CBE Bank</span>
                </button>
              </div>

              ${sheet.paymentMethod==="Telebirr"?`
                <!-- Telebirr Official Account Card -->
                <div class="bg-gradient-to-r from-blush-100 via-blush-50 to-blush-100 rounded-2xl p-3.5 flex items-center justify-between gap-2.5 border border-blush-200 shadow-2xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    ${getBrandLogo("telebirr","w-10 h-10")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-black uppercase text-[#0071CE] tracking-wider">Telebirr Account</div>
                      <div class="text-sm font-black text-ink mt-0.5 tracking-tight">${state.shop.paymentMethods?.telebirr?.accountNumber||SHOP_SETTINGS_CONFIG.telebirrDisplay}</div>
                      <div class="text-[10px] text-ink-muted truncate">Name: ${state.shop.paymentMethods?.telebirr?.accountName||SHOP_SETTINGS_CONFIG.telebirrHolder}</div>
                    </div>
                  </div>
                  <button onclick="copyText('${(state.shop.paymentMethods?.telebirr?.accountNumber||SHOP_SETTINGS_CONFIG.telebirrNumber).replace(/\\s+/g,"")}', 'Telebirr', 'customer', this)" class="px-3.5 py-1.5 rounded-full bg-white border border-blush-200 hover:border-berry/40 text-berry font-extrabold text-[11px] shadow-xs shrink-0 inline-flex items-center gap-1.5 transition-all active:scale-95">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    <span>Copy</span>
                  </button>
                </div>
              `:`
                <!-- CBE Official Account Card -->
                <div class="bg-gradient-to-r from-blush-100 via-blush-50 to-blush-100 rounded-2xl p-3.5 flex items-center justify-between gap-2.5 border border-blush-200 shadow-2xs">
                  <div class="flex items-center gap-2.5 min-w-0">
                    ${getBrandLogo("cbe","w-10 h-10")}
                    <div class="min-w-0">
                      <div class="text-[10px] font-black uppercase text-[#501C65] tracking-wider">Commercial Bank of Ethiopia</div>
                      <div class="text-sm font-black text-ink mt-0.5 tracking-tight">${state.shop.paymentMethods?.cbe?.accountNumber||SHOP_SETTINGS_CONFIG.cbeAccountDisplay}</div>
                      <div class="text-[10px] text-ink-muted truncate">Account: ${state.shop.paymentMethods?.cbe?.accountName||SHOP_SETTINGS_CONFIG.cbeHolder}</div>
                    </div>
                  </div>
                  <button onclick="copyText('${(state.shop.paymentMethods?.cbe?.accountNumber||SHOP_SETTINGS_CONFIG.cbeAccount).replace(/\\s+/g,"")}', 'CBE', 'customer', this)" class="px-3.5 py-1.5 rounded-full bg-white border border-blush-200 hover:border-berry/40 text-berry font-extrabold text-[11px] shadow-xs shrink-0 inline-flex items-center gap-1.5 transition-all active:scale-95">
                    <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                    <span>Copy</span>
                  </button>
                </div>
              `}

              <!-- Upload Bank Screenshot (Client-Side Compressed) -->
              <div id="field-step5-receipt" class="space-y-1.5">
                <label class="block text-[11px] font-extrabold ${d.receipt?"text-berry":"text-ink"}">Upload ${sheet.paymentMethod} Screenshot *</label>
                ${sheet.receiptImg?`
                  <div class="relative rounded-2xl overflow-hidden border-2 border-emerald-500 bg-emerald-50/40 shadow-rose-xs animate-scaleIn">
                    <!-- Received confirmation header -->
                    <div class="bg-emerald-600 text-white px-3 py-1.5 flex items-center justify-between">
                      <div class="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wide">
                        <svg class="w-4 h-4 text-white shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        <span>Receipt Screenshot Received</span>
                      </div>
                      <span class="text-[9.5px] font-bold bg-white/20 text-white px-2 py-0.5 rounded-full">Ready</span>
                    </div>

                    <!-- Clean image container -->
                    <div class="p-2.5 bg-white flex items-center justify-center">
                      <img src="${sheet.receiptImg}" alt="Receipt Preview" class="w-full max-h-44 object-contain rounded-xl border border-emerald-100" />
                    </div>

                    <!-- Green reassurance bar -->
                    <div class="px-3 py-2 flex items-center justify-between bg-emerald-50 border-t border-emerald-200 text-[11px]">
                      <div class="flex items-center gap-1.5 min-w-0">
                        <span class="w-2 h-2 rounded-full bg-emerald-500 shrink-0 animate-pulse"></span>
                        <span class="font-extrabold text-emerald-800 truncate">${sheet.receiptName||"Receipt screenshot attached"}</span>
                      </div>
                      <button onclick="clearReceiptUpload()" class="text-emerald-700 hover:text-berry font-extrabold text-xs ml-2 shrink-0 underline">Change Photo</button>
                    </div>
                  </div>
                `:`
                  <label id="step5-receipt-dropzone" class="flex flex-col items-center justify-center py-5 px-3 rounded-2xl border-2 border-dashed ${d.receipt?"field-error-round":"border-blush-400 bg-blush-50/70"} cursor-pointer hover:bg-berry-soft/40 transition-all">
                    <div class="w-10 h-10 rounded-full bg-blush-100 text-berry flex items-center justify-center mx-auto mb-1"><svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg></div>
                    <span class="text-[11.5px] font-extrabold text-berry mt-1">Tap to Upload ${sheet.paymentMethod} Receipt</span>
                    <span class="text-[9.5px] text-ink-muted">Auto-compressed for fast mobile transfer</span>
                    <input type="file" accept="image/png,image/jpeg,image/webp,image/jpg" onchange="handleReceiptUpload(this)" class="hidden" />
                  </label>
                  ${d.receipt?`<div class="text-[10.5px] font-bold text-berry"> ${d.receipt}</div>`:""}
                `}
              </div>
            </div>
          `:`
            <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-emerald-200 space-y-1.5 text-xs">
              <div class="font-extrabold text-emerald-700 flex items-center gap-1.5"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/></svg> Cash / Mobile Transfer on Arrival</div>
              <p class="text-[11px] text-ink-muted leading-relaxed">No upfront deposit required. Please have <strong>${fmtETB(t.total)}</strong> ready when your cake arrives.</p>
            </div>
          `}
        `;return}const m=sheet.paymentPlan==="full"?"Full Payment (100%)":sheet.paymentPlan==="half"?"Half Deposit (50%)":"Pay on Delivery";e.innerHTML=`
        <div class="bg-white rounded-[20px] p-4 shadow-rose-sm border border-white space-y-3">
          <div class="flex items-center justify-between border-b border-blush-100 pb-2.5">
            <div class="text-xs font-extrabold text-ink">Order Summary</div>
            <button onclick="goToWizardStep(${n})" class="text-[10.5px] font-bold text-berry">Edit</button>
          </div>

          ${s?`
            <div class="flex items-center gap-3">
              <img src="${sheet.cake.img}" class="w-14 h-14 rounded-xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
              <div class="min-w-0 flex-1 text-xs">
                <div class="font-extrabold text-ink truncate">${sheet.cake.name}</div>
                <div class="text-[11px] text-ink-muted">${sheet.size} \u2022 ${sheet.flavor} \u2022 ${sheet.dietary||"Non-Fasting"}</div>
                ${sheet.inscription?`<div class="text-[11px] text-berry font-bold truncate">${getLuxurySvg("pen","w-3.5 h-3.5 inline-block mr-1")} "${sheet.inscription}"</div>`:""}
              </div>
            </div>
            ${(()=>{const d=getDecorationTotals(sheet.decQuantities);return d.items.length?`
                <div class="bg-blush-50 rounded-xl p-2.5 text-[10.5px] space-y-1.5 border border-blush-200">
                  <div class="font-extrabold text-ink flex items-center justify-between border-b border-blush-200 pb-1">
                    <span>Extra Decorations (${d.count} items)</span>
                    <span class="text-berry font-black">${fmtETB(d.total)}</span>
                  </div>
                  <div class="space-y-1 pt-0.5">
                    ${d.items.map(p=>`
                      <div class="flex items-center justify-between text-ink-muted">
                        <span>${p.qty}&times; ${p.name}${p.requiresNumber&&sheet.candleNumber?` (No. ${sheet.candleNumber})`:""}</span>
                        <span class="font-bold text-ink">${fmtETB(p.subtotal)}</span>
                      </div>
                    `).join("")}
                  </div>
                </div>
              `:""})()}
          `:sheet.mode==="decorations_only"?`
            <div class="space-y-2.5">
              <div class="flex items-center gap-3 bg-blush-50 p-2.5 rounded-2xl border border-blush-200">
                <div class="w-12 h-12 rounded-xl bg-berry-soft border border-rose-200 flex items-center justify-center text-berry shrink-0 text-xl font-bold">
                  \u2728
                </div>
                <div class="min-w-0 flex-1 text-xs">
                  <div class="font-extrabold text-ink">Celebration Extras</div>
                  <div class="text-[11px] text-berry font-bold">Decorations Only Order (No Cake)</div>
                </div>
              </div>
              ${(()=>{const d=getDecorationTotals(sheet.decQuantities);return`
                  <div class="bg-blush-50 rounded-xl p-2.5 text-[10.5px] space-y-1.5 border border-blush-200">
                    <div class="font-extrabold text-ink flex items-center justify-between border-b border-blush-200 pb-1">
                      <span>Selected Items (${d.count})</span>
                      <span class="text-berry font-black">${fmtETB(d.total)}</span>
                    </div>
                    <div class="space-y-1 pt-0.5">
                      ${d.items.map(p=>`
                        <div class="flex items-center justify-between text-ink-muted">
                          <span class="truncate pr-2">${p.qty}&times; ${p.name}${p.requiresNumber&&sheet.candleNumber?` (No. ${sheet.candleNumber})`:""}</span>
                          <span class="font-bold text-ink shrink-0">${fmtETB(p.subtotal)}</span>
                        </div>
                      `).join("")}
                    </div>
                  </div>
                `})()}
            </div>
          `:`
            <div class="space-y-1 text-xs">
              ${state.cart.map(d=>`<div class="flex justify-between"><span>${d.qty}\xD7 ${d.name}</span><span class="font-bold text-berry">${fmtETB(d.unitPrice*d.qty)}</span></div>`).join("")}
            </div>
          `}

          <div class="space-y-1.5 pt-2 border-t border-blush-100 text-[11px]">
            <div class="flex justify-between"><span class="text-ink-muted">Recipient</span><span class="font-bold text-ink">${sheet.name} (${sheet.phone})</span></div>
            <div class="flex justify-between"><span class="text-ink-muted">Delivery Address</span><span class="font-bold text-ink text-right max-w-[60%] truncate">${sheet.address}</span></div>
            <div class="flex justify-between"><span class="text-ink-muted">Schedule</span><span class="font-bold text-ink">${sheet.dateLabel||sheet.date} \u2022 ${sheet.timeSlot}</span></div>
            <div class="flex justify-between"><span class="text-ink-muted">Payment Plan</span><span class="font-bold text-berry">${m}</span></div>
            <div class="flex justify-between items-center"><span class="text-ink-muted">Payment Channel</span><span class="font-bold text-ink flex items-center gap-1.5">${getBrandLogo(sheet.paymentMethod,"w-4 h-4")} <span>${sheet.paymentMethod}</span></span></div>
          </div>

          ${sheet.receiptImg?`
            <div class="rounded-xl border border-blush-200 overflow-hidden bg-blush-50 p-2 flex items-center gap-2.5">
              <img src="${sheet.receiptImg}" class="w-12 h-12 rounded-lg object-cover shrink-0 border border-white" />
              <div class="text-[10.5px]">
                <div class="font-extrabold text-emerald-700 flex items-center gap-1.5"><svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Transfer Receipt Attached</div>
                <div class="text-ink-muted">Ready for Admin instant verification</div>
              </div>
            </div>
          `:""}

          <div class="bg-blush-100 rounded-2xl p-3 space-y-1 text-xs">
            <div class="flex justify-between text-ink-muted"><span>${sheet.mode==="decorations_only"?"Decorations Subtotal":"Cake &amp; Add-ons"}</span><span class="font-bold text-ink">${fmtETB(t.base+t.addSum)}</span></div>
            <div class="flex justify-between text-ink-muted"><span>Chilled Delivery</span><span class="font-bold text-ink">${fmtETB(t.deliv)}</span></div>
            <div class="flex justify-between font-extrabold text-ink pt-1.5 border-t border-blush-200"><span>Grand Total</span><span class="text-berry">${fmtETB(t.total)}</span></div>
            <div class="flex justify-between text-[11px] font-bold text-emerald-700"><span>Due Now</span><span>${fmtETB(t.dueNow)}</span></div>
            ${t.balanceDue>0?`<div class="flex justify-between text-[11px] font-semibold text-ink-muted"><span>Balance on Delivery</span><span>${fmtETB(t.balanceDue)}</span></div>`:""}
          </div>
        </div>
      `}function selectSheetSize(e){SIZES[e]&&(sheet.size=SIZES[e].id,renderOrderSheet())}function selectSheetFlavor(e){FLAVORS[e]&&(sheet.flavor=FLAVORS[e],renderOrderSheet())}function selectSheetDietary(e){sheet.dietary=e==="Fasting"?"Fasting":"Non-Fasting",renderOrderSheet()}function toggleWizardDecPlus(e,t){t&&t.stopPropagation();const s=sheet.decQuantities&&sheet.decQuantities[e]||state.decSelections&&state.decSelections[e]||0;s>0?changeDecQty(e,-s,t):changeDecQty(e,1,t)}function hasNumberDecorationSelected(){return sheet.addons.some(e=>{const t=state.decorations.find(r=>r.id===e);if(!t)return!1;if(t.requiresNumber)return!0;const s=t.name.toLowerCase();return s.includes("number candle")||s.includes("metallic number")})}function updateCandleNumber(e){sheet.candleNumber=String(e).trim(),sheet.errors&&sheet.errors.candleNumber&&sheet.candleNumber&&delete sheet.errors.candleNumber,renderOrderSheet()}function toggleSheetAddon(e){const t=sheet&&sheet.decQuantities&&sheet.decQuantities[e]||state.decSelections&&state.decSelections[e]||0;changeDecQty(e,t>0?-t:1)}function updateSheetInsc(e){sheet.inscription=e.slice(0,35);const t=document.getElementById("sheet-insc-count"),s=document.getElementById("sheet-insc-preview");t&&(t.textContent=`${sheet.inscription.length}/35`),s&&(s.textContent=sheet.inscription||"Make Every Moment Sweeter")}function addCustomizedToCart(){if(sheet.mode!=="single"||!sheet.cake)return;const e=computeSheetTotal();state.cart.push({id:"c-"+Date.now(),cakeId:sheet.cake.id,name:sheet.cake.name,img:sheet.cake.img,size:sheet.size,flavor:sheet.flavor,dietary:sheet.dietary||"Non-Fasting",qty:1,unitPrice:e.base+e.addSum}),saveState(),updateCustomerBadges(),customerTab==="cart"?renderCartTab():invalidateCustomerTabCache("cart"),closeOrderSheet(),showCustomerToast(`Added ${sheet.cake.name} to Cart`)}let isSubmittingLiveOrder=!1;async function retryOrderCloudSync(e){const t=(state.orders||[]).find(r=>String(r.id)===String(e));if(!t||!window.FirebaseService||typeof window.FirebaseService.saveOrder!="function")return;const s=document.getElementById("success-cloud-sync-pill");s&&(s.className="mt-2 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold text-center",s.textContent="Retrying sync to Bole Kitchen...");try{const r=await window.FirebaseService.saveOrder({...t});r&&r.firestoreDocId&&(t.firestoreDocId=r.firestoreDocId,t.cloudSynced=!0,delete t.cloudSyncError,saveState(),s&&(s.className="mt-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold text-center",s.textContent="\u2713 Synced live to Bole Kitchen"),showCustomerToast("Order synced to Bole Kitchen!","success"),typeof syncCustomerOrdersStatusFromCloud=="function"&&syncCustomerOrdersStatusFromCloud())}catch(r){const n=r&&(r.code||r.message)?`${r.code||""} ${r.message||""}`.trim():"Network or permission error";t.cloudSynced=!1,t.cloudSyncError=n,saveState(),s&&(s.className="mt-2 px-2.5 py-1.5 rounded-xl bg-rose-50 border border-rose-200 text-berry text-[10px] font-bold text-center space-y-1",s.innerHTML=`<div>\u26A0 Cloud sync failed (${n})</div><button type="button" onclick="retryOrderCloudSync('${t.id}')" class="px-2.5 py-0.5 rounded-full btn-berry text-white text-[9.5px] font-extrabold cursor-pointer">Retry Sync</button>`),showCustomerToast("Cloud sync failed: "+n,"error")}}async function submitLiveOrder(){if(isSubmittingLiveOrder)return;const e=getPhoneDigits(sheet.phone);if(!sheet.name.trim()||!sheet.phone.trim()){goToWizardStep(4),showCustomerToast("Please enter your name & phone number");return}if(!e.startsWith("09")&&!e.startsWith("07")){goToWizardStep(4),showCustomerToast("Phone number must start with 09 or 07");return}if(e.length!==10){goToWizardStep(4),showCustomerToast("Phone number must be exactly 10 digits");return}if(!sheet.address.trim()){goToWizardStep(4),showCustomerToast("Please enter your Addis Ababa delivery address");return}if(sheet.paymentPlan!=="cod"&&!sheet.receiptImg){goToWizardStep(5),showCustomerToast(`Please upload your ${sheet.paymentMethod} receipt screenshot`);return}isSubmittingLiveOrder=!0;const t=document.getElementById("order-submit-btn"),s=t?t.innerHTML:"";t&&(t.disabled=!0,t.textContent="Submitting Order...");try{const r=computeSheetTotal(),n=Number(String(Date.now()).slice(-6)+String(Math.floor(10+Math.random()*89))),a="ord_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,10),o=state.cart[0],i=getDecorationTotals(sheet.decQuantities),l=sheet.mode==="decorations_only",u=i.items[0]&&i.items[0].img||"https://images.unsplash.com/photo-1513151233558-d860c5398176?w=600&auto=format&fit=crop&q=80",h=l?`Celebration Decorations (${i.count} items)`:o?`${o.name}${state.cart.length>1?` (+${state.cart.length-1} more)`:""}`:"Celebration Order",b={id:n,firestoreDocId:a,status:"Payment Pending",businessId:typeof DEFAULT_OWNER_EMAIL=="string"&&DEFAULT_OWNER_EMAIL?DEFAULT_OWNER_EMAIL.toLowerCase():"natnaelagizew27@gmail.com",isDemo:!1,customerName:sheet.name.trim(),phone:sheet.phone.trim(),fulfillment:"delivery",address:sheet.address.trim(),deliveryDate:sheet.dateLabel||sheet.date,timeSlot:sheet.timeSlot,paymentPlan:sheet.paymentPlan,paymentMethod:sheet.paymentMethod,paymentRef:sheet.paymentPlan==="cod"?"Pay on Delivery":"Receipt Uploaded",paymentStatus:"Unpaid",dueNow:r.dueNow,balanceDue:r.balanceDue,receiptImg:sheet.receiptImg||"",cakeName:sheet.mode==="single"?sheet.cake.name:l?`Celebration Decorations (${i.count} items)`:h,cakeImg:sheet.mode==="single"?sheet.cake.img:l?u:o?o.img:u,size:sheet.mode==="single"?sheet.size:l?"Party Pack":o?o.size:"Standard",flavor:sheet.mode==="single"?sheet.flavor:l?"Decorations Only":o?o.flavor:"Standard",dietary:sheet.mode==="single"?sheet.dietary||"Non-Fasting":l?"":o&&o.dietary?o.dietary:"Non-Fasting",inscription:sheet.inscription,decorations:i.items.map(c=>({id:c.id,name:c.name,category:c.category,price:c.price,qty:c.qty,subtotal:c.subtotal})),addons:i.items.map(c=>`${c.qty}\xD7 ${c.name}${c.requiresNumber&&sheet.candleNumber?` (No. ${sheet.candleNumber})`:""} (${fmtETB(c.subtotal)})`),total:r.total,isNewFlash:!0,createdAt:new Date().toISOString()};if(state.orders.unshift(b),state.notifications.unshift({id:Date.now(),title:`Order #ORD-${b.id} Placed`,msg:`Your ${b.cakeName} (${fmtETB(b.total)}) is placed with status: Payment Pending.`,time:"Just now"}),state.unreadNotifs++,sheet.mode==="cart"&&(state.cart=[]),state.decSelections={},sheet.mode==="decorations_only"&&(sheet.decQuantities={}),saveState(),syncAll(),window.MAK_ENABLE_FIRESTORE_ORDER_SYNC===!0&&window.FirebaseService&&typeof window.FirebaseService.saveOrder=="function")try{const c=new Promise((d,p)=>setTimeout(()=>p(new Error("Cloud sync timed out")),12e3)),m=await Promise.race([window.FirebaseService.saveOrder({...b}),c]);m&&m.firestoreDocId&&(b.firestoreDocId=m.firestoreDocId,b.cloudSynced=!0,saveState(),typeof syncCustomerOrdersStatusFromCloud=="function"&&syncCustomerOrdersStatusFromCloud())}catch(c){b.cloudSynced=!1,b.cloudSyncError=c&&(c.code||c.message)?`${c.code||""} ${c.message||""}`.trim():"Network or permission error",saveState(),console.warn("Firestore order sync failed (order preserved in localStorage):",c)}closeOrderSheet(),playCustomerNotificationSound("Payment Pending"),playBell(),b.cloudSynced?(showCustomerToast("Submitted successfully!","success"),showAdminToast(`New Order #ORD-${b.id} from ${b.customerName}!`,"success"),showGlobalToast(`Submitted successfully! Order #ORD-${b.id}`,"success")):showCustomerToast("Order saved locally; cloud sync pending \u2014 tap Retry Sync.","error"),openOrderSuccessPage(b)}finally{isSubmittingLiveOrder=!1,t&&(t.disabled=!1,s&&(t.innerHTML=s))}}function updateSuccessPageLiveStatus(){const e=document.getElementById("order-success-page");if(!e||e.classList.contains("hidden"))return;const t=state.orders.find(u=>String(u.id)===String(lastSubmittedOrderId))||state.orders[0];if(!t)return;const s=document.getElementById("success-hero-icon-container"),r=document.getElementById("success-status-pill-container"),n=document.getElementById("success-status-card-container"),a=document.getElementById("success-order-sub"),o=t.paymentStatus==="Paid",i=t.status==="Approved";if(t.status==="Completed")s&&(s.innerHTML=`
            <div class="relative w-20 h-20 mx-auto flex items-center justify-center animate-scaleIn">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-30"></span>
              <div class="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-rose-sm flex items-center justify-center">
                <svg class="w-9 h-9 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
          `),r&&(r.innerHTML=`
            <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10.5px] font-black uppercase tracking-wider shadow-xs animate-scaleIn">
              <svg class="w-3.5 h-3.5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
              <span>Order Completed Successfully</span>
            </div>
          `),a&&(a.textContent=`Congratulations, ${t.customerName}! Your MAK CAKE order has been completed & delivered.`),n&&(n.innerHTML=`
            <div class="w-full bg-gradient-to-r from-emerald-50 via-blush-50 to-emerald-50 rounded-2xl p-3.5 border-2 border-emerald-300 shadow-sm text-center space-y-1 animate-scaleIn">
              <div class="text-xs font-black text-emerald-900 flex items-center justify-center gap-1.5">
                <svg class="w-4 h-4 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Sweet Moments Delivered!</span>
              </div>
              <p class="text-[10.5px] text-ink-muted">Your order is delivered and ready for your celebration. Enjoy every sweet bite!</p>
            </div>
          `);else if(i||o){if(s&&(s.innerHTML=`
            <div class="relative w-20 h-20 mx-auto flex items-center justify-center animate-scaleIn">
              <div class="absolute inset-0 rounded-full border-4 border-emerald-200 animate-pulse"></div>
              <div class="w-16 h-16 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white shadow-rose-sm flex items-center justify-center">
                <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
          `),r){const u=t.paymentPlan==="cod"&&!o?"Order Accepted &bull; Pay on Delivery":"Payment Confirmed &bull; Order Accepted";r.innerHTML=`
            <div class="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-[10.5px] font-black uppercase tracking-wider shadow-xs animate-scaleIn">
              <span class="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
              <span>${u}</span>
            </div>
          `}if(a&&(a.textContent=t.paymentPlan==="cod"&&!o?`Great news, ${t.customerName}! Bole Kitchen accepted your Pay on Delivery order.`:`Great news, ${t.customerName}! Bole Kitchen confirmed your payment and accepted your order.`),n){const u=t.paymentPlan==="cod"&&!o?"Order Accepted (Pay on Delivery)":"Payment Verified by Bole Kitchen",h=t.paymentPlan==="cod"&&!o?`Your order is accepted! Our bakers are preparing your cake fresh. Pay ${fmtETB(t.total)} upon delivery.`:"Your transfer screenshot was verified and accepted. Our bakers are now preparing your cake fresh for your delivery window!";n.innerHTML=`
            <div class="w-full bg-emerald-50 rounded-2xl p-3.5 border-2 border-emerald-300 shadow-rose-xs space-y-1.5 text-left animate-scaleIn">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 text-emerald-900 font-extrabold text-xs">
                  <svg class="w-4 h-4 text-emerald-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>${u}</span>
                </div>
                <span class="text-[9.5px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full">Accepted</span>
              </div>
              <p class="text-[10.5px] text-emerald-900/80 leading-relaxed font-medium">
                ${h}
              </p>
            </div>
          `}}else{const u=t.paymentPlan==="cod";s&&(s.innerHTML=`
            <div class="relative w-20 h-20 mx-auto flex items-center justify-center shrink-0">
              <div class="absolute inset-0 rounded-full border-[3px] border-amber-200 border-t-amber-500 animate-spin" style="animation-duration: 2s;"></div>
              <div class="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 text-white shadow-rose-sm flex items-center justify-center">
                <svg class="w-7 h-7 text-white animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <polyline points="12 6 12 12 16 14"/>
                </svg>
              </div>
            </div>
          `),r&&(r.innerHTML=`
            <div class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-200 text-amber-800 text-[10.5px] font-extrabold uppercase tracking-wider shadow-xs">
              <span class="w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
              <span>${u?"Pending Confirmation \u2022 Pay on Delivery":"Payment On Pending"}</span>
            </div>
          `),a&&(a.textContent=u?`Thank you, ${t.customerName}! Your Cash on Delivery order is awaiting confirmation at MAK CAKE Bole Kitchen.`:`Thank you, ${t.customerName}! Your payment verification is in progress at MAK CAKE Bole Kitchen.`),n&&(n.innerHTML=`
            <!-- 20-Minute Live Countdown Timer Card -->
            <div class="w-full bg-white rounded-2xl p-3 border border-amber-200/90 shadow-rose-xs space-y-2">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <div class="w-8 h-8 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                    <svg class="w-4 h-4 animate-spin" style="animation-duration: 4s;" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div class="text-left">
                    <div class="text-[11px] font-extrabold text-ink">${u?"Bole Kitchen Order Confirmation":"Bole Kitchen Verification"}</div>
                    <div class="text-[9.5px] text-ink-muted">Estimated approval within</div>
                  </div>
                </div>
                <div class="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl">
                  <span id="success-countdown-timer" class="font-mono text-sm font-black text-amber-800 tracking-wider">20:00</span>
                </div>
              </div>
              <div class="w-full bg-blush-100 h-1.5 rounded-full overflow-hidden">
                <div id="success-countdown-bar" class="h-full bg-amber-500 transition-all duration-1000" style="width: 100%;"></div>
              </div>
              <div class="flex items-center justify-between text-[10px] text-ink-muted px-0.5">
                <span>${u?"Pay "+fmtETB(t.total)+" on delivery":"Payment will be approved shortly"}</span>
                <span class="font-bold text-amber-700">~20 min max</span>
              </div>
            </div>

            <!-- Payment Verification Policy Notice (20 min) -->
            <div class="w-full bg-amber-50/80 rounded-2xl p-3.5 border border-amber-200/90 shadow-2xs space-y-1.5 text-left animate-scaleIn">
              <div class="flex items-center gap-2 text-amber-900 font-extrabold text-xs">
                <svg class="w-4 h-4 text-amber-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 5v5l4 2"/>
                </svg>
                <span>Payment Verification</span>
              </div>
              <p class="text-[10.5px] text-amber-900/80 leading-relaxed font-medium">
                We will verify your payment within 20 minutes. If your payment is not confirmed within 20 minutes, please call us for assistance. You can also view your order status or contact us directly by phone if you need help.
              </p>
            </div>
          `,updateSuccessCountdownUI())}}function openOrderSuccessPage(e){lastSubmittedOrderId=String(e.id),document.getElementById("success-order-id").textContent=`#ORD-${e.id}`,document.getElementById("success-order-sub").textContent=`Thank you, ${e.customerName}! Your order is now live in MAK CAKE Bole Kitchen.`,document.getElementById("success-order-card").innerHTML=`
        <div class="flex items-center gap-3 pb-2.5 border-b border-blush-100">
          <img src="${e.cakeImg||SVG_CAKE_FALLBACK}" class="w-12 h-12 rounded-xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
          <div class="min-w-0 flex-1">
            <div class="font-extrabold text-ink truncate">${e.cakeName}</div>
            <div class="text-[11px] text-ink-muted">${e.deliveryDate} \u2022 ${e.timeSlot}</div>
          </div>
        </div>
        <div class="flex justify-between text-[11px]"><span class="text-ink-muted">Address</span><span class="font-bold text-ink truncate max-w-[65%]">${e.address}</span></div>
        <div class="flex justify-between text-[11px] items-center"><span class="text-ink-muted">Payment</span><span class="font-bold text-ink flex items-center gap-1.5">${getBrandLogo(e.paymentMethod,"w-4 h-4")} <span>${e.paymentMethod}</span></span></div>
        <div class="flex justify-between text-xs font-extrabold pt-1 border-t border-blush-100"><span class="text-ink">Total</span><span class="text-berry">${fmtETB(e.total)}</span></div>
        <div id="success-cloud-sync-pill" class="mt-2 px-2.5 py-1 rounded-full ${e.cloudSynced?"bg-emerald-50 border border-emerald-200 text-emerald-700":"bg-rose-50 border border-rose-200 text-berry"} text-[10px] font-extrabold text-center">
          ${e.cloudSynced?"\u2713 Synced live to Bole Kitchen":`\u26A0 Cloud sync pending${e.cloudSyncError?" ("+e.cloudSyncError+")":""} <button type="button" onclick="retryOrderCloudSync('${e.id}')" class="ml-1.5 px-2 py-0.5 rounded-full btn-berry text-white text-[9px] font-extrabold cursor-pointer">Retry Sync</button>`}
        </div>
      `,startSuccessCountdown(),document.getElementById("order-success-page").classList.remove("hidden"),updateSuccessPageLiveStatus(),updateSuccessNotifBanner(e.id,e.pushEnabled?"active":"prompt"),checkAndPromptOrderNotifications(e.id)}let swRegistration=null;async function initPushNotifications(){if("serviceWorker"in navigator){try{swRegistration=await navigator.serviceWorker.register("./sw.js"),console.log("MAK CAKE Service Worker registered:",swRegistration.scope)}catch(e){console.log("SW registration notice:",e.message)}navigator.serviceWorker.addEventListener("message",e=>{e.data&&e.data.type==="OPEN_ORDER_TRACKER"&&e.data.orderId&&openTrackerSheet(String(e.data.orderId))})}}function isIOSDevice(){return/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1}function isStandalonePWA(){return"standalone"in window.navigator&&window.navigator.standalone||window.matchMedia("(display-mode: standalone)").matches}function isPushSupported(){return"Notification"in window}function checkAndPromptOrderNotifications(e){const t=state.orders.find(s=>String(s.id)===String(e));if(t){if(t.pushEnabled){updateSuccessNotifBanner(e,"active");return}if(t.notifDismissed){updateSuccessNotifBanner(e,"dismissed");return}setTimeout(()=>{const s=document.getElementById("order-notif-permission-modal");s&&s.classList.remove("hidden")},450)}}function dismissOrderNotificationPrompt(){const e=document.getElementById("order-notif-permission-modal");e&&e.classList.add("hidden");const t=state.orders.find(s=>String(s.id)===String(lastSubmittedOrderId));t&&(t.notifDismissed=!0),saveState(),updateSuccessNotifBanner(lastSubmittedOrderId,"dismissed"),showCustomerToast("You can turn on notifications anytime")}function openOrderNotifPromptDirect(){const e=document.getElementById("order-notif-permission-modal");e&&e.classList.remove("hidden")}function openIosInstructionModal(){const e=document.getElementById("ios-pwa-instruction-modal");e&&e.classList.remove("hidden")}async function handleCustomerTurnOnNotifs(){const e=document.getElementById("order-notif-permission-modal");if(e&&e.classList.add("hidden"),isIOSDevice()&&!isStandalonePWA()){const t=document.getElementById("ios-pwa-instruction-modal");t&&t.classList.remove("hidden");return}if(!isPushSupported()){showCustomerToast("Push notifications are not supported on this browser. Live tracking is active on your screen!"),updateSuccessNotifBanner(lastSubmittedOrderId,"unsupported");return}try{const t=await Notification.requestPermission();if(t==="granted")await registerDevicePush(lastSubmittedOrderId),showCustomerToast(`Notifications Enabled! \u{1F514}
We'll keep you updated about your order.`),markOrderNotificationsActive(lastSubmittedOrderId),dispatchBrowserNotification("MAK CAKE Addis Ababa \u{1F382}",`Notifications enabled! We'll alert you when order #ORD-${lastSubmittedOrderId} is confirmed or ready.`,lastSubmittedOrderId);else if(t==="denied"){state.notifDeniedPermanently=!0,saveState();const s=document.getElementById("notif-denied-guide-modal");s&&s.classList.remove("hidden"),updateSuccessNotifBanner(lastSubmittedOrderId,"denied")}else updateSuccessNotifBanner(lastSubmittedOrderId,"dismissed")}catch(t){console.error("Notification permission error:",t),showCustomerToast("Notification request cancelled")}}function urlBase64ToUint8Array(e){const t="=".repeat((4-e.length%4)%4),s=(e+t).replace(/\-/g,"+").replace(/_/g,"/"),r=window.atob(s),n=new Uint8Array(r.length);for(let a=0;a<r.length;++a)n[a]=r.charCodeAt(a);return n}async function registerDevicePush(e){const t=state.orders.find(s=>String(s.id)===String(e));if(t&&(t.pushEnabled=!0,t.notifiedStatuses=t.notifiedStatuses||{},saveState()),"serviceWorker"in navigator)try{const s=await navigator.serviceWorker.ready;swRegistration=s;const r=typeof window.MAK_PUSH_BACKEND_URL=="string"&&window.MAK_PUSH_BACKEND_URL.trim()?window.MAK_PUSH_BACKEND_URL.trim().replace(/\/$/,""):"";if(r&&"PushManager"in window&&s.pushManager){let n=await s.pushManager.getSubscription();if(!n)try{const a=await fetch(r+"/api/push/vapid-key").then(o=>o.json()).catch(()=>null);if(a&&a.publicKey){const o=urlBase64ToUint8Array(a.publicKey);n=await s.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:o})}}catch(a){console.log("PushManager subscription notice:",a.message)}n&&fetch(r+"/api/push/subscribe",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId:e,subscription:n,customerName:t?t.customerName:"",phone:t?t.phone:""})}).catch(()=>{})}}catch(s){console.log("SW ready note:",s)}}function markOrderNotificationsActive(e){const t=state.orders.find(s=>String(s.id)===String(e));t&&(t.pushEnabled=!0,t.notifiedStatuses=t.notifiedStatuses||{},saveState()),updateSuccessNotifBanner(e,"active")}function updateSuccessNotifBanner(e,t){const s=document.getElementById("success-notif-status-banner");s&&(t==="active"?s.innerHTML=`
          <div class="w-full bg-emerald-50 border border-emerald-300 rounded-2xl p-2.5 px-3 flex items-center justify-between gap-2 shadow-2xs animate-fadeIn">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm shrink-0">\u{1F514}</span>
              <div class="text-left min-w-0">
                <div class="text-[11px] font-extrabold text-emerald-900 truncate">Push Notifications Active</div>
                <div class="text-[9.5px] text-emerald-700 font-semibold truncate">You'll receive alerts when status changes</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="openIosInstructionModal()" title="iPhone Setup Info" class="text-[10px] font-bold text-emerald-800 bg-white hover:bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200 transition-colors shadow-2xs">\u{1F4F1} iPhone Info</button>
              <span class="text-[10px] font-black text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200">\u2713 On</span>
            </div>
          </div>
        `:t==="denied"?s.innerHTML=`
          <div onclick="document.getElementById('notif-denied-guide-modal').classList.remove('hidden')" class="w-full bg-blush-50 border border-blush-200 hover:border-berry/40 rounded-2xl p-2.5 px-3 flex items-center justify-between gap-2 cursor-pointer shadow-2xs transition-all">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-xl bg-blush-200 text-ink-muted flex items-center justify-center text-sm shrink-0">\u{1F515}</span>
              <div class="text-left min-w-0">
                <div class="text-[11px] font-bold text-ink truncate">Notifications Blocked in Browser</div>
                <div class="text-[9.5px] text-berry font-bold underline truncate">Tap for instructions to unblock</div>
              </div>
            </div>
            <span class="text-[10px] font-bold text-berry shrink-0">Help &rarr;</span>
          </div>
        `:s.innerHTML=`
          <div onclick="openOrderNotifPromptDirect()" class="w-full bg-gradient-to-r from-berry-soft via-blush-50 to-rose-50 border border-rose-200 hover:border-berry/60 rounded-2xl p-2.5 px-3 flex items-center justify-between gap-2 cursor-pointer shadow-2xs transition-all active:scale-[0.99]">
            <div class="flex items-center gap-2 min-w-0">
              <span class="w-7 h-7 rounded-xl bg-berry text-white flex items-center justify-center text-xs shrink-0 shadow-2xs">\u{1F514}</span>
              <div class="text-left min-w-0">
                <div class="text-[11px] font-black text-ink truncate">Stay Updated on Your Order</div>
                <div class="text-[9.5px] text-berry font-bold truncate">Tap to turn on status push notifications</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="event.stopPropagation(); openIosInstructionModal();" title="iPhone Setup Info" class="text-[10px] font-bold text-ink bg-white px-2 py-1 rounded-full border border-blush-200 hover:border-berry/40">\u{1F4F1} iOS</button>
              <button onclick="event.stopPropagation(); handleCustomerTurnOnNotifs();" class="px-2.5 py-1 rounded-full btn-berry text-white text-[10.5px] font-extrabold shadow-2xs">
                Turn On
              </button>
            </div>
          </div>
        `)}function sendOrderStatusPush(e,t){const s=state.orders.find(i=>String(i.id)===String(e));if(!s)return;s.notifiedStatuses=s.notifiedStatuses||{};const r=t==="Pending"?"Payment Pending":t==="Confirmed"?"Approved":t==="Ready"?"Completed":t;if(s.notifiedStatuses[r]){console.log(`Notification already sent for order #${e} status: ${r}. Skipping duplicate.`);return}s.notifiedStatuses[r]=!0,saveState();let n=`MAK CAKE \u2014 #ORD-${s.id}`,a="";r==="Payment Pending"||r==="Received"?a=`Your order has been received! \u{1F382} MAK CAKE has received your order (#ORD-${s.id}).`:r==="Approved"?a=`Your order is confirmed! \u2728 We're getting everything ready for order #ORD-${s.id}.`:r==="Completed"?a=`Your cake order is ready! \u{1F389} Thank you for choosing MAK CAKE (#ORD-${s.id}).`:a=`Your order #ORD-${s.id} status is now: ${r}.`,state.notifications.unshift({id:Date.now(),title:n,msg:a,time:"Just now",orderId:s.id}),state.unreadNotifs++,playCustomerNotificationSound(r),isPushSupported()&&Notification.permission==="granted"&&dispatchBrowserNotification(n,a,s.id);const o=typeof window.MAK_PUSH_BACKEND_URL=="string"&&window.MAK_PUSH_BACKEND_URL.trim()?window.MAK_PUSH_BACKEND_URL.trim().replace(/\/$/,""):"";o&&fetch(o+"/api/push/send-status",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId:s.id,status:r})}).catch(()=>{})}function dispatchBrowserNotification(e,t,s){const r={body:t,icon:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=192&auto=format&fit=crop&q=80",badge:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=96&auto=format&fit=crop&q=80",tag:`mak-order-${s}`,renotify:!0,data:{orderId:s,url:`/?track=${s}`}};if(navigator.serviceWorker&&navigator.serviceWorker.controller){navigator.serviceWorker.controller.postMessage({type:"SHOW_NOTIFICATION",title:e,options:r});return}swRegistration&&swRegistration.showNotification?swRegistration.showNotification(e,r).catch(n=>{console.log("SW notification fallback:",n),tryFallbackNotification(e,r,s)}):tryFallbackNotification(e,r,s)}function tryFallbackNotification(e,t,s){try{const r=new Notification(e,t);r.onclick=function(){window.focus(),openTrackerSheet(String(s)),r.close()}}catch(r){console.log("Fallback notification note:",r)}}let successCountdownInterval=null,successSecondsRemaining=1200;function startSuccessCountdown(){successCountdownInterval&&clearInterval(successCountdownInterval),successSecondsRemaining=1200,updateSuccessCountdownUI(),successCountdownInterval=setInterval(()=>{successSecondsRemaining--,successSecondsRemaining<=0&&(clearInterval(successCountdownInterval),successSecondsRemaining=0),updateSuccessCountdownUI()},1e3)}function updateSuccessCountdownUI(){const e=document.getElementById("success-countdown-timer"),t=document.getElementById("success-countdown-bar");if(!e)return;const s=Math.floor(successSecondsRemaining/60),r=successSecondsRemaining%60;if(e.textContent=`${String(s).padStart(2,"0")}:${String(r).padStart(2,"0")}`,t){const n=Math.max(0,successSecondsRemaining/1200*100);t.style.width=n+"%"}}function backToHomeFromSuccess(){successCountdownInterval&&clearInterval(successCountdownInterval),document.getElementById("order-success-page").classList.add("hidden"),switchCustomerTab("home")}function openTrackerFromSuccess(){successCountdownInterval&&clearInterval(successCountdownInterval),document.getElementById("order-success-page").classList.add("hidden"),openTrackerSheet(lastSubmittedOrderId||"")}function backToHomeFromTracker(){closeTrackerSheet(),switchCustomerTab("home")}const _customerOrderStatusUnsubs=new Map;function syncCustomerOrdersStatusFromCloud(){if(window.MAK_ENABLE_FIRESTORE_ORDER_SYNC===!0){if(!window.FirebaseService||typeof window.FirebaseService.subscribeToOrderStatus!="function"){window.addEventListener("firebase-service-ready",()=>syncCustomerOrdersStatusFromCloud(),{once:!0});return}(state.orders||[]).forEach(e=>{const t=e&&e.firestoreDocId;if(!t||_customerOrderStatusUnsubs.has(String(t)))return;const s=window.FirebaseService.subscribeToOrderStatus(t,r=>{if(!r)return;const n=(state.orders||[]).find(u=>u.firestoreDocId===t||String(u.id)===String(r.id));if(!n)return;const a=r.status&&r.status!==n.status,o=r.paymentStatus&&r.paymentStatus!==n.paymentStatus;if(!a&&!o)return;r.status&&(n.status=r.status),r.paymentStatus&&(n.paymentStatus=r.paymentStatus),saveState();const i=document.getElementById("tracker-sheet");i&&!i.classList.contains("hidden")&&renderTrackerList();const l=document.getElementById("order-success-page");l&&!l.classList.contains("hidden")&&updateSuccessPageLiveStatus(),a&&(typeof playCustomerNotificationSound=="function"&&playCustomerNotificationSound(n.status),typeof showCustomerToast=="function"&&showCustomerToast(`Order #ORD-${n.id} is now ${n.status}`,"success"))});_customerOrderStatusUnsubs.set(String(t),s)})}}function openTrackerSheet(e=""){document.getElementById("tracker-search").value=e,trackerDateFilter="all",document.getElementById("tracker-sheet").classList.remove("hidden"),renderTrackerList(),syncCustomerOrdersStatusFromCloud()}function closeTrackerSheet(){document.getElementById("tracker-sheet").classList.add("hidden")}function setTrackerDateFilter(e){trackerDateFilter=e,renderTrackerList()}function getOrderDateCategory(e){const t=(e.deliveryDate||"").trim().toLowerCase();return t==="today"||t.includes("today")?"today":t==="tomorrow"||t.includes("tomorrow")?"tomorrow":"upcoming"}function renderTrackerList(){const e=document.getElementById("tracker-search").value.trim().toLowerCase(),t=state.orders.filter(c=>!e||String(c.id).includes(e)||c.phone&&c.phone.includes(e)||c.customerName&&c.customerName.toLowerCase().includes(e)||c.cakeName&&c.cakeName.toLowerCase().includes(e)),s=document.getElementById("tracker-list"),r=document.getElementById("tracker-date-filter-bar"),n=t.length,a=t.filter(c=>getOrderDateCategory(c)==="today").length,o=t.filter(c=>getOrderDateCategory(c)==="tomorrow").length,i=t.filter(c=>getOrderDateCategory(c)==="upcoming").length;if(r){const c=[{id:"all",label:"All Dates",count:n},{id:"today",label:"Today",count:a},{id:"tomorrow",label:"Tomorrow",count:o},{id:"upcoming",label:"Upcoming",count:i}];r.innerHTML=c.map(m=>{const d=trackerDateFilter===m.id;return`
            <button onclick="setTrackerDateFilter('${m.id}')" class="px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all active:scale-95 flex items-center gap-1.5 ${d?"btn-berry text-white shadow-rose-sm":"bg-white text-ink border border-blush-200/90 hover:bg-blush-50"}">
              <span>${m.label}</span>
              <span class="px-1.5 py-0.2 rounded-full text-[9px] font-extrabold ${d?"bg-white/20 text-white":"bg-blush-100 text-berry"}">${m.count}</span>
            </button>
          `}).join("")}const l=trackerDateFilter==="all"?t:t.filter(c=>getOrderDateCategory(c)===trackerDateFilter);if(!l.length){s.innerHTML=`<div class="bg-white rounded-[20px] p-6 text-center text-xs text-ink-muted shadow-rose space-y-1">
          <div class="font-bold text-ink">No orders found</div>
          <div>No orders match the selected date classification or search term.</div>
        </div>`;return}const u=[{id:"today",title:"Today's Deliveries",badgeColor:"bg-emerald-100 text-emerald-800",dotColor:"bg-emerald-500",orders:l.filter(c=>getOrderDateCategory(c)==="today")},{id:"tomorrow",title:"Tomorrow's Deliveries",badgeColor:"bg-amber-100 text-amber-800",dotColor:"bg-amber-500",orders:l.filter(c=>getOrderDateCategory(c)==="tomorrow")},{id:"upcoming",title:"Upcoming & Scheduled Deliveries",badgeColor:"bg-purple-100 text-purple-800",dotColor:"bg-purple-500",orders:l.filter(c=>getOrderDateCategory(c)==="upcoming")}].filter(c=>c.orders.length>0);let h="",b=0;u.forEach(c=>{h+=`
          <div class="pt-2 pb-1 flex items-center justify-between">
            <div class="flex items-center gap-2">
              <span class="w-2 h-2 rounded-full ${c.dotColor}"></span>
              <h4 class="text-xs font-black uppercase tracking-wider text-ink">${c.title}</h4>
            </div>
            <span class="px-2 py-0.5 rounded-full text-[9.5px] font-extrabold ${c.badgeColor}">${c.orders.length} ${c.orders.length===1?"Order":"Orders"}</span>
          </div>
        `,c.orders.forEach(m=>{b++;const d=m.status==="Pending"||m.status==="Payment Pending"?"Payment Pending":m.status==="Completed"?"Completed":"Approved",p=d==="Payment Pending"&&m.paymentPlan==="cod"?"Pending Confirmation":d,k=Math.max(0,STATUS_STAGES.indexOf(d)),w=d==="Completed"?"bg-emerald-50 text-emerald-700 border border-emerald-200":d==="Approved"?"bg-sky-50 text-sky-700 border border-sky-200":"bg-amber-50 text-amber-700 border border-amber-200";h+=`
            <div class="cake-card-animate bg-white rounded-[20px] p-3.5 shadow-rose border border-white space-y-2.5 mb-2.5" style="animation-delay: ${b*40}ms">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="flex items-center gap-1.5">
                    <span class="font-extrabold text-sm text-ink">Order #${m.id}</span>
                    <span class="px-1.5 py-0.5 rounded-md bg-blush-50 border border-blush-200 text-[9px] font-bold text-berry">${m.deliveryDate}</span>
                  </div>
                  <div class="text-[11px] text-ink-muted">${m.customerName} \u2022 ${m.phone}</div>
                </div>
                <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${w}">${p}</span>
              </div>

              <!-- 3-Stage Progress Bar -->
              <div class="space-y-1">
                <div class="grid grid-cols-3 gap-1.5">
                  ${STATUS_STAGES.map((f,y)=>`<div class="h-1.5 rounded-full ${y<=k?k===2?"bg-emerald-500":"bg-berry":"bg-blush-200"}"></div>`).join("")}
                </div>
                <div class="grid grid-cols-3 text-[9px] font-bold text-center text-ink-muted">
                  <span>${m.paymentPlan==="cod"?"Order Placed":"Payment Pending"}</span><span>Approved</span><span>Completed</span>
                </div>
              </div>

              <!-- Cake Item Summary -->
              <div class="bg-blush-50 rounded-2xl p-2.5 flex items-center gap-2.5">
                <img src="${m.cakeImg||SVG_CAKE_FALLBACK}" class="w-11 h-11 rounded-xl object-cover shrink-0" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
                <div class="min-w-0 flex-1 text-[11px]">
                  <div class="font-bold text-ink truncate">${m.cakeName}</div>
                  <div class="text-ink-muted truncate">${m.size} \u2022 ${m.flavor}${m.dietary?` \u2022 ${m.dietary}`:""}</div>
                  ${m.inscription?`<div class="text-berry font-semibold truncate">${getLuxurySvg("pen","w-3.5 h-3.5 inline-block mr-1")} "${m.inscription}"</div>`:""}
                </div>
                <div class="text-right shrink-0">
                  <div class="text-xs font-extrabold text-berry">${fmtETB(m.total)}</div>
                  <div class="text-[9px] font-bold ${m.paymentStatus==="Paid"?"text-emerald-600":"text-amber-600"}">${m.paymentStatus==="Paid"?"Paid":m.paymentPlan==="half"?"50% Deposit":m.paymentPlan==="cod"?"Pay on Delivery":"Verifying"}</div>
                </div>
              </div>

              <!-- Delivery Schedule Badge -->
              <div class="flex items-center justify-between pt-1 border-t border-blush-100 text-[10.5px]">
                <div class="flex items-center gap-1.5 text-berry font-bold">
                  <svg class="w-3.5 h-3.5 shrink-0 text-berry" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  <span>Scheduled: <strong class="text-ink">${m.deliveryDate}</strong></span>
                </div>
                <div class="flex items-center gap-1 text-ink-muted font-medium">
                  <svg class="w-3 h-3 text-ink-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                  <span>${m.timeSlot}</span>
                </div>
              </div>
            </div>
          `})}),s.innerHTML=h}function openNotificationsSheet(){state.unreadNotifs=0,saveState(),updateCustomerBadges(),document.getElementById("notif-sheet").classList.remove("hidden"),renderNotificationsList()}let isClearingNotifs=!1;function renderNotificationsList(){const e=document.getElementById("notif-list"),t=document.getElementById("notif-clear-btn");if(e){if(!state.notifications||!state.notifications.length){t&&t.classList.add("hidden"),e.innerHTML=`
          <div class="bg-white rounded-[22px] p-8 text-center shadow-rose space-y-2.5 animate-view">
            <div class="w-14 h-14 mx-auto rounded-full bg-blush-100 text-berry flex items-center justify-center">${getLuxurySvg("bell","w-7 h-7")}</div>
            <div class="text-xs font-extrabold text-ink">No Notifications</div>
            <p class="text-[11px] text-ink-muted leading-relaxed">You're all caught up! Order updates and bakery alerts will appear here.</p>
          </div>
        `;return}t&&t.classList.remove("hidden"),e.innerHTML=state.notifications.map((s,r)=>`
        <div class="notif-item bg-white rounded-[18px] p-3.5 shadow-rose border border-white space-y-1 relative group" style="animation-delay: ${r*40}ms">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-1.5 min-w-0">
              <span class="w-2 h-2 rounded-full bg-berry shrink-0"></span>
              <span class="text-xs font-extrabold text-ink truncate">${s.title}</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <span class="text-[10px] text-ink-light">${s.time}</span>
              <button onclick="dismissSingleNotification(${s.id}, this)" aria-label="Clear notification" class="w-5 h-5 rounded-full hover:bg-blush-100 text-ink-light hover:text-berry flex items-center justify-center text-xs active:scale-90 transition-all">
                &times;
              </button>
            </div>
          </div>
          <p class="text-[11px] text-ink-muted leading-relaxed pl-3.5">${s.msg}</p>
        </div>
      `).join("")}}function clearNotifications(){if(isClearingNotifs)return;const e=document.getElementById("notif-list");if(!e)return;const t=Array.from(e.querySelectorAll(".notif-item"));if(!t.length){state.notifications=[],state.unreadNotifs=0,saveState(),updateCustomerBadges(),renderNotificationsList();return}isClearingNotifs=!0;const s=document.getElementById("notif-clear-btn");s&&s.classList.add("opacity-50","pointer-events-none");const r=110;t.forEach((a,o)=>{setTimeout(()=>{a.classList.add("is-clearing")},o*r)});const n=(t.length-1)*r+450;setTimeout(()=>{state.notifications=[],state.unreadNotifs=0,saveState(),updateCustomerBadges(),renderNotificationsList(),showCustomerToast("All notifications cleared"),isClearingNotifs=!1,s&&s.classList.remove("opacity-50","pointer-events-none")},n)}function dismissSingleNotification(e,t){const s=t?t.closest(".notif-item"):null;s?(s.classList.add("is-clearing"),setTimeout(()=>{state.notifications=(state.notifications||[]).filter(r=>r.id!==e),state.unreadNotifs=Math.max(0,state.unreadNotifs-1),saveState(),updateCustomerBadges(),renderNotificationsList()},430)):(state.notifications=(state.notifications||[]).filter(r=>r.id!==e),state.unreadNotifs=Math.max(0,state.unreadNotifs-1),saveState(),updateCustomerBadges(),renderNotificationsList())}function closeNotificationsSheet(){document.getElementById("notif-sheet").classList.add("hidden")}function openContactSheet(){const e=document.getElementById("notif-sheet");e&&e.classList.add("hidden");const t=document.getElementById("tracker-sheet");t&&t.classList.add("hidden");const s=document.getElementById("order-wizard-page");if(s&&!s.classList.contains("hidden"))return;typeof updateShopLocationLinks=="function"&&updateShopLocationLinks();const r=document.getElementById("contact-backdrop"),n=document.getElementById("contact-sheet");r&&r.classList.remove("hidden"),n&&(n.classList.remove("hidden"),requestAnimationFrame(()=>n.classList.remove("translate-y-full")))}function closeContactSheet(){const e=document.getElementById("contact-sheet"),t=document.getElementById("contact-backdrop");e&&e.classList.add("translate-y-full"),setTimeout(()=>{t&&t.classList.add("hidden"),e&&e.classList.contains("translate-y-full")&&e.classList.add("hidden")},260)}function renderRecentCreations(){const e=document.getElementById("home-recent-creations-grid");if(!e)return;const t=(state.creations||[]).filter(s=>s.published!==!1);if(!t.length){e.innerHTML='<div class="col-span-2 bg-white rounded-[20px] p-5 text-center text-xs text-ink-muted shadow-rose">No creations published yet. Check back soon!</div>';return}e.innerHTML=t.map((s,r)=>`
        <div onclick="openCreationModal('${s.id}')" class="cake-card-animate bg-white rounded-[22px] p-2.5 shadow-rose border border-white flex flex-col justify-between cursor-pointer active:scale-[0.98] hover:shadow-rose-lg transition-all group" style="animation-delay: ${r*35}ms">
          <!-- Large High-Visual Hero Cake Photo -->
          <div class="relative h-40 rounded-[18px] overflow-hidden bg-blush-100 shadow-2xs">
            <img loading="lazy" decoding="async" width="180" height="180" src="${s.img||SVG_CAKE_FALLBACK}" alt="${s.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onerror="this.onerror=null; this.src=SVG_CAKE_FALLBACK;" />
            
            <!-- Sleek Glass Timestamp Pill (e.g. Today, 1 day ago, 2 days ago) -->
            <div class="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md text-white text-[9.5px] font-bold shadow-xs flex items-center gap-1">
              <svg class="w-2.5 h-2.5 text-emerald-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              <span>${s.date||"Today"}</span>
            </div>

            <!-- Inspect detail pill on hover -->
            <div class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-xs text-white text-[8px] font-extrabold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1 shadow-xs">
              <svg class="w-2.5 h-2.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <span>Details</span>
            </div>
          </div>

          <!-- Clean Card Info: Category & Cake Name -->
          <div class="p-1 pt-2 flex flex-col gap-0.5">
            <div class="flex items-center justify-between gap-1">
              <span class="text-[9px] font-black text-berry uppercase tracking-wider truncate">${s.category||"Luxury Cake"}</span>
              ${Number(s.price)>0?`<span class="text-[10px] font-black text-berry shrink-0">${fmtETB(s.price)}</span>`:""}
            </div>
            <h3 class="font-extrabold text-[12px] text-ink line-clamp-1 leading-snug group-hover:text-berry transition-colors">${s.title}</h3>
          </div>

          <!-- Inviting CTA: Approach customer to view details & order same -->
          <div class="mt-1.5 pt-1.5 border-t border-blush-100 flex items-center justify-between">
            <span class="text-[9.5px] font-black text-berry flex items-center gap-1">
              <svg class="w-3 h-3 text-berry" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 7V6a5 5 0 0 1 10 0v1h3a1 1 0 0 1 1 1.1l-1.2 12A2 2 0 0 1 17.8 22H6.2a2 2 0 0 1-2-1.9L3 8.1A1 1 0 0 1 4 7h3zm2 0h6V6a3 3 0 0 0-6 0v1z"/>
              </svg>
              <span>View &amp; Order Like This</span>
            </span>
            <span class="text-[10px] font-black text-berry group-hover:translate-x-0.5 transition-transform">&rarr;</span>
          </div>
        </div>
      `).join("")}function openCreationModal(e){const t=(state.creations||[]).find(h=>h.id===e);if(!t)return;selectedCreationForOrder=t;const s=document.getElementById("creation-modal-title");s&&(s.textContent=t.title);const r=document.getElementById("creation-modal-cat");r&&(r.textContent=t.category||"Luxury Cake");const n=document.getElementById("creation-modal-date");n&&(n.textContent=t.date||"Today");const a=document.getElementById("creation-modal-img");a&&(a.src=t.img||SVG_CAKE_FALLBACK);let o=state.cakes.find(h=>h.name.toLowerCase().includes(t.title.toLowerCase())||t.title.toLowerCase().includes(h.name.toLowerCase()));!o&&t.category&&(o=state.cakes.find(h=>h.category&&h.category.toLowerCase()===t.category.toLowerCase()));const i=Number(t.price)>0?Number(t.price):o?o.price:2650,l=document.getElementById("creation-modal-price");l&&(l.textContent=fmtETB(i));const u=document.getElementById("creation-lightbox-modal");u&&u.classList.remove("hidden")}function closeCreationModal(){document.getElementById("creation-lightbox-modal").classList.add("hidden")}function inspectCreationPhotoFullscreen(){selectedCreationForOrder&&selectedCreationForOrder.img&&openFullscreenViewer(selectedCreationForOrder.img,selectedCreationForOrder.title+" (Kitchen Photo)")}function orderSimilarCreation(){closeCreationModal();const e=selectedCreationForOrder||(state.creations||[])[0];if(!e)return;let t=state.cakes.find(n=>n.name.toLowerCase().includes(e.title.toLowerCase())||e.title.toLowerCase().includes(n.name.toLowerCase()));!t&&e.category&&(t=state.cakes.find(n=>n.category&&n.category.toLowerCase()===e.category.toLowerCase()));const s=Number(e.price)>0?Number(e.price):t?t.price:2650,r={id:"cr-"+e.id,name:e.title,category:e.category||(t?t.category:"Luxury Custom Cakes"),price:s,img:e.img||(t?t.img:SVG_CAKE_FALLBACK),desc:`Artisan creation design (${e.category||"Luxury Cake"}). Custom baked with matching piping, sponge & luxury finish.`,rating:5,reviews:32,inStock:!0};openOrderSheet(r),sheet.inscription=e.title.length>25?e.title.slice(0,25):e.title,updateSheetInsc(sheet.inscription),renderOrderSheet(),showCustomerToast(`\u{1F382} Started 6-step order wizard for "${e.title}"!`)}const CUST_I18N={en:{badge:"EN",searchPlaceholder:"Search cakes by name, flavor...",popularCakes:"Popular Cakes",viewAll:"View All \u2192",navHome:"Home",navCategories:"Categories",navMenu:"Menu",navFavorites:"Favorites",navCart:"Cart",toast:"Language: English"},am:{badge:"\u12A0\u121B",searchPlaceholder:"\u12AC\u12AE\u127D\u1295 \u1260\u1235\u121D \u12C8\u12ED\u121D \u1260\u1323\u12D5\u121D \u12ED\u1348\u120D\u1309...",popularCakes:"\u1270\u12C8\u12F3\u1305 \u12AC\u12AE\u127D",viewAll:"\u1201\u1209\u1295\u121D \u12ED\u1218\u120D\u12A8\u1271 \u2192",navHome:"\u1218\u1290\u123B",navCategories:"\u121D\u12F5\u1266\u127D",navMenu:"\u121C\u1291",navFavorites:"\u1270\u12C8\u12F3\u1306\u127D",navCart:"\u130B\u122A",toast:"\u124B\u1295\u124B: \u12A0\u121B\u122D\u129B"},om:{badge:"OM",searchPlaceholder:"Keekii maqaa ykn mi'aan barbaadi...",popularCakes:"Keekii Jaallatamoo",viewAll:"Hunda Ilaali \u2192",navHome:"Mana",navCategories:"Gosa",navMenu:"Meenuu",navFavorites:"Filatamoo",navCart:"Gaarii",toast:"Afaan: Afaan Oromoo"}};let currentCustomerLang=localStorage.getItem("mak_cust_lang")||"en";function toggleCustomerLangMenu(e){e&&e.stopPropagation();const t=document.getElementById("cust-lang-menu");t&&t.classList.toggle("hidden")}function setCustomerLanguage(e){CUST_I18N[e]||(e="en"),currentCustomerLang=e;try{localStorage.setItem("mak_cust_lang",e)}catch{}const t=CUST_I18N[e],s=document.getElementById("cust-lang-code-badge");s&&(s.textContent=t.badge);const r=document.getElementById("home-search-input");r&&(r.placeholder=t.searchPlaceholder);const n=document.getElementById("home-grid-heading");n&&(n.textContent=t.popularCakes);const a=Array.from(document.querySelectorAll('#c-tab-home button[onclick*="menu"]')).find(l=>l.dataset.i18nViewall==="1"||l.textContent.includes("View All"));a&&(a.dataset.i18nViewall="1",a.textContent=t.viewAll);const o={home:t.navHome,categories:t.navCategories,menu:t.navMenu,favorites:t.navFavorites,cart:t.navCart};document.querySelectorAll(".c-nav-btn").forEach(l=>{const u=l.dataset.ctab;if(u&&o[u]){const h=l.querySelector(":scope > span:not(.c-nav-indicator)");h&&(h.textContent=o[u])}}),document.querySelectorAll("#cust-lang-menu .cust-lang-opt").forEach(l=>{const u=l.dataset.clang===e;l.classList.toggle("bg-blush-50",u),l.classList.toggle("text-berry",u),l.classList.toggle("text-ink",!u);const h=l.querySelector(".lang-check");h&&h.classList.toggle("hidden",!u)});const i=document.getElementById("cust-lang-menu");i&&i.classList.add("hidden"),typeof showCustomerToast=="function"&&window._custLangInitDone&&showCustomerToast(t.toast),window._custLangInitDone=!0}document.addEventListener("click",e=>{const t=document.getElementById("cust-lang-menu"),s=document.getElementById("cust-lang-btn");t&&!t.classList.contains("hidden")&&!t.contains(e.target)&&(!s||!s.contains(e.target))&&t.classList.add("hidden")});
