// andOS account sign-in, account requests, and startup update check
const ANDOS_ACCOUNT_ARCHIVE = "https://raw.githubusercontent.com/kennymonster454/andOS/main/accounts.zip";
const ANDOS_ACCOUNT_ZIP_PASSWORD = "password";
const ANDOS_VERSION_URL = "https://raw.githubusercontent.com/kennymonster454/andOS/main/version.json";
const ANDOS_RELEASES_URL = "https://github.com/kennymonster454/andOS/releases";
const ANDOS_ACCOUNT_REQUEST_EMAIL = "lewskenny@gmail.com";
const authScreen=document.getElementById("andosAuth");
const authForm=document.getElementById("andosLoginForm");
const authName=document.getElementById("andosAccountName");
const authPassword=document.getElementById("andosAccountPassword");
const authStatus=document.getElementById("andosAuthStatus");
const authButton=document.getElementById("andosLoginButton");
const requestForm=document.getElementById("andosRequestForm");
const requestName=document.getElementById("andosRequestName");
const requestAge=document.getElementById("andosRequestAge");
const requestStatus=document.getElementById("andosRequestStatus");
document.getElementById("andosAuthVersion").textContent="v"+chrome.runtime.getManifest().version;
let andosAccounts=[];
let accountsReady=false;
function setAuthStatus(message,state){authStatus.textContent=message;authStatus.dataset.state=state||"";}
async function loadAndosAccounts(){
 setAuthStatus("Loading accounts…");
 const response=await fetch(ANDOS_ACCOUNT_ARCHIVE,{cache:"no-store",credentials:"omit"});
 if(!response.ok)throw new Error("The account archive is not available yet.");
 const reader=new zip.ZipReader(new zip.BlobReader(await response.blob()),{password:ANDOS_ACCOUNT_ZIP_PASSWORD,useWebWorkers:false});
 try{
  const entries=await reader.getEntries();
  const file=entries.find(entry=>entry.filename==="accounts.json"||entry.filename.endsWith("/accounts.json"));
  if(!file)throw new Error("accounts.json was not found inside accounts.zip.");
  const parsed=JSON.parse(await file.getData(new zip.TextWriter()));
  andosAccounts=Array.isArray(parsed)?parsed:parsed.accounts;
  if(!Array.isArray(andosAccounts))throw new Error("The account file has an invalid format.");
  accountsReady=true;
 }finally{await reader.close();}
}
function normalizeAccountName(value){return String(value||"").trim().toLowerCase();}
function accountMatches(account,username,password){
 const storedName=account.username??account.name??account.accountName;
 return normalizeAccountName(storedName)===normalizeAccountName(username)&&typeof account.password==="string"&&account.password===password;
}
function showAndosDesktop(){
 authScreen.classList.add("andos-auth-hidden");
 document.body.classList.add("andos-authenticated");
 sessionStorage.setItem("andos-session-name",authName.value.trim());
}
function isAndosNewer(latest,current){
 const a=latest.split(".").map(Number),b=current.split(".").map(Number);
 for(let i=0;i<Math.max(a.length,b.length);i++){if((a[i]||0)!==(b[i]||0))return(a[i]||0)>(b[i]||0);}
 return false;
}
async function checkAndosUpdate(){
 setAuthStatus("Checking for andOS updates…");
 try{
  const response=await fetch(ANDOS_VERSION_URL,{cache:"no-store",credentials:"omit"});
  if(!response.ok)throw new Error("Update check unavailable");
  const info=await response.json();
  if(typeof info.version==="string"&&/^\d+(\.\d+)*$/.test(info.version)&&isAndosNewer(info.version,chrome.runtime.getManifest().version)){
   setAuthStatus("Update "+info.version+" is available. Opening andOS…","success");
   setTimeout(()=>window.open(ANDOS_RELEASES_URL,"_blank","noopener"),650);
  }else setAuthStatus("andOS is up to date. Opening desktop…","success");
 }catch(error){setAuthStatus("Update check skipped. Opening desktop…","success");}
}
authForm.addEventListener("submit",async event=>{
 event.preventDefault();
 if(!accountsReady){setAuthStatus("Account service is still loading. Try again in a moment.","error");return;}
 authButton.disabled=true;authButton.textContent="Signing in…";
 const username=authName.value.trim(),password=authPassword.value;
 const match=andosAccounts.find(account=>account&&accountMatches(account,username,password));
 if(!match){setAuthStatus("That account name or password wasn't recognized.","error");authButton.disabled=false;authButton.textContent="Sign in";return;}
 authPassword.value="";
 await checkAndosUpdate();
 setTimeout(showAndosDesktop,700);
});
requestForm.addEventListener("submit",event=>{
 event.preventDefault();
 const username=requestName.value.trim();
 const age=Number(requestAge.value);
 if(!username||!Number.isInteger(age)||age<1||age>120){
  requestStatus.textContent="Enter an account name and a valid age.";
  return;
 }
 const subject="andOS account request: "+username;
 const body=[
  "Please create an andOS account.",
  "",
  "Requested account name: "+username,
  "Age for the andOS account: "+age,
  "",
  "Please create a fake andOS-only password and send me the sign-in details."
 ].join("\n");
 requestStatus.textContent="Opening your email app to send the request…";
 window.location.href="mailto:"+ANDOS_ACCOUNT_REQUEST_EMAIL+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
});
(async function startAndos(){
 try{await loadAndosAccounts();setAuthStatus("Ready. Sign in or request an account below.","success");authButton.disabled=false;}
 catch(error){setAuthStatus("Couldn't load the account archive. Try again later.","error");authButton.disabled=true;}
})();