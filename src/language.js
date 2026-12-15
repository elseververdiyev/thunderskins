var mmPref="extensions.material-mail.language";
function mmResolve(code){
 const lang=code==="auto"?(Services.locale?.appLocaleAsBCP47||"en").split("-")[0]:code;
 return Object.hasOwn(mmStrings,lang)?lang:"en";
}
var mmLang=mmResolve(Services.prefs.getStringPref(mmPref,"auto"));
var t=key=>mmStrings[mmLang][key]||mmStrings.en[key];
