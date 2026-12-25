export const redirects=[
  "/privacy-policy /policies#privacy 301",
  "/terms-and-conditions /policies#terms 301",
  "/araku-valley-tourism /araku 301",
  "/araku-valley /araku 301",
  "/borra-caves /borra-caves-tour 301",
  ...["vizag","lambasingi","maredumilli","vanjangi"].map(n=>"/"+n+"-tourism /"+n+" 301"),
  ...["1-day-araku-adventure","2-days-valley-escape","family-weekend-tour",
      "araku-vanjangi-2-days-tour-package","vizag-araku-vanjangi-3-days-tour-package",
      "vizag-araku-vanjangi-lambasingi-4-days-tour-package","vizag-local-araku-vanjangi-lambasingi-5-days-tour-package"
  ].map(n=>"/tour-packages/"+n+" /"+n+" 301"),
  "/vizag-city-tour /vizag-tour-packages 301",
].map(rule=>{const [source,destination]=rule.split(' ');return {source,destination,permanent:true}});
