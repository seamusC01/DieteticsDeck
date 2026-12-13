// Dietetics Deck application logic
// Feedback settings (used by the "Report a mistake" links). Keep these near the top so they exist before the page first renders.
// To receive reports by email instead of through GitHub, put an address here, e.g. "you@example.com".
const FEEDBACK_EMAIL="";
const FEEDBACK_ISSUES_URL="https://github.com/seamusC01/DieteticsDeck/issues/new";
const quizLevels = {
fresh:{label:"Fresh student",items:[
{q:"Which nutrient is the body's main preferred source of energy?",opts:["Carbohydrate","Vitamin C","Calcium","Water"],correct:0,why:"Carbohydrate is an important energy source and is broken down into glucose and other simple sugars."},
{q:"Which vitamin is important for normal vision and immune function?",opts:["Vitamin A","Vitamin B12","Vitamin K","Vitamin E"],correct:0,why:"Vitamin A contributes to normal vision and normal immune function."},
{q:"What is a main role of dietary protein?",opts:["Oxygen transport","Growth and repair of body tissues","Forming dietary fibre","Producing bile"],correct:1,why:"Protein supplies amino acids needed for growth, maintenance and repair of body tissues."},
{q:"Which organ produces bile?",opts:["Pancreas","Stomach","Liver","Kidney"],correct:2,why:"The liver produces bile, which helps with digestion and absorption of fats."},
{q:"What does the Eatwell Guide show?",opts:["A strict meal plan for everyone","Proportions of food groups for a balanced diet","A renal diet","Individual calorie requirements"],correct:1,why:"It is a population-level guide to the proportions of food groups that contribute to a healthy, balanced diet over time."},
{q:"Where is the ileum located in the digestive system? Click the correct structure on the diagram.",type:"diagram",correct:"ileum",why:"The ileum is the final section of the small intestine. It follows the jejunum and joins the large intestine."}]},
placement:{label:"Preparing for placement",items:[
{q:"A patient has a reduced eGFR. Which blood result may need particular attention because the kidneys help regulate it?",opts:["Potassium","Haemoglobin","Bilirubin","Vitamin B12"],correct:0,why:"The kidneys contribute to potassium excretion. Interpret potassium alongside renal function, trends, medicines and clinical context."},
{q:"Which combination is used in MUST screening?",opts:["BMI, weight loss and acute disease effect","Albumin, CRP and haemoglobin","Appetite, fluid intake and age","Weight, height and blood pressure"],correct:0,why:"MUST uses BMI, unplanned weight loss and the effect of acute disease on nutritional intake."},
{q:"A raised CRP is found alongside a low albumin. What is the most appropriate interpretation?",opts:["This confirms malnutrition","Albumin is influenced by inflammation and should not diagnose malnutrition alone","The patient needs protein restriction","CRP directly measures dietary intake"],correct:1,why:"Inflammation can lower albumin. Assess nutritional status using the full clinical picture rather than albumin alone."},
{q:"A patient reports nausea and is eating very little. What is a useful first step in assessment?",opts:["Immediately prescribe a restrictive diet","Explore the timing, severity and possible causes of nausea and its impact on intake","Assume they dislike hospital food","Ignore fluid intake"],correct:1,why:"Understanding symptoms and how they affect food and fluid intake helps identify appropriate interventions and when escalation is needed."},
{q:"A patient is prescribed an oral nutritional supplement. What should you review?",opts:["Whether it is taken, tolerated and helping meet goals","Only the brand name","Whether it replaces all meals","Only the patient's BMI"],correct:0,why:"Review adherence, acceptability, tolerance, total intake, goals and the ongoing indication."},
{q:"Where does a PEG (percutaneous endoscopic gastrostomy) feeding tube enter the digestive system? Click the correct organ on the diagram.",type:"diagram",correct:"stomach",why:"A PEG passes through the abdominal wall into the stomach. The tube terminates in the stomach, allowing feed, fluid and medicines to be delivered there."},
{q:"Where does a PEJ (percutaneous endoscopic jejunostomy) feeding tube enter the digestive system? Click the correct section on the diagram.",type:"diagram",correct:"jejunum",why:"A PEJ provides access to the jejunum, which is part of the small intestine. A PEG-J is different: it enters through the abdominal wall into the stomach, with an extension that passes into the jejunum."}]},
band5:{label:"Band 5 dietitian",items:[
{q:"A patient is at high risk of refeeding problems. What is the most appropriate approach?",opts:["Start full estimated requirements immediately in every case","Follow local refeeding guidance, assess risk and arrange appropriate monitoring and thiamine provision","Avoid all nutrition until discharge","Use albumin alone to determine feeding rate"],correct:1,why:"Refeeding risk requires structured assessment and a monitored nutrition plan in line with current guidance and local policy. Seek senior support where appropriate."},
{q:"A patient with CKD has a raised potassium result. What should be considered before giving dietary restriction advice?",opts:["Only potassium in fruit","Trends, medicines, clinical context and overall dietary intake","A blanket ban on all plant foods","Albumin in isolation"],correct:1,why:"Hyperkalaemia is multifactorial. Consider trends and clinical context, including medicines and other contributors, and coordinate advice with the MDT."},
{q:"A patient has poor oral intake and is not meeting requirements despite initial interventions. What is the best next step?",opts:["Continue the same plan without review","Reassess, discuss escalation and consider the appropriate nutrition route with the MDT","Recommend supplements indefinitely without monitoring","Wait until weight loss is documented"],correct:1,why:"Reassess response and barriers, consider whether oral intake remains adequate, and discuss escalation and route of nutrition with the MDT and senior colleagues."},
{q:"A patient has a low sodium result and appears clinically unwell. What should guide your dietetic response?",opts:["Give generic high-salt advice straight away","Recognise the need for medical assessment and interpret it in clinical context before changing nutrition advice","Assume it is caused by low dietary salt","Ignore it if they are eating well"],correct:1,why:"Hyponatraemia has multiple possible causes and requires medical assessment. Dietetic advice should be individualised and coordinated with the clinical team."},
{q:"You identify a patient with rapidly worsening intake, significant recent weight loss and high nutrition risk. What should you do?",opts:["Prioritise according to clinical urgency and escalate concerns appropriately","Always review in bed-number order","Defer until the next routine clinic","Use BMI alone"],correct:0,why:"Prioritisation should reflect clinical risk, urgency and local pathways. Communicate concerns and seek senior input when needed."}]}
};
const icons={"Medicines":"✚","Renal":"◉","Biochemistry":"⌁","Nutrition":"✿","Nutrition support":"＋","Diabetes":"◒","Liver":"◉","Digestive tract":"⌁","Vitamins and minerals":"✦","Gastro":"〰","Eating disorders":"♡"};
const descriptions={"Medicines":"Drug classes and their actions","Renal":"Kidney function and electrolytes","Biochemistry":"Understanding common blood results","Nutrition":"Core nutrition knowledge","Nutrition support":"Screening and nutrition support","Diabetes":"Blood glucose and diabetes care","Liver":"Liver function and nutrition","Digestive tract":"Digestion, absorption and gut health","Vitamins and minerals":"Key vitamins, minerals and their functions","Gastro":"IBS, IBD and coeliac disease","Eating disorders":"BED recognition and compassionate dietetic care"};
const resources = [
  {name:"NICE guidance",category:"Clinical guidance",description:"Evidence-based recommendations and guidance across health and care, including nutrition support, diabetes, obesity and many clinical conditions.",access:"Free to access",url:"https://www.nice.org.uk/guidance"},
  {name:"BAPEN",category:"Clinical guidance",description:"UK organisation focused on clinical nutrition, malnutrition and nutrition support. Explore guidance, screening resources and learning materials.",access:"Many resources free; some learning requires access or membership",url:"https://www.bapen.org.uk/resources-and-education/"},
  {name:"PENG Pocket Guide to Clinical Nutrition",category:"Clinical guidance",description:"A practical clinical nutrition reference covering assessment, requirements and nutrition support. Check the PENG page for the latest edition and access arrangements.",access:"5th edition e-guide: free for PENG members; purchase options available",url:"https://www.peng.org.uk/publications-resources/pocket-guide.php"},
  {name:"NHS Wales dietetic service resources",category:"Welsh resources",description:"A Welsh health-board example of patient-facing dietetic information and signposting, including healthy eating and condition-related resources.",access:"Free to access",url:"https://pthb.nhs.wales/services/adult-and-older-peoples-community-services/dietetic-services/"},
  {name:"Nutrition Skills for Life",category:"Welsh resources",description:"Nutrition education and community food skills resources developed in Wales, useful for public health nutrition and health-promotion learning.",access:"Free to access",url:"https://nutritionskillsforlife.com/"},
  {name:"British Dietetic Association (BDA)",category:"Professional organisations",description:"The professional body for UK dietitians. Find professional information, specialist groups, Food Fact Sheets, student support and learning opportunities.",access:"Public resources available; some content requires membership",url:"https://www.bda.uk.com/"},
  {name:"Health and Care Professions Council (HCPC)",category:"Professional organisations",description:"Read the standards of proficiency for dietitians, standards of conduct and other information relevant to professional practice.",access:"Free to access",url:"https://www.hcpc-uk.org/standards/standards-of-proficiency/dietitians/"},
  {name:"The Nutrition Society",category:"Professional organisations",description:"A learned society supporting nutrition science. Explore publications, events and professional development opportunities.",access:"Some resources free; membership or subscriptions may apply",url:"https://www.nutritionsociety.org/"},
  {name:"British Nutrition Foundation",category:"Professional organisations",description:"Evidence-based nutrition science and education resources, including material that can support public health and nutrition teaching.",access:"Many public resources free",url:"https://www.nutrition.org.uk/"},
  {name:"British National Formulary (BNF)",category:"Medicines & reference",description:"A medicines reference for healthcare professionals. Useful for understanding medicine indications, cautions and adverse effects alongside appropriate supervision and local practice.",access:"Access may depend on NHS, university or other subscription arrangements",url:"https://bnf.nice.org.uk/"},
  {name:"Scientific Advisory Committee on Nutrition (SACN)",category:"Clinical guidance",description:"UK scientific advice on nutrition and related health matters. Useful for understanding the evidence behind population nutrition recommendations.",access:"Free to access",url:"https://www.gov.uk/government/groups/scientific-advisory-committee-on-nutrition"},
  {name:"The Eatwell Guide",category:"Welsh resources",description:"The NHS overview of the proportions of food groups that contribute to a healthy, balanced diet over time. A useful public health teaching resource.",access:"Free to access",url:"https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/"},
  {name:"Manual of Dietetic Practice — 7th edition",category:"Textbooks & learning",description:"A comprehensive reference covering professional practice, public health, nutrition through the life course, assessment and adult and paediatric clinical dietetics.",access:"Purchase or check university and NHS library access; BDA member discount may be available",url:"https://www.bda.uk.com/membership/publications/manual-of-dietetic-practice.html"},
  {name:"Cochrane Library",category:"Textbooks & learning",description:"A source of systematic reviews and evidence to support critical appraisal and evidence-based practice.",access:"Some content is freely available; full-text access may require an institutional subscription",url:"https://www.cochranelibrary.com/"}
];

const signpostingResources = [
  {name:"NHS — The Eatwell Guide",category:"Healthy eating",description:"A simple overview of the main food groups and how to achieve a balanced diet over time.",access:"Free patient information",url:"https://www.nhs.uk/live-well/eat-well/food-guidelines-and-food-labels/the-eatwell-guide/"},
  {name:"British Nutrition Foundation — Healthy eating",category:"Healthy eating",description:"Practical information about food, nutrients and healthy eating, including resources that can support conversations about diet.",access:"Free public information",url:"https://www.nutrition.org.uk/"},
  {name:"Diabetes UK — Food and diabetes",category:"Diabetes",description:"Patient information about food choices, meal planning and living with diabetes. Encourage people to use advice relevant to their type of diabetes and care plan.",access:"Free patient information",url:"https://www.diabetes.org.uk/guide-to-diabetes/enjoy-food"},
  {name:"Diabetes UK — Know your risk and support",category:"Diabetes",description:"Information and support for people living with or at risk of diabetes, including ways to find further help.",access:"Free patient information",url:"https://www.diabetes.org.uk/"},
  {name:"Kidney Care UK",category:"Kidney health",description:"Patient-friendly information and support for people affected by kidney disease, including diet, treatment and living well.",access:"Free patient information and support",url:"https://kidneycareuk.org/"},
  {name:"National Kidney Federation",category:"Kidney health",description:"Information and support for people with kidney disease, including resources about renal diets and kidney health.",access:"Free patient information",url:"https://www.kidney.org.uk/"},
  {name:"Coeliac UK",category:"Digestive health",description:"Reliable information about coeliac disease, gluten-free living, food choices and support after diagnosis.",access:"Some information is free; membership unlocks additional services",url:"https://www.coeliac.org.uk/"},
  {name:"Crohn's & Colitis UK",category:"Digestive health",description:"Information and support for people living with Crohn's disease or ulcerative colitis, including food, symptoms and day-to-day management.",access:"Free information; membership and support options available",url:"https://crohnsandcolitis.org.uk/"},
  {name:"NHS — Irritable bowel syndrome (IBS)",category:"Digestive health",description:"An accessible overview of IBS symptoms, diagnosis and treatment options, with guidance on when to seek further help.",access:"Free patient information",url:"https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/"},
  {name:"British Heart Foundation",category:"Heart and cholesterol",description:"Patient information about heart health, cholesterol, food and lifestyle, including practical guidance for making changes.",access:"Free patient information",url:"https://www.bhf.org.uk/informationsupport"},
  {name:"British Liver Trust",category:"Heart and cholesterol",description:"Information and support for people affected by liver conditions, including resources on nutrition and looking after liver health.",access:"Free patient information",url:"https://britishlivertrust.org.uk/"},
  {name:"Macmillan Cancer Support — Eating problems and cancer",category:"Cancer and nutrition",description:"Practical information about eating and nutrition-related difficulties during and after cancer treatment, alongside wider support.",access:"Free patient information and support",url:"https://www.macmillan.org.uk/cancer-information-and-support/impacts-of-cancer/eating-problems"},
  {name:"NHS — Help with food costs",category:"Food and practical support",description:"Information about support with food costs and accessing help, which may be useful when discussing food insecurity or financial barriers.",access:"Free information",url:"https://www.nhs.uk/live-well/healthy-body/"},
  {name:"Trussell",category:"Food and practical support",description:"Information about food banks and practical support for people who are struggling to afford essentials. Check local availability and referral arrangements.",access:"Free information; local access arrangements vary",url:"https://www.trussell.org.uk/"},
  {name:"NHS 111 Wales",category:"Food and practical support",description:"A route to health advice and local NHS services in Wales. Use the appropriate local service and pathway for the person's location.",access:"Free NHS service in Wales",url:"https://111.wales.nhs.uk/"}
];

function renderSignposting(){
  const term=$("signposting-search").value.trim().toLowerCase();
  const category=$("signposting-category").value;
  const matches=signpostingResources.filter(r=>(category==="All"||r.category===category)&&(`${r.name} ${r.category} ${r.description} ${r.access}`).toLowerCase().includes(term));
  $("signposting-count").textContent=`${matches.length} resource${matches.length===1?"":"s"}`;
  $("signposting-grid").innerHTML=matches.length?matches.map(r=>`<article class="resource-card">
    <div class="resource-card-top"><span class="resource-category">${r.category}</span><span class="resource-arrow" aria-hidden="true">↗</span></div>
    <h2>${r.name}</h2>
    <p>${r.description}</p>
    <div class="resource-access"><strong>Access:</strong> ${r.access}</div>
    <a href="${r.url}" target="_blank" rel="noopener noreferrer">Open patient information <span aria-hidden="true">↗</span></a>
  </article>`).join(""):'<div class="resource-empty">No patient information matches that search. Try another word or topic.</div>';
}
const storageKey="dietetics-deck-progress-v1";
const SUPABASE_URL="https://wllpwxhgflfhoqrvvaxb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_iANRcDJ9PdeZpcW2aXVJpQ_Mj5MioMI";
const supabaseClient=window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY)
  : null;
let progress=JSON.parse(localStorage.getItem(storageKey)||"{}");
let currentCards=[...cards],currentIndex=0,answerVisible=false,quizOrder=[],quizIndex=0,quizScore=0,quizAnswered=false,selectedLevels=["fresh"],dueOnly=false;
const $=id=>document.getElementById(id);
$("signposting-search").addEventListener("input",renderSignposting);
$("signposting-category").addEventListener("change",renderSignposting);

let signedInUser=null;
let cloudSyncReady=false;
let syncInProgress=false;
function setAuthStatus(message){const el=$("auth-status");if(el)el.textContent=message;}
function updateAuthUI(user){
  signedInUser=user||null;
  $("auth-form").classList.toggle("hidden",!!user);
  $("auth-signed-in").classList.toggle("hidden",!user);
  $("auth-user-label").textContent=user?("Signed in as "+user.email):"";
  if(!user)setAuthStatus("Not signed in. Your progress is saved on this device.");
}
function mergeProgress(localProgress,cloudProgress){
  const merged={...(cloudProgress||{})};
  for(const [cardId,localRecord] of Object.entries(localProgress||{})){
    const cloudRecord=merged[cardId];
    if(!cloudRecord){
      merged[cardId]=localRecord;
      continue;
    }
    const localTime=Date.parse(localRecord?.reviewedAt||localRecord?.due||"")||0;
    const cloudTime=Date.parse(cloudRecord?.reviewedAt||cloudRecord?.due||"")||0;
    if(localTime>cloudTime||(localTime===cloudTime&&(Number(localRecord?.reviews)||0)>=(Number(cloudRecord?.reviews)||0))){
      merged[cardId]=localRecord;
    }
  }
  return merged;
}
async function syncProgress(){
  if(!supabaseClient||!signedInUser||syncInProgress)return;
  syncInProgress=true;
  try{
    const {data,error}=await supabaseClient.from("learner_progress")
      .select("progress").eq("user_id",signedInUser.id).maybeSingle();
    if(error)throw error;

    // Combine both devices' card records instead of allowing either device to overwrite the other.
    progress=mergeProgress(progress,data?.progress||{});
    localStorage.setItem(storageKey,JSON.stringify(progress));
    filterCards();
    renderProgress();

    const {error:saveError}=await supabaseClient.from("learner_progress").upsert({
      user_id:signedInUser.id,
      progress,
      updated_at:new Date().toISOString()
    },{onConflict:"user_id"});
    if(saveError)throw saveError;

    cloudSyncReady=true;
    setAuthStatus("Your progress from this device and your account has been combined and synced.");
  }catch(error){
    console.error("Supabase progress sync failed:",error);
    setAuthStatus("We couldn't sync your progress. Please check the browser console for the Supabase error.");
  }finally{syncInProgress=false;}
}
async function saveProgressToCloud(){
  if(!supabaseClient||!signedInUser||!cloudSyncReady)return;
  try{
    // Always read the latest cloud copy before saving, so another device's
    // newly reviewed cards are not discarded by this device's local copy.
    const {data,error:readError}=await supabaseClient.from("learner_progress")
      .select("progress").eq("user_id",signedInUser.id).maybeSingle();
    if(readError)throw readError;

    const mergedProgress=mergeProgress(progress,data?.progress||{});
    progress=mergedProgress;
    localStorage.setItem(storageKey,JSON.stringify(progress));

    const {error:saveError}=await supabaseClient.from("learner_progress").upsert({
      user_id:signedInUser.id,
      progress:mergedProgress,
      updated_at:new Date().toISOString()
    },{onConflict:"user_id"});
    if(saveError)throw saveError;

    renderProgress();
    setAuthStatus("Progress saved and combined with your other devices.");
  }catch(error){
    console.error("Supabase progress save failed:",error);
    setAuthStatus("Your progress is saved on this device, but cloud syncing failed. Please try again later.");
  }
}
async function initialiseSupabaseAuth(){
  if(!supabaseClient){
    setAuthStatus("Account sign-in is temporarily unavailable. Local progress saving still works.");
    return;
  }
  $("google-signin").addEventListener("click",async()=>{
    const button=$("google-signin");
    button.disabled=true;
    setAuthStatus("Redirecting to Google…");
    try{
      const {error}=await supabaseClient.auth.signInWithOAuth({
        provider:"google",
        options:{redirectTo:window.location.href.split("#")[0]}
      });
      if(error)throw error;
    }catch(error){
      console.error("Google sign-in failed:",error);
      setAuthStatus("Google sign-in couldn't be started. Please try email sign-in or try again later.");
      button.disabled=false;
    }
  });
  $("auth-form").addEventListener("submit",async event=>{
    event.preventDefault();
    const email=$("auth-email").value.trim();
    const button=$("auth-submit");
    button.disabled=true;
    setAuthStatus("Sending your sign-in link…");
    try{
      const {error}=await supabaseClient.auth.signInWithOtp({
        email,
        options:{emailRedirectTo:window.location.href.split("#")[0]}
      });
      if(error)throw error;
      setAuthStatus("Check your email for your sign-in link. You can return to this page after opening it.");
    }catch(error){
      console.error("Supabase sign-in failed:",error);
      setAuthStatus("We couldn't send the sign-in link. Please check the email address and try again.");
    }finally{button.disabled=false;}
  });
  $("auth-signout").addEventListener("click",async()=>{
    const {error}=await supabaseClient.auth.signOut();
    if(error){setAuthStatus("We couldn't sign you out. Please try again.");return;}
    cloudSyncReady=false;
    updateAuthUI(null);
  });
  const {data,error}=await supabaseClient.auth.getSession();
  if(error){setAuthStatus("We couldn't check your sign-in status. Local saving is still available.");return;}
  if(data.session?.user){
    updateAuthUI(data.session.user);
    await syncProgress();
  }
  supabaseClient.auth.onAuthStateChange((event,session)=>{
    if(event==="SIGNED_IN"&&session?.user){
      updateAuthUI(session.user);
      setTimeout(()=>syncProgress(),0);
    }else if(event==="SIGNED_OUT"){
      cloudSyncReady=false;
      updateAuthUI(null);
    }
  });
}
function save(){localStorage.setItem(storageKey,JSON.stringify(progress));saveProgressToCloud();}
function renderResources(){
  const term=$("resource-search").value.trim().toLowerCase();
  const category=$("resource-category").value;
  const matches=resources.filter(r=>(category==="All"||r.category===category)&&(`${r.name} ${r.category} ${r.description} ${r.access}`).toLowerCase().includes(term));
  $("resource-count").textContent=`${matches.length} resource${matches.length===1?"":"s"}`;
  $("resource-grid").innerHTML=matches.length?matches.map(r=>`<article class="resource-card">
    <div class="resource-card-top"><span class="resource-category">${r.category}</span><span class="resource-arrow" aria-hidden="true">↗</span></div>
    <h2>${r.name}</h2>
    <p>${r.description}</p>
    <div class="resource-access"><strong>Access:</strong> ${r.access}</div>
    <a href="${r.url}" target="_blank" rel="noopener noreferrer">Visit resource <span aria-hidden="true">↗</span></a>
  </article>`).join(""):'<div class="resource-empty">No resources match that search. Try another word or category.</div>';
}
$("resource-search").addEventListener("input",renderResources);
$("resource-category").addEventListener("change",renderResources);
function showView(name){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===name+"-view"));document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));if(name==="progress")renderProgress();if(name==="cards")renderCard();if(name==="signposting")renderSignposting();if(name==="cases")startCases();}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-home]").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();showView("home");window.scrollTo({top:0,behavior:"smooth"});}));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.go==="cards")startRevision();else showView(b.dataset.go);}));
function buildTopics(){const topics=[...new Set(cards.map(c=>c.topic))];$("hero-due").textContent=cards.length;$("hero-topics").textContent=topics.length;const card=t=>`<button class="topic-card topic-${t.toLowerCase().replace(/[^a-z0-9]+/g,"-")}" data-topic="${t}"><span class="topic-icon">${topicIconMarkup(t)||icons[t]||"•"}</span><strong>${t}</strong><span>${descriptions[t]} · ${cards.filter(c=>c.topic===t).length} cards</span></button>`;$("topic-grid").innerHTML=topics.map(card).join("");$("category-filter").innerHTML='<option value="All">All topics</option>'+topics.map(t=>`<option>${t}</option>`).join("");document.querySelectorAll("[data-topic]").forEach(b=>b.addEventListener("click",()=>{$("category-filter").value=b.dataset.topic;filterCards();showView("cards");}));}
function filterCards(){
  const term=$("search-input").value.toLowerCase(),topic=$("category-filter").value;
  currentCards=cards.filter(c=>selectedLevels.includes(c.level)&&(topic==="All"||c.topic===topic)&&(`${c.q} ${c.a} ${c.topic}`).toLowerCase().includes(term)&&(!dueOnly||(progress[c.id]?.due&&new Date(progress[c.id].due).getTime()<=Date.now())));
  const now=Date.now();
  const priority=c=>{
    const record=progress[c.id];
    if(record?.rating==="again")return 0;
    if(record?.rating==="hard")return 1;
    if(record?.due&&new Date(record.due).getTime()<=now)return 2;
    if(!record)return 3;
    if(record.rating==="good")return 4;
    return 5;
  };
  currentCards.sort((a,b)=>{
    const difference=priority(a)-priority(b);
    if(difference!==0)return difference;
    const dueA=progress[a.id]?.due?new Date(progress[a.id].due).getTime():0;
    const dueB=progress[b.id]?.due?new Date(progress[b.id].due).getTime():0;
    return dueA-dueB;
  });

  // Alternate unseen cards with cards marked Again or Hard, starting with an unseen card.
  const unseenCards=currentCards.filter(c=>!progress[c.id]);
  const reviewCards=currentCards.filter(c=>["again","hard"].includes(progress[c.id]?.rating));
  const otherCards=currentCards.filter(c=>progress[c.id]&&!["again","hard"].includes(progress[c.id]?.rating));
  const balancedCards=[];
  const reviewQueue=[...reviewCards];
  unseenCards.forEach(card=>{
    balancedCards.push(card);
    if(reviewQueue.length)balancedCards.push(reviewQueue.shift());
  });
  currentCards=[...balancedCards,...reviewQueue,...otherCards];
  currentIndex=0;answerVisible=false;renderCard();
}
function startRevision(){
  $("category-filter").value="All";
  $("search-input").value="";
  dueOnly=false;
  updateDueFilterButton();
  filterCards();
  showView("cards");
}
function updateDueFilterButton(){
  const button=$("due-filter-btn");
  button.setAttribute("aria-pressed",String(dueOnly));
  button.textContent=dueOnly?"Show all cards":"Due for revision";
  button.classList.toggle("primary",dueOnly);
  button.classList.toggle("secondary",!dueOnly);
}
$("due-filter-btn").addEventListener("click",()=>{
  dueOnly=!dueOnly;
  updateDueFilterButton();
  filterCards();
});
function renderCard(){
  const c=currentCards[currentIndex];

  if(!c){
    $("flashcard").classList.add("hidden");
    $("rating-area").classList.add("hidden");
    $("card-count").textContent=dueOnly?"No cards due for revision":"No matching cards";
    $("card-position").textContent=dueOnly?"You are up to date for this selection.":"Try another search or topic.";
    return;
  }

  $("flashcard").classList.remove("hidden");
  $("card-count").textContent=`${currentCards.length} matching cards`;
  $("card-position").textContent=`Card ${currentIndex+1} of ${currentCards.length}`;
  $("card-category").textContent=c.topic;
  $("card-id").textContent="CARD "+c.id;
  $("card-question").textContent=c.q;

  const cardReferences = Array.isArray(c.references) && c.references.length
    ? c.references
    : (c.reference ? [{name:c.reference,url:c.referenceUrl,note:c.referenceNote}] : []);
  const referenceHtml = cardReferences.length ? `
    <details class="card-reference">
      <summary>${cardReferences.length === 1 ? "Reference" : "References"} (${cardReferences.length})</summary>
      <div class="reference-details">
        ${cardReferences.map((reference,index) => `
          <div class="reference-item">
            <p><strong>${reference.name || `Reference ${index+1}`}</strong></p>
            ${reference.note ? `<p>${reference.note}</p>` : ""}
            ${reference.url ? `<a href="${reference.url}" target="_blank" rel="noopener noreferrer">Open reference ↗</a>` : ""}
          </div>
        `).join("")}
      </div>
    </details>
  ` : "";

  const extendedHtml = c.extendedAnswer ? `
    <div class="extended-answer-wrap">
      <button type="button" class="extended-answer-toggle" aria-expanded="false">More detail <span aria-hidden="true">＋</span></button>
      <div class="extended-answer-content hidden">${c.extendedAnswer}</div>
    </div>
  ` : "";
  const reviewText=c.lastReviewed?`Last reviewed ${formatReviewDate(c.lastReviewed)}${c.reviewedBy?` by ${c.reviewedBy}`:""}`:"";
  const reportUrl=reportMistakeUrl(c);
  const reviewHtml=`<div class="card-review-line">${reviewText?`<span>${reviewText}</span>`:"<span></span>"}<a class="report-link" href="${reportUrl}"${reportUrl.startsWith("http")?' target="_blank" rel="noopener noreferrer"':""}>Report a mistake</a></div>`;
  $("card-answer").innerHTML=`<div class="answer-content">${c.a}</div>${extendedHtml}${referenceHtml}${reviewHtml}`;

  $("card-kind").textContent=answerVisible?"ANSWER":"QUESTION";
  $("card-answer").classList.toggle("hidden",!answerVisible);
  $("reveal-btn").classList.toggle("hidden",answerVisible);
  $("rating-area").classList.toggle("hidden",!answerVisible);
}
$("search-input").addEventListener("input",filterCards);$("category-filter").addEventListener("change",filterCards);

$("card-answer").addEventListener("click",event=>{
  const button=event.target.closest(".extended-answer-toggle");
  if(!button)return;
  const content=button.nextElementSibling;
  const opening=content.classList.contains("hidden");
  content.classList.toggle("hidden",!opening);
  button.setAttribute("aria-expanded",String(opening));
  button.innerHTML=opening?'Less detail <span aria-hidden="true">−</span>':'More detail <span aria-hidden="true">＋</span>';
});
$("reveal-btn").addEventListener("click",()=>{answerVisible=true;renderCard();});
$("previous-btn").addEventListener("click",()=>{if(currentCards.length){currentIndex=(currentIndex-1+currentCards.length)%currentCards.length;answerVisible=false;renderCard();}});
$("next-btn").addEventListener("click",()=>{if(currentCards.length){currentIndex=(currentIndex+1)%currentCards.length;answerVisible=false;renderCard();}});
document.querySelectorAll("[data-rating]").forEach(b=>b.addEventListener("click",()=>{const c=currentCards[currentIndex];if(!c)return;const intervals={again:0,hard:1,good:3,easy:7};const now=new Date();const due=new Date(now);due.setDate(due.getDate()+intervals[b.dataset.rating]);progress[c.id]={rating:b.dataset.rating,due:due.toISOString(),reviewedAt:now.toISOString(),reviews:(progress[c.id]?.reviews||0)+1};save();currentIndex=(currentIndex+1)%currentCards.length;answerVisible=false;renderCard();}));
function startQuiz(){const labels=selectedLevels.map(level=>quizLevels[level].label);const items=selectedLevels.flatMap(level=>quizLevels[level].items);const label=labels.join(" + ");quizOrder=[...items].sort(()=>Math.random()-.5);$("quiz-level-label").textContent=label;$("quiz-description").textContent=`${quizOrder.length} questions across ${label.toLowerCase()}.`;quizIndex=0;quizScore=0;quizAnswered=false;renderQuiz();}
function digestiveDiagramMarkup(){return `
<div class="digestive-diagram-wrap">
<svg class="digestive-diagram" viewBox="0 0 560 520" role="group" aria-label="Textbook-style anatomical illustration of the digestive system. Select an organ or section.">
<defs>
 <linearGradient id="bodyTone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0e5"/><stop offset="1" stop-color="#f3d6c4"/></linearGradient>
 <linearGradient id="liverTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bd7564"/><stop offset="1" stop-color="#914d48"/></linearGradient>
 <linearGradient id="stomachTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3a092"/><stop offset="1" stop-color="#d87572"/></linearGradient>
 <linearGradient id="bowelTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6b4a7"/><stop offset="1" stop-color="#d87979"/></linearGradient>
 <linearGradient id="colonTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3b68f"/><stop offset="1" stop-color="#d88a69"/></linearGradient>
</defs>
<!-- simplified abdominal outline -->
<path class="diagram-torso" d="M174 20 Q214 5 280 10 Q346 5 386 20 L424 78 Q440 113 425 165 L409 470 Q280 503 151 470 L135 165 Q120 113 136 78Z" fill="url(#bodyTone)"/>
<path class="diagram-body-detail" d="M174 22 Q175 67 194 91 M386 22 Q385 67 366 91 M151 470 Q280 488 409 470"/>
<!-- oesophagus -->
<g class="diagram-organ" data-organ="oesophagus" role="button" tabindex="0" aria-label="Oesophagus">
 <path class="organ-shape oesophagus-shape" d="M280 35 C276 69 282 95 279 124" />
</g>
<!-- liver, on the person's right (left of image) -->
<g class="diagram-organ" data-organ="liver" role="button" tabindex="0" aria-label="Liver">
 <path class="organ-shape liver-shape" d="M157 145 C164 116 194 105 231 111 C257 115 278 128 298 145 C307 153 310 171 298 184 C282 202 246 205 214 198 C190 193 164 185 154 169 C150 161 152 152 157 145Z"/>
 <path class="organ-detail" d="M270 128 C259 149 263 177 291 187 M181 133 C196 143 211 147 228 148"/>
</g>
<!-- stomach -->
<g class="diagram-organ" data-organ="stomach" role="button" tabindex="0" aria-label="Stomach">
 <path class="organ-shape stomach-shape" d="M316 115 C339 105 363 117 373 139 C383 162 375 189 359 207 C344 224 322 236 300 229 C281 223 275 205 284 189 C294 171 294 155 286 139 C279 123 295 116 316 115Z"/>
 <path class="organ-detail" d="M306 125 C323 144 324 164 313 181 C304 197 311 213 329 220"/>
</g>
<!-- duodenum -->
<g class="diagram-organ" data-organ="duodenum" role="button" tabindex="0" aria-label="Duodenum">
 <path class="organ-shape duodenum-shape" d="M297 220 C281 232 274 248 284 260 C296 274 322 270 333 255 C344 239 335 226 324 224" />
</g>
<!-- pancreas -->
<g class="diagram-organ" data-organ="pancreas" role="button" tabindex="0" aria-label="Pancreas">
 <path class="organ-shape pancreas-shape" d="M242 221 C255 208 277 205 297 211 C313 215 327 223 337 232 C321 239 306 243 286 240 C267 238 250 243 239 235 C234 231 237 225 242 221Z"/>
 <path class="organ-detail" d="M250 226 Q282 216 319 231"/>
</g>
<!-- large intestine: caecum, ascending, transverse, descending and sigmoid colon -->
<g class="diagram-organ" data-organ="large-intestine" role="button" tabindex="0" aria-label="Large intestine">
 <path class="organ-shape colon-shape" d="M153 382 C145 363 150 340 150 318 L150 287 C150 266 165 255 184 260 C230 273 320 273 369 260 C389 255 402 268 402 289 L402 379 C402 399 390 412 371 412 C352 412 342 403 333 390 C324 377 309 379 299 390 C290 401 295 414 308 422"/>
 <path class="organ-detail colon-folds" d="M154 286 l17 3 M154 309 l17 2 M154 334 l17 2 M154 359 l17 2 M154 384 l17 1 M178 414 l2 -17 M207 416 l1 -17 M237 416 l0 -17 M267 416 l0 -17 M297 416 l0 -17 M327 416 l0 -17 M357 414 l-1 -17 M385 284 l-17 3 M385 309 l-17 2 M385 334 l-17 2 M385 359 l-17 2 M385 384 l-17 2"/>
</g>
<!-- caecum and appendix -->
<g class="diagram-organ" data-organ="caecum" role="button" tabindex="0" aria-label="Caecum">
 <path class="organ-shape caecum-shape" d="M151 376 C132 377 126 396 136 413 C147 433 175 437 190 421 C202 408 194 389 179 381 C170 376 160 375 151 376Z"/>
</g>
<g class="diagram-organ" data-organ="appendix" role="button" tabindex="0" aria-label="Appendix">
 <path class="organ-shape appendix-shape" d="M155 426 C151 439 154 453 163 461 C169 466 176 460 174 453 C171 444 166 437 167 428Z"/>
</g>
<!-- jejunum: upper, central coils -->
<g class="diagram-organ" data-organ="jejunum" role="button" tabindex="0" aria-label="Jejunum, upper part of small intestine">
 <path class="organ-shape small-bowel-shape" d="M203 267 C218 249 250 251 258 270 C266 290 237 300 216 284 C194 267 181 286 196 303 C210 320 245 306 265 320 C286 334 267 351 244 341 C221 331 198 341 202 360"/>
 <path class="organ-shape small-bowel-shape" d="M276 263 C294 250 319 260 315 279 C312 295 289 296 278 282 M220 309 C236 293 263 299 267 316"/>
</g>
<!-- ileum: lower central coils -->
<g class="diagram-organ" data-organ="ileum" role="button" tabindex="0" aria-label="Ileum, lower part of small intestine">
 <path class="organ-shape ileum-shape" d="M205 354 C218 337 242 345 239 363 C236 381 211 378 205 391 C198 407 220 417 239 405 C258 393 271 374 289 381 C309 389 304 409 285 416"/>
 <path class="organ-shape ileum-shape" d="M251 355 C266 340 290 346 292 363 C294 378 275 384 264 372 M302 300 C321 287 343 296 338 313 C333 330 313 328 304 316"/>
</g>
<!-- rectum -->
<g class="diagram-organ" data-organ="rectum" role="button" tabindex="0" aria-label="Rectum">
 <path class="organ-shape rectum-shape" d="M280 416 C277 434 282 451 280 473"/>
</g>
<!-- gallbladder, shown as anatomical context -->
<path d="M265 173 C256 181 258 196 267 201 C276 196 278 183 271 174Z" fill="#91a75e" stroke="#71834b" stroke-width="1.5"/>
<!-- label leaders -->
<g class="diagram-labels" aria-hidden="true">
 <path d="M280 74 L430 74 M180 153 L93 153 M355 155 L453 155 M285 230 L445 230 M154 324 L76 324 M216 290 L73 290 M280 455 L438 455 M155 447 L83 447"/>
 <text x="435" y="68" text-anchor="end">Oesophagus</text>
 <text x="12" y="147">Liver</text>
 <text x="545" y="149" text-anchor="end">Stomach</text>
 <text x="545" y="224" text-anchor="end">Pancreas</text>
 <text x="12" y="318">Large intestine</text>
 <text x="12" y="284">Jejunum</text>
 <text x="12" y="463">Appendix</text>
 <text x="435" y="449" text-anchor="end">Rectum</text>
 <text x="280" y="300" text-anchor="middle" class="diagram-small-label">Small intestine</text>
 <text x="280" y="313" text-anchor="middle" class="diagram-small-label">Jejunum above · ileum below</text>
</g>
</svg>
<p class="diagram-instruction">Select an organ or section on the diagram. You can also use Tab and Enter to choose.</p>
</div>`;}
function renderQuiz(){if(quizIndex>=quizOrder.length){$("quiz-progress").textContent="Complete";$("quiz-progress-bar").style.width="100%";$("quiz-content").innerHTML=`<div class="quiz-result"><p class="eyebrow">SESSION COMPLETE</p><h2 class="quiz-question">You scored ${quizScore} out of ${quizOrder.length}</h2><p class="local-note">Use the explanations to guide your next revision session.</p><button class="button primary" id="retry-quiz">Try another round</button></div>`;$("retry-quiz").addEventListener("click",startQuiz);return;}const q=quizOrder[quizIndex];$("quiz-progress").textContent=`Question ${quizIndex+1} of ${quizOrder.length}`;$("quiz-progress-bar").style.width=`${quizIndex/quizOrder.length*100}%`;$("quiz-content").innerHTML=q.type==="diagram"?`<h2 class="quiz-question">${q.q}</h2>${digestiveDiagramMarkup()}<div id="quiz-feedback"></div><div class="quiz-actions"><span class="local-note">Score: ${quizScore}/${quizOrder.length}</span><button class="button primary hidden" id="quiz-next">${quizIndex===quizOrder.length-1?"See results":"Next question →"}</button></div>`:`<h2 class="quiz-question">${q.q}</h2><div class="option-list">${q.opts.map((o,i)=>`<button class="option" data-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div><div id="quiz-feedback"></div><div class="quiz-actions"><span class="local-note">Score: ${quizScore}/${quizOrder.length}</span><button class="button primary hidden" id="quiz-next">${quizIndex===quizOrder.length-1?"See results":"Next question →"}</button></div>`;if(q.type==="diagram"){document.querySelectorAll("[data-organ]").forEach(el=>{el.addEventListener("click",()=>answerQuiz(el.dataset.organ));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();answerQuiz(el.dataset.organ);}});});}else{document.querySelectorAll("[data-option]").forEach(b=>b.addEventListener("click",()=>answerQuiz(Number(b.dataset.option))));}}
function answerQuiz(choice){if(quizAnswered)return;quizAnswered=true;const q=quizOrder[quizIndex];const correct=choice===q.correct;if(correct)quizScore++;if(q.type==="diagram"){document.querySelectorAll("[data-organ]").forEach(el=>{el.classList.add("diagram-disabled");el.setAttribute("aria-disabled","true");if(el.dataset.organ===q.correct)el.classList.add("diagram-correct");if(el.dataset.organ===choice&&!correct)el.classList.add("diagram-incorrect");});}else{document.querySelectorAll("[data-option]").forEach((b,i)=>{b.disabled=true;if(i===q.correct)b.classList.add("correct");else if(i===choice)b.classList.add("incorrect");});}$("quiz-feedback").innerHTML=`<div class="feedback"><strong>${correct?"Correct.":"Not quite."}</strong> ${q.why}</div>`;$("quiz-next").classList.remove("hidden");$("quiz-next").addEventListener("click",()=>{quizIndex++;quizAnswered=false;renderQuiz();});}
function renderProgress(){const entries=Object.values(progress),reviewed=entries.length,confident=entries.filter(x=>["good","easy"].includes(x.rating)).length,revisit=entries.filter(x=>["again","hard"].includes(x.rating)).length;$("stat-reviewed").textContent=reviewed;$("stat-confident").textContent=confident;$("stat-revisit").textContent=revisit;$("topic-progress").innerHTML=[...new Set(cards.map(c=>c.topic))].map(t=>{const subset=cards.filter(c=>c.topic===t),done=subset.filter(c=>progress[c.id]).length;return `<div class="progress-row"><strong>${t}</strong><div class="progress-track"><span style="width:${done/subset.length*100}%"></span></div><span>${done}/${subset.length}</span></div>`;}).join("");}
$("reset-progress").addEventListener("click",()=>{if(confirm("Reset all revision progress saved in this browser?")){progress={};save();renderProgress();}});
$("level-toggle").addEventListener("click",()=>{const panel=$("level-options"),button=$("level-toggle"),expanded=button.getAttribute("aria-expanded")==="true";button.setAttribute("aria-expanded",String(!expanded));panel.classList.toggle("collapsed",expanded);button.innerHTML=expanded?'Show levels <span aria-hidden="true">⌄</span>':'Hide levels <span aria-hidden="true">⌃</span>';});
document.querySelectorAll("[data-level]").forEach(button=>button.addEventListener("click",()=>{const level=button.dataset.level;if(selectedLevels.includes(level)){if(selectedLevels.length===1)return;selectedLevels=selectedLevels.filter(item=>item!==level);}else{selectedLevels=[...selectedLevels,level];}document.querySelectorAll("[data-level]").forEach(option=>{const selected=selectedLevels.includes(option.dataset.level);option.classList.toggle("selected",selected);option.setAttribute("aria-pressed",String(selected));});const labels=selectedLevels.map(item=>quizLevels[item].label);$("level-selection-note").textContent="Selected: "+labels.join(" + ")+". Your flashcards and quiz questions will include both selected levels.";filterCards();startQuiz();}));
buildTopics();filterCards();startQuiz();renderResources();renderSignposting();initialiseSupabaseAuth();


/* ---------- Case studies ---------- */
const caseLevelLabels={fresh:"Fresh student",placement:"Preparing for placement",band5:"Band 5 dietitian"};
let caseOrder=[],caseIndex=0,caseStep=0,caseScore=0,caseTotal=0,caseAnswered=false;
function startCases(){
  caseOrder=scenarios.filter(s=>selectedLevels.includes(s.level)).sort(()=>Math.random()-.5);
  caseTotal=caseOrder.reduce((n,s)=>n+s.steps.length,0);
  caseIndex=0;caseStep=0;caseScore=0;caseAnswered=false;
  $("cases-description").textContent=caseOrder.length?`${caseOrder.length} case${caseOrder.length===1?"":"s"} at your selected level${selectedLevels.length>1?"s":""}.`:"No case studies at your selected level yet.";
  renderCase();
}
function renderCase(){
  const box=$("case-content");
  if(!caseOrder.length){
    $("case-tag").textContent="Case study";$("case-progress").textContent="";$("case-progress-bar").style.width="0%";
    box.innerHTML='<p class="local-note">There are no case studies for the level you selected yet. Try choosing another level on the home page.</p>';
    return;
  }
  if(caseIndex>=caseOrder.length){
    $("case-progress").textContent="Complete";$("case-progress-bar").style.width="100%";
    box.innerHTML=`<div class="quiz-result"><p class="eyebrow">SESSION COMPLETE</p><h2 class="quiz-question">You answered ${caseScore} of ${caseTotal} questions correctly</h2><p class="local-note">Revisit the explanations, then try the flashcards on any topic that felt uncertain.</p><button class="button primary" id="retry-cases">Try the cases again</button></div>`;
    $("retry-cases").addEventListener("click",startCases);
    return;
  }
  const s=caseOrder[caseIndex],step=s.steps[caseStep];
  $("case-tag").textContent=caseLevelLabels[s.level]||s.level;
  $("case-progress").textContent=`Case ${caseIndex+1} of ${caseOrder.length} · Question ${caseStep+1} of ${s.steps.length}`;
  $("case-progress-bar").style.width=`${(caseIndex+caseStep/s.steps.length)/caseOrder.length*100}%`;
  box.innerHTML=`<p class="eyebrow">${s.topic}</p><h2 class="quiz-question">${s.title}</h2>
    <div class="answer case-stem"><p>${s.stem}</p></div>
    <p class="case-question">${step.q}</p>
    <div class="option-list">${step.opts.map((o,i)=>`<button class="option" data-case-option="${i}">${String.fromCharCode(65+i)}. ${o}</button>`).join("")}</div>
    <div id="case-feedback"></div>
    <div class="quiz-actions"><span class="local-note">Score: ${caseScore}/${caseTotal}</span><button class="button primary hidden" id="case-next"></button></div>`;
  document.querySelectorAll("[data-case-option]").forEach(b=>b.addEventListener("click",()=>answerCase(Number(b.dataset.caseOption))));
}
function answerCase(choice){
  if(caseAnswered)return;
  caseAnswered=true;
  const s=caseOrder[caseIndex],step=s.steps[caseStep],correct=choice===step.correct;
  if(correct)caseScore++;
  document.querySelectorAll("[data-case-option]").forEach((b,i)=>{b.disabled=true;if(i===step.correct)b.classList.add("correct");else if(i===choice)b.classList.add("incorrect");});
  const lastStep=caseStep===s.steps.length-1;
  const ref=lastStep&&s.reference?`<span class="case-ref">Source: ${s.referenceUrl?`<a href="${s.referenceUrl}" target="_blank" rel="noopener noreferrer">${s.reference}</a>`:s.reference}</span>`:"";
  $("case-feedback").innerHTML=`<div class="feedback"><strong>${correct?"Correct.":"Not quite."}</strong> ${step.why}${ref}</div>`;
  const next=$("case-next");
  next.textContent=!lastStep?"Next question →":(caseIndex===caseOrder.length-1?"See results":"Next case →");
  next.classList.remove("hidden");
  next.addEventListener("click",()=>{
    if(lastStep){caseIndex++;caseStep=0;}else{caseStep++;}
    caseAnswered=false;renderCase();
  });
}


/* ---------- Topic card style switcher ---------- */
// Icons from Lucide (https://lucide.dev), ISC licence.
function topicIconMarkup(topic){
  const paths={
    "Medicines":"<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7\"/> <path d=\"m8.5 8.5 7 7\"/>",
    "Renal":"<path d=\"M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402\"/> <path d=\"M5.341 10.62a4 4 0 1 0 5.279-5.28\"/>",
    "Biochemistry":"<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"/> <path d=\"M6.453 15h11.094\"/> <path d=\"M8.5 2h7\"/>",
    "Nutrition":"<path d=\"M19.496 12a2.5 2.5 0 0 0 .399-2.214A2 2 0 0 0 20.32 6.5 2 2 0 0 0 19 3a2 2 0 0 0-1.5.68 2 2 0 0 0-3.287.424 2.5 2.5 0 0 0-3.189 2.06A3 3 0 0 0 12 12l4-4\"/> <path d=\"M4 12a1 1 0 0 0-.99 1.133A9 9 0 0 0 12 21a9 9 0 0 0 8.99-7.867A1 1 0 0 0 20 12z\"/> <path d=\"M7 21h10\"/> <path d=\"M9.85 6.907A3.5 3.5 0 0 0 5.05 12\"/>",
    "Nutrition support":"<path d=\"M11 2v2\"/> <path d=\"M5 2v2\"/> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"/> <path d=\"M8 15a6 6 0 0 0 12 0v-3\"/> <circle cx=\"20\" cy=\"10\" r=\"2\"/>",
    "Diabetes":"<path d=\"M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7\"/>",
    "Liver":"<path d=\"M9 2v17.5A2.5 2.5 0 0 1 6.5 22 2.5 2.5 0 0 1 4 19.5V2\"/> <path d=\"M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V2\"/> <path d=\"M3 2h7\"/> <path d=\"M14 2h7\"/> <path d=\"M9 16H4\"/> <path d=\"M20 16h-5\"/>",
    "Digestive tract":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"/> <path d=\"M7 2v20\"/> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\"/>",
    "Vitamins and minerals":"<path d=\"M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z\"/> <path d=\"M19.65 15.66A8 8 0 0 1 8.35 4.34\"/> <path d=\"m14 10-5.5 5.5\"/> <path d=\"M14 17.85V10H6.15\"/>",
    "Gastro":"<path d=\"M2 22 16 8\"/> <path d=\"M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\"/> <path d=\"M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\"/> <path d=\"M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94\"/> <path d=\"M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4\"/> <path d=\"M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0\"/> <path d=\"M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0\"/> <path d=\"M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0\"/>",
    "Eating disorders":"<path d=\"M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762\"/>"
  };
  const body=paths[topic];
  return body?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`:"";
}
const TOPIC_STYLE_KEY="dietetics-deck-topic-style",TOPIC_STYLES=["classic","soft","clean"];
function getTopicStyle(){
  try{const saved=localStorage.getItem(TOPIC_STYLE_KEY);return TOPIC_STYLES.includes(saved)?saved:"classic";}
  catch{return "classic";}
}
function setTopicStyle(style,remember=true){
  if(!TOPIC_STYLES.includes(style))style="classic";
  $("topic-grid").dataset.style=style;
  document.querySelectorAll("[data-topic-style]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.topicStyle===style)));
  if(remember){try{localStorage.setItem(TOPIC_STYLE_KEY,style);}catch{}}
}
document.querySelectorAll("[data-topic-style]").forEach(b=>b.addEventListener("click",()=>setTopicStyle(b.dataset.topicStyle)));
setTopicStyle(getTopicStyle(),false);


/* ---------- Feedback, review dates and About page ---------- */
function reportMistakeUrl(card){
  const subject=card?`Possible mistake on card ${card.id}`:"Feedback on A Deck of Dietetics";
  const body=card
    ?`Card: ${card.id} (${card.topic})\nQuestion: ${card.q}\n\nWhat looks wrong or out of date?\n\n\nSuggested correction or source (optional):\n\n\n(Please do not include any patient information.)`
    :`What would you like to tell us?\n\n\n(Please do not include any patient information.)`;
  const query=`subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if(FEEDBACK_EMAIL)return `mailto:${FEEDBACK_EMAIL}?${query}`;
  return `${FEEDBACK_ISSUES_URL}?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
// Accepts "2026-11" or "2026-11-23" and shows "November 2026" or "23 November 2026".
function formatReviewDate(value){
  const match=/^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(String(value).trim());
  if(!match)return String(value);
  const [,year,month,day]=match;
  const date=new Date(Date.UTC(Number(year),Number(month)-1,Number(day||1)));
  if(Number.isNaN(date.getTime())||date.getUTCMonth()!==Number(month)-1)return String(value);
  return date.toLocaleDateString("en-GB",day?{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}:{month:"long",year:"numeric",timeZone:"UTC"});
}
function setFeedbackLink(id){
  const link=$(id);
  if(!link)return;
  const url=reportMistakeUrl(null);
  link.href=url;
  if(!url.startsWith("http"))link.removeAttribute("target");
}
setFeedbackLink("about-feedback");
setFeedbackLink("footer-feedback");
document.querySelectorAll("[data-about-link]").forEach(b=>b.addEventListener("click",()=>{showView("about");window.scrollTo({top:0,behavior:"smooth"});}));
